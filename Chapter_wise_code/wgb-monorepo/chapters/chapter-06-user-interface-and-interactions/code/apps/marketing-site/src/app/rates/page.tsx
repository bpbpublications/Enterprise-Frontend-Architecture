import { Suspense } from 'react';
import { Card } from '@wgb/design-system';

/**
 * Chapter 4's "Stream HTML" pattern: the page shell (heading, static copy)
 * renders and reaches the browser immediately, while the slow part - the
 * rates table, which in a real deployment would call a pricing service -
 * streams in afterward inside its own <Suspense> boundary. Next.js's App
 * Router does this out of the box for any `async` server component.
 */
export default function RatesPage() {
  return (
    <main style={{ maxWidth: 720, margin: '0 auto', padding: '48px 24px' }}>
      <h1>Today&apos;s rates</h1>
      <p>
        This page ships its shell instantly and streams the rate table below once it&apos;s
        ready - open your browser&apos;s network tab and watch the response arrive in two
        pieces rather than one.
      </p>

      <Suspense fallback={<RatesTableSkeleton />}>
        {/* @ts-expect-error Async Server Component - valid in the Next.js App Router,
            not yet reflected in React's own type definitions. */}
        <RatesTable />
      </Suspense>
    </main>
  );
}

function RatesTableSkeleton() {
  return (
    <Card title="Loading rates…">
      <p aria-live="polite">Fetching the latest rates…</p>
    </Card>
  );
}

const SAMPLE_RATES = [
  { product: 'Everyday Checking', rate: '0.10% APY' },
  { product: 'Rainy Day Savings', rate: '4.10% APY' },
  { product: '12-month CD', rate: '4.65% APY' },
];

async function RatesTable() {
  // Simulates a slow pricing-service call - see this file's header comment
  // for why this is intentionally async and un-awaited by the parent.
  await new Promise((resolve) => setTimeout(resolve, 400));

  return (
    <Card title="Current rates">
      <table style={{ width: '100%', borderCollapse: 'collapse' }}>
        <tbody>
          {SAMPLE_RATES.map((row) => (
            <tr key={row.product}>
              <td style={{ padding: '8px 0' }}>{row.product}</td>
              <td style={{ padding: '8px 0', textAlign: 'right', fontWeight: 600 }}>
                {row.rate}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </Card>
  );
}
