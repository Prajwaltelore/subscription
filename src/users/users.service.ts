import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Users } from 'src/schemas/Users.schema';
import { Repository } from 'typeorm';
import { CreateUserRecordDto } from './dtos/createUserRecordDto';
import { Subscriptions } from 'src/schemas/Subscriptions.schema';
import { UsageRecords } from 'src/schemas/UsageRecords.schema';
import { start } from 'repl';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(Users)
    private usersRepository: Repository<Users>,
    @InjectRepository(Subscriptions)
    private subscriptionRepository: Repository<Subscriptions>,
    @InjectRepository(UsageRecords)
    private usageRepository: Repository<UsageRecords>,
  ) {}

  private async getCurrentMonthUsage(userId: number) {
    const now = new Date();
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
    const endOfMonth = new Date(
      now.getFullYear(),
      now.getMonth() + 1,
      0,
      23,
      59,
      59,
    );

    const result = await this.usageRepository
      .createQueryBuilder('usage')
      .select('SUM(usage.usedUnits)', 'total')
      .where('usage.userId = :userId', { userId })
      .andWhere('usage.createdAt BETWEEN :start AND :end', {
        start: startOfMonth,
        end: endOfMonth,
      })
      .getRawOne();

    return parseInt(result.total);
  }

  async createUsage(userId: number, action: string, usedUnits: number) {
    const result = await this.usageRepository.save({
      userId,
      action,
      usedUnits,
    });

    if (result) {
      return {
        status: true,
        message: 'User usage entry is recorded',
        data: result,
      };
    } else {
      return {
        status: false,
        message: 'User usage entry is not recorded',
        data: null,
      };
    }
  }

  async getUsageDetails(userId: number) {
    const subscription = await this.subscriptionRepository.findOne({
      where: { userId: userId, isActive: true },
      relations: ['plan'],
    });
    if (!subscription) {
      return {
        status: false,
        message: 'Active plan not found',
      };
    }

    const totalUsed = await this.getCurrentMonthUsage(userId);
    if (totalUsed) {
      return {
        status: true,
        message: 'Usage Details fetched succesfully',
        data: {
          totalUsed,
          remainingUnits: Math.max(
            0,
            subscription.plan.monthlyQuota - totalUsed,
          ),
          activePlan: subscription.plan,
        },
      };
    } else {
      return {
        status: false,
        message: 'Usage Details not fetched',
        data: null,
      };
    }
  }

  async getBillingSummary(userId: number) {
    const subscription = await this.subscriptionRepository.findOne({
      where: { userId: userId, isActive: true },
      relations: ['plan'],
    });
    if (!subscription) {
      return {
        status: false,
        message: 'Active plan not found',
      };
    }

    const totalUsage = await this.getCurrentMonthUsage(userId);
    const quota = subscription.plan.monthlyQuota;

    const extraUnits = totalUsage > quota ? totalUsage - quota : 0;
    const rawExtraCharges = extraUnits * subscription.plan.extraChargePerUnit;

    if (totalUsage && quota) {
      return {
        status: true,
        message: 'Billing Summary fetched succesfully',
        data: {
          totalUsage,
          planQuota: quota,
          extraUnits,
          extraCharges: parseFloat(rawExtraCharges.toFixed(2)),
          activePlan: subscription.plan,
        },
      };
    } else {
      return {
        status: false,
        message: 'Billing Summary not fetched',
        data: null,
      };
    }
  }
}
