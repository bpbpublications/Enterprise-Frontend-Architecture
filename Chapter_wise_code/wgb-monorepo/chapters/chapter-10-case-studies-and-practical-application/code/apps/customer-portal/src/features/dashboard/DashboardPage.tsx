import { useEffect } from 'react';
import { Card, TransactionRow } from '@wgb/design-system';
import { formatCurrency } from '@wgb/utilities';
import { useAuth } from '@wgb/auth-react';
import { useFeatureFlag } from '@wgb/feature-flags/react';
import { useAppDispatch, useAppSelector } from '../../app/hooks';
import { loadAccounts } from '../accounts/accounts.slice';
import { AccountNicknameEditor } from '../accounts/AccountNicknameEditor';
import { loadTransactions } from '../transactions/transactions.slice';
import { useTransactionFeed } from '../transactions/use-transaction-feed';
import { LegacyRedirectLink } from '../legacy/LegacyRedirectLink';
import './DashboardPage.css';

const USE_MOCKS = import.meta.env['VITE_USE_MOCKS'] !== 'false';
/** Only used in mock mode, where there is no real session to read an id from. */
const MOCK_CUSTOMER_ID = 'cus_001';

export function DashboardPage() {
  const dispatch = useAppDispatch();
  const { session } = useAuth();
  const region = useAppSelector((state) => state.ui.region);
  const accounts = useAppSelector((state) => state.accounts.items);
  const accountsStatus = useAppSelector((state) => state.accounts.status);
  const transactionsByAccount = useAppSelector((state) => state.transactions.byAccountId);

  // Chapter 8 retires the hardcoded customer id everywhere in this app:
  // once authenticated, both the id and the token come from the session.
  const customerId = session?.user.id ?? MOCK_CUSTOMER_ID;
  const accessToken = session?.accessToken;

  // Chapter 10: the live feed is also behind a rollout flag - see
  // libs/feature-flags/src/registry.ts. In production it defaults to off
  // (a gradual rollout in progress); dev/staging default to on so the
  // feature stays easy to develop and demo against.
  const isLiveFeedRolloutEnabled = useFeatureFlag('liveTransactionFeedRollout');

  // The live WebSocket feed only has a server to talk to once bff-customer
  // is running (Chapter 7) - in mock mode there is nothing at ws://.../tx-stream,
  // so the hook is simply not enabled rather than failing to connect. The
  // flag is a second, independent gate on top of that - both must be true.
  const liveTransactions = useTransactionFeed(!USE_MOCKS && isLiveFeedRolloutEnabled);

  useEffect(() => {
    dispatch(loadAccounts({ customerId, accessToken }));
  }, [dispatch, customerId, accessToken]);

  // Once accounts load, pull recent transactions for the first one - a real
  // dashboard would aggregate across accounts, but one account's feed is
  // enough to prove the mock-data → Redux → design-system pipeline works.
  const primaryAccount = accounts[0];
  useEffect(() => {
    if (primaryAccount) {
      dispatch(loadTransactions({ accountId: primaryAccount.id, accessToken }));
    }
  }, [dispatch, primaryAccount, accessToken]);

  const recentTransactions = primaryAccount ? transactionsByAccount[primaryAccount.id] ?? [] : [];

  return (
    <div>
      <h1>Welcome back{session ? `, ${session.user.displayName}` : ''}</h1>

      {accountsStatus === 'loading' && <p>Loading accounts…</p>}
      {accountsStatus === 'failed' && <p role="alert">Couldn&apos;t load accounts.</p>}

      <div className="wgb-dashboard-grid">
        {accounts.map((account) => (
          <Card
            key={account.id}
            title={<AccountNicknameEditor account={account} customerId={customerId} accessToken={accessToken} />}
          >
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

      <p className="wgb-dashboard-legacy-note">
        Need to update your mailing address?{' '}
        <LegacyRedirectLink legacyPath="/address-update">
          Continue in the classic WGB portal
        </LegacyRedirectLink>{' '}
        - see Chapter 7&apos;s Strangler Fig case study for why this one screen still lives
        outside customer-portal.
      </p>

      {!USE_MOCKS && isLiveFeedRolloutEnabled && (
        <Card title="Live feed" className="wgb-dashboard-activity" style={{ marginTop: 16 }}>
          <p style={{ fontSize: 12, color: 'var(--wgb-color-neutral-slate-600, #4b5768)' }}>
            Streaming from bff-customer&apos;s WebSocket gateway - see Chapter 7.
          </p>
          {liveTransactions.length === 0 && <p>Waiting for the next transaction…</p>}
          {liveTransactions.map((transaction) => (
            <TransactionRow key={transaction.id} transaction={transaction} region={region} />
          ))}
        </Card>
      )}
    </div>
  );
}
