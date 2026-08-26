import { useEffect, useState } from 'react';
import type { Transaction } from '@wgb/sample-data';

/**
 * Chapter 7's "WebSocket in action: WGB real-time transaction feed" -
 * this hook is close to a line-for-line match of the book's own example
 * (`useEffect` opens a `WebSocket`, `onmessage` prepends the parsed
 * transaction, cleanup closes the socket), pointed at bff-customer's
 * `/tx-stream` gateway instead of the book's illustrative
 * `wss://wgb-live.com/tx-stream`.
 *
 * Deliberately separate from the REST-backed `transactions.slice.ts`: this
 * is a live, push-based feed of *new* activity, not the paginated history
 * a customer scrolls through - two different data-access patterns for two
 * different UI needs, not one hook trying to do both.
 */
export function useTransactionFeed(enabled: boolean): Transaction[] {
  const [transactions, setTransactions] = useState<Transaction[]>([]);

  useEffect(() => {
    if (!enabled) return;

    const wsBaseUrl = (import.meta.env['VITE_WS_BASE_URL'] as string) ?? 'ws://localhost:3333';
    const socket = new WebSocket(`${wsBaseUrl}/tx-stream`);

    socket.onmessage = (event) => {
      const newTransaction = JSON.parse(event.data) as Transaction;
      setTransactions((prev) => [newTransaction, ...prev].slice(0, 10));
    };

    return () => socket.close();
  }, [enabled]);

  return transactions;
}
