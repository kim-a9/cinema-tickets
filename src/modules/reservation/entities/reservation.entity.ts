import {
  Column,
  CreateDateColumn,
  Entity,
  ManyToMany,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { ReservationStatus } from '../domain/enum/reservation.status';
import { Session } from 'src/modules/session/entities/session.entity';
import { Seat } from 'src/modules/seat/entities/seat.entity';

@Entity()
export class Reservation {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ManyToMany(() => Session)
  session: string;

  @ManyToMany(() => Seat)
  seat: string;

  @Column({
    type: 'enum',
    enum: ReservationStatus,
    default: ReservationStatus.PENDING,
  })
  status: ReservationStatus;

  @CreateDateColumn()
  createdAt: Date;

  @Column({ nullable: true })
  idempotencyKey: string;
}
