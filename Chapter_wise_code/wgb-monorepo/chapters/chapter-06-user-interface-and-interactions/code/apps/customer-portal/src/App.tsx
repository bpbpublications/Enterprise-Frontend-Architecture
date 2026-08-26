import { lazy, Suspense } from 'react';
import { Route, Routes } from 'react-router-dom';
import { AppLayout } from './app/AppLayout';
import { DashboardPage } from './features/dashboard/DashboardPage';
import { RouteLoadingFallback } from './app/RouteLoadingFallback';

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

function ComingSoon({ chapter }: { chapter: string }) {
  return <p>This view is built out in {chapter}.</p>;
}

export function App() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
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
        <Route path="offers" element={<ComingSoon chapter="Chapter 7 (GraphQL)" />} />
      </Route>
    </Routes>
  );
}
