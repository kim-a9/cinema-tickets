import { IsEnum, IsString } from 'class-validator';
import { ReservationStatus } from '../domain/enum/reservation.status';

export class ReservationDTO {
  @IsString()
  id: string;

  @IsString()
  session: string;

  @IsString()
  seat: string;

  @IsEnum(ReservationStatus)
  status: ReservationStatus;

  @IsString()
  createdAt: Date;

  @IsString()
  idempotencyKey: string;
}
