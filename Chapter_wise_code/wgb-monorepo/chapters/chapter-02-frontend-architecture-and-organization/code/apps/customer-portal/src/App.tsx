import { Route, Routes } from 'react-router-dom';
import { AppLayout } from './app/AppLayout';
import { DashboardPage } from './features/dashboard/DashboardPage';

// Transactions and Offers routes are placeholders until Chapter 3 (mock
// data) and Chapter 7 (real BFF + GraphQL) give them something to render.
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
          element={<ComingSoon chapter="Chapter 3 (mock data) / Chapter 7 (live feed)" />}
        />
        <Route path="offers" element={<ComingSoon chapter="Chapter 7 (GraphQL)" />} />
      </Route>
    </Routes>
  );
}
