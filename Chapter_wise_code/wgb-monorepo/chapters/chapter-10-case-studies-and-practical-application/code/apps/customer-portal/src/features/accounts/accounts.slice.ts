import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import type { Account } from '@wgb/sample-data';
import { fetchAccounts, renameAccount } from './accounts.api';

interface AccountsState {
  items: Account[];
  status: 'idle' | 'loading' | 'succeeded' | 'failed';
  error?: string;
  /** Chapter 9: tracks which single account row has a rename in flight, so
   * the UI can disable/spin just that row instead of the whole list. */
  renamingAccountId?: string;
}

const initialState: AccountsState = {
  items: [],
  status: 'idle',
};

/**
 * Since Chapter 8, `customerId` comes from the authenticated session
 * (`useAuth().session.user.id`) rather than the hardcoded constant used in
 * Chapters 3-7 - the caller decides that, this thunk just needs the id and
 * an optional token to attach.
 */
export const loadAccounts = createAsyncThunk(
  'accounts/load',
  ({ customerId, accessToken }: { customerId: string; accessToken?: string }) =>
    fetchAccounts(customerId, accessToken),
);

/**
 * Chapter 9 capstone: the smallest realistic write flow. Deliberately its
 * own thunk rather than folded into `loadAccounts` - a rename is a distinct
 * user action with its own pending/success/failure story (a single row
 * disables, not the whole page).
 */
export const renameAccountNickname = createAsyncThunk(
  'accounts/rename',
  ({
    customerId,
    accountId,
    nickname,
    accessToken,
  }: {
    customerId: string;
    accountId: string;
    nickname: string;
    accessToken?: string;
  }) => renameAccount(customerId, accountId, nickname, accessToken),
);

const accountsSlice = createSlice({
  name: 'accounts',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(loadAccounts.pending, (state) => {
        state.status = 'loading';
        state.error = undefined;
      })
      .addCase(loadAccounts.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.items = action.payload;
      })
      .addCase(loadAccounts.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message;
      })
      .addCase(renameAccountNickname.pending, (state, action) => {
        state.renamingAccountId = action.meta.arg.accountId;
      })
      .addCase(renameAccountNickname.fulfilled, (state, action) => {
        state.renamingAccountId = undefined;
        const index = state.items.findIndex((item) => item.id === action.payload.id);
        if (index !== -1) {
          state.items[index] = action.payload;
        }
      })
      .addCase(renameAccountNickname.rejected, (state, action) => {
        state.renamingAccountId = undefined;
        state.error = action.error.message;
      });
  },
});

export const accountsReducer = accountsSlice.reducer;
