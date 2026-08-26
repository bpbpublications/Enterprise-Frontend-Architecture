import { ApplicationConfig, provideZoneChangeDetection } from '@angular/core';
import { PreloadAllModules, provideRouter, withPreloading } from '@angular/router';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { appRoutes } from './app.routes';

// The auth token interceptor is added here in Chapter 8
// (withInterceptors([authTokenInterceptor])) - left as a plain
// provideHttpClient() call until that chapter introduces it, rather than
// wiring a no-op interceptor now.
//
// withPreloading(PreloadAllModules) (Chapter 4): the *first* route still
// loads lazily - nothing is fetched until it's actually needed, so
// first-paint stays fast - but once the app is idle, Angular quietly
// preloads every other lazy route in the background. By the time someone
// clicks "Customer Cases" its chunk is usually already cached.
export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(appRoutes, withPreloading(PreloadAllModules)),
    provideHttpClient(withInterceptors([])),
  ],
};
