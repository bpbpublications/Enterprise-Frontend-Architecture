import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import type { Account } from '@wgb/sample-data';
import { fetchAccounts } from './accounts.api';

interface AccountsState {
  items: Account[];
  status: 'idle' | 'loading' | 'succeeded' | 'failed';
  error?: string;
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
      });
  },
});

export const accountsReducer = accountsSlice.reducer;
