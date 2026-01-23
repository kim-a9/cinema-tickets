import { Module } from '@nestjs/common';
import { SessionService } from './session.service';
import { SessionController } from './session.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Session } from './entities/session.entity';
import { Seat } from '../seat/entities/seat.entity';
import { SeatController } from '../seat/seat.controller';
import { SeatService } from '../seat/seat.service';

@Module({
  imports: [TypeOrmModule.forFeature([Session, Seat])],
  controllers: [SessionController, SeatController],
  providers: [SessionService, SeatService],
})
export class SessionModule {}
