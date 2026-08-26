import { Controller, Get, Param } from '@nestjs/common';
import { TransactionsService } from './transactions.service';

@Controller()
export class TransactionsController {
  constructor(private readonly transactionsService: TransactionsService) {}

  @Get('accounts/:accountId/transactions')
  findByAccount(@Param('accountId') accountId: string) {
    return this.transactionsService.findByAccountId(accountId);
  }
}
