import { bootstrapApplication } from '@angular/platform-browser';
// Imported from the `/tokens` subpath specifically - NOT the package root -
// so the Angular build never has to resolve the React components living
// alongside it in @wgb/design-system/src/react. See tsconfig.base.json's
// path mapping for both entry points.
import { applyWgbThemeToDocument } from '@wgb/design-system/tokens';
import { appConfig } from './app/app.config';
import { AppComponent } from './app/app.component';

// Same design tokens as customer-portal, applied the same way - one
// design system, two frameworks. See docs/design-system/brand-guidelines.md.
applyWgbThemeToDocument(document);

// Standalone bootstrap (Angular 14+, targeted here at Angular 19) - no
// NgModule required. This is deliberately the pattern Chapter 7's
// modernization case study migrates the legacy Angular 6 dashboard toward.
bootstrapApplication(AppComponent, appConfig).catch((error) =>
  console.error('WGB employee-dashboard failed to bootstrap', error),
);
