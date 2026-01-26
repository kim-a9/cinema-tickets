import { Reservation } from 'src/modules/reservation/entities/reservation.entity';
import { Session } from 'src/modules/session/entities/session.entity';
import {
  Column,
  CreateDateColumn,
  Entity,
  OneToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';

@Entity()
export class Sale {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @OneToOne(() => Reservation)
  reservation: Reservation;

  @OneToOne(() => Session)
  @Column('decimal', { precision: 10, scale: 2 })
  price: number;

  @Column()
  paymentMethod: string;

  @CreateDateColumn()
  createdAt: Date;

  @Column({ unique: true })
  transactionId: string;
}
