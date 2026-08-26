import { useQuery } from '@apollo/client';
import { Card } from '@wgb/design-system';
import { getOffersForCustomer, type Offer } from '@wgb/sample-data';
import { OFFERS_QUERY } from '../../graphql/queries';

const CURRENT_CUSTOMER_ID = 'cus_001';
const USE_MOCKS = import.meta.env['VITE_USE_MOCKS'] !== 'false';

/**
 * Same mock/real split every other feature in this app uses (Chapter 3),
 * expressed for GraphQL instead of REST: in mock mode this reads directly
 * from @wgb/sample-data and never touches Apollo Client at all, so the
 * Offers page works with zero backend running. Flip VITE_USE_MOCKS to
 * false and it switches to `useQuery(OFFERS_QUERY)` against bff-customer's
 * GraphQL endpoint - built in Chapter 7.
 */
export function OffersPage() {
  if (USE_MOCKS) {
    return <OffersList offers={getOffersForCustomer(CURRENT_CUSTOMER_ID)} loading={false} />;
  }
  return <LiveOffers />;
}

function LiveOffers() {
  const { data, loading, error } = useQuery<{ offers: Offer[] }>(OFFERS_QUERY, {
    variables: { customerId: CURRENT_CUSTOMER_ID },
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
