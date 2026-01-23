import { Controller, Get, Body, Patch, Param } from '@nestjs/common';
import { SeatService } from './seat.service';
import { UpdateSeatDTO } from './dto/update-seat.dto';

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

  @Patch('/:id')
  async update(@Param('id') id: string, @Body() updateSeatDto: UpdateSeatDTO) {
    return await this.seatService.update(id, updateSeatDto);
  }
}
