import { Button, Card } from '@wgb/design-system';

/**
 * Chapter 2 checkpoint: prove the workspace wiring works end to end -
 * design-system tokens applied, a shared component rendering, routing
 * active. There is no account/transaction data here yet on purpose;
 * Chapter 3 introduces the mock-data layer this page grows into.
 */
export function DashboardPage() {
  return (
    <div>
      <h1>Welcome back</h1>
      <p>
        This is the Chapter 2 milestone: the customer-portal shell, wired to{' '}
        <code>@wgb/design-system</code> and Redux Toolkit. Account balances and the live
        transaction feed arrive in Chapter 3 (mock data) and Chapter 7 (the real BFF).
      </p>

      <Card title="Getting started" action={<Button size="sm">Refresh</Button>}>
        <p>
          Explore <code>chapters/chapter-02-frontend-architecture-and-organization/README.md</code>{' '}
          for what was built here and why.
        </p>
      </Card>
    </div>
  );
}
