# Chapter 10 — Case Studies and Practical Application

> Book cross-references: Chapter 9 → *"Environment management and feature flags"*;
> Chapter 10 → *"Feature flag and driven deployment strategy"*. See also
> `docs/deployment-standards.md` §2 (environments) and §6 (feature flags), which this
> chapter's code implements directly.

## What this chapter covers

Chapter 9 established the principle - *"deploying code and releasing a feature are
different events"* - and `docs/deployment-standards.md` wrote down the rules. Chapter 10
is where that principle becomes code: a real flag registry, a real binding into both
frameworks this repo uses, and two flags actually gating real features that already
exist in the app, not a toy example built just to demonstrate the pattern.

## What was built

### 1. `libs/feature-flags` — one registry, two framework bindings

`src/registry.ts` is WGB's single source of truth for every flag, and it enforces the
book's rule structurally, not just by convention: every `FeatureFlagDefinition`
(`src/types.ts`) requires an `owner`, a `kind` (`'rollout'` or `'kill-switch'`),
`rolloutNotes`, and a `removalDate` - `null` only for kill switches, which are the one
documented exception to *"flags without a removal plan are tech debt."*

`src/resolve-flags.ts` turns the registry into a plain `{ flagKey: boolean }` map for one
`WgbEnvironment` (`'development' | 'staging' | 'production'`). That's the entire runtime:
no network call, no polling, no remote config service - WGB's demo scale doesn't need
one, and this module is exactly where a real provider (LaunchDarkly, Unleash, an
in-house admin panel) would slot in later without any call site changing.

Two bindings sit on top of the same resolved map:

- **`src/react/`** — `FeatureFlagsProvider` (a `React.Context`) + `useFeatureFlag(key)` /
  `useFeatureFlags()` hooks, matching `docs/deployment-standards.md` §6's *"React context
  for customer-portal"* exactly.
- **`src/angular/`** — `FEATURE_FLAGS` (an `InjectionToken`) + `provideFeatureFlags()` +
  `FeatureFlagsService.isEnabled(key)`, matching *"an Angular `InjectionToken` for
  employee-dashboard."* Deliberately shaped like `libs/auth/angular-auth`'s
  `WGB_AUTH_CONFIG`/`provideWgbAuth()` pair from Chapter 8 - this repo now has two
  examples of the same "config token provided once in `app.config.ts`" pattern.

### 2. Two flags, gating two real features

- **`accountNicknameEditing`** (`kind: 'kill-switch'`) gates the *ability to edit* an
  account nickname - Chapter 9's capstone feature. The *read* path (seeing your
  nickname) is never gated. `AccountNicknameEditor.tsx` checks
  `useFeatureFlag('accountNicknameEditing')` before rendering the edit affordance at
  all; flip it off and every customer instantly sees a plain, read-only label - no code
  rollback, exactly the risk-mitigation case `docs/deployment-standards.md` §6
  describes.
- **`liveTransactionFeedRollout`** (`kind: 'rollout'`, `removalDate: 2026-10-15`) gates
  the WebSocket "Live feed" card (Chapter 7) as a genuine gradual rollout: on in
  development/staging, off by default in production pending latency/error review at "5%
  of EU customers, expanding weekly" (the flag's `rolloutNotes`). `DashboardPage.tsx`
  checks it alongside the existing mock/real switch - both must be true for the feed to
  render or connect.
- **`caseAssigneeColumn`** (`kind: 'rollout'`, `removalDate: 2026-11-01`) gates the
  "Assigned to" column in the Employee Dashboard's case queue
  (`CasesListComponent`/`cases-list.component.html`) - on in dev/staging for branch-staff
  feedback, off in production until a wider case-ownership UI is ready.

**Honest scope note:** the registry's `rolloutNotes` field documents a percentage-based
production rollout target ("5% of EU customers"), but the code here only enforces a
boolean per environment tier - there's no per-user hashing/bucketing. A real
percentage rollout would need a stable per-user bucket (hash the customer id into 0-99
and compare against a target percentage) computed alongside `resolveFlags()`; that's a
natural next step for a reader extending this chapter, not something silently faked
here.

### 3. Three environment tiers, both frontends

`docs/deployment-standards.md` §2 (Development / Staging-UAT / Production) is now real
config, not just a table:

- **`customer-portal`** (Vite): `.env.development`, `.env.staging`, `.env.production` set
  `VITE_APP_ENV` (read by `main.tsx` to resolve flags) alongside the existing
  `VITE_USE_MOCKS`/`VITE_API_BASE_URL`. Build any tier with `vite build --mode <tier>`.
- **`employee-dashboard`** (Angular): a new `environment.staging.ts` joins the existing
  `environment.ts`/`environment.prod.ts`, each exporting a `name` field
  (`'development' | 'staging' | 'production'`) that `app.config.ts` passes straight into
  `resolveFlags()`. `project.json` gained a matching `staging` build/serve configuration,
  wired with `fileReplacements` the same way `production` already was.

## Try it yourself

```bash
cd apps/customer-portal
npm run dev                 # development tier - both flags' dev defaults apply
# Dashboard: nickname editing works; Live feed only appears once you also
# set VITE_USE_MOCKS=false and start bff-customer (Chapter 7/8).

npx vite build --mode staging      # staging tier
npx vite build --mode production   # production tier - liveTransactionFeedRollout is off

cd ../employee-dashboard
npx nx serve employee-dashboard                         # development - Assigned to column shows
npx nx serve employee-dashboard --configuration=staging  # staging - same as dev for this flag
npx nx build employee-dashboard --configuration=production # production - Assigned to column hidden

# Unit tests covering the flag logic itself:
nx test feature-flags
nx test customer-portal      # accounts.slice.spec.ts's renameAccountNickname cases
nx test employee-dashboard   # cases-list.component.spec.ts's flag-gating cases
```

## What's next

Chapter 11 closes the book's code journey out: checklists, templates, and AI-assisted
development configuration as repo tooling - the reference material a reader takes with
them after finishing the WGB build.
