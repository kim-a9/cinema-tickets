import {
  Controller,
  Get,
  Post,
  Body,
  // Patch,
  Param,
  Delete,
} from '@nestjs/common';
import { SessionService } from './session.service';
// import { UpdateSessionDto } from './dto/update-session.dto';
import { SessionDTO } from './dto/session.dto';
import { Session } from './entities/session.entity';

@Controller('/session')
export class SessionController {
  constructor(private readonly sessionService: SessionService) {}

  @Post()
  async create(@Body() sessionDto: SessionDTO): Promise<Session> {
    return this.sessionService.create(sessionDto);
  }

  @Get()
  async findAll() {
    return await this.sessionService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.sessionService.findOne(+id);
  }

  // @Patch(':id')
  // update(@Param('id') id: string, @Body() updateSessionDto: UpdateSessionDto) {
  //   return this.sessionService.update(+id, updateSessionDto);
  // }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.sessionService.remove(+id);
  }
}
