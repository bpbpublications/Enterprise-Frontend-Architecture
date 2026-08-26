# Chapter 7 — Integrations and Modernization

> Book section: *"Integrations and Modernization"* — GraphQL in enterprise frontend
> integration, role-specific BFFs, real-time communication with WebSockets, and
> modernization/migration patterns including Strangler Fig.

## What this chapter covers

This is where the mock-data layer built in Chapter 3 gets a real backend behind it: two
Backends for Frontend (one per app), a shared SQLite database seeded from the exact same
fixtures the mocks used, GraphQL for the transaction-summary/offers views, a live
WebSocket transaction feed, and a concrete (not just described) example of the Strangler
Fig integration pattern.

## What was built

### 1. `libs/data-access` — one database, shared by two BFFs

`prisma/schema.prisma` models the same entities as `@wgb/sample-data`'s TypeScript types
(`Customer`, `Account`, `Transaction`, `Offer`, `Employee`, `CustomerCase`) on **SQLite** —
a single file (`wgb.db`), zero external services to install, so this chapter runs the same
way on any machine. `src/seed.ts` exports `seedIfEmpty()`: idempotent, checked against
`customer.count()`, importing straight from `@wgb/sample-data` — the mock data and the seed
data are, deliberately, the same JSON.

Per your request that seeding happen "whichever happens first": `seedIfEmpty()` runs
automatically from both BFFs' `SeedService.onModuleInit()`, **and** is available as a
standalone `npm run db:seed` inside `libs/data-access`. Starting either API seeds the
database if it's empty; running the script manually first works too — both paths call the
same idempotent function, so there's no "seeded twice" failure mode.

### 2. `apps/bff-customer` — the customer-facing BFF

- **REST**: `GET /api/customers/:customerId/accounts`, `GET /api/accounts/:accountId/transactions`
  — routes chosen to match exactly what `accounts.api.ts`/`transactions.api.ts` (Chapter 3)
  already call when `VITE_USE_MOCKS=false`. The mock/real switch built three chapters ago
  is what makes this a one-line flip, not a rewrite.
- **GraphQL** (`@nestjs/graphql`, code-first, Apollo driver): `transactionSummary(accountId)`
  is the book's featured "Transaction summary with GraphQL" example — one round trip
  returns aggregated totals *and* the recent transactions behind them, which would be two
  REST calls otherwise. `offers(customerId)` is exposed via GraphQL too, on the same
  endpoint (`/api/graphql`).
- **WebSocket** (`@nestjs/platform-ws`, wrapping the same `ws` package the book's example
  uses directly): `TransactionsGateway` pushes a new mock transaction to every connected
  client roughly every 8 seconds — the same "no polling, server pushes" idea as the book's
  `wss://wgb-live.com/tx-stream` example, running on `/tx-stream` alongside the REST/GraphQL
  API instead of a separate server.

### 3. `apps/bff-employee` — the employee-facing BFF

Deliberately smaller: `GET /api/cases` and `GET /api/cases/search?q=...`, matching
`cases.service.ts` (Chapter 3) exactly. No GraphQL, no WebSocket — the Employee Dashboard's
case queue doesn't need either, and Chapter 7's "role-specific BFFs" argument is precisely
that each BFF should be shaped by what its frontend needs, not given every capability the
other one has.

### 4. Frontend wiring

- `customer-portal/src/graphql/apollo-client.ts` + `queries.ts` — Apollo Client pointed at
  `bff-customer`'s `/api/graphql`.
- **Offers page** is now real (previously a placeholder since Chapter 2): mock mode reads
  `@wgb/sample-data` directly and never touches Apollo; real mode runs
  `useQuery(OFFERS_QUERY)` — same mock/real pattern as everywhere else in this repo, applied
  to GraphQL.
- **Dashboard** gains a "Live feed" card (real mode only) driven by
  `use-transaction-feed.ts` — close to a line-for-line port of the book's
  `useTransactionFeed()` hook, pointed at bff-customer's `/tx-stream`.
- **`LegacyRedirectLink`** — the book's Strangler Fig case study ("redirecting users to the
  legacy application in a new window, ensuring appropriate authentication tokens are
  managed") as an actual component, used on the Dashboard for "update your mailing
  address." There's no legacy app rebuilt inside this repo to redirect to — simulating a
  legacy system would be its own large, separate project — but the *integration boundary*
  (new-window redirect + short-lived handoff token, never shared session state) is real,
  working code.

## Try it yourself

```bash
# Terminal 1
cd libs/data-access && cp .env.example .env && npm run db:seed   # optional - both BFFs also seed automatically
cd apps/bff-customer && cp .env.example .env && npm run start:dev   # http://localhost:3333/api

# Terminal 2
cd apps/bff-employee && cp .env.example .env && npm run start:dev   # http://localhost:3334/api

# Terminal 3
cd apps/customer-portal
# edit .env.local: VITE_USE_MOCKS=false
npm run dev   # Dashboard's Live feed card and Offers page now hit the real BFF

# Terminal 4
cd apps/employee-dashboard && npm start   # switch environment.ts useMocks to false first
```

Visit `http://localhost:3333/graphql` for the Apollo Playground and try:

```graphql
query {
  transactionSummary(accountId: "acc_001") {
    totalCreditsInMinorUnits
    totalDebitsInMinorUnits
    netChangeInMinorUnits
    recentTransactions {
      merchantOrCounterparty
      amountInMinorUnits
    }
  }
}
```

## What's not built here, on purpose

- **Tech debt reduction during migration** and **large customer report processing** (both
  named as WGB case studies in the book) are documentation/process topics more than code —
  covered in this README's cross-references rather than as executable examples.
- **Field agent dashboards in poor-connectivity zones** would mean a real offline-sync
  layer (background queueing, conflict resolution) — a substantial feature in its own
  right, intentionally out of scope for this chapter's code rather than half-built.

## What's next

Chapter 8 puts real authentication in front of all of this: OAuth2/OIDC, JWT access/refresh
handling with reuse detection, and role-based access control — at which point
`CURRENT_CUSTOMER_ID = 'cus_001'`, hardcoded since Chapter 3, finally goes away.
