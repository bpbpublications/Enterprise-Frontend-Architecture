import { ApplicationConfig, provideZoneChangeDetection } from '@angular/core';
import { PreloadAllModules, provideRouter, withPreloading } from '@angular/router';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { authErrorInterceptor, authTokenInterceptor, provideWgbAuth } from '@wgb/auth-angular';
import { sampleEmployees } from '@wgb/sample-data';
import { resolveFlags } from '@wgb/feature-flags';
import { provideFeatureFlags } from '@wgb/feature-flags/angular';
import { appRoutes } from './app.routes';
import { environment } from '../environments/environment';

// Chapter 10: resolved once at bootstrap from `environment.name`
// (development/staging/production - environment.ts/.staging.ts/.prod.ts),
// the same "code stays the same, configuration changes" principle as the
// API base URL and mock flag right below it.
const featureFlags = resolveFlags(environment.name);

// Mock mode (Chapters 2-7's environment.useMocks) synthesizes an
// already-signed-in employee, same reasoning as customer-portal's
// main.tsx - every earlier chapter's "just run it" promise stays true.
const mockEmployee = sampleEmployees[0];

export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(appRoutes, withPreloading(PreloadAllModules)),
    provideWgbAuth({
      apiBaseUrl: environment.apiBaseUrl,
      mockUser: environment.useMocks
        ? {
            id: mockEmployee.id,
            displayName: mockEmployee.displayName,
            email: '',
            roles: [mockEmployee.role],
          }
        : undefined,
    }),
    provideFeatureFlags(featureFlags),
    // Token attachment runs before error handling, matching the order the
    // book's two interceptor examples are meant to compose in - a request
    // needs its Authorization header attached before it can fail with a
    // 401 that authErrorInterceptor reacts to.
    provideHttpClient(withInterceptors([authTokenInterceptor, authErrorInterceptor])),
  ],
};
