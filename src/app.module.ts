import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { SessionModule } from './modules/session/session.module';
import { SessionController } from './modules/session/session.controller';
import { SeatService } from './modules/seat/seat.service';
import { SessionService } from './modules/session/session.service';
import { SeatController } from './modules/seat/seat.controller';
import { SeatModule } from './modules/seat/seat.module';
import { Session } from './modules/session/entities/session.entity';
import { Seat } from './modules/seat/entities/seat.entity';
import { ReservationModule } from './modules/reservation/reservation.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    TypeOrmModule.forFeature([Session, Seat]),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        type: 'postgres',
        host: config.get<string>('DB_HOST'),
        port: config.get<number>('DB_PORT'),
        username: config.get<string>('DB_USERNAME'),
        password: config.get<string>('DB_PASSWORD'),
        autoLoadEntities: true,
        synchronize: true,
        dropSchema: true,
        logging: config.get<string>('NODE_ENV') === 'development',
      }),
    }),
    SessionModule,
    SeatModule,
    ReservationModule,
  ],
  controllers: [AppController, SessionController, SeatController],
  providers: [AppService, SessionService, SeatService],
})
export class AppModule {}
