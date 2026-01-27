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
      const reservation = await queryRunner.manager
        .createQueryBuilder(Reservation, 'res')
        .setLock('pessimistic_write')
        .where('res.id = :id', { id: reservationId })
        .getOne();
      // const reservation = await queryRunner.manager.findOne(Reservation, {
      //   where: { id: reservationId },
      //   lock: { mode: 'pessimistic_write' },
      // });

      // if (!reservation) {
      //   await queryRunner.rollbackTransaction();
      //   return;
      // }

      if (reservation && reservation.status === ReservationStatus.PENDING) {
        console.log(`[DLX] Expirando reserva ${reservationId}`);

        const seats = await queryRunner.manager
          .createQueryBuilder(Seat, 'seat')
          .where('seat.reservation = :resId', { resId: reservationId })
          .getMany();
        // const seats = await queryRunner.manager.find(Seat, {
        //   where: { reservationId: reservationId },
        // });
        reservation.status = ReservationStatus.CANCELED;
        await queryRunner.manager.save(reservation);

        if (seats && seats.length > 0) {
          for (const seat of seats) {
            seat.status = SeatStatus.AVAILABLE;
            seat.reservationId = null;
            await queryRunner.manager.save(seat);
          }
        }

        await queryRunner.commitTransaction();
      } else {
        console.log(`[DLX] Reserva ${reservationId} cancelada.`);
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
