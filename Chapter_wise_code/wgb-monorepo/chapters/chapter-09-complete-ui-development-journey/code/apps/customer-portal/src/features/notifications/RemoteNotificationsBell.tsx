import { lazy, Suspense } from 'react';
import { RemoteBoundary } from '../../app/RemoteBoundary';
// No import needed for federated-modules.d.ts - TypeScript picks up its
// `declare module 'mfNotifications/NotificationsBell'` ambient declaration
// automatically as long as the file is included in this app's tsconfig.

const NotificationsBell = lazy(() => import('mfNotifications/NotificationsBell'));

const SAMPLE_ITEMS = [
  { id: '1', message: 'Your statement for July is ready.' },
  { id: '2', message: 'New offer: Boost your savings rate.' },
];

/**
 * Only built and served when customer-portal runs as a Module Federation
 * host (`vite build --config vite.config.mf.ts`) - see that file's header
 * comment. In the everyday dev server this import target doesn't exist,
 * so `AppLayout` only renders this component behind the same build flag,
 * not unconditionally.
 */
export function RemoteNotificationsBell() {
  return (
    <RemoteBoundary fallback={<span aria-hidden="true">🔔</span>}>
      <Suspense fallback={<span aria-hidden="true">🔔</span>}>
        <NotificationsBell items={SAMPLE_ITEMS} />
      </Suspense>
    </RemoteBoundary>
  );
}
