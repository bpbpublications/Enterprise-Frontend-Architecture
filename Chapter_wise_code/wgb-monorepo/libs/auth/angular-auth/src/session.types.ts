/** Same contract as @wgb/auth-react/session.types.ts - see that file's header comment. */

export type WgbRole = 'customer' | 'teller' | 'relationship-manager' | 'ops-admin';

export interface WgbUserProfile {
  id: string;
  displayName: string;
  email: string;
  roles: WgbRole[];
}

export interface WgbSession {
  accessToken: string;
  expiresAt: number;
  user: WgbUserProfile;
}

export type WgbAuthStatus = 'anonymous' | 'authenticating' | 'authenticated' | 'error';
