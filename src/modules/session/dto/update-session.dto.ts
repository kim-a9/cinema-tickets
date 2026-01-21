import { PartialType } from '@nestjs/mapped-types';
import { CreateSessionDto } from './create-session.dto';

// eslint-disable-next-line @typescript-eslint/no-unsafe-call
export class UpdateSessionDto extends PartialType(CreateSessionDto) {}
