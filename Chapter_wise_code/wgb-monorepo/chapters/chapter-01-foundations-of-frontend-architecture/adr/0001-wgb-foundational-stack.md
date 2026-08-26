# ADR-0001: WGB's foundational frontend stack

- **Status:** Accepted
- **Date:** 2026-01-12
- **Owners:** WGB Frontend Architecture Guild

## Context

World Global Bank (WGB) is modernizing its frontend estate, moving off a mix of legacy
stacks (AngularJS, jQuery-based screens, a Vue 2 retail widget, and an aging Angular 6
employee dashboard) toward a governed, multi-application platform. Per Chapter 1's
functional/non-functional framing:

**Functional requirements**

- Customer-facing digital banking (accounts, transactions, transfers, personalized offers).
- Internal employee workflows (case management, customer support tooling).
- Public marketing/informational pages, SEO-indexed.
- A single, shared visual language and set of interaction patterns across all of the above.

**Non-functional requirements**

- Regulatory compliance across regions (data handling, auditability, accessibility — WCAG
  2.1 AA at minimum, given the customer-facing surface is a bank).
- High reliability and security (this is financial services — session handling, token
  security, and RBAC are not optional).
- Multiple teams working concurrently without stepping on each other's dependencies.
- Long-term maintainability across a codebase that will outlive any single framework
  release cycle.
- SEO and first-load performance for the public marketing surface; rich, app-like
  interactivity for the authenticated customer and employee surfaces.

## Decision

WGB adopts an **Nx-managed monorepo** containing three applications on the framework
best suited to each one's non-functional profile, plus shared libraries for everything that
must stay consistent across them:

- **Customer Portal** → **React** (+ Redux Toolkit for state, Vite for newer greenfield
  slices) — component-driven architecture suits a highly dynamic, frequently-iterated
  customer experience.
- **Employee Dashboard** → **Angular** (standalone components, targeting Angular 19 for
  new/modernized code) — Angular's opinionated structure and dependency injection give
  consistency across a large internal tool maintained by a different team with different
  churn patterns than the customer portal.
- **Marketing Site** → **Next.js** — SSR for SEO and performance on public,
  content-heavy pages.
- **Shared libraries** (`libs/design-system`, `libs/utilities`, `libs/auth/*`) so that visual
  language, common utilities, and authentication/session handling are defined once and
  consumed everywhere, rather than re-implemented per app.
- **Nx** as the monorepo tool, for its dependency graph, incremental/affected builds, and
  code generators.
- **GitHub Actions**, running `nx affected`, as the CI/CD engine.

## Alternatives considered

| Option | Pros | Cons | Why not chosen |
|---|---|---|---|
| Single framework for everything (e.g., all-React, including the employee dashboard) | One skill set, simpler hiring/tooling story | Forces a less-suited framework onto at least one surface; ignores that the existing Angular 6 dashboard has a large, working codebase and team that shouldn't be thrown away | Rejected — contradicts Chapter 7's brownfield modernization guidance for the dashboard |
| Separate, independent repositories per app | Full team autonomy, no shared-repo coordination overhead | No enforced consistency for design system/auth; duplicated tooling and config; harder to guarantee a "one bank" look and feel | Rejected for WGB's scale — monorepos pay off specifically when apps share libraries, design systems, and release processes (Chapter 2) |
| Micro frontends with fully independent deployments from day one, no monorepo | Maximum team independence | Premature for WGB's current team size and shared-library maturity; can be layered on top of the monorepo later via Module Federation (Chapter 5/7) rather than instead of it | Deferred — monorepo + Module Federation gets both benefits |

## Consequences

- Every new shared UI element goes into `libs/design-system` first; app-local
  one-off components are the exception, not the rule (see `docs/coding-standards.md`).
- Authentication logic is centralized in `libs/auth/react-auth` and
  `libs/auth/angular-auth`, sharing the same token/session *contract* even though the
  implementation differs per framework (Chapter 8).
- The team accepts Nx's learning curve and workspace-level tooling overhead in exchange
  for consistency and shared caching/build performance across three applications.
- This decision is revisited if/when any single app's team needs full deployment
  independence beyond what Nx + Module Federation can offer — see Chapter 5 and
  Chapter 7 for the micro frontend and Strangler Fig patterns that extend this architecture.

## References

- Book: Chapter 1 — *"Introduction to UI architecture building blocks"* (functional vs.
  non-functional requirements, criteria for informed decisions).
- Book: Chapter 2 — *"Case study, Nx in Action at World Global Bank"* (the concrete
  workspace layout this ADR justifies).
- Repo: `chapters/chapter-02-frontend-architecture-and-organization/` (implementation).
