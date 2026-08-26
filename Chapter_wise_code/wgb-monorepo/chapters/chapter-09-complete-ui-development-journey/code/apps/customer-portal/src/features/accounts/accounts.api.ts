import { requestJson, resolveApiBaseUrl } from '@wgb/utilities';
import { getAccountsForCustomer, type Account } from '@wgb/sample-data';

/**
 * The mock/real split lives at the API boundary, not inside components or
 * even inside the Redux slice - so switching `VITE_USE_MOCKS` to `false`
 * once Chapter 7's BFF exists is a one-line change here, nothing else in
 * the app needs to know mocking ever happened. This is the same principle
 * Chapter 3's "mock data services" section argues for.
 *
 * `accessToken` (Chapter 8) is optional and ignored in mock mode - there's
 * nothing to authenticate against yet at that point in the code journey.
 */
const USE_MOCKS = import.meta.env['VITE_USE_MOCKS'] !== 'false';
const MOCK_LATENCY_MS = 250;

function delay<T>(value: T, ms = MOCK_LATENCY_MS): Promise<T> {
  return new Promise((resolve) => setTimeout(() => resolve(value), ms));
}

export async function fetchAccounts(customerId: string, accessToken?: string): Promise<Account[]> {
  if (USE_MOCKS) {
    return delay(getAccountsForCustomer(customerId));
  }

  const baseUrl = resolveApiBaseUrl(import.meta.env['VITE_API_BASE_URL'] as string);
  return requestJson<Account[]>(`${baseUrl}/customers/${customerId}/accounts`, { accessToken });
}

/**
 * Chapter 9's capstone write path. In mock mode there's no server to
 * persist to, so the mutation is applied in place to the in-memory fixture
 * array and echoed back - good enough to demo the UI/UX of an edit without
 * pretending mock mode has a database. In real mode this is a genuine
 * PATCH against `bff-customer`, guarded exactly like the GET (Chapter 8).
 */
export async function renameAccount(
  customerId: string,
  accountId: string,
  nickname: string,
  accessToken?: string,
): Promise<Account> {
  if (USE_MOCKS) {
    const account = getAccountsForCustomer(customerId).find((item) => item.id === accountId);
    if (!account) {
      throw new Error(`Account ${accountId} not found for customer ${customerId}.`);
    }
    account.nickname = nickname;
    return delay({ ...account });
  }

  const baseUrl = resolveApiBaseUrl(import.meta.env['VITE_API_BASE_URL'] as string);
  return requestJson<Account>(`${baseUrl}/customers/${customerId}/accounts/${accountId}`, {
    method: 'PATCH',
    body: { nickname },
    accessToken,
  });
}
