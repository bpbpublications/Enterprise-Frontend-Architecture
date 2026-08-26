import { createContext, useContext, type ReactNode } from 'react';
import type { ResolvedFlags } from '../resolve-flags';
import type { FlagKey } from '../registry';

const FeatureFlagsContext = createContext<ResolvedFlags | null>(null);

export interface FeatureFlagsProviderProps {
  /** Pre-resolved via `resolveFlags()` at app startup - see main.tsx. */
  flags: ResolvedFlags;
  children: ReactNode;
}

/**
 * Chapter 10 / docs/deployment-standards.md §6: "flags live behind a
 * centralized service/provider - React context for customer-portal."
 * One provider at the app root, resolved once from the environment; every
 * component that needs a flag reads it through `useFeatureFlag`, never by
 * importing the registry directly - that indirection is what makes it
 * possible to swap this for a real flag service later without touching
 * any component.
 */
export function FeatureFlagsProvider({ flags, children }: FeatureFlagsProviderProps) {
  return <FeatureFlagsContext.Provider value={flags}>{children}</FeatureFlagsContext.Provider>;
}

export function useFeatureFlags(): ResolvedFlags {
  const flags = useContext(FeatureFlagsContext);
  if (!flags) {
    throw new Error('useFeatureFlags() must be called within a <FeatureFlagsProvider>.');
  }
  return flags;
}

export function useFeatureFlag(key: FlagKey): boolean {
  return useFeatureFlags()[key];
}
