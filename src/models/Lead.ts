import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from 'typeorm';
import { Property } from './Property';
import { User } from './User';

@Entity()
export class Lead {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column()
  contact_info: string;

  @Column()
  status: string;

  @ManyToOne(() => Property, property => property.leads)
  property: Property;

  @ManyToOne(() => User, user => user.leads)
  user: User;
}