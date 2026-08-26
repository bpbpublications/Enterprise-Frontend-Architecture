import type { Provider } from '@angular/core';
import { WGB_AUTH_CONFIG, type WgbAuthConfig } from './auth-config';

/**
 * One call in app.config.ts's `providers` array configures the whole
 * auth module - see apps/employee-dashboard/src/app/app.config.ts.
 */
export function provideWgbAuth(config: WgbAuthConfig): Provider {
  return { provide: WGB_AUTH_CONFIG, useValue: config };
}
