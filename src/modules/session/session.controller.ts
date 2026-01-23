import {
  Controller,
  Get,
  Post,
  Body,
  // Patch,
  Param,
  Patch,
} from '@nestjs/common';
import { SessionService } from './session.service';
// import { UpdateSessionDto } from './dto/update-session.dto';
import { SessionDTO } from './dto/session.dto';
import { UpdateSessionDTO } from './dto/update-session.dto';

@Controller('/session')
export class SessionController {
  constructor(private readonly sessionService: SessionService) {}

  @Post()
  async create(@Body() sessionDto: SessionDTO) {
    return await this.sessionService.create(sessionDto);
  }

  @Get()
  async findAll() {
    return await this.sessionService.findAll();
  }

  @Get('/:id')
  async findOne(@Param('id') id: string) {
    return await this.sessionService.findOne(id);
  }

  @Patch('/:id')
  async update(
    @Param('id') id: string,
    @Body() updateSessionDto: UpdateSessionDTO,
  ) {
    return await this.sessionService.update(id, updateSessionDto);
  }

  // @Delete('/:id')
  // async remove(@Param('id') id: string) {
  //   return await this.sessionService.remove(id);
  // }
}
