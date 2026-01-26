import { IsDate, IsNumber, IsString } from 'class-validator';
import { Reservation } from 'src/modules/reservation/entities/reservation.entity';

export class PaymentDTO {
  @IsString()
  id: string;

  @IsString()
  reservation: Reservation;

  @IsNumber()
  price: number;

  @IsString()
  paymentMethod: string;

  @IsDate()
  createdAt: Date;

  @IsString()
  transactionId: string;
}
