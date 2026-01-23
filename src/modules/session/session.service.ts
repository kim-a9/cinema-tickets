import { Injectable } from '@nestjs/common';
import { SessionDTO } from './dto/session.dto';
// import { UpdateSessionDto } from './dto/update-session.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Session } from './entities/session.entity';
import { Repository } from 'typeorm';
import { SeatStatus } from '../seat/domain/enum/seat-status';
import { Seat } from '../seat/entities/seat.entity';

@Injectable()
export class SessionService {
  constructor(
    @InjectRepository(Session)
    private readonly sessionRepo: Repository<Session>,
    @InjectRepository(Seat)
    private readonly seatRepo: Repository<Seat>,
  ) {}

  async create(sessionDto: SessionDTO): Promise<Session> {
    const newSession = this.sessionRepo.create(sessionDto);
    await this.sessionRepo.save(newSession);

    //seed para assentos
    const rows = ['A', 'B', 'C', 'D', 'E'];
    const seatsToCreate: Seat[] = [];

    // gera os objetos de assento
    for (const row of rows) {
      for (let i = 1; i <= 10; i++) {
        const seatNumber = `${row}${i}`; // A1, A2...

        const newSeat = this.seatRepo.create({
          seatNumber: seatNumber,
          status: SeatStatus.AVAILABLE,
          session: newSession, // Vincula o assento à sessão
        });
        seatsToCreate.push(newSeat);
      }
    }
    // Salva todos os assentos
    await this.seatRepo.save(seatsToCreate);
    return newSession;
  }

  async findAll(): Promise<Session[]> {
    return await this.sessionRepo.find();
  }

  findOne(id: number) {
    return `This action returns a #${id} session`;
  }

  // update(id: number, updateSessionDto: UpdateSessionDto) {
  //   return `This action updates a #${id} session`;
  // }

  remove(id: number) {
    return `This action removes a #${id} session`;
  }
}
