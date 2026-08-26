# WGB Coding Standards

> Book reference: Chapter 3, *"Development Workflow and Tooling"* (linting, formatting,
> commit hooks, PR validation) and Chapter 9, *"Complete UI Development Journey"* →
> *"Tooling for enforcing standards"*. These standards are enforced, not aspirational —
> every rule below maps to a lint rule, CI check, or commit hook in this repo.

## 1. Guiding principle

> "Best practices are not about following trends; they are about enabling teams to ship
> clean, reliable, and scalable code together." — Chapter 9

At WGB, component reuse through the centralized `libs/design-system` is an
**architectural mandate**, not a suggestion — enforced via Nx module boundaries, Storybook
validation, and CI-enforced linting (see `.eslintrc.json`'s `@nx/enforce-module-boundaries`
rule and `.github/workflows/ci.yml`).

## 2. Tooling stack (Chapter 3 / Chapter 9)

| Concern | Tool | Enforced via |
|---|---|---|
| JS/TS logic & consistency | ESLint (+ `@nx/eslint`, framework-specific plugins) | `npx nx affected --target=lint`, CI |
| Formatting | Prettier | `.prettierrc`, `npm run format:check`, pre-commit |
| Stylesheets / CSS-in-JS | Stylelint | Design-system lib config |
| Pre-commit gate | Husky + lint-staged | `.husky/pre-commit` |
| Module boundaries | Nx `enforce-module-boundaries` | `.eslintrc.json` `depConstraints` |
| Type safety | TypeScript `strict: true` | `tsconfig.base.json` |

Prettier owns formatting (spacing, semicolons, quotes); ESLint owns logic and safety
(unused vars, hook rules, forbidden patterns). They are never configured to fight each
other — `eslint-config-prettier` disables any ESLint formatting rules.

## 3. Naming conventions

- **Files:** `kebab-case` for files and folders (`transaction-summary.tsx`,
  `token-refresh.service.ts`), except React components which use `PascalCase.tsx` for the
  component file itself (`TransactionSummary.tsx`) when co-located with its story/test.
- **React components:** `PascalCase` (`AccountCard`), hooks `useCamelCase`
  (`useTransactionFeed`, matching the WebSocket hook from Chapter 7).
- **Angular:** standard Angular CLI conventions — `feature-name.component.ts`,
  `feature-name.service.ts`, standalone components declared with the `standalone: true`
  flag (Angular 14+, targeted at Angular 19 for new/modernized WGB code per Chapter 7's
  Big Bang case study).
- **CSS custom properties / tokens:** `--wgb-{category}-{name}` (e.g., `--wgb-color-navy-900`).
- **Branches:** `feature/<ticket>-short-description`, `fix/<ticket>-short-description`,
  `chore/...`. Trunk-based with short-lived feature branches merging into `main`.

## 4. Commit & PR conventions

- Conventional Commits (`feat:`, `fix:`, `refactor:`, `chore:`, `docs:`, `test:`) — this is
  what Nx's release tooling and changelog generation key off of (Chapter 2's mention of
  "version updates based on commit messages or PRs").
- Every PR runs `nx affected --target=lint,test,build,e2e` in CI before merge is allowed
  (Chapter 9: *"Regressions are prevented at the pull request stage, not during staging"*).
- At least one reviewer approval required; design-system (`libs/design-system`) changes
  require a design-system codeowner review in addition.

## 5. Testing pyramid (Chapter 9 → *"Testing and quality assurance"*)

| Layer | Tools | Scope |
|---|---|---|
| Unit | Jest, Angular Testing Library / React Testing Library | Pure functions, hooks, services, reducers |
| Component/integration | Testing Library + Jest, Storybook interaction tests | Component behavior, accessibility roles |
| Visual regression | Storybook + Chromatic-style snapshotting on every PR | Design-system components |
| End-to-end | Cypress / Playwright | Critical user journeys (login, transaction feed, dashboard) |

Minimum coverage gate for `libs/` (shared code): **80% lines**. Application-level (`apps/`)
code targets meaningful coverage of business logic over raw percentage — see each
chapter's README for the specific journeys under test.

## 6. TypeScript standards

- `strict: true` workspace-wide (`tsconfig.base.json`). No new `any` without a
  `// eslint-disable-next-line @typescript-eslint/no-explicit-any` and a comment
  explaining why.
- Shared types for cross-app contracts (e.g., a `Transaction`, `Account`, `UserSession`)
  live in `libs/utilities` and are imported via the `@wgb/utilities` path alias — never
  duplicated per-app.

## 7. Accessibility (Chapter 6)

- All interactive design-system components ship with correct ARIA roles/labels and are
  keyboard-navigable by default — this is a component acceptance criterion, not a
  follow-up ticket.
- Automated axe-core checks run in Storybook and in Cypress/Playwright E2E suites.

## 8. Library versioning (Chapter 2)

Shared libraries (`libs/design-system`, `libs/utilities`, `libs/auth/*`) use **Semantic
Versioning**: `MAJOR.MINOR.PATCH` — breaking / feature / fix. A `MAJOR` bump in
`design-system` is a signal every consuming app's team must actively review, not silently
absorb.
