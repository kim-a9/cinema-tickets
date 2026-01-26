import { IsArray, IsEnum, IsString, IsUUID } from 'class-validator';
import { ReservationStatus } from '../domain/enum/reservation.status';

export class ReservationDTO {
  // @IsUUID()
  // id: string;

  @IsString()
  session: string;

  @IsArray()
  @IsUUID('4', { each: true })
  seat: string;

  @IsEnum(ReservationStatus)
  status: ReservationStatus;

  // @IsString()
  // createdAt: Date;

  // @IsString()
  // idempotencyKey: string;
}
