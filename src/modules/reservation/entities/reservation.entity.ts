import {
  Column,
  CreateDateColumn,
  Entity,
  Generated,
  JoinColumn,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { ReservationStatus } from '../domain/enum/reservation.status';
import { Session } from 'src/modules/session/entities/session.entity';
import { Seat } from 'src/modules/seat/entities/seat.entity';

@Entity()
export class Reservation {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ManyToOne(() => Session, (session) => session)
  @JoinColumn({ name: 'session' })
  session: Session;

  @OneToMany(() => Seat, (seat) => seat.reservationId)
  // @JoinColumn({ name: 'seat' })
  seat: Seat[];

  @Column({
    type: 'enum',
    enum: ReservationStatus,
    default: ReservationStatus.PENDING,
  })
  status: ReservationStatus;

  @CreateDateColumn()
  createdAt: Date;

  @Column({ unique: true })
  @Generated('uuid')
  idempotencyKey: string;
}
