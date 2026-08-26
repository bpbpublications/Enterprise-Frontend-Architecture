import { ApplicationConfig, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { appRoutes } from './app.routes';

// The auth token interceptor is added here in Chapter 8
// (withInterceptors([authTokenInterceptor])) - left as a plain
// provideHttpClient() call until that chapter introduces it, rather than
// wiring a no-op interceptor now.
export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(appRoutes),
    provideHttpClient(withInterceptors([])),
  ],
};
