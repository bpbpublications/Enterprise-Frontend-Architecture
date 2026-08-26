import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { Provider } from 'react-redux';
import { ApolloProvider } from '@apollo/client';
import { AuthProvider } from '@wgb/auth-react';
import { applyWgbThemeToDocument } from '@wgb/design-system';
import { reportWebVitals } from '@wgb/utilities';
import { sampleCustomers } from '@wgb/sample-data';
import { resolveFlags, type WgbEnvironment } from '@wgb/feature-flags';
import { FeatureFlagsProvider } from '@wgb/feature-flags/react';
import { App } from './App';
import { store } from './app/store';
import { apolloClient } from './graphql/apollo-client';

// Design tokens are applied once, before React renders, so there's no
// flash of unstyled/untokenized content.
applyWgbThemeToDocument(document);

const container = document.getElementById('root');
if (!container) {
  throw new Error('Root element #root not found - check index.html');
}

const USE_MOCKS = import.meta.env['VITE_USE_MOCKS'] !== 'false';
const apiBaseUrl = (import.meta.env['VITE_API_BASE_URL'] as string) ?? 'http://localhost:3333/api';

// Chapter 10: `VITE_APP_ENV` comes from .env.development/.env.staging/
// .env.production (docs/deployment-standards.md §2's three tiers) - Vite
// picks the right file based on `--mode`, defaulting to "development" for
// `vite dev`. Flags are resolved once, here, at startup - not re-fetched
// per render - and handed to every component through one context provider.
const appEnvironment = (import.meta.env['VITE_APP_ENV'] as WgbEnvironment) ?? 'development';
const flags = resolveFlags(appEnvironment);

// Mock mode (the default - see Chapters 2-7) synthesizes an already-signed-in
// session for the same sample customer the mock API layer uses, so every
// earlier chapter's "just run it" promise still holds. Real auth only
// activates once VITE_USE_MOCKS=false - see AuthProvider's `mockUser` prop.
const mockCustomer = sampleCustomers[0];

createRoot(container).render(
  <StrictMode>
    <FeatureFlagsProvider flags={flags}>
      <ApolloProvider client={apolloClient}>
        <AuthProvider
          apiBaseUrl={apiBaseUrl}
          mockUser={
            USE_MOCKS
              ? {
                  id: mockCustomer.id,
                  displayName: `${mockCustomer.firstName} ${mockCustomer.lastName}`,
                  email: mockCustomer.email,
                  roles: ['customer'],
                }
              : undefined
          }
        >
          <Provider store={store}>
            <BrowserRouter>
              <App />
            </BrowserRouter>
          </Provider>
        </AuthProvider>
      </ApolloProvider>
    </FeatureFlagsProvider>
  </StrictMode>,
);

// Reported after the initial render, off the critical path - see
// libs/utilities/src/performance/report-web-vitals.ts.
void reportWebVitals();
