import { useState } from 'react';

export interface NotificationItem {
  id: string;
  message: string;
}

export interface NotificationsBellProps {
  items: NotificationItem[];
}

/**
 * The one component this micro frontend exposes across the federation
 * boundary. It deliberately takes plain-data props (no Redux, no
 * WGB-internal types) - a federated component should not assume it shares
 * a state management library or type system with whatever host loads it.
 * customer-portal happens to be React/Redux today; a future host could be
 * anything that can render a React tree.
 */
export function NotificationsBell({ items }: NotificationsBellProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div style={{ position: 'relative' }}>
      <button
        type="button"
        aria-label={`Notifications (${items.length} unread)`}
        onClick={() => setIsOpen((open) => !open)}
        style={{
          background: 'transparent',
          border: '1px solid rgba(255,255,255,0.4)',
          color: '#fff',
          borderRadius: 999,
          padding: '6px 12px',
          cursor: 'pointer',
        }}
      >
        🔔 {items.length}
      </button>

      {isOpen && (
        <ul
          role="menu"
          style={{
            position: 'absolute',
            right: 0,
            top: '110%',
            background: '#fff',
            color: '#0F172A',
            borderRadius: 8,
            boxShadow: '0 8px 24px rgba(15,23,42,0.12)',
            minWidth: 220,
            padding: '8px 0',
            margin: 0,
            listStyle: 'none',
          }}
        >
          {items.length === 0 && (
            <li style={{ padding: '8px 16px', fontSize: 14 }}>You&apos;re all caught up.</li>
          )}
          {items.map((item) => (
            <li key={item.id} style={{ padding: '8px 16px', fontSize: 14 }}>
              {item.message}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default NotificationsBell;
