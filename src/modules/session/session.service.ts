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

  async create(sessionDto: SessionDTO): Promise<Session> {
    const newSession = this.sessionRepo.create(sessionDto);
    await this.sessionRepo.save(newSession);
    return newSession;
    // implementar seed para criar automaticamete os assentos 
    // assim que a sessão for criada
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
