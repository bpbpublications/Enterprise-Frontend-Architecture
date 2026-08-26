import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { NotificationsBell } from './NotificationsBell';

/**
 * Standalone dev entry point - lets the mf-notifications team build and
 * preview this component in total isolation, without customer-portal
 * running at all. This file is NOT part of what gets federated; only
 * `NotificationsBell.tsx` is exposed (see vite.config.ts's `exposes`).
 */
const container = document.getElementById('root');
if (!container) {
  throw new Error('Root element #root not found');
}

createRoot(container).render(
  <StrictMode>
    <div style={{ background: '#0B2545', padding: 16 }}>
      <NotificationsBell
        items={[
          { id: '1', message: 'Your statement for July is ready.' },
          { id: '2', message: 'New offer: Boost your savings rate.' },
        ]}
      />
    </div>
  </StrictMode>,
);
