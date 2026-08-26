import { FLAG_REGISTRY, type FlagKey } from './registry';
import type { WgbEnvironment } from './types';

export type ResolvedFlags = Record<FlagKey, boolean>;

/**
 * Turns the registry into a plain `{ flagKey: boolean }` map for one
 * environment - this is the only function either framework binding calls.
 * `overrides` exists for tests and local development ("force this flag on
 * regardless of environment while I work on it"), never for production
 * code paths.
 */
export function resolveFlags(
  environment: WgbEnvironment,
  overrides: Partial<ResolvedFlags> = {},
): ResolvedFlags {
  const resolved = {} as ResolvedFlags;
  for (const key of Object.keys(FLAG_REGISTRY) as FlagKey[]) {
    resolved[key] = overrides[key] ?? FLAG_REGISTRY[key].defaultsByEnvironment[environment];
  }
  return resolved;
}
