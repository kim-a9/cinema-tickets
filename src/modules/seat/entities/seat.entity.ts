import { Session } from 'src/modules/session/entities/session.entity';
import {
  Column,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
  VersionColumn,
} from 'typeorm';
import { SeatStatus } from '../domain/enum/seat-status';

@Entity()
@Index(['sessionId', 'seatNumber'], { unique: true })
export class Seat {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  seatNumber: string;

  @Column({
    type: 'enum',
    enum: SeatStatus,
    default: SeatStatus.AVAILABLE,
  })
  status: SeatStatus;

  @ManyToOne(() => Session, (session) => session.seat)
  @JoinColumn({ name: 'sessionId' })
  session: Session;

  @VersionColumn() // Optimistic Locking para evitar double-booking
  version: number;

  @Column({ nullable: true })
  reservationId: string;
}
