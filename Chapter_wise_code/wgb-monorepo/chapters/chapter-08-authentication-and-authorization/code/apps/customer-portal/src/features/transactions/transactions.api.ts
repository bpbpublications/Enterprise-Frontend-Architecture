import { requestJson, resolveApiBaseUrl } from '@wgb/utilities';
import { getTransactionsForAccount, type Transaction } from '@wgb/sample-data';

const USE_MOCKS = import.meta.env['VITE_USE_MOCKS'] !== 'false';
const MOCK_LATENCY_MS = 200;

function delay<T>(value: T, ms = MOCK_LATENCY_MS): Promise<T> {
  return new Promise((resolve) => setTimeout(() => resolve(value), ms));
}

export async function fetchTransactions(
  accountId: string,
  accessToken?: string,
): Promise<Transaction[]> {
  if (USE_MOCKS) {
    return delay(getTransactionsForAccount(accountId));
  }

  const baseUrl = resolveApiBaseUrl(import.meta.env['VITE_API_BASE_URL'] as string);
  return requestJson<Transaction[]>(`${baseUrl}/accounts/${accountId}/transactions`, {
    accessToken,
  });
}
