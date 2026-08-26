import { OnGatewayConnection, WebSocketGateway, WebSocketServer } from '@nestjs/websockets';
import { Logger } from '@nestjs/common';
import type { Server } from 'ws';
import { prisma } from '@wgb/data-access';

/**
 * This is the book's WebSocket example (Chapter 7, "WebSocket in action:
 * WGB real-time transaction feed") rebuilt as a Nest gateway instead of a
 * bare `new WebSocket.Server({ port: 8080 })` - same idea (push a new
 * transaction periodically, no client polling), wired into the same
 * process and port as the REST/GraphQL API rather than a second server to
 * run and remember about.
 *
 * Path: ws://localhost:3333/tx-stream - see
 * apps/customer-portal/src/features/transactions/use-transaction-feed.ts
 * for the client side, which is close to a line-for-line match of the
 * book's `useTransactionFeed()` hook.
 */
@WebSocketGateway({ path: '/tx-stream' })
export class TransactionsGateway implements OnGatewayConnection {
  private readonly logger = new Logger(TransactionsGateway.name);

  @WebSocketServer()
  private server!: Server;

  private intervalHandle?: ReturnType<typeof setInterval>;

  handleConnection(): void {
    this.logger.log('Client connected to live transaction feed');
    this.ensurePushLoopStarted();
  }

  private ensurePushLoopStarted(): void {
    if (this.intervalHandle) return;

    this.intervalHandle = setInterval(() => {
      void this.pushDummyTransaction();
    }, 8000);
  }

  private async pushDummyTransaction(): Promise<void> {
    const accounts = await prisma.account.findMany({ take: 8 });
    if (accounts.length === 0) return;

    const account = accounts[Math.floor(Math.random() * accounts.length)];
    const isCredit = Math.random() > 0.6;
    const amount = Math.floor(Math.random() * 15000) + 500;

    const transaction = {
      id: `txn_live_${Date.now()}`,
      accountId: account.id,
      merchantOrCounterparty: isCredit ? 'Incoming transfer' : 'Card purchase',
      amountInMinorUnits: isCredit ? amount : -amount,
      type: isCredit ? 'credit' : 'debit',
      status: 'posted',
      postedAt: new Date().toISOString(),
    };

    const payload = JSON.stringify(transaction);
    this.server.clients.forEach((client) => {
      if (client.readyState === client.OPEN) {
        client.send(payload);
      }
    });
  }
}
