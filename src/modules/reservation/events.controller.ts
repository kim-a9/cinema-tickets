import { Controller } from '@nestjs/common';
import { EventPattern, Payload } from '@nestjs/microservices';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, DataSource } from 'typeorm';
import { Reservation } from './entities/reservation.entity';
import { Seat } from '../seat/entities/seat.entity';
import { ReservationStatus } from './domain/enum/reservation.status';
import { SeatStatus } from '../seat/domain/enum/seat-status';

@Controller()
export class ReservationConsumer {
  constructor(
    @InjectRepository(Reservation)
    private readonly reservRepo: Repository<Reservation>,
    @InjectRepository(Seat)
    private readonly seatRepo: Repository<Seat>,
    private readonly dataSource: DataSource,
  ) {}

  @EventPattern('reservation_expired_trigger')
  async handleExpiration(@Payload() data: { reservationId: string }) {
    const { reservationId } = data;

    const queryRunner = this.dataSource.createQueryRunner();
    await queryRunner.connect();
    await queryRunner.startTransaction();

    try {
      // Busca a reserva para ver o status ATUAL
      const reservation = await queryRunner.manager.findOne(Reservation, {
        where: { id: reservationId },
        relations: ['seat'],
        lock: { mode: 'pessimistic_write' },
      });

      if (!reservation) {
        await queryRunner.rollbackTransaction();
        return;
      }

      if (reservation.status === ReservationStatus.PENDING) {
        console.log(`[DLX] Expirando reserva ${reservationId}`);

        reservation.status = ReservationStatus.CANCELED;
        await queryRunner.manager.save(reservation);

        for (const seat of reservation.seat) {
          seat.status = SeatStatus.AVAILABLE;
          // seat.reservationId = null;
          await queryRunner.manager.save(seat);
        }
        await queryRunner.commitTransaction();
      } else {
        console.log(
          `[DLX] Reserva ${reservationId} já paga ou cancelada. Ignorando.`,
        );
        await queryRunner.rollbackTransaction();
      }
    } catch (err) {
      await queryRunner.rollbackTransaction();
      console.error('Erro ao processar expiração via DLX', err);
    } finally {
      await queryRunner.release();
    }
  }
}
