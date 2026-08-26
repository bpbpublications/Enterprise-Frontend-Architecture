import { Route, Routes } from 'react-router-dom';
import { AppLayout } from './app/AppLayout';
import { DashboardPage } from './features/dashboard/DashboardPage';
import { TransactionsPage } from './features/transactions/TransactionsPage';

// Offers still routes to a placeholder - it needs Chapter 7's GraphQL
// transaction/offer summary endpoint, which doesn't exist yet.
function ComingSoon({ chapter }: { chapter: string }) {
  return <p>This view is built out in {chapter}.</p>;
}

export function App() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route index element={<DashboardPage />} />
        <Route path="transactions" element={<TransactionsPage />} />
        <Route path="offers" element={<ComingSoon chapter="Chapter 7 (GraphQL)" />} />
      </Route>
    </Routes>
  );
}
