import { IsNumber, IsString } from 'class-validator';

export class SessionDTO {
  @IsNumber()
  room?: number;

  @IsString()
  movie?: string;

  @IsNumber()
  seat?: number;

  @IsNumber({ maxDecimalPlaces: 2 })
  price?: number;

  @IsString()
  dateAndTime?: Date;
}
