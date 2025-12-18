import {
  Body,
  Controller,
  Get,
  Param,
  ParseIntPipe,
  Post,
} from '@nestjs/common';
import { UsersService } from './users.service';
import { CreateUserRecordDto } from './dtos/createUserRecordDto';
import { retry } from 'rxjs';

@Controller('users')
export class UsersController {
  constructor(private usersService: UsersService) {}

  @Post('usage')
  async createUsage(
    @Body() body: { userId: number; action: string; usedUnits: number },
  ) {
    return await this.usersService.createUsage(
      body.userId,
      body.action,
      body.usedUnits,
    );
  }

  @Get(':id/current-usage')
  async getCurrentUsage(@Param('id', ParseIntPipe) id: number) {
    return this.usersService.getUsageDetails(id);
  }

  @Get(':id/current-usage')
  async getBillingSummary(@Param('id', ParseIntPipe) id: number) {
    return this.usersService.getBillingSummary(id);
  }
}
