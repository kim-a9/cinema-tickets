import { PartialType } from '@nestjs/mapped-types';
import { SeatDTO } from './seat.dto';

export class UpdateSeatDto extends PartialType(SeatDTO) {}