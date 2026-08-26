# Chapter 3 — Development Workflow and Tooling

> Book section: *"Development Workflow and Tooling"* — collaboration models, source
> control strategies, code quality practices, CI/CD integration, testing approaches, and
> the "Mocking and Test Data Strategies" section this chapter's mock-data layer implements.

## What this chapter covers

Development workflows, source control strategy, linting/formatting enforcement, editor and
debugger configuration, commit hooks, and — the section this chapter's code centers on —
strategies for mocking APIs and generating test data so frontend teams aren't blocked on a
backend that doesn't exist yet.

## What was built

### 1. Tooling that enforces `docs/coding-standards.md`

- `.husky/pre-commit` runs `lint-staged` on every commit — ESLint (with `--fix`) and
  Prettier on the staged diff only, per the book's "Commit hooks with Husky + Lint-Staged...
  prevents bad code from entering the repo."
- `.vscode/settings.json`, `.vscode/extensions.json`, `.vscode/launch.json` — the editor and
  debugger setup Chapter 3 recommends: format-on-save wired to Prettier/ESLint, and debug
  configurations for Chrome (`customer-portal`, `employee-dashboard`), Jest, and a Node
  attach config for the BFF Chapter 7 introduces.
- `.editorconfig` — baseline whitespace/EOL consistency independent of any one editor.

### 2. The mock-data layer (`libs/sample-data` + per-app API modules)

This is the chapter's main event. `libs/sample-data` holds realistic WGB fixtures — 4
customers, 8 accounts across US/EU/APAC, 24 transactions, 5 offers, 4 employees, 4 customer
service cases — as typed JSON. This dataset is used **twice** in this repo: here, as
in-memory mock responses, and again in Chapter 7, as the seed data for the real SQLite
database. One dataset, not two, so mock and real data never drift into inconsistent shapes.

The mock/real switch lives at the API boundary, never inside a component:

- **customer-portal** (`src/features/accounts/accounts.api.ts`,
  `src/features/transactions/transactions.api.ts`) — a plain function that checks
  `VITE_USE_MOCKS` and either returns fixture data (with a small artificial delay, so
  loading states are visible and testable) or calls the real BFF via
  `@wgb/utilities`'s `requestJson`.
- **employee-dashboard** (`src/app/cases/cases.service.ts`) — the same idea as an Angular
  `Injectable`, branching on `environment.useMocks` and returning an `Observable` either
  way (`of(...).pipe(delay(...))` for mocks, `HttpClient.get(...)` for real).

Flipping a single flag (`VITE_USE_MOCKS=false` / `environment.useMocks = false`) is the
entire migration to Chapter 7's real backend — nothing in a component, slice, or service
changes shape.

### 3. Features this unlocks

- **customer-portal Dashboard** now shows real account balance cards and a live "Recent
  activity" feed using `@wgb/design-system`'s `TransactionRow` — no more placeholder text.
- **customer-portal Transactions** page lets you switch accounts and see that account's
  full transaction history.
- **employee-dashboard Customer Cases** page lists open/pending cases with customer and
  assigned-employee names resolved from the sample data.

## Testing pyramid, applied

Per `docs/coding-standards.md`'s testing table, this chapter adds the first real unit
tests: `accounts.slice.spec.ts` tests the Redux reducer's three states (loading/succeeded/
failed) without needing a running app, and `ui.slice.spec.ts` (Chapter 2) does the same for
simpler UI state. This is the pattern every later feature slice follows.

## Try it yourself

```bash
npx nx serve customer-portal     # Dashboard and Transactions now show real mock data
npx nx serve employee-dashboard  # Customer Cases page is live
npx nx test customer-portal      # runs accounts.slice.spec.ts, ui.slice.spec.ts
npx nx test employee-dashboard   # runs app.component.spec.ts
```

To see the mock/real switch in action once Chapter 7 exists:

```bash
# apps/customer-portal/.env.local
VITE_USE_MOCKS=false
VITE_API_BASE_URL=http://localhost:3333/api
```

## What's next

Chapter 4 looks at what this app costs in bytes and milliseconds — code splitting, lazy
loading, and SSR/hydration in `marketing-site` — using the routes and features this
chapter just built as the measurement subject.
