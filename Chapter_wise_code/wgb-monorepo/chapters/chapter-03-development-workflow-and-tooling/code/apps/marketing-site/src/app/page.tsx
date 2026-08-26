import { Button, Card } from '@wgb/design-system';

/**
 * Server component by default (no 'use client') - the whole point of
 * putting the marketing site on Next.js instead of the customer-portal's
 * client-only Vite setup. Chapter 4 digs into what this buys WGB
 * (SSR + streaming, Core Web Vitals) in more detail.
 */
export default function HomePage() {
  return (
    <main style={{ maxWidth: 720, margin: '0 auto', padding: '48px 24px' }}>
      <h1>Banking built for how the world actually moves.</h1>
      <p>
        World Global Bank&apos;s marketing site is server-rendered with Next.js for SEO and
        fast first paint, sharing the exact same design system as the authenticated Customer
        Portal (React) and Employee Dashboard (Angular).
      </p>

      <Card title="Chapter 2 milestone" action={<Button size="sm">Learn more</Button>}>
        <p>
          This page proves the marketing-site app resolves <code>@wgb/design-system</code> and
          renders it server-side. Content marketing pages are added incrementally in later
          chapters as the book&apos;s case studies introduce them.
        </p>
      </Card>
    </main>
  );
}
