import { Session } from 'src/modules/session/entities/session.entity';
import { SeatStatus } from '../domain/enum/seat-status';
import { IsOptional, IsString } from 'class-validator';

export class SeatDTO {
  @IsString()
  seatNumber: string;

  @IsString()
  status: SeatStatus;

  @IsString()
  session: Session['id'];

  @IsOptional()
  version: number;

  @IsString()
  reservationId: string;
}
