import { IsNumber, IsOptional, IsString } from 'class-validator';
import { Seat } from 'src/modules/seat/entities/seat.entity';

export class SessionDTO {
  @IsNumber()
  room?: number;

  @IsString()
  movie?: string;

  @IsOptional()
  seat?: Seat[];

  @IsNumber({ maxDecimalPlaces: 2 })
  price?: number;

  @IsString()
  dateAndTime?: Date;
}
