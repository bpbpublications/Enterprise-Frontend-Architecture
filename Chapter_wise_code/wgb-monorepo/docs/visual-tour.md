# Visual Tour: WGB's Screens Without Running the Code

> Book reference: companion to Chapters 2–10's UI work. These are **static SVG mockups**,
> not screenshots - this repository was authored without a running browser (see the root
> `README.md`'s note on the authoring sandbox having no npm registry access), so nothing
> here was captured from a live app. Each mockup is redrawn by hand from the same source
> of truth the real components use: `docs/design-system/tokens/*.json` for every color
> and type size, and the actual layout/copy in the corresponding component file, cited
> under each image. Treat these as accurate wireframes of what `nx serve` produces, not
> pixel-perfect screenshots.

All images live in [`docs/design-system/screen-mockups/`](./design-system/screen-mockups)
as plain `.svg` files - open any one directly if you just want the picture.

## Customer Portal (React, Chapters 2–10)

### Login

![Customer Portal login screen](./design-system/screen-mockups/customer-portal-login.svg)

`apps/customer-portal/src/features/login/LoginPage.tsx` (Chapter 8). A same-origin form
standing in for a real OIDC redirect - see that chapter's README for the honest line
between what's simulated here and what's real downstream of it.

### Dashboard

![Customer Portal dashboard](./design-system/screen-mockups/customer-portal-dashboard.svg)

`apps/customer-portal/src/features/dashboard/DashboardPage.tsx`. Account cards use
`libs/design-system`'s `Card` component; the pencil icon is
`AccountNicknameEditor.tsx`'s edit trigger (Chapter 9's capstone feature, kill-switch
gated per Chapter 10). The Strangler Fig link and the Live-feed rollout note are both
called out directly in the mockup because they're easy to miss reading code alone.

### Transactions

![Customer Portal transactions list](./design-system/screen-mockups/customer-portal-transactions.svg)

`apps/customer-portal/src/features/transactions/TransactionsPage.tsx`. Status badges
(posted/pending/failed) use the exact `semantic.*` color tokens from
`docs/design-system/tokens/colors.json` - introduced as mock data in Chapter 3, backed by
`bff-customer`'s real REST endpoint from Chapter 7 onward.

### Transfer money

![Customer Portal transfer form](./design-system/screen-mockups/customer-portal-transfer.svg)

`apps/customer-portal/src/features/transfer/TransferPage.tsx` (Chapter 6). The form
architecture example: labeled fields, an inline validation error state, and an
`aria-live` confirmation region.

### Offers

![Customer Portal offers grid](./design-system/screen-mockups/customer-portal-offers.svg)

`apps/customer-portal/src/features/offers/OffersPage.tsx` (Chapter 7). One GraphQL round
trip (`offers(customerId)`) populates the whole grid.

## Employee Dashboard (Angular, Chapters 2–10)

### Customer Cases

![Employee Dashboard customer cases queue](./design-system/screen-mockups/employee-dashboard-cases.svg)

`apps/employee-dashboard/src/app/cases/cases-list.component.html`. The search box is
wired to the debounced RxJS pipeline in `cases-list.component.ts` (Chapter 5); the
"Assigned to" column is feature-flag-gated (`caseAssigneeColumn`, Chapter 10) - on here
because this mockup represents the development/staging default, not production's.

The login screen for this app follows the identical pattern shown above for the Customer
Portal - a same-origin form (`login.component.ts`), same honest caveat.

## Marketing Site (Next.js, Chapters 2, 4)

![Marketing site home page](./design-system/screen-mockups/marketing-site-home.svg)

`apps/marketing-site/src/app/page.tsx` + `rates/page.tsx`. Server-rendered, no
authenticated session - the public-facing entry point Chapter 4 uses for its streaming
SSR and Core Web Vitals discussion.

## Design System (Chapter 6)

![WGB design system component gallery](./design-system/screen-mockups/design-system-gallery.svg)

A sample of `libs/design-system/src/react/*` in its various states - `Button` variants,
`TextField` default/error, `Card` + `TransactionRow`, `Select`, and the status-badge
pattern reused across Transactions and Customer Cases above. The real, interactive
version of this catalog is `nx storybook design-system`.

## What's deliberately not pictured here

- `apps/mf-notifications` (Chapter 5's Module Federation remote) - a single small
  notification bell component, not a full screen; see that chapter's README instead.
- Chapter 1 and Chapter 11 have no app UI - they're the ADR and the resources/tooling
  material respectively.
- Per-environment visual differences (Chapter 10) are the same layouts with different
  flag states, not different designs - noted inline above rather than duplicated as
  separate images.
