import {
  BadRequestException,
  ConflictException,
  Inject,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PaymentDTO } from './dto/payment.dto';
// import { UpdatePaymentDto } from './dto/update-payment.dto';
import { DataSource, Repository } from 'typeorm';
import { ClientProxy } from '@nestjs/microservices';
import { Seat } from '../seat/entities/seat.entity';
import { Reservation } from '../reservation/entities/reservation.entity';
import { Sale } from './entities/sale.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { ReservationStatus } from '../reservation/domain/enum/reservation.status';
import { SeatStatus } from '../seat/domain/enum/seat-status';

@Injectable()
export class PaymentService {
  constructor(
    @InjectRepository(Sale) private paymentRepo: Repository<Sale>,
    @InjectRepository(Seat) private seatRepo: Repository<Seat>,
    @InjectRepository(Reservation) private reservRepo: Repository<Reservation>,
    @Inject('RQM_SERVICE') private client: ClientProxy,
    private dataSource: DataSource,
  ) {}

  async processPayment(paymentDto: PaymentDTO) {
    const queryRunner = this.dataSource.createQueryRunner();
    await queryRunner.connect();
    await queryRunner.startTransaction();

    try {
      const reservation = await queryRunner.manager.findOne(Reservation, {
        where: { id: paymentDto.reservation.id },
        relations: ['seat'],
        lock: { mode: 'pessimistic_write' },
      });

      if (!reservation) {
        throw new NotFoundException('Não foi possível encontrar a reserva.');
      }

      const now = new Date();
      const expirationTime = new Date(reservation.createdAt.getTime() + 30000);

      if (
        reservation.status === ReservationStatus.CANCELED ||
        expirationTime > now
      ) {
        throw new BadRequestException(
          'O tempo da reserva expirou e não foi possível concluir o pagamento ',
        );
      }

      if (reservation.status === ReservationStatus.CONFIRM) {
        throw new ConflictException('Este assento já está ocupado.');
      }

      const existSale = await queryRunner.manager.findOne(Sale, {
        where: { reservation: { id: reservation.id } },
      });

      if (existSale) return existSale;

      // simulaçao pagamento
      const totalAmount = reservation.seat.length * 15;

      //venda definitiva
      const sale = queryRunner.manager.create(Sale, {
        reservation: reservation,
        price: totalAmount,
        paymentMethod: paymentDto.paymentMethod,
        transactionId: `TX-${reservation.idempotencyKey}`,
      });
      await queryRunner.manager.save(sale);

      reservation.status = ReservationStatus.CONFIRM;
      await queryRunner.manager.save(reservation);

      const sortedSeats = reservation.seat.sort(((a, b) => a - b) as any);
      for (const seat of sortedSeats) {
        seat.status = SeatStatus.SOLD;
        await queryRunner.manager.save(seat);
      }

      await queryRunner.commitTransaction();

      //confirmação rabbitmq
      this.client.emit('payment_confirmed', {
        saleId: sale.id,
        reservationId: reservation.id,
        movie: reservation.session,
      });

      return sale;
    } catch (err) {
      await queryRunner.rollbackTransaction();
      throw err;
    } finally {
      await queryRunner.release();
    }
  }

  // findAll() {
  //   return `This action returns all payment`;
  // }

  // findOne(id: number) {
  //   return `This action returns a #${id} payment`;
  // }

  // update(id: number, updatePaymentDto: UpdatePaymentDto) {
  //   return `This action updates a #${id} payment`;
  // }

  // remove(id: number) {
  //   return `This action removes a #${id} payment`;
  // }
}
