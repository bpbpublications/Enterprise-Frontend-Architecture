import { useEffect, useState } from 'react';
import { Card, TransactionRow } from '@wgb/design-system';
import { useAppDispatch, useAppSelector } from '../../app/hooks';
import { loadAccounts } from '../accounts/accounts.slice';
import { loadTransactions } from './transactions.slice';

const CURRENT_CUSTOMER_ID = 'cus_001';

export function TransactionsPage() {
  const dispatch = useAppDispatch();
  const region = useAppSelector((state) => state.ui.region);
  const accounts = useAppSelector((state) => state.accounts.items);
  const transactionsByAccount = useAppSelector((state) => state.transactions.byAccountId);

  const [selectedAccountId, setSelectedAccountId] = useState<string>('');

  useEffect(() => {
    dispatch(loadAccounts(CURRENT_CUSTOMER_ID));
  }, [dispatch]);

  useEffect(() => {
    if (!selectedAccountId && accounts.length > 0) {
      setSelectedAccountId(accounts[0].id);
    }
  }, [accounts, selectedAccountId]);

  useEffect(() => {
    if (selectedAccountId) {
      dispatch(loadTransactions(selectedAccountId));
    }
  }, [dispatch, selectedAccountId]);

  const transactions = selectedAccountId ? transactionsByAccount[selectedAccountId] ?? [] : [];

  return (
    <div>
      <h1>Transactions</h1>

      <label htmlFor="account-select">Account</label>
      <select
        id="account-select"
        value={selectedAccountId}
        onChange={(event) => setSelectedAccountId(event.target.value)}
      >
        {accounts.map((account) => (
          <option key={account.id} value={account.id}>
            {account.nickname}
          </option>
        ))}
      </select>

      <Card title="All transactions" style={{ marginTop: 16, maxWidth: 560 }}>
        {transactions.length === 0 && <p>No transactions for this account yet.</p>}
        {transactions.map((transaction) => (
          <TransactionRow key={transaction.id} transaction={transaction} region={region} />
        ))}
      </Card>
    </div>
  );
}
