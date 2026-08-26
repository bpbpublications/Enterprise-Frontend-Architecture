import { configureStore } from '@reduxjs/toolkit';
import { uiReducer } from './ui.slice';

/**
 * The Chapter 2 store only has UI-level state (nav collapse, active region).
 * Chapter 3 adds an `accountsSlice`/`transactionsSlice` backed by mock data;
 * Chapter 7 swaps the mock thunks for real BFF calls without touching any
 * component - that's the point of keeping data access behind Redux thunks
 * rather than fetching inside components.
 */
export const store = configureStore({
  reducer: {
    ui: uiReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
