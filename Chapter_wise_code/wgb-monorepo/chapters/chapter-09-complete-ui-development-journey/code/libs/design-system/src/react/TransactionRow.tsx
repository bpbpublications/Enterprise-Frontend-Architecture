import { formatRelativeTime, formatTransactionAmount, type WgbRegion } from '@wgb/utilities';
import './TransactionRow.css';

export interface TransactionRowData {
  id: string;
  merchantOrCounterparty: string;
  amountInMinorUnits: number;
  type: 'debit' | 'credit';
  postedAt: string;
  status: 'posted' | 'pending' | 'failed';
}

export interface TransactionRowProps {
  transaction: TransactionRowData;
  region?: WgbRegion;
}

const STATUS_LABEL: Record<TransactionRowData['status'], string> = {
  posted: 'Posted',
  pending: 'Pending',
  failed: 'Failed',
};

/**
 * A single row in the transaction feed. This is the component the Chapter 7
 * WebSocket hook (`useTransactionFeed`) and the Chapter 7 GraphQL summary
 * panel both render into - one presentation component, two different data
 * sources, exactly the separation of concerns Chapter 1 argues for.
 */
export function TransactionRow({ transaction, region = 'us' }: TransactionRowProps) {
  const isNegative = transaction.type === 'debit';

  return (
    <div className="wgb-transaction-row" data-status={transaction.status}>
      <div className="wgb-transaction-row__details">
        <span className="wgb-transaction-row__counterparty">
          {transaction.merchantOrCounterparty}
        </span>
        <span className="wgb-transaction-row__meta">
          {STATUS_LABEL[transaction.status]} · {formatRelativeTime(transaction.postedAt)}
        </span>
      </div>
      <span
        className={
          isNegative
            ? 'wgb-transaction-row__amount wgb-transaction-row__amount--debit'
            : 'wgb-transaction-row__amount wgb-transaction-row__amount--credit'
        }
      >
        {formatTransactionAmount(transaction.amountInMinorUnits, transaction.type, region)}
      </span>
    </div>
  );
}
