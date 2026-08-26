import { useQuery } from '@apollo/client';
import { Card } from '@wgb/design-system';
import { getOffersForCustomer, type Offer } from '@wgb/sample-data';
import { useAuth } from '@wgb/auth-react';
import { OFFERS_QUERY } from '../../graphql/queries';

const MOCK_CUSTOMER_ID = 'cus_001';
const USE_MOCKS = import.meta.env['VITE_USE_MOCKS'] !== 'false';

/**
 * Same mock/real split every other feature in this app uses (Chapter 3),
 * expressed for GraphQL instead of REST: in mock mode this reads directly
 * from @wgb/sample-data and never touches Apollo Client at all, so the
 * Offers page works with zero backend running. Flip VITE_USE_MOCKS to
 * false and it switches to `useQuery(OFFERS_QUERY)` against bff-customer's
 * GraphQL endpoint, attaching the current access token per-request via
 * Apollo's `context.headers` (Chapter 8) - the same
 * `Authorization: Bearer <token>` header every REST call attaches too.
 */
export function OffersPage() {
  const { session } = useAuth();
  const customerId = session?.user.id ?? MOCK_CUSTOMER_ID;

  if (USE_MOCKS) {
    return <OffersList offers={getOffersForCustomer(customerId)} loading={false} />;
  }
  return <LiveOffers customerId={customerId} accessToken={session?.accessToken} />;
}

function LiveOffers({ customerId, accessToken }: { customerId: string; accessToken?: string }) {
  const { data, loading, error } = useQuery<{ offers: Offer[] }>(OFFERS_QUERY, {
    variables: { customerId },
    context: { headers: accessToken ? { Authorization: `Bearer ${accessToken}` } : {} },
  });

  if (error) return <p role="alert">Couldn&apos;t load offers.</p>;
  return <OffersList offers={data?.offers ?? []} loading={loading} />;
}

function OffersList({ offers, loading }: { offers: Offer[]; loading: boolean }) {
  return (
    <div>
      <h1>Offers for you</h1>
      {loading && <p>Loading offers…</p>}
      {!loading && offers.length === 0 && <p>No current offers.</p>}
      <div style={{ display: 'grid', gap: 16, gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))' }}>
        {offers.map((offer) => (
          <Card key={offer.id} title={offer.title}>
            <p>{offer.description}</p>
            <p style={{ fontSize: 12, color: 'var(--wgb-color-neutral-slate-600, #4b5768)' }}>
              Expires {new Date(offer.expiresAt).toLocaleDateString()}
            </p>
          </Card>
        ))}
      </div>
    </div>
  );
}
