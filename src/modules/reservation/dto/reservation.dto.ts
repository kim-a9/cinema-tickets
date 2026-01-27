import { IsArray, IsEnum, IsString, IsUUID } from 'class-validator';
import { ReservationStatus } from '../domain/enum/reservation.status';
import { Session } from 'src/modules/session/entities/session.entity';

export class ReservationDTO {
  @IsString()
  session: Session;

  @IsArray()
  @IsUUID('4', { each: true })
  seat: string;

  @IsEnum(ReservationStatus)
  status: ReservationStatus;
}
