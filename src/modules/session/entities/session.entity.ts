import { Seat } from 'src/modules/seat/entities/seat.entity';
import {
  Column,
  Entity,
  OneToMany,
  PrimaryGeneratedColumn,
  Unique,
} from 'typeorm';

@Entity()
export class Session {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  @Unique(['room'])
  room: number;

  @Column()
  movie: string;

  // @OneToMany(() => Seat, (seat) => seat.session)
  // seat: Seat[];

  @Column('decimal', { precision: 10, scale: 2 })
  price: number;

  @Column('timestamp')
  dateAndTime: Date;
}
