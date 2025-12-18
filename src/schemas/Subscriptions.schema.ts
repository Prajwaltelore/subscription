import { Entity, Column, PrimaryGeneratedColumn, ManyToOne, OneToMany } from 'typeorm';
import { Users } from './Users.schema';
import { Plans } from './Plans.schema';

@Entity()
export class Subscriptions {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  userId: number;

  @Column()
  planId: number;

  @Column({type: 'date'})
  startDate: Date;

  @Column({default: true})
  isActive: boolean;

  @ManyToOne(() => Users)
  user: Users;

  @ManyToOne(() => Plans)
  plan: Plans;
}
