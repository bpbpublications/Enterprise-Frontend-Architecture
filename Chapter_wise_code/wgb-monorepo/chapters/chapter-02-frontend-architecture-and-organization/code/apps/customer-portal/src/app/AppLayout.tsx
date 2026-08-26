import { NavLink, Outlet } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from './hooks';
import { toggleNav } from './ui.slice';
import './AppLayout.css';

const NAV_ITEMS = [
  { to: '/', label: 'Dashboard', end: true },
  { to: '/transactions', label: 'Transactions' },
  { to: '/offers', label: 'Offers' },
];

/**
 * The shared shell for every authenticated customer-portal route. Chapter 8
 * wraps this in an auth guard once login exists; for now it's the
 * navigable skeleton Chapter 2 promises - real content is added by later
 * chapters without this layout changing shape.
 */
export function AppLayout() {
  const isNavCollapsed = useAppSelector((state) => state.ui.isNavCollapsed);
  const dispatch = useAppDispatch();

  return (
    <div className="wgb-app-shell">
      <header className="wgb-app-shell__header">
        <div className="wgb-app-shell__brand">
          <img src="/favicon.svg" alt="" width={28} height={28} />
          <span>World Global Bank</span>
        </div>
        <button
          type="button"
          className="wgb-app-shell__nav-toggle"
          onClick={() => dispatch(toggleNav())}
          aria-pressed={isNavCollapsed}
        >
          {isNavCollapsed ? 'Expand nav' : 'Collapse nav'}
        </button>
      </header>

      <div className="wgb-app-shell__body">
        <nav
          className="wgb-app-shell__nav"
          data-collapsed={isNavCollapsed}
          aria-label="Primary"
        >
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                isActive ? 'wgb-app-shell__nav-link is-active' : 'wgb-app-shell__nav-link'
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <main className="wgb-app-shell__content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
