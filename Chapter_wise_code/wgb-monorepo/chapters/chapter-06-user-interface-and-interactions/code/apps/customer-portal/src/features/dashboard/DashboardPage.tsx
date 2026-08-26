import { useEffect } from 'react';
import { Card, TransactionRow } from '@wgb/design-system';
import { formatCurrency } from '@wgb/utilities';
import { useAppDispatch, useAppSelector } from '../../app/hooks';
import { loadAccounts } from '../accounts/accounts.slice';
import { loadTransactions } from '../transactions/transactions.slice';
import './DashboardPage.css';

/**
 * There is no logged-in user yet - Chapter 8 introduces the session that
 * would normally supply this id. A module-level constant, clearly labeled,
 * beats silently pretending auth exists.
 */
const CURRENT_CUSTOMER_ID = 'cus_001';

export function DashboardPage() {
  const dispatch = useAppDispatch();
  const region = useAppSelector((state) => state.ui.region);
  const accounts = useAppSelector((state) => state.accounts.items);
  const accountsStatus = useAppSelector((state) => state.accounts.status);
  const transactionsByAccount = useAppSelector((state) => state.transactions.byAccountId);

  useEffect(() => {
    dispatch(loadAccounts(CURRENT_CUSTOMER_ID));
  }, [dispatch]);

  // Once accounts load, pull recent transactions for the first one - a real
  // dashboard would aggregate across accounts, but one account's feed is
  // enough to prove the mock-data → Redux → design-system pipeline works.
  const primaryAccount = accounts[0];
  useEffect(() => {
    if (primaryAccount) {
      dispatch(loadTransactions(primaryAccount.id));
    }
  }, [dispatch, primaryAccount]);

  const recentTransactions = primaryAccount ? transactionsByAccount[primaryAccount.id] ?? [] : [];

  return (
    <div>
      <h1>Welcome back</h1>

      {accountsStatus === 'loading' && <p>Loading accounts…</p>}
      {accountsStatus === 'failed' && <p role="alert">Couldn&apos;t load accounts.</p>}

      <div className="wgb-dashboard-grid">
        {accounts.map((account) => (
          <Card key={account.id} title={account.nickname}>
            <p className="wgb-dashboard-grid__balance">
              {formatCurrency(account.balanceInMinorUnits, region)}
            </p>
            <p className="wgb-dashboard-grid__type">{account.type.replace('-', ' ')}</p>
          </Card>
        ))}
      </div>

      <Card title="Recent activity" className="wgb-dashboard-activity">
        {recentTransactions.length === 0 && <p>No recent transactions.</p>}
        {recentTransactions.slice(0, 5).map((transaction) => (
          <TransactionRow key={transaction.id} transaction={transaction} region={region} />
        ))}
      </Card>
    </div>
  );
}
