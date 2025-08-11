import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from 'typeorm';
import { User } from './User';

@Entity()
export class Demo {
  @PrimaryGeneratedColumn()
  id: number;

  @Column('timestamp')
  demo_date: Date;

  @Column()
  status: string;

  @ManyToOne(() => User, user => user.demos)
  user: User;
}