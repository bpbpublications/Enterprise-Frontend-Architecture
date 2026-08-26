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
 * In a real WGB deployment the customer id comes from the authenticated
 * session (Chapter 8). Until then it's passed in explicitly - there is no
 * hidden "current user" global, which keeps this slice testable without
 * standing up auth first.
 */
export const loadAccounts = createAsyncThunk('accounts/load', (customerId: string) =>
  fetchAccounts(customerId),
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
