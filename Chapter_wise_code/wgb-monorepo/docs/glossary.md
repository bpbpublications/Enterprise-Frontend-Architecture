# Glossary

> Book reference: Chapter 11, *"Resources, AI Tooling, and Strategic Future"*. Terms used
> throughout this repository, with a pointer to where each is actually implemented -
> not just defined in the abstract.

**ADR (Architecture Decision Record)** — A short document capturing a significant
architectural choice, its context, and its consequences. See
`chapters/chapter-01-.../adr/` for WGB's template and its first real ADR.

**BFF (Backend for Frontend)** — A backend tailored to one frontend's exact needs rather
than a general-purpose API every client shares. WGB runs two: `apps/bff-customer` and
`apps/bff-employee` (Chapter 7).

**Kill switch** — A feature flag intended to stay in the codebase indefinitely as an
operational on/off control (`kind: 'kill-switch'` in `libs/feature-flags`), as opposed to
a rollout flag with a planned removal date. See `accountNicknameEditing`.

**Mock/real split** — The pattern, present in every data-fetching function since Chapter
3, of branching on `VITE_USE_MOCKS`/`environment.useMocks` so every app runs standalone
against sample data with zero backend required.

**RBAC (Role-Based Access Control)** — Authorization decided by a user's role
(`customer`, `teller`, `relationship-manager`, `ops-admin`). Enforced server-side via
`JwtAuthGuard`/`RolesGuard`/`@Roles(...)` (Chapter 8); enforced client-side only for UX
(`ProtectedRoute`, `authGuard`/`roleGuard`).

**Reuse detection** — Refresh-token security measure: if an already-used (rotated) refresh
token is presented again, every token in its family is revoked immediately, since reuse
implies the token was stolen. See `apps/bff-customer/src/auth/auth.service.ts`.

**Rollout flag** — A feature flag intended to be temporary, gating a feature's gradual
release with a documented `removalDate` (`kind: 'rollout'` in `libs/feature-flags`). See
`liveTransactionFeedRollout`, `caseAssigneeColumn`.

**Snapshot (chapter snapshot)** — A full copy of `apps/`+`libs/` at one point-in-time,
stored under `chapters/chapter-NN-*/code/`. Never edited independently - see `CLAUDE.md`.

**Strangler Fig** — A modernization pattern where a legacy system is incrementally
replaced by routing traffic to new implementations piece by piece, until the legacy
system can be retired. See `LegacyRedirectLink` and Chapter 7's README.

**Token rotation** — Issuing a new refresh token every time one is redeemed, and marking
the old one used, so a refresh token is single-use. Paired with reuse detection above.

**WGB (World Global Bank)** — The fictional bank used as this book's running case study
throughout every chapter.
