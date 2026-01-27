import { Controller, Post, Body } from '@nestjs/common';
import { ReservationService } from './reservation.service';
import { ReservationDTO } from './dto/reservation.dto';

@Controller('/reservation')
export class ReservationController {
  constructor(private readonly reservationService: ReservationService) {}

  @Post()
  async create(@Body() reservDto: ReservationDTO) {
    return await this.reservationService.create(reservDto);
  }
}
