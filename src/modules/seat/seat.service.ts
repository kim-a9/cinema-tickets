import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Seat } from './entities/seat.entity';
import { Repository } from 'typeorm';
import { Session } from '../session/entities/session.entity';
import { UpdateSeatDTO } from './dto/update-seat.dto';

@Injectable()
export class SeatService {
  constructor(
    @InjectRepository(Seat)
    private readonly seatRepo: Repository<Seat>,
    @InjectRepository(Session)
    private readonly sessionRepo: Repository<Session>,
  ) {}

  async findAll(): Promise<Seat[]> {
    return await this.seatRepo.find({ relations: ['session'] });
  }

  async findOne(id: string): Promise<Seat | null> {
    const seat = await this.seatRepo.findOne({
      where: { id },
      relations: ['session'],
    });

    if (!seat) {
      throw new NotFoundException(`Assento não encontrado`);
    }
    return seat;
  }

  async update(id: string, updateSeatDto: UpdateSeatDTO): Promise<Seat> {
    const seat = await this.seatRepo.preload({
      id: id,
      ...updateSeatDto,
      session: { id: updateSeatDto.session },
    });

    if (!seat) throw new NotFoundException(`Assento ${id} não encontrado`);

    return await this.seatRepo.save(seat);
  }
}
