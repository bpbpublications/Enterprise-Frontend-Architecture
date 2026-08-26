import { InjectionToken } from '@angular/core';
import type { WgbUserProfile } from './session.types';

export interface WgbAuthConfig {
  apiBaseUrl: string;
  /** See @wgb/auth-react's identical `mockUser` prop for the full rationale. */
  mockUser?: WgbUserProfile;
}

/**
 * Angular's DI equivalent of the React provider's `apiBaseUrl`/`mockUser`
 * props - since AuthService is a plain `@Injectable({ providedIn: 'root' })`,
 * not a component, it takes its config through `provideWgbAuth()`
 * (auth.providers.ts) in app.config.ts rather than JSX props.
 */
export const WGB_AUTH_CONFIG = new InjectionToken<WgbAuthConfig>('WGB_AUTH_CONFIG');
