import { Module } from '@nestjs/common';
import { PaymentService } from './payment.service';
import { PaymentController } from './payment.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Sale } from './entities/sale.entity';
import { Seat } from '../seat/entities/seat.entity';
import { Reservation } from '../reservation/entities/reservation.entity';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { DataSource } from 'typeorm';

@Module({
  imports: [
    ClientsModule.register([
      {
        name: 'RMQ_SERVICE',
        transport: Transport.RMQ,
        options: {
          urls: [
            'amqps://rxuaqmoi:p0tZgeywGHChMsKtZ_bn4j-kZve6aPx8@albatross.rmq.cloudamqp.com/rxuaqmoi',
          ],
          queue: 'reservation_queue',
          queueOptions: {
            durable: true,
            arguments: {
              'x-message-ttl': 30000,
              'x-dead-letter-exchange': '',
              'x-dead-letter-routing-key': 'reservation_expiration_queue',
            },
          },
        },
      },
    ]),
    TypeOrmModule.forFeature([Sale, Seat, Reservation, DataSource]),
  ],
  controllers: [PaymentController],
  providers: [PaymentService],
})
export class PaymentModule {}
