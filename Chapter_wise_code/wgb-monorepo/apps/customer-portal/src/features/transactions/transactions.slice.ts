import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import type { Transaction } from '@wgb/sample-data';
import { fetchTransactions } from './transactions.api';

interface TransactionsState {
  byAccountId: Record<string, Transaction[]>;
  status: 'idle' | 'loading' | 'succeeded' | 'failed';
  error?: string;
}

const initialState: TransactionsState = {
  byAccountId: {},
  status: 'idle',
};

export const loadTransactions = createAsyncThunk(
  'transactions/load',
  async ({ accountId, accessToken }: { accountId: string; accessToken?: string }) => ({
    accountId,
    transactions: await fetchTransactions(accountId, accessToken),
  }),
);

const transactionsSlice = createSlice({
  name: 'transactions',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(loadTransactions.pending, (state) => {
        state.status = 'loading';
        state.error = undefined;
      })
      .addCase(loadTransactions.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.byAccountId[action.payload.accountId] = action.payload.transactions;
      })
      .addCase(loadTransactions.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message;
      });
  },
});

export const transactionsReducer = transactionsSlice.reducer;
