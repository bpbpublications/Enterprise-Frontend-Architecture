<p align="center">
  <img src="docs/design-system/logo/wgb-lockup.svg" alt="World Global Bank" width="360" />
</p>

<h1 align="center">WGB Monorepo — Enterprise Frontend Architecture, in code</h1>

<p align="center">
  Companion codebase for <strong>Enterprise Frontend Architecture: Building Scalable, Secure,
  and Modern Enterprise Web Platforms</strong> by <strong>Sagar Kulkarni</strong> (BPB Publications,
  ISBN 978-93-65890-822).
</p>

---

> ### ⚠️ Read this before anything else: what this codebase is (and isn't)
>
> **World Global Bank does not exist.** This is teaching code, written to make specific
> architectural ideas from the book concrete and runnable - it is **not** a reference
> implementation of how a real bank's systems work, and it has **not** been through the
> security review, compliance review, accessibility audit, load testing, or operational
> hardening that any real financial institution requires before a single line of it could
> touch real money or real customer data.
>
> Specifically:
>
> - **Simplifications are everywhere, and usually called out in comments or a chapter's
>   README** - e.g. Chapter 8's login form standing in for a real OIDC redirect, the
>   percentage-rollout scope note in Chapter 10, the SQLite database used purely because
>   it needs zero setup. These are deliberate teaching choices, not oversights - but they
>   also mean **this code is not production-ready as-is**, in this or any domain.
> - **"Bank-grade security" is not a claim this repository makes.** Auth, RBAC, and token
>   handling here demonstrate patterns from the book; they have not been penetration
>   tested, and nothing here should be copied into a system that handles real funds or
>   real personal data without its own independent security review.
> - **Business logic is illustrative, not regulatory.** Transfer limits, account rules,
>   KYC/compliance mentions, and similar details exist to make a UI or API example
>   concrete - they don't reflect any real bank's actual policies, and shouldn't be read
>   as guidance on banking regulation.
> - If something here looks architecturally "wrong" for a real banking system, it's most
>   likely intentional simplification in service of teaching one specific concept clearly,
>   not a mistake to be corrected against real-world banking practice. Feedback on the
>   architecture patterns, code quality, or how faithfully it reflects the book is always
>   welcome - feedback of the form "a real bank wouldn't do it this way" is expected and
>   already priced in.
>
> Use this repository to learn the architectural patterns the book teaches. Don't use it,
> as-is, to run a bank.

## What this repository is

Every chapter of the book builds its architectural arguments around a single running case
study: **World Global Bank (WGB)**, a fictional global bank modernizing its frontend estate.
This repository turns that case study into real, running code.

It is organized two ways at once, on purpose:

1. **`chapters/`** — one folder per book chapter. Each has its own `README.md` that
   restates the chapter's key ideas, points back to the exact section/page in the book, and
   contains (or points to) the code that illustrates it. Read the book, then read the matching
   chapter folder.
2. **`apps/` and `libs/`** — the single, continuously-evolving WGB platform that all
   chapters build up together. Chapter 2 lays the monorepo out; later chapters add features,
   auth, performance work, integrations, and UI polish into the *same* apps. By Chapter 9 you
   have one coherent, deployable system, not eleven disconnected demos.

If you only want to see "the final app," go straight to `apps/`. If you want the guided,
chapter-by-chapter journey the book describes, start at `chapters/chapter-01-...` and work
forward. If you just want to *see* what this all looks like before installing anything,
see [`docs/visual-tour.md`](docs/visual-tour.md) - static mockups of every major screen.

## The WGB story, in one paragraph

WGB is migrating off a tangle of legacy stacks (AngularJS, jQuery, a Vue 2 retail widget,
an ageing Angular 6 employee dashboard) toward a governed, multi-framework monorepo. The
**Customer Portal** is rebuilt in **React**, the **Employee Dashboard** is modernized to
**Angular** standalone components, and a new **Marketing Site** is built in **Next.js** for
SSR/SEO. All three share a common **design system**, **auth**, and **utilities** libraries, and
are wired together with **Nx**, **Module Federation**, **GraphQL**, and **WebSockets** — exactly
as walked through in Chapters 2, 5, 7, and 8 of the book.

## Repository layout

```text
wgb-monorepo/
├── apps/
│   ├── customer-portal/        # React 18 + Redux Toolkit + Vite (Ch. 2, 4, 5, 7, 8, 9)
│   ├── employee-dashboard/     # Angular 19 standalone + RxJS/NgRx (Ch. 2, 7, 8, 10)
│   └── marketing-site/         # Next.js (SSR) (Ch. 2, 4)
├── libs/
│   ├── design-system/          # Shared React components + Storybook + design tokens (Ch. 6, 7)
│   ├── utilities/              # Framework-agnostic TS: api-utils, validation, formatting (Ch. 2)
│   ├── feature-flags/          # Flag registry + React context / Angular InjectionToken bindings (Ch. 10)
│   └── auth/
│       ├── react-auth/         # OAuth2/OIDC + JWT for the Customer Portal (Ch. 8)
│       └── angular-auth/       # OAuth2/OIDC + JWT for the Employee Dashboard (Ch. 8)
├── tools/
│   ├── linting-config/         # Shared ESLint/Prettier presets (Ch. 3)
│   └── build-scripts/          # Nx generators, CI helper scripts (Ch. 3)
├── chapters/
│   ├── chapter-01-foundations-of-frontend-architecture/
│   ├── chapter-02-frontend-architecture-and-organization/
│   ├── chapter-03-development-workflow-and-tooling/
│   ├── chapter-04-performance-and-optimization/
│   ├── chapter-05-advanced-frontend-techniques/
│   ├── chapter-06-user-interface-and-interactions/
│   ├── chapter-07-integrations-and-modernization/
│   ├── chapter-08-authentication-and-authorization/
│   ├── chapter-09-complete-ui-development-journey/
│   ├── chapter-10-case-studies-and-practical-application/
│   └── chapter-11-resources-ai-tooling-and-strategic-future/
├── docs/
│   ├── coding-standards.md
│   ├── deployment-standards.md
│   └── design-system/          # WGB brand kit: logo, color/type/spacing tokens
├── .github/workflows/ci.yml    # GitHub Actions + Nx affected (Ch. 2, 3)
├── nx.json
├── package.json
└── tsconfig.base.json
```

> This mirrors the workspace tree printed in **Chapter 2 → "Case study, Nx in Action at
> World Global Bank"** almost exactly, with a couple of chapter-specific additions
> layered on as later chapters need them. `tools/linting-config` and `tools/build-scripts`
> exist as placeholders with their own README explaining why they're empty for now - see
> each folder.

## Reading order / code journey

| # | Chapter | What lands in the repo |
|---|---|---|
| 1 | Foundations of Frontend Architecture | No app code — an Architecture Decision Record (ADR) capturing *why* WGB chose this stack. Read this first; every later decision traces back to it. |
| 2 | Frontend Architecture and Organization | The Nx workspace itself: `apps/customer-portal`, `apps/employee-dashboard`, `apps/marketing-site`, `libs/design-system`, `libs/utilities`, `libs/auth` scaffolds. |
| 3 | Development Workflow and Tooling | Linting/formatting config, Git hooks, `.github/workflows/ci.yml`, editor/debug config. |
| 4 | Performance and Optimization | Code splitting, lazy loading, SSR/hydration in `marketing-site`, Core Web Vitals tooling. |
| 5 | Advanced Frontend Techniques | Module Federation between `customer-portal` and micro frontends, RxJS/state patterns. |
| 6 | User Interface and Interactions | Layout system, forms, accessibility, i18n in `libs/design-system`. |
| 7 | Integrations and Modernization | BFFs, GraphQL transaction summary, WebSocket live feed, Strangler Fig migration shell. |
| 8 | Authentication and Authorization | OAuth2/OIDC flows, token refresh/reuse detection, RBAC in `libs/auth/*`. |
| 9 | Complete UI Development Journey | End-to-end feature build across both apps, tying every prior chapter together. |
| 10 | Case Studies and Practical Application | `libs/feature-flags` (owner/default/rollout/removal-date registry, React context + Angular `InjectionToken` bindings) applied to two real flags across both apps, plus Development/Staging/Production environment tiers for `customer-portal` and `employee-dashboard`. |
| 11 | Resources, AI Tooling, and Strategic Future | `docs/checklists/*`, `docs/glossary.md`, `docs/ai-assisted-development.md`, `CLAUDE.md`, `.github/copilot-instructions.md`, PR/issue templates. |

Each chapter folder's own `README.md` has the detailed breakdown and exact book cross-references.

## Prerequisites

- **Node.js 20 LTS** (`>=20.11 <23`) — install via [nvm](https://github.com/nvm-sh/nvm) or [Volta](https://volta.sh)
- **npm 10+** (ships with Node 20)
- **Git**
- Optional: [Nx Console](https://nx.dev/getting-started/editor-setup) VS Code extension (referenced in Ch. 3's tooling section)

> **A note on this build:** the code in this repository was authored and reviewed for
> structural correctness, but was **not `npm install`-ed and run inside the authoring
> sandbox**, which has no access to the public npm registry. Versions in every
> `package.json` are pinned deliberately to match what the book references (Angular 19
> standalone APIs, React 18+, Webpack 5 Module Federation, Nx 19). Run the install steps
> below on your own machine to build and serve the apps.
>
> Before publishing, this repository went through a full static validation pass: every
> JSON file parses, every TS/TSX/HTML file is brace-balanced, every `@wgb/*` import
> resolves to both a `tsconfig` path and (where relevant) a Vite alias, every relative
> import resolves to a real file, every `project.json`/`tsconfig` file reference points at
> something that exists, every markdown link resolves, and the repo was scanned for
> secrets (none found). That pass also caught and fixed real bugs — a missing test config
> in `libs/design-system`, a Module Federation build config that had drifted out of sync
> with the main Vite config, a stale `tools/cli` reference, and **TypeScript pinned at
> 5.4.5 workspace-wide, which is older than Angular 19 requires (Angular 19 needs
> TypeScript ≥5.5, <5.7)** — now bumped to `5.6.3` everywhere.
>
> What that pass **can't** catch, for the same no-registry-access reason: whether every
> package version resolves and every peer-dependency range is satisfied once `npm install`
> actually talks to the real registry. The pairing most worth double-checking first is
> `@nx/angular` against `@angular/core` — if `npm install` reports a peer conflict there,
> that's the one to resolve first (check Nx's own Angular-version support table for the
> `@nx/angular` version that matches `@angular/core@19`). Everything else in this repo has
> been checked as thoroughly as static analysis allows; this one pairing genuinely needs a
> live `npm install` to confirm.

## Kickstart / installation

```bash
# 1. Clone
git clone https://github.com/sagaint/enterprise_frontend_arch.git wgb-monorepo
cd wgb-monorepo

# 2. Install workspace dependencies (installs for every app/lib in one pass)
npm install

# 3. Sanity-check the workspace graph
npx nx graph

# 4. Run an app
npx nx serve customer-portal      # React app → http://localhost:4200
npx nx serve employee-dashboard   # Angular app → http://localhost:4201
npx nx dev marketing-site         # Next.js site → http://localhost:3000

# 5. Run the design system in isolation
npx nx storybook design-system    # → http://localhost:4400

# 6. Run tests / lint for everything that changed vs main
npx nx affected --target=lint
npx nx affected --target=test
npx nx affected --target=build

# 7. Run end-to-end tests (Chapter 9) - starts the relevant dev server automatically
npx nx e2e customer-portal-e2e
npx nx e2e employee-dashboard-e2e
```

Per-chapter setup notes (extra env vars, mock servers, seed data) live in that chapter's
own README — check there if `npm install` alone isn't enough for a given feature.

## Design system, standards, and brand

- [`docs/design-system/`](docs/design-system) — WGB logo, color/typography/spacing tokens, brand usage rules (Ch. 6, 7)
- [`docs/coding-standards.md`](docs/coding-standards.md) — naming, linting, testing, commit/PR conventions (Ch. 3)
- [`docs/deployment-standards.md`](docs/deployment-standards.md) — CI/CD, environments, containerization, release process (Ch. 3, 7, 9, 10)
- [`docs/checklists/`](docs/checklists) — new feature, code review, and pre-deployment checklists (Ch. 11)
- [`docs/glossary.md`](docs/glossary.md) — repo-specific terms, each pointing at where it's implemented (Ch. 11)
- [`docs/ai-assisted-development.md`](docs/ai-assisted-development.md), [`CLAUDE.md`](CLAUDE.md), [`.github/copilot-instructions.md`](.github/copilot-instructions.md) — AI-assisted dev configuration (Ch. 11)

## License and attribution

Code samples are provided for educational use alongside the book, per BPB Publications'
terms (program listings may be entered, stored, and executed on a computer system).
World Global Bank (WGB) is a fictional entity created for this book; any resemblance to a
real institution is coincidental. See the disclaimer at the top of this file before
using any part of this repository outside of learning the book's material.
