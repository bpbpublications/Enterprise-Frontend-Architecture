import { Module } from '@nestjs/common';
import { TransactionsController } from './transactions.controller';
import { TransactionsService } from './transactions.service';
import { TransactionsResolver } from './transactions.resolver';
import { TransactionsGateway } from './transactions.gateway';

@Module({
  controllers: [TransactionsController],
  providers: [TransactionsService, TransactionsResolver, TransactionsGateway],
})
export class TransactionsModule {}
