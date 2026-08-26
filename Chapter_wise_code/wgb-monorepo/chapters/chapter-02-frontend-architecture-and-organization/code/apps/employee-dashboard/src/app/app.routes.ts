import { Routes } from '@angular/router';

/**
 * Lazy-loaded standalone routes. Each feature loads its own component
 * (`loadComponent`) rather than a whole NgModule, keeping the initial
 * bundle small - the same code-splitting intent as customer-portal's
 * React Router setup, expressed the Angular way. Chapter 4 measures the
 * payoff of this with real bundle-size numbers.
 */
export const appRoutes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./dashboard/dashboard.component').then((m) => m.DashboardComponent),
  },
  {
    path: 'cases',
    loadComponent: () =>
      import('./coming-soon/coming-soon.component').then((m) => m.ComingSoonComponent),
    title: 'Customer Cases',
    data: { chapter: 'Chapter 7 (role-specific BFF for the employee dashboard)' },
  },
];
