import { Module } from '@nestjs/common';
import { SeatService } from './seat.service';
import { SeatController } from './seat.controller';
import { TypeOrmModule } from '@nestjs/typeorm/dist/typeorm.module';
import { Seat } from './entities/seat.entity';
import { Session } from '../session/entities/session.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Seat, Session])],
  controllers: [SeatController],
  providers: [SeatService],
})
export class SeatModule {}
