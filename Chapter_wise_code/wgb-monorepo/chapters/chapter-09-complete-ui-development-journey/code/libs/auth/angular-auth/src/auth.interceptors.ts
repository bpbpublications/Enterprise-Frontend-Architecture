import { inject } from '@angular/core';
import { HttpErrorResponse, type HttpInterceptorFn } from '@angular/common/http';
import { Router } from '@angular/router';
import { catchError, throwError } from 'rxjs';
import { AuthService, SKIP_AUTH } from './auth.service';

/**
 * Chapter 8's Angular interceptor example, close to verbatim, updated to
 * the functional `HttpInterceptorFn` shape Angular 15+ (and this repo's
 * Angular 19 target) uses in place of the class-based `HttpInterceptor`
 * the book shows - same behavior, current API:
 *
 *   intercept(req, next) {
 *     const token = this.authService.getAccessToken();
 *     if (token) { ... Authorization: `Bearer ${token}` ... }
 *   }
 */
export const authTokenInterceptor: HttpInterceptorFn = (req, next) => {
  if (req.context.get(SKIP_AUTH)) return next(req);

  const authService = inject(AuthService);
  const token = authService.getAccessToken();

  if (!token) return next(req);

  return next(
    req.clone({
      setHeaders: { Authorization: `Bearer ${token}` },
    }),
  );
};

/**
 * Chapter 8's error-handling interceptor example, same functional shape:
 * a 401 forces logout (the access token is dead and, per this repo's
 * rotation model, a single silent refresh already happened - Chapter 8
 * accepts one non-silent failure before treating the session as over,
 * matching "detect reuse errors ... trigger immediate logout"); a 403
 * redirects to the access-denied page rather than logging the user out -
 * they're still who they say they are, they just can't do this one thing.
 */
export const authErrorInterceptor: HttpInterceptorFn = (req, next) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  return next(req).pipe(
    catchError((error: unknown) => {
      if (error instanceof HttpErrorResponse) {
        if (error.status === 401) {
          authService.forceLogoutFromExpiredSession();
        } else if (error.status === 403) {
          void router.navigate(['/unauthorized']);
        }
      }
      return throwError(() => error);
    }),
  );
};
