import { ApolloClient, InMemoryCache } from '@apollo/client';
import { resolveApiBaseUrl } from '@wgb/utilities';

/**
 * bff-customer's GraphQL endpoint. `app.setGlobalPrefix('api')` in
 * apps/bff-customer/src/main.ts applies to every route registered on that
 * Nest app, GraphQL included, so the same `VITE_API_BASE_URL`
 * (http://localhost:3333/api) that the REST calls use is also correct
 * here - just append `/graphql`, giving .../api/graphql. One base URL for
 * this app's entire API surface, REST and GraphQL alike.
 */
const apiBaseUrl = resolveApiBaseUrl(
  (import.meta.env['VITE_API_BASE_URL'] as string) ?? 'http://localhost:3333/api',
);

export const apolloClient = new ApolloClient({
  uri: `${apiBaseUrl}/graphql`,
  cache: new InMemoryCache(),
});
