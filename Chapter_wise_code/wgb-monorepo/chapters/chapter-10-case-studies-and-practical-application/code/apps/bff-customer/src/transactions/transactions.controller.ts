import { Controller, Get, Param, UseGuards } from '@nestjs/common';
import { TransactionsService } from './transactions.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { Roles } from '../auth/roles.decorator';
import { RolesGuard } from '../auth/roles.guard';

@Controller()
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles('customer')
export class TransactionsController {
  constructor(private readonly transactionsService: TransactionsService) {}

  @Get('accounts/:accountId/transactions')
  findByAccount(@Param('accountId') accountId: string) {
    return this.transactionsService.findByAccountId(accountId);
  }
}
