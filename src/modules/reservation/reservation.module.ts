import { Module } from '@nestjs/common';
import { ReservationService } from './reservation.service';
import { ReservationController } from './reservation.controller';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Reservation } from './entities/reservation.entity';
import { Seat } from '../seat/entities/seat.entity';

@Module({
  imports: [
    ClientsModule.register([
      {
        name: 'RMQ_SERVICE', // <--- Esse nome precisa ser igual ao do @Inject
        transport: Transport.RMQ,
        options: {
          urls: ['amqp://localhost:5672'], // URL do seu RabbitMQ
          queue: 'reservation_queue', // Nome da fila
        },
      },
    ]),
    TypeOrmModule.forFeature([Reservation, Seat]),
  ],
  controllers: [ReservationController],
  providers: [ReservationService],
})
export class ReservationModule {}
