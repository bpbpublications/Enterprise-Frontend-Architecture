import { accountsReducer, loadAccounts } from './accounts.slice';
import type { Account } from '@wgb/sample-data';

const mockAccount: Account = {
  id: 'acc_test',
  customerId: 'cus_test',
  nickname: 'Test Checking',
  type: 'checking',
  balanceInMinorUnits: 10000,
  currency: 'USD',
  region: 'us',
};

const thunkArg = { customerId: 'cus_test' };

describe('accounts.slice', () => {
  it('starts idle with no accounts', () => {
    const state = accountsReducer(undefined, { type: '@@INIT' });
    expect(state.status).toBe('idle');
    expect(state.items).toEqual([]);
  });

  it('sets status to loading when the fetch starts', () => {
    const state = accountsReducer(undefined, loadAccounts.pending('req_1', thunkArg));
    expect(state.status).toBe('loading');
  });

  it('stores accounts on success', () => {
    const state = accountsReducer(
      undefined,
      loadAccounts.fulfilled([mockAccount], 'req_1', thunkArg),
    );
    expect(state.status).toBe('succeeded');
    expect(state.items).toHaveLength(1);
    expect(state.items[0].nickname).toBe('Test Checking');
  });

  it('captures the error message on failure', () => {
    const state = accountsReducer(
      undefined,
      loadAccounts.rejected(new Error('network down'), 'req_1', thunkArg),
    );
    expect(state.status).toBe('failed');
    expect(state.error).toBe('network down');
  });
});
