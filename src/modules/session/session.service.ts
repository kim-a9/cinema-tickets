import { Injectable } from '@nestjs/common';
import { SessionDTO } from './dto/session.dto';
// import { UpdateSessionDto } from './dto/update-session.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Session } from './entities/session.entity';
import { Repository } from 'typeorm';

@Injectable()
export class SessionService {
  constructor(
    @InjectRepository(Session)
    private readonly sessionRepo: Repository<Session>,
  ) {}

  async create(sessionDto: SessionDTO) {
    if (await this.sessionRepo.findOneBy({ room: sessionDto.room })) {
      throw new Error('Session in this room already exists');
    }
    const newSession = this.sessionRepo.create(sessionDto);
    await this.sessionRepo.save(sessionDto);
    return newSession;
    // return 'This action adds a new session';
  }

  findAll() {
    return `This action returns all session`;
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
