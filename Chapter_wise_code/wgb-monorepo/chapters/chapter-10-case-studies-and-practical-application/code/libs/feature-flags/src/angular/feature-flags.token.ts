import { InjectionToken } from '@angular/core';
import type { ResolvedFlags } from '../resolve-flags';

/**
 * Chapter 10 / docs/deployment-standards.md §6: "an Angular InjectionToken
 * for employee-dashboard." Same role as React's context, expressed the
 * idiomatic Angular way - a plain, pre-resolved value provided once in
 * app.config.ts via `provideFeatureFlags()`, injected wherever a component
 * or service needs a flag.
 */
export const FEATURE_FLAGS = new InjectionToken<ResolvedFlags>('FEATURE_FLAGS');
