import type { Provider } from '@angular/core';
import type { ResolvedFlags } from '../resolve-flags';
import { FEATURE_FLAGS } from './feature-flags.token';

/**
 * One call in app.config.ts's `providers` array, mirroring
 * @wgb/auth-angular's `provideWgbAuth()` shape - see
 * apps/employee-dashboard/src/app/app.config.ts.
 */
export function provideFeatureFlags(flags: ResolvedFlags): Provider {
  return { provide: FEATURE_FLAGS, useValue: flags };
}
