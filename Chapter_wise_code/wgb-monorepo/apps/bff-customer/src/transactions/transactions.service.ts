import { Injectable } from '@nestjs/common';
import { prisma } from '@wgb/data-access';
import type { TransactionSummaryType } from './transaction.model';

@Injectable()
export class TransactionsService {
  findByAccountId(accountId: string) {
    return prisma.transaction.findMany({
      where: { accountId },
      orderBy: { postedAt: 'desc' },
    });
  }

  async getSummary(accountId: string, recentLimit = 5): Promise<TransactionSummaryType> {
    const transactions = await this.findByAccountId(accountId);

    const totals = transactions.reduce(
      (acc, txn) => {
        if (txn.type === 'credit') acc.credits += txn.amountInMinorUnits;
        else acc.debits += Math.abs(txn.amountInMinorUnits);
        return acc;
      },
      { credits: 0, debits: 0 },
    );

    return {
      accountId,
      totalCreditsInMinorUnits: totals.credits,
      totalDebitsInMinorUnits: totals.debits,
      netChangeInMinorUnits: totals.credits - totals.debits,
      recentTransactions: transactions.slice(0, recentLimit),
    };
  }
}
