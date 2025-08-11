import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from 'typeorm';
import { User } from './User';

@Entity()
export class IDXSetting {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  api_key: string;

  @Column('json')
  preferences: object;

  @ManyToOne(() => User, user => user.idxSettings)
  user: User;
}