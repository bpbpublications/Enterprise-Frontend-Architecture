import { Routes } from '@angular/router';
import { authGuard, roleGuard } from '@wgb/auth-angular';

/**
 * Lazy-loaded standalone routes, now guarded (Chapter 8):
 * `canActivate: [authGuard, roleGuard(...)]` mirrors the book's
 * `canActivate: [AuthGuard, RoleGuard]` example almost exactly. Any of the
 * three internal roles can view the case queue - it's a shared work list,
 * not restricted to one job function - matching bff-employee's
 * `@Roles('teller', 'relationship-manager', 'ops-admin')` on the server side.
 */
export const appRoutes: Routes = [
  {
    path: 'login',
    loadComponent: () => import('./login/login.component').then((m) => m.LoginComponent),
  },
  {
    path: 'unauthorized',
    loadComponent: () =>
      import('./unauthorized/unauthorized.component').then((m) => m.UnauthorizedComponent),
  },
  {
    path: '',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./dashboard/dashboard.component').then((m) => m.DashboardComponent),
  },
  {
    path: 'cases',
    canActivate: [authGuard, roleGuard('teller', 'relationship-manager', 'ops-admin')],
    loadComponent: () => import('./cases/cases-list.component').then((m) => m.CasesListComponent),
    title: 'Customer Cases',
  },
];
