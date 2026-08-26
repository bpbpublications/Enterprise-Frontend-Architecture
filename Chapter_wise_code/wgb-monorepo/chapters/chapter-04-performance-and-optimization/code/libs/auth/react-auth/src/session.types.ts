/**
 * The session contract every WGB frontend agrees on, regardless of which
 * framework consumes it. Defined here in Chapter 2 so `libs/utilities`'s
 * `RequestOptions.accessToken` and the design system's role-aware
 * components have something concrete to type against ahead of Chapter 8,
 * where the real OAuth2/OIDC flow, token refresh, and reuse-detection
 * logic land.
 */

export type WgbRole = 'customer' | 'teller' | 'relationship-manager' | 'ops-admin';

export interface WgbUserProfile {
  id: string;
  displayName: string;
  email: string;
  roles: WgbRole[];
}

export interface WgbSession {
  accessToken: string;
  /** Set by the refresh flow in Chapter 8 - epoch millis. */
  expiresAt: number;
  user: WgbUserProfile;
}

export interface WgbAuthState {
  status: 'anonymous' | 'authenticating' | 'authenticated' | 'error';
  session: WgbSession | null;
  error?: string;
}
