import { Args, Query, Resolver } from '@nestjs/graphql';
import { TransactionsService } from './transactions.service';
import { TransactionSummaryType } from './transaction.model';

@Resolver(() => TransactionSummaryType)
export class TransactionsResolver {
  constructor(private readonly transactionsService: TransactionsService) {}

  @Query(() => TransactionSummaryType)
  transactionSummary(@Args('accountId') accountId: string): Promise<TransactionSummaryType> {
    return this.transactionsService.getSummary(accountId);
  }
}
