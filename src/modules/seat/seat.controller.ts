import { Controller, Get, Body, Param } from '@nestjs/common';
import { SeatService } from './seat.service';

@Controller('/seat')
export class SeatController {
  constructor(private readonly seatService: SeatService) {}

  // seat é criado automaticamente com a session

  @Get()
  async findAll() {
    return await this.seatService.findAll();
  }

  @Get('/:id')
  async findOne(@Param('id') id: string) {
    return await this.seatService.findOne(id);
  }
}
