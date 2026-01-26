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
import { Reservation } from 'src/modules/reservation/entities/reservation.entity';

@Entity()
@Index(['session', 'seatNumber'], { unique: true })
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
  @JoinColumn({ name: 'session' })
  session: Session;

  @VersionColumn() // Optimistic Locking para evitar double-booking
  version: number;

  @ManyToOne(() => Reservation, (reservation) => reservation.seat)
  @JoinColumn({ name: 'reservation' })
  reservationId: string;
}
