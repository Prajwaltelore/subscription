import { Entity, Column, PrimaryGeneratedColumn, ManyToOne, OneToMany, Timestamp, CreateDateColumn } from 'typeorm';
import { Users } from './Users.schema';

@Entity()
export class UsageRecords {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  userId: number;
  
  @Column()
  action: string;

  @Column()
  usedUnits: number;

  @CreateDateColumn()
  createdAt: Date;
}
