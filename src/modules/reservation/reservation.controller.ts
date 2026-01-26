import {
  Controller,
  // Get,
  Post,
  Body,
  // Patch,
  // Param,
  // Delete,
} from '@nestjs/common';
import { ReservationService } from './reservation.service';
import { ReservationDTO } from './dto/reservation.dto';
// import { UpdateReservationDto } from './dto/update-reservation.dto';

@Controller('/reservation')
export class ReservationController {
  constructor(private readonly reservationService: ReservationService) {}

  @Post()
  async create(@Body() reservDto: ReservationDTO) {
    return await this.reservationService.create(reservDto);
  }

  // @Get()
  // async findAll() {
  //   return await this.reservationService.findAll();
  // }

  // @Get('/:id')
  // async findOne(@Param('id') id: string) {
  //   return await this.reservationService.findOne(id);
  // }

  // @Patch('/:id')
  // async update(@Param('id') id: string, @Body() updateReservationDto: UpdateReservationDto) {
  //   return await this.reservationService.update(id, updateReservationDto);
  // }

  // @Delete('/:id')
  // async remove(@Param('id') id: string) {
  //   return await this.reservationService.remove(id);
  // }
}
