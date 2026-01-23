import { IsNumber, IsString } from 'class-validator';
import { Seat } from 'src/modules/seat/entities/seat.entity';

export class SessionDTO {
  @IsNumber()
  room?: number;

  @IsString()
  movie?: string;

  @IsString()
  seat?: Seat[];

  @IsNumber({ maxDecimalPlaces: 2 })
  price?: number;

  @IsString()
  dateAndTime?: Date;
}
