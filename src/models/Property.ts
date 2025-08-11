import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from 'typeorm';
import { User } from './User';

@Entity()
export class Property {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  address: string;

  @Column('decimal')
  price: number;

  @Column()
  status: string;

  @ManyToOne(() => User, user => user.properties)
  realtor: User;
}