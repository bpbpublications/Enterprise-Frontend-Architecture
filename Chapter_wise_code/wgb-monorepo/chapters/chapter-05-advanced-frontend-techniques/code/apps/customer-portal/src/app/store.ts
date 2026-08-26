import { configureStore } from '@reduxjs/toolkit';
import { uiReducer } from './ui.slice';
import { accountsReducer } from '../features/accounts/accounts.slice';
import { transactionsReducer } from '../features/transactions/transactions.slice';

/**
 * Chapter 3 adds `accounts` and `transactions`, both backed by the mock API
 * layer in features/*\/*.api.ts. Chapter 7 swaps the mock thunks for real
 * BFF calls without touching any component - that's the point of keeping
 * data access behind Redux thunks rather than fetching inside components.
 */
export const store = configureStore({
  reducer: {
    ui: uiReducer,
    accounts: accountsReducer,
    transactions: transactionsReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
