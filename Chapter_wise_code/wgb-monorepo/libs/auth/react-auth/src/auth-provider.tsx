import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { decodeJwtPayload } from './decode-jwt';
import type { WgbAuthState, WgbRole, WgbUserProfile } from './session.types';

interface AccessTokenClaims {
  sub: string;
  roles: WgbRole[];
  displayName: string;
  exp: number;
}

interface AuthContextValue extends WgbAuthState {
  login: (email: string) => Promise<void>;
  logout: () => Promise<void>;
  /** The single place every authenticated fetch in the app should go through - see its own comment. */
  authorizedFetch: (input: string, init?: RequestInit) => Promise<Response>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export interface AuthProviderProps {
  /** e.g. http://localhost:3333/api - bff-customer or bff-employee, whichever this app talks to. */
  apiBaseUrl: string;
  /**
   * When set, the provider skips the network entirely and behaves as if
   * this user were already authenticated - this is how mock mode
   * (Chapters 2-7's `VITE_USE_MOCKS=true` / `environment.useMocks`)
   * coexists with real auth: every chapter's "just run it, no backend
   * needed" promise stays true, and the *real* OAuth2/OIDC-shaped flow
   * below only activates once VITE_USE_MOCKS=false and a real BFF is
   * running. Never set in production.
   */
  mockUser?: WgbUserProfile;
  children: ReactNode;
}

/**
 * The client half of Chapter 8's token lifecycle. Design choices, matched
 * to the book section by section:
 *
 * - Access token lives in React state only - never localStorage
 *   ("Minimize token exposure"). A page refresh loses it, which is exactly
 *   why `refresh()` runs once on mount below, using the HttpOnly refresh
 *   cookie the server already has.
 * - `credentials: 'include'` on every auth call so the browser sends/
 *   receives that HttpOnly cookie - it is never readable from JS here.
 * - A silent refresh is scheduled ~60s before the access token's own
 *   `exp` claim, so sessions renew before they expire rather than after a
 *   request fails ("Silent refresh strengthens session continuity").
 * - `authorizedFetch` is this app's equivalent of the book's Axios
 *   request/response interceptors: it attaches `Authorization: Bearer`
 *   automatically, and on a 401 tries exactly one refresh-and-retry before
 *   forcing logout - matching "401 Unauthorized: Should trigger a token
 *   refresh or redirect to login."
 */
export function AuthProvider({ apiBaseUrl, mockUser, children }: AuthProviderProps) {
  const [state, setState] = useState<WgbAuthState>(
    mockUser
      ? { status: 'authenticated', session: { accessToken: 'mock', expiresAt: Infinity, user: mockUser } }
      : { status: 'authenticating', session: null },
  );
  const refreshTimeoutRef = useRef<ReturnType<typeof setTimeout>>();

  const applyAccessToken = useCallback((accessToken: string) => {
    const claims = decodeJwtPayload<AccessTokenClaims>(accessToken);
    if (!claims) {
      setState({ status: 'error', session: null, error: 'Received an unreadable access token.' });
      return;
    }

    const user: WgbUserProfile = {
      id: claims.sub,
      displayName: claims.displayName,
      email: '',
      roles: claims.roles,
    };
    const expiresAt = claims.exp * 1000;

    setState({ status: 'authenticated', session: { accessToken, expiresAt, user } });
    scheduleRefresh(expiresAt);
  }, []);

  function scheduleRefresh(expiresAt: number) {
    if (refreshTimeoutRef.current) clearTimeout(refreshTimeoutRef.current);
    const msUntilRefresh = Math.max(expiresAt - Date.now() - 60_000, 5_000);
    refreshTimeoutRef.current = setTimeout(() => {
      void refresh();
    }, msUntilRefresh);
  }

  const refresh = useCallback(async () => {
    if (mockUser) return; // nothing to refresh - see AuthProviderProps.mockUser
    try {
      const response = await fetch(`${apiBaseUrl}/auth/refresh`, {
        method: 'POST',
        credentials: 'include',
      });
      if (!response.ok) throw new Error('refresh failed');
      const { accessToken } = (await response.json()) as { accessToken: string };
      applyAccessToken(accessToken);
    } catch {
      // No valid refresh cookie (first visit, expired session, or reuse
      // detected server-side and the whole family was revoked) - this is
      // the expected, non-error path for "not logged in," not a bug.
      setState({ status: 'anonymous', session: null });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [apiBaseUrl, applyAccessToken, mockUser]);

  useEffect(() => {
    void refresh();
    return () => {
      if (refreshTimeoutRef.current) clearTimeout(refreshTimeoutRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const login = useCallback(
    async (email: string) => {
      if (mockUser) return;
      setState({ status: 'authenticating', session: null });
      const response = await fetch(`${apiBaseUrl}/auth/login`, {
        method: 'POST',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });
      if (!response.ok) {
        setState({ status: 'error', session: null, error: 'Invalid credentials.' });
        return;
      }
      const { accessToken } = (await response.json()) as { accessToken: string };
      applyAccessToken(accessToken);
    },
    [apiBaseUrl, applyAccessToken, mockUser],
  );

  const logout = useCallback(async () => {
    if (mockUser) return;
    await fetch(`${apiBaseUrl}/auth/logout`, { method: 'POST', credentials: 'include' });
    if (refreshTimeoutRef.current) clearTimeout(refreshTimeoutRef.current);
    setState({ status: 'anonymous', session: null });
  }, [apiBaseUrl, mockUser]);

  const authorizedFetch = useCallback(
    async (input: string, init: RequestInit = {}): Promise<Response> => {
      const attempt = (token: string | undefined) =>
        fetch(input, {
          ...init,
          headers: { ...init.headers, ...(token ? { Authorization: `Bearer ${token}` } : {}) },
        });

      const firstAttempt = await attempt(state.session?.accessToken);
      if (firstAttempt.status !== 401 || mockUser) return firstAttempt;

      // One refresh-and-retry, exactly as the book's Axios interceptor
      // does - not an infinite loop, which is how "silent refresh" bugs
      // turn into hung requests.
      try {
        const response = await fetch(`${apiBaseUrl}/auth/refresh`, {
          method: 'POST',
          credentials: 'include',
        });
        if (!response.ok) throw new Error('refresh failed');
        const { accessToken } = (await response.json()) as { accessToken: string };
        applyAccessToken(accessToken);
        return attempt(accessToken);
      } catch {
        await logout();
        return firstAttempt;
      }
    },
    [apiBaseUrl, applyAccessToken, logout, mockUser, state.session?.accessToken],
  );

  return (
    <AuthContext.Provider value={{ ...state, login, logout, authorizedFetch }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextValue {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth() must be called within an <AuthProvider>.');
  }
  return context;
}
