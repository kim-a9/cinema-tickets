import { IsNotEmpty, IsString, IsUUID } from 'class-validator';

export class PaymentDTO {
  @IsUUID()
  @IsNotEmpty()
  reservationId: string;

  @IsString()
  @IsNotEmpty()
  paymentMethod: string;
}
