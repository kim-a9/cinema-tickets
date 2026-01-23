import { PartialType } from '@nestjs/mapped-types';
import { SeatDTO } from './seat.dto';
import { SeatStatus } from '../domain/enum/seat-status';
import { IsEnum, IsOptional, IsString } from 'class-validator';
import { Session } from 'src/modules/session/entities/session.entity';

export class UpdateSeatDTO extends PartialType(SeatDTO) {
  @IsOptional()
  @IsString()
  seatNumber?: string;

  @IsOptional()
  @IsEnum(SeatStatus)
  status?: SeatStatus;

  @IsOptional()
  @IsString()
  session: Session['id'];

  @IsOptional()
  version: number;

  @IsString()
  reservationId: string;
}
