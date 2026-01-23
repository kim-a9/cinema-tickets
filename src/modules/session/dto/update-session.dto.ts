import { PartialType } from '@nestjs/mapped-types';
import { SessionDTO } from './session.dto';
import { IsNumber, IsOptional, IsString } from 'class-validator';
import { Seat } from 'src/modules/seat/entities/seat.entity';

export class UpdateSessionDTO extends PartialType(SessionDTO) {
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
