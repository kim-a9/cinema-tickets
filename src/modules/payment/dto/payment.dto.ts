import { IsNotEmpty, IsString, IsUUID } from 'class-validator';
import { Reservation } from 'src/modules/reservation/entities/reservation.entity';

export class PaymentDTO {
  @IsUUID()
  @IsNotEmpty()
  reservation: Reservation;

  @IsString()
  @IsNotEmpty()
  paymentMethod: string;
}
