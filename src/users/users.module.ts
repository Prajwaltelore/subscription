import { Module } from '@nestjs/common';
import { UsersController } from './users.controller';
import { UsersService } from './users.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Users } from 'src/schemas/Users.schema';
import { Subscriptions } from 'src/schemas/Subscriptions.schema';
import { UsageRecords } from 'src/schemas/UsageRecords.schema';

@Module({
  imports: [
     TypeOrmModule.forFeature([Users,Subscriptions,UsageRecords])
  ],
  controllers: [UsersController],
  providers: [UsersService]
})
export class UsersModule {}
