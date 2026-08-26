# Chapter 2 — Frontend Architecture and Organization

> Book section: *"Frontend Architecture and Organization"*, including *"Case study, Nx in
> Action at World Global Bank"*.

## What this chapter covers

Project structure, modularity, monorepos, micro frontends (introduced conceptually; built
in Chapter 5), domain-driven organization, dependency management, and the concrete WGB
case study that chooses Nx + React + Angular + Next.js and lays out the
`apps/`/`libs/`/`tools/` workspace tree.

## What was built

This is the chapter where the workspace stops being documentation and becomes running
code. Everything below lives at the repo root, not inside this `chapters/` folder — this
folder just explains it.

```text
apps/
├── customer-portal/        # React 18 + Vite + Redux Toolkit + React Router
├── employee-dashboard/     # Angular 19 standalone components, lazy-loaded routes
└── marketing-site/         # Next.js App Router (server components, SSR by default)

libs/
├── design-system/          # Token-driven React components (Button, Card, TransactionRow) + Storybook
├── utilities/               # Currency/date formatting, validation, a small fetch wrapper
└── auth/
    ├── react-auth/          # Session type contract (implementation: Chapter 8)
    └── angular-auth/        # Session type contract (implementation: Chapter 8)
```

Each app currently renders a minimal, navigable shell rather than real banking data — that
is intentional. This chapter's job (per the book) is architecture and organization; mock
data lands in Chapter 3, and the real backend lands in Chapter 7. What you can verify right
now:

- `customer-portal` boots, applies WGB's design tokens, and routes between a Dashboard
  page and two "coming soon" placeholders via React Router, all wrapped in a Redux
  `Provider` with a working `ui` slice (nav collapse, active region).
- `employee-dashboard` boots as an Angular 19 standalone app (no `NgModule`), applies the
  *same* design tokens, and lazy-loads routes with `loadComponent`.
- `marketing-site` server-renders a home page that imports and renders
  `@wgb/design-system` components — proving the shared library works across both a
  client-rendered SPA and a server-rendered Next.js app.

## One design system, two frameworks — how that actually works

`libs/design-system` has two independent entry points, both pointing at the same token
source:

- `@wgb/design-system` — tokens **and** React components (`Button`, `Card`,
  `TransactionRow`). Used by `customer-portal` and `marketing-site`.
- `@wgb/design-system/tokens` — tokens **only**, zero React import. Used by
  `employee-dashboard`, so the Angular build never has to resolve a React dependency it
  doesn't have.

Both entry points read the *same* JSON at `docs/design-system/tokens/*.json` — see
`libs/design-system/src/tokens/colors.ts` for how. One brand source, two frameworks,
zero duplicated color values. This is `tsconfig.base.json`'s `paths` mapping doing exactly
what Chapter 2's "library-based project approach" argues for.

## Why the app code looks the way it does

- **No `any`, explicit types everywhere non-trivial** — matches `docs/coding-standards.md`.
- **Redux logic lives in slices, never inline in components** — `ui.slice.ts` is the pattern
  every later feature slice (accounts, transactions) follows from Chapter 3 onward.
- **Angular state is a plain `signal()`, not RxJS, for simple local UI toggles** — Chapter 5
  explicitly makes this distinction ("RxJS is native to Angular" doesn't mean *every* piece
  of state needs to be a stream).
- **Routes are lazy** (`loadComponent` in Angular, code-split by React Router + Vite in
  React) from day one, not retrofitted later — Chapter 4 measures the payoff, but the
  pattern is established here so there's nothing to refactor.

## Try it yourself

```bash
npm install
npx nx serve customer-portal      # http://localhost:4200
npx nx serve employee-dashboard   # http://localhost:4201
npx nx dev marketing-site         # http://localhost:3000
npx nx storybook design-system    # http://localhost:4400
npx nx test utilities             # runs libs/utilities/src/format/currency.spec.ts
```

## What's next

Chapter 3 adds the mock-data layer (JSON fixtures + a lightweight mock API) so the
Dashboard, Transactions, and Offers views have something real to render, plus the
linting/git-hook tooling that keeps this codebase consistent as more chapters add to it.
