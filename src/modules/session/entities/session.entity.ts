import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity()
export class Session {
  @PrimaryGeneratedColumn('uuid')
  id: number;
  @Column()
  room: number;
  @Column()
  movie: string;
  @Column()
  disponibleChair: number;
  @Column()
  dateAndTime: string;
}
