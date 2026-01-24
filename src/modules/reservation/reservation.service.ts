import { Injectable } from '@nestjs/common';
import { ReservationDTO } from './dto/create-reservation.dto';
// import { UpdateReservationDto } from './dto/update-reservation.dto';
import { Reservation } from './entities/reservation.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Seat } from '../seat/entities/seat.entity';

@Injectable()
export class ReservationService {
  constructor(
    @InjectRepository(Reservation) private reservRepo: Repository<Reservation>,
    @InjectRepository(Seat) private seatRepo: Repository<Seat>,
  ) {}

  async create(createReservationDto: ReservationDTO): Promise<Reservation> {
    const newReservation = await this.reservRepo.save(createReservationDto);
    return newReservation;
  }

  async findAll() {
    return await this.reservRepo.find();
  }

  findOne(id: number) {
    return `This action returns a #${id} reservation`;
  }

  update(id: number, updateReservationDto: UpdateReservationDto) {
    return `This action updates a #${id} reservation`;
  }

  remove(id: number) {
    return `This action removes a #${id} reservation`;
  }
}
