import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Users } from './schemas/Users.schema';
import { Plans } from './schemas/Plans.schema';
import { Subscriptions } from './schemas/Subscriptions.schema';
import { UsageRecords } from './schemas/UsageRecords.schema';
import { UsersModule } from './users/users.module';

@Module({
  imports: [
     TypeOrmModule.forRoot({
      type: 'mysql',
      host: 'localhost',
      port: 3306,
      username: 'root',
      password: 'root',
      database: 'subscription_usage',
      entities: [Users,Plans,Subscriptions,UsageRecords],
      synchronize: true,
    }),
     UsersModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
