import { BadRequestException, Inject, Injectable } from '@nestjs/common';
import { ReservationDTO } from './dto/reservation.dto';
import { Reservation } from './entities/reservation.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { DataSource, In, Repository } from 'typeorm';
import { Seat } from '../seat/entities/seat.entity';
import { ReservationStatus } from './domain/enum/reservation.status';
import { SeatStatus } from '../seat/domain/enum/seat-status';
import { ClientProxy } from '@nestjs/microservices';

@Injectable()
export class ReservationService {
  constructor(
    @InjectRepository(Reservation) private reservRepo: Repository<Reservation>,
    @InjectRepository(Seat) private seatRepo: Repository<Seat>,
    private dataSource: DataSource, // Para transações manuais
    @Inject('RMQ_SERVICE') private client: ClientProxy,
  ) {}

  async create(reservDto: ReservationDTO): Promise<Reservation> {
    const queryRunner = this.dataSource.createQueryRunner();
    await queryRunner.connect();
    await queryRunner.startTransaction();

    try {
      //  Evitar Deadlock: Sempre ordene os IDs dos assentos
      const sortedSeatIds = [...reservDto.seat].sort(((a, b) => a - b) as any);

      // 2. Lock Pessimista ou Otimista?
      // Como você já tem @VersionColumn, o TypeORM fará o check otimista no .save()
      const seats = await queryRunner.manager.find(Seat, {
        where: { id: In(sortedSeatIds), status: SeatStatus.AVAILABLE },
        lock: { mode: 'pessimistic_write' }, // Garantia extra contra race conditions
      });

      if (seats.length !== reservDto.seat.length) {
        throw new BadRequestException(
          'Um ou mais assentos não estão mais disponíveis',
        );
      }

      // reserva temporaria
      const reservation = this.reservRepo.create({
        session: reservDto.session,
        seat: seats,
        status: ReservationStatus.PENDING,
      });
      const savedRes = await queryRunner.manager.save(reservation);

      // reserva
      for (const seat of seats) {
        seat.status = SeatStatus.RESERVED;
        seat.reservationId = savedRes.id;
        await queryRunner.manager.save(seat);
      }

      await queryRunner.commitTransaction();

      // RabbitMQ: Enviar para fila com TTL de 30s
      this.client.emit('reservation_created', {
        reservationId: savedRes.id,
        seat: sortedSeatIds,
      });

      return savedRes;
    } catch (err) {
      await queryRunner.rollbackTransaction();
      throw err;
    } finally {
      await queryRunner.release();
    }
  }
}
