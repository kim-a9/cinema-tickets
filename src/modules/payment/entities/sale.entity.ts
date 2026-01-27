import { Reservation } from 'src/modules/reservation/entities/reservation.entity';
import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  OneToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';

@Entity()
export class Sale {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @OneToOne(() => Reservation)
  @JoinColumn()
  reservation: Reservation;

  @Column('decimal', { precision: 10, scale: 2 })
  price: number;

  @Column()
  paymentMethod: string;

  @CreateDateColumn()
  createdAt: Date;

  @Column({ unique: true })
  transactionId: string;
}
