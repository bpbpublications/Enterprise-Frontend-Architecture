import { Injectable, inject } from '@angular/core';
import type { FlagKey } from '../registry';
import { FEATURE_FLAGS } from './feature-flags.token';

/**
 * A thin, signal-friendly read API over the injected flag map. Deliberately
 * not itself a signal - the flags are resolved once at boot (like
 * environment.ts) and don't change during a session, so a plain method is
 * simpler than a signal nobody will ever see change. If WGB later adds a
 * real flag service with live updates, this is the one place that would
 * need to become reactive - every `isEnabled()` call site stays the same.
 */
@Injectable({ providedIn: 'root' })
export class FeatureFlagsService {
  private readonly flags = inject(FEATURE_FLAGS);

  isEnabled(key: FlagKey): boolean {
    return this.flags[key];
  }
}
