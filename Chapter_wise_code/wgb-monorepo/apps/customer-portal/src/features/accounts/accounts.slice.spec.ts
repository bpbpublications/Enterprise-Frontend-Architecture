import { accountsReducer, loadAccounts, renameAccountNickname } from './accounts.slice';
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

  // Chapter 9 capstone: renaming a nickname only ever touches the one
  // account being edited, and tracks that account's id while in flight so
  // the UI can disable a single row rather than the whole list.
  describe('renameAccountNickname', () => {
    const renameArg = { customerId: 'cus_test', accountId: 'acc_test', nickname: 'New name' };
    const seededState = { items: [mockAccount], status: 'succeeded' as const };

    it('records which account is being renamed while the request is in flight', () => {
      const state = accountsReducer(seededState, renameAccountNickname.pending('req_2', renameArg));
      expect(state.renamingAccountId).toBe('acc_test');
    });

    it('replaces only the renamed account on success and clears the in-flight flag', () => {
      const renamed: Account = { ...mockAccount, nickname: 'New name' };
      const state = accountsReducer(
        { ...seededState, renamingAccountId: 'acc_test' },
        renameAccountNickname.fulfilled(renamed, 'req_2', renameArg),
      );
      expect(state.renamingAccountId).toBeUndefined();
      expect(state.items).toHaveLength(1);
      expect(state.items[0].nickname).toBe('New name');
    });

    it('clears the in-flight flag and records an error on failure', () => {
      const state = accountsReducer(
        { ...seededState, renamingAccountId: 'acc_test' },
        renameAccountNickname.rejected(new Error('rename failed'), 'req_2', renameArg),
      );
      expect(state.renamingAccountId).toBeUndefined();
      expect(state.error).toBe('rename failed');
    });
  });
});
