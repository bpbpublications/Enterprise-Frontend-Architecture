import { lazy, Suspense } from 'react';
import { Route, Routes } from 'react-router-dom';
import { ProtectedRoute } from '@wgb/auth-react';
import { AppLayout } from './app/AppLayout';
import { DashboardPage } from './features/dashboard/DashboardPage';
import { RouteLoadingFallback } from './app/RouteLoadingFallback';
import { LoginPage } from './features/login/LoginPage';
import { UnauthorizedPage } from './features/login/UnauthorizedPage';

/**
 * Dashboard is eager - it's the index route and will be requested on
 * almost every visit, so splitting it out would just add a waterfall.
 * Transactions, Transfer, and Offers are lazy: real code-splitting, not a
 * demo of the syntax - each becomes its own chunk that Vite only fetches
 * when the user actually navigates there. This is the payoff Chapter 4
 * measures.
 */
const TransactionsPage = lazy(() =>
  import('./features/transactions/TransactionsPage').then((m) => ({
    default: m.TransactionsPage,
  })),
);
const TransferPage = lazy(() =>
  import('./features/transfer/TransferPage').then((m) => ({ default: m.TransferPage })),
);
const OffersPage = lazy(() =>
  import('./features/offers/OffersPage').then((m) => ({ default: m.OffersPage })),
);

export function App() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route path="/unauthorized" element={<UnauthorizedPage />} />

      {/*
        Everything below requires the `customer` role. In mock mode
        (VITE_USE_MOCKS=true) there is no real session, so AuthProvider's
        refresh() call fails fast and this would normally bounce to
        /login - see apps/customer-portal/README section in this
        chapter's README for how mock mode and auth-gating coexist.
      */}
      <Route
        element={
          <ProtectedRoute role="customer">
            <AppLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<DashboardPage />} />
        <Route
          path="transactions"
          element={
            <Suspense fallback={<RouteLoadingFallback />}>
              <TransactionsPage />
            </Suspense>
          }
        />
        <Route
          path="transfer"
          element={
            <Suspense fallback={<RouteLoadingFallback />}>
              <TransferPage />
            </Suspense>
          }
        />
        <Route
          path="offers"
          element={
            <Suspense fallback={<RouteLoadingFallback />}>
              <OffersPage />
            </Suspense>
          }
        />
      </Route>
    </Routes>
  );
}
