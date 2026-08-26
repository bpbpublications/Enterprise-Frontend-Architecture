import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { applyWgbThemeToDocument } from '@wgb/design-system';
import { RemoteNotificationsBell } from './features/notifications/RemoteNotificationsBell';

/**
 * Entry point for the Module Federation host demo - built only via
 * `vite build --config vite.config.mf.ts` (see mf-demo.html). It renders
 * just enough chrome to prove the federated NotificationsBell mounts,
 * without pulling in the full app shell/Redux store, which have nothing
 * to do with what this file is demonstrating.
 */
applyWgbThemeToDocument(document);

const container = document.getElementById('root');
if (!container) {
  throw new Error('Root element #root not found');
}

createRoot(container).render(
  <StrictMode>
    <div style={{ background: '#0B2545', padding: 16, fontFamily: 'Inter, sans-serif' }}>
      <p style={{ color: '#fff', marginTop: 0 }}>
        customer-portal (host) rendering a component federated at runtime from
        mf-notifications (remote, port 4210):
      </p>
      <RemoteNotificationsBell />
    </div>
  </StrictMode>,
);
