
import { Entity, Column, PrimaryGeneratedColumn, ManyToOne, OneToMany } from 'typeorm';
import { Subscriptions } from './Subscriptions.schema';
import { UsageRecords } from './UsageRecords.schema';

@Entity()
export class Users {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  // @ManyToOne(type => Subscriptions, subscription => subscription.userId)
  // user: Subscriptions;

  // @OneToMany(type => UsageRecords, usage => usage.userId)
  // records: UsageRecords[];

}
