
import { Entity, Column, PrimaryGeneratedColumn, ManyToOne } from 'typeorm';
import { Subscriptions } from './Subscriptions.schema';

@Entity()
export class Plans {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column()
  monthlyQuota: number;

  @Column({type: 'decimal', precision: 10, scale: 2})
  extraChargePerUnit: number;

  // @ManyToOne(type => Subscriptions, subscription => subscription.planId)
  // plan: Subscriptions;
}
