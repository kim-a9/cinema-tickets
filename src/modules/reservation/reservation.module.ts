import { Module } from '@nestjs/common';
import { ReservationService } from './reservation.service';
import { ReservationController } from './reservation.controller';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Reservation } from './entities/reservation.entity';
import { Seat } from '../seat/entities/seat.entity';
import { ReservationConsumer } from './events.controller';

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
          queue: 'reservation_ttl_queue', // NOME DIFERENTE DAS FILAS DO MAIN.TS
          queueOptions: {
            durable: true,
            arguments: {
              'x-message-ttl': 300000, // 5 minutos
              'x-dead-letter-exchange': '',
              'x-dead-letter-routing-key': 'reservation_expiration_queue',
            },
          },
        },
      },
    ]),
    TypeOrmModule.forFeature([Reservation, Seat]),
  ],
  controllers: [ReservationController, ReservationConsumer],
  providers: [ReservationService],
})
export class ReservationModule {}
