import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { Provider } from 'react-redux';
import { ApolloProvider } from '@apollo/client';
import { applyWgbThemeToDocument } from '@wgb/design-system';
import { reportWebVitals } from '@wgb/utilities';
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

createRoot(container).render(
  <StrictMode>
    <ApolloProvider client={apolloClient}>
      <Provider store={store}>
        <BrowserRouter>
          <App />
        </BrowserRouter>
      </Provider>
    </ApolloProvider>
  </StrictMode>,
);

// Reported after the initial render, off the critical path - see
// libs/utilities/src/performance/report-web-vitals.ts.
void reportWebVitals();
