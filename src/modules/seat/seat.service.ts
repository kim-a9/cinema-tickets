import { Injectable, NotFoundException } from '@nestjs/common';
import { SeatDTO } from './dto/seat.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Seat } from './entities/seat.entity';
import { Repository } from 'typeorm';
import { Session } from '../session/entities/session.entity';
import { SeatStatus } from './domain/enum/seat-status';
// import { UpdateSeatDto } from './dto/update-seat.dto';

@Injectable()
export class SeatService {
  constructor(
    @InjectRepository(Seat)
    private readonly seatRepo: Repository<Seat>,
    @InjectRepository(Session)
    private readonly sessionRepo: Repository<Session>,
  ) {}

  async create(seatDto: SeatDTO): Promise<Seat> {
    const session = await this.sessionRepo.exists({
      where: { id: seatDto.session },
    });

    if (!session) {
      throw new NotFoundException(`Session with ID not found`);
    }

    const seat = this.seatRepo.create({
      ...seatDto,
      status: SeatStatus.AVAILABLE,
      session: { id: seatDto.session },
    });

    await this.seatRepo.save(seat);
    return seat;
  }

  // findAll() {
  //   return `This action returns all seat`;
  // }

  // findOne(id: number) {
  //   return `This action returns a #${id} seat`;
  // }

  // update(id: number, updateSeatDto: UpdateSeatDto) {
  //   return `This action updates a #${id} seat`;
  // }

  // remove(id: number) {
  //   return `This action removes a #${id} seat`;
  // }
}
