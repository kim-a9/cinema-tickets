import { Controller } from '@nestjs/common';
import { EventPattern, Payload } from '@nestjs/microservices';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, DataSource } from 'typeorm';
import { Reservation } from './entities/reservation.entity';
import { Seat } from '../seat/entities/seat.entity';
import { ReservationStatus } from './domain/enum/reservation.status';
import { SeatStatus } from '../seat/domain/enum/seat-status';
import { PaymentConfirmEvent } from './dto/event.dto';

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

      console.log(
        `[DLX] Verificando se a reserva ${data.reservationId} deve ser expirada...`,
      );

      if (reservation && reservation.status === ReservationStatus.PENDING) {
        console.log(`[DLX] Confirmado: Expirando reserva ${reservationId}`);

        const seats = await queryRunner.manager
          .createQueryBuilder(Seat, 'seat')
          .where('seat.reservation = :resId', { resId: reservationId })
          .getMany();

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
        console.log(
          `[DLX] Abortando expiração: Reserva ${reservationId} já está como ${reservation?.status}`,
        );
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

  @EventPattern('payment_confirmed')
  handlePaymentConfirmed(@Payload() data: PaymentConfirmEvent) {
    console.log(' [PAGAMENTO CONFIRMADO] Processando ingresso...');

    const { saleId, reservationId, movie } = data;

    try {
      console.log(
        `Enviando e-mail de confirmação para a reserva: ${reservationId}`,
      );

      console.log(`Gerando ingresso para o filme: ${movie.movie}`);
      console.log(`Venda vinculada: ${saleId}`);
      console.log('Processamento concluído com sucesso!');
    } catch (error) {
      console.error('Erro ao processar pós-pagamento:', error);
    }
    return data;
  }
}
