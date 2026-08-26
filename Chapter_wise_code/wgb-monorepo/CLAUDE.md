# Working in the WGB monorepo

This file is repo-tooling context for Claude (or any AI coding assistant reading it) -
see Chapter 11 / `docs/ai-assisted-development.md` for the full rationale. Read this
before making changes.

## What this repository is

Companion codebase for the book *Enterprise Frontend Architecture* by Sagar Kulkarni
(BPB Publications), built around a fictional case study: **World Global Bank (WGB)**. See
the root `README.md` for the full picture.

## The one rule you must not violate

This repo is organized two ways at once:

1. **`apps/` and `libs/`** — the single, continuously-evolving WGB platform. **This is
   where you make changes.**
2. **`chapters/chapter-NN-*/code/`** — full point-in-time snapshots of `apps/`+`libs/`,
   one per book chapter. **Never edit these directly.** They exist so a reader can check
   out exactly what existed at Chapter 5, say, without the later chapters' code mixed in.

If you're asked to fix a bug or add a feature, make the change in `apps/`/`libs/` only.
If the task explicitly asks you to refresh a chapter snapshot, do it with a full
directory copy (`cp -r apps libs chapters/chapter-NN-*/code/`), never a partial edit
inside `chapters/*/code/`.

## Before you write code

1. Read `docs/coding-standards.md` and `docs/deployment-standards.md` - naming, testing
   pyramid, environments, feature flags, and CI gates are all defined there and enforced,
   not aspirational.
2. Check whether `libs/design-system`, `libs/utilities`, `libs/feature-flags`, or
   `libs/auth/*` already solves part of the problem. Component reuse through
   `libs/design-system` is an architectural mandate here (coding-standards.md §1), not a
   suggestion.
3. Check whether the feature needs mock-mode support. Every existing `*.api.ts`
   (React) / `*.service.ts` (Angular) branches on `VITE_USE_MOCKS`/`environment.useMocks`
   so every app still runs with zero backend - match that pattern for anything new.
4. If the change touches an `apps/bff-*` route, guard it the same way neighboring routes
   in the same controller are guarded (`JwtAuthGuard` + `RolesGuard` + `@Roles(...)`) -
   see `apps/bff-customer/src/accounts/accounts.controller.ts` for a concrete example.

## Code style expected in this repo

- Comments explain **why**, referencing the specific book chapter/section or prior
  decision behind a choice - not what the next line of code obviously does.
- State honest scope limits in comments and READMEs rather than letting generated code
  imply more than it delivers (see Chapter 7's Strangler Fig note, Chapter 8's login-form
  callout, Chapter 10's percentage-rollout scope note for the tone to match).
- No new dependency without checking `package.json` first - this repo pins exact
  versions to match what the book references; don't silently bump them.

## Testing expectations

Match the existing testing pyramid (`docs/coding-standards.md` §5): a Jest unit test for
new reducer/service logic at minimum, Cypress E2E only for journeys that span the whole
app (`apps/customer-portal-e2e`, `apps/employee-dashboard-e2e`). `docs/coding-standards.md`
names React/Angular Testing Library for component-level tests, but every spec written so
far is a plain Jest test over a reducer, thunk, or service (see
`accounts.slice.spec.ts`, `cases-list.component.spec.ts`) - no component-render tests
exist yet. If you add the first one, introduce the Testing Library dependency explicitly
in that same change rather than assuming it's already installed.
