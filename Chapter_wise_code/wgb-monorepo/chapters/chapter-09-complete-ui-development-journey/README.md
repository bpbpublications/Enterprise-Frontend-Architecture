# Chapter 9 — Complete UI Development Journey

> Book section: *"Complete UI Development Journey"* — the full lifecycle of frontend
> delivery: research and requirements gathering, design, development, testing,
> deployment, monitoring, and continuous improvement.

## What this chapter covers

Chapters 1–8 built WGB's architecture one concern at a time - routing, mocks,
performance, module federation, design system, backends, auth. Chapter 9 is the
capstone: it doesn't introduce a new architectural pillar so much as walk **one small,
real feature** through every stage of the lifecycle the book describes, end to end,
using nothing but what the previous eight chapters already built. The feature is
**inline account nickname editing** on the customer dashboard - deliberately small
(one field, one entity, no money movement) so the *journey* stays the visible thing,
not the feature's own complexity.

## The lifecycle, stage by stage

### 1. Research and requirements gathering

The requirement itself is small enough to state plainly: customers want to rename
"Checking ••1234" to something they recognize at a glance, the way most consumer
banking apps already work. The non-functional requirements are where Chapter 9 leans
on everything already built: it must respect RBAC (only the owning customer can rename
their own account - Chapter 8), must degrade gracefully in mock mode (Chapter 3's "just
run it" promise), and must not introduce a new design pattern where the existing one
(`Card`, `TextField`, `Button` - Chapter 6) already fits.

### 2. Design

Chapter 9's design phase favored **editing in place** over a modal or a dedicated
settings page - the book's UI/UX guidance argues low-risk, single-field edits should
minimize the number of screens/context switches, reserving dedicated flows (like
`TransferPage`, Chapter 6) for anything higher-stakes. The design re-used existing
design-system primitives rather than inventing new ones:

- `Card`'s existing `title` slot (already a `ReactNode`, not just a string) hosts the
  editor directly, so no new layout is needed anywhere the account grid already renders.
- `TextField` and `Button` (Chapter 6) provide the input and Save/Cancel actions -
  focus management, labeling, and disabled/loading states come for free.

### 3. Development

Built through every layer this repo now has, in the order a reader would naturally
follow them:

- **Data layer** (`libs/data-access/prisma/schema.prisma`, Chapter 7): `Account.nickname`
  already existed - no migration needed, which is itself a small lesson in modeling
  fields for the entity's whole lifecycle up front.
- **BFF** (`apps/bff-customer/src/accounts/`): `AccountsService.renameAccount()` checks
  ownership (`account.customerId !== customerId` → 404, never a silent no-op) before
  writing. `AccountsController` exposes it as `PATCH /api/customers/:customerId/accounts/:accountId`,
  guarded by the same `JwtAuthGuard` + `RolesGuard` + `@Roles('customer')` stack every
  other customer-facing route uses (Chapter 8) - a new endpoint does not mean a new
  security decision.
- **Mock/real split** (`accounts.api.ts`, Chapter 3's pattern, still holding up six
  chapters later): `renameAccount()` mutates the in-memory fixture in mock mode and
  echoes it back with the same simulated latency as every other mock call, or issues a
  real `PATCH` with the bearer token attached once `VITE_USE_MOCKS=false`.
- **State** (`accounts.slice.ts`): a dedicated `renameAccountNickname` thunk, not folded
  into `loadAccounts` - a rename is its own user action with its own pending/success/
  failure story, tracked per-account (`renamingAccountId`) so only the row being edited
  shows a loading state, not the whole grid.
- **UI** (`AccountNicknameEditor.tsx`): a small, self-contained view/edit toggle -
  `useState` for the local editing/draft state, `useAppSelector`/`useAppDispatch` for the
  save itself. No new dependency, no new state-management pattern.

### 4. Testing

Matches the testing pyramid the book lays out - broad at the bottom, narrow at the top:

- **Unit** (`accounts.slice.spec.ts`): the three thunk lifecycle states
  (`pending`/`fulfilled`/`rejected`) for `renameAccountNickname`, asserting the reducer
  touches only the one account being renamed and always clears `renamingAccountId`, even
  on failure.
- **E2E** (new this chapter — `apps/customer-portal-e2e`, `apps/employee-dashboard-e2e`):
  Cypress specs covering the journeys that matter across the whole app, not every
  permutation:
  - `dashboard-and-nickname-edit.cy.ts` - the capstone feature itself: rename and see it
    persist, or start a rename and cancel it without side effects.
  - `transfer-and-navigation.cy.ts` - primary nav between lazy-loaded routes (Chapter 4),
    and `TransferPage`'s validation/submission flow (Chapter 6), still using the exact
    same `@wgb/utilities` validators the BFF will later re-check server-side.
  - `shell-and-cases-search.cy.ts` (employee-dashboard) - the authenticated shell, and
    `CasesListComponent`'s debounced RxJS search (Chapter 5) settling to a correct
    empty-state or filtered-results view without a hardcoded `cy.wait()`.

  Both apps' specs run against mock mode by design: `VITE_USE_MOCKS`/`environment.useMocks`
  default to `true`, which auto-authenticates as the first sample customer/employee
  (Chapter 8's `mockUser` pattern) - exactly the same "just run it" promise every earlier
  chapter made, now also true for CI. Run them with `nx e2e customer-portal-e2e` /
  `nx e2e employee-dashboard-e2e` (Nx starts the dev server automatically via
  `devServerTarget`).

### 5. Deployment

No new deployment concern - this is deliberate. The feature ships through the same
pipeline `docs/deployment-standards.md` already describes (`.github/workflows/ci.yml`
running lint/test/build/e2e per affected project, environment config injected at
container start via `window.__WGB_CONFIG__`, not baked into the image). A one-field
write endpoint doesn't need a feature flag *by itself* - see Chapter 10 for when and how
WGB does introduce flags for changes that do need to roll out gradually.

### 6. Monitoring

`reportWebVitals()` (Chapter 4) already covers the dashboard route this feature lives
on - no separate instrumentation needed for a UI change that doesn't add a new route or
a heavy dependency. The BFF's `NotFoundException` on an ownership mismatch is the kind
of signal that, in a real deployment, would be worth alerting on if its rate ever spiked
(it would mean either a client bug sending the wrong account id, or something worse).

### 7. Continuous improvement

The honest next steps, left for a reader to pick up rather than pre-built here (the book's
own emphasis on iterative delivery, not shipping every future refinement at once):
optimistic UI updates (update the label before the server confirms, roll back on
failure), undo-after-save, and audit logging of nickname changes alongside WGB's other
customer-initiated writes.

## Try it yourself

```bash
# Terminals from Chapter 8 (both BFFs + both frontends running), then:
cd apps/customer-portal
npm run dev
# Dashboard -> click any account name -> edit -> Save

# Unit tests
nx test customer-portal

# End-to-end
nx e2e customer-portal-e2e
nx e2e employee-dashboard-e2e
```

## What's next

Chapter 10 looks at feature flags and environment management - the mechanism WGB would
reach for if the nickname editor (or any future change) needed to roll out to some
customers before all of them.
