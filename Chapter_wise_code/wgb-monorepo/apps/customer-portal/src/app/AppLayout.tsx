import { NavLink, Outlet } from 'react-router-dom';
import { translate, type Locale } from '@wgb/utilities';
import { useAuth } from '@wgb/auth-react';
import { useAppDispatch, useAppSelector } from './hooks';
import { toggleNav, setLocale } from './ui.slice';
import './AppLayout.css';

/**
 * Chapter 6: nav labels come from `translate()`, not string literals, and
 * a real language switcher (not just a decorative one) changes them live -
 * proving the i18n wiring actually works, not just that the function
 * exists somewhere in the codebase.
 */
function useNavItems() {
  const locale = useAppSelector((state) => state.ui.locale);
  return [
    { to: '/', label: translate('nav.dashboard', locale), end: true },
    { to: '/transactions', label: translate('nav.transactions', locale) },
    { to: '/transfer', label: translate('nav.transfer', locale) },
    { to: '/offers', label: translate('nav.offers', locale) },
  ];
}

export function AppLayout() {
  const isNavCollapsed = useAppSelector((state) => state.ui.isNavCollapsed);
  const locale = useAppSelector((state) => state.ui.locale);
  const dispatch = useAppDispatch();
  const navItems = useNavItems();
  const { session, logout } = useAuth();

  return (
    <div className="wgb-app-shell">
      <header className="wgb-app-shell__header">
        <div className="wgb-app-shell__brand">
          <img src="/favicon.svg" alt="" width={28} height={28} />
          <span>World Global Bank</span>
        </div>

        <div className="wgb-app-shell__header-actions">
          <label className="wgb-app-shell__locale">
            <span className="wgb-app-shell__locale-label">Language</span>
            <select
              value={locale}
              onChange={(event) => dispatch(setLocale(event.target.value as Locale))}
            >
              <option value="en">English</option>
              <option value="de">Deutsch</option>
            </select>
          </label>
          {session && (
            <span className="wgb-app-shell__user" title={session.user.email}>
              {session.user.displayName}
            </span>
          )}
          <button type="button" className="wgb-app-shell__nav-toggle" onClick={() => void logout()}>
            Sign out
          </button>
          <button
            type="button"
            className="wgb-app-shell__nav-toggle"
            onClick={() => dispatch(toggleNav())}
            aria-pressed={isNavCollapsed}
          >
            {isNavCollapsed ? 'Expand nav' : 'Collapse nav'}
          </button>
        </div>
      </header>

      <div className="wgb-app-shell__body">
        <nav
          className="wgb-app-shell__nav"
          data-collapsed={isNavCollapsed}
          aria-label="Primary"
        >
          {navItems.map((item) => (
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
