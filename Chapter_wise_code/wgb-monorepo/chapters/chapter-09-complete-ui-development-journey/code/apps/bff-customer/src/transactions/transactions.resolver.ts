import { UseGuards } from '@nestjs/common';
import { Args, Query, Resolver } from '@nestjs/graphql';
import { TransactionsService } from './transactions.service';
import { TransactionSummaryType } from './transaction.model';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { Roles } from '../auth/roles.decorator';
import { RolesGuard } from '../auth/roles.guard';

@Resolver(() => TransactionSummaryType)
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles('customer')
export class TransactionsResolver {
  constructor(private readonly transactionsService: TransactionsService) {}

  @Query(() => TransactionSummaryType)
  transactionSummary(@Args('accountId') accountId: string): Promise<TransactionSummaryType> {
    return this.transactionsService.getSummary(accountId);
  }
}
