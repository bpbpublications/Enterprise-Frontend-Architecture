import { inject } from '@angular/core';
import { Router, type CanActivateFn } from '@angular/router';
import { AuthService } from './auth.service';
import type { WgbRole } from './session.types';

/**
 * Chapter 8's route-guard pattern:
 *   { path: 'admin', canActivate: [AuthGuard, RoleGuard], ... }
 * as the functional `CanActivateFn` Angular 15+ prefers over class-based
 * guards. Applied at the route level, not left to component logic to
 * redirect - "routing-level protection ... ensures protected views cannot
 * be accessed via URL manipulation, bookmarking, or cross-session deep
 * linking."
 */
export const authGuard: CanActivateFn = () => {
  const authService = inject(AuthService);
  const router = inject(Router);

  if (authService.status() === 'authenticated') return true;
  return router.createUrlTree(['/login']);
};

/**
 * `canActivate: [authGuard, roleGuard('teller', 'ops-admin')]` - the
 * book's `hasRole('admin')` example, generalized to accept any of several
 * roles, since WGB's case queue (Chapter 7) is shared across three
 * different employee roles rather than one.
 */
export function roleGuard(...allowedRoles: WgbRole[]): CanActivateFn {
  return () => {
    const authService = inject(AuthService);
    const router = inject(Router);

    const hasAccess = allowedRoles.some((role) => authService.hasRole(role));
    return hasAccess || router.createUrlTree(['/unauthorized']);
  };
}
