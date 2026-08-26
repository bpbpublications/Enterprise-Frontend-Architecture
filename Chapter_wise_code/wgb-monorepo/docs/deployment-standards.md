# WGB Deployment Standards

> Book reference: Chapter 9, *"Complete UI Development Journey"* → *"Multi-region
> considerations and CDN integration"* and *"Environment management and feature flags"*;
> Chapter 10 → *"Feature flag and driven deployment strategy"*; Chapter 2's selection of
> GitHub Actions for CI/CD; Chapter 7's Strangler Fig / modernization deployment notes.

## 1. Principle

> "Code should stay the same; configuration should change across environments." — Chapter 9

Environment differences are expressed through configuration (`environment.ts` for
Angular, `.env.*` for React/Next.js, runtime-injected config for containerized deploys) —
never through forked code paths per environment.

## 2. Environments

| Environment | Purpose | Characteristics |
|---|---|---|
| **Development** | Active local work | Mock services, live reload, debug flags, internal API endpoints |
| **Staging / UAT** | Pre-release validation | Mirrors production, real backend APIs, real branding/data, used by QA/business/compliance |
| **Production** | Public-facing | Minified/optimized builds, monitoring (Sentry, LogRocket), audit-compliant logging, feature flags active |

Each environment has its own API base URLs, auth credentials/secrets, feature-flag
defaults, analytics keys, and (for regional builds) branding/regulatory copy. Secrets are
never committed — they are injected at build or runtime via CI secrets / container env vars.

## 3. CI/CD pipeline (GitHub Actions + Nx)

Chapter 2 selects GitHub Actions specifically because it "integrates seamlessly with NX and
supports parallel task execution." `.github/workflows/ci.yml` implements the pipeline shape
described in Chapter 9:

```text
PR opened/updated
   │
   ├─▶ nx affected --target=lint      (only projects touched by the diff)
   ├─▶ nx affected --target=test      (unit + component tests, coverage gate)
   ├─▶ nx affected --target=build     (production artifacts)
   └─▶ nx affected --target=e2e       (Cypress/Playwright critical journeys)
        │
        ▼ (all gates pass + 1 approval)
      merge to main
        │
        ▼
  build & version-tag artifacts (per app, per region where applicable)
        │
        ▼
  deploy to Staging/UAT  ──▶ QA + compliance sign-off
        │
        ▼
  deploy to Production (progressive, behind feature flags)
        │
        ▼
  post-deploy checks: route availability, asset delivery, synthetic monitoring
```

The pipeline enforces policy, not just delivery: minimum test coverage, accessibility
scoring, and bundle-size budgets are checks that can fail the build — matching Chapter 9's
"the pipeline does not merely deliver code; it enforces policies."

## 4. Multi-region & CDN strategy

WGB serves multiple regulatory regions (e.g., GDPR in the EU vs. APAC KYC requirements)
with regional builds rather than one monolithic bundle:

- Regional differences: regulatory notices, i18n copy, currency/date formatting.
- Each regional build is versioned and tagged (`customer-portal@1.4.0-eu`,
  `customer-portal@1.4.0-apac`) and deployed behind a global CDN that routes requests to
  the correct regional bundle.
- Static assets (design-system fonts, icons, the WGB logo) are cache-first at the CDN edge;
  API responses are never cached at the CDN layer.

## 5. Containerization & orchestration

For apps that require SSR or a Node runtime (`marketing-site`, and any BFF from Chapter 7):

- Each deployable app ships a `Dockerfile` (multi-stage: `deps` → `build` → slim runtime
  image) — see each chapter's app folder once introduced.
- Deployed to Kubernetes; `kubectl logs` / `docker logs` are the standard remote-debugging
  path referenced in Chapter 3's debugging section for production/staging issues.
- Static SPAs (`customer-portal`, `employee-dashboard` once built as static bundles) are
  deployed as pre-built artifacts to CDN/object storage rather than containerized — no
  server runtime needed.

## 6. Feature flags (decoupling deploy from release)

Per Chapter 9/10: **deploying code and releasing a feature are different events.**

- Flags live behind a centralized service/provider — `React context` for
  `customer-portal`, an Angular `InjectionToken` for `employee-dashboard` — never as
  inline `if (flagX)` conditionals scattered through components.
- Every flag has: an owner, a default (safe) state, a target rollout (e.g., "5% EU users"),
  and a removal date. Flags without a removal plan are tech debt by Chapter 9's own
  definition ("flag overgrowth").
- Kill switch: any flag can be disabled instantly in production without a code rollback —
  this is the entire point of using flags for risk mitigation.

## 7. Monitoring & observability

- Error tracking: Sentry (or equivalent) wired into all three apps.
- Session/replay debugging: LogRocket (or equivalent) in production.
- Performance: Core Web Vitals tracked continuously (Chapter 4); Lighthouse CI runs in the
  pipeline against key routes with budgets that fail the build on regression.
- Synthetic post-deploy checks confirm route availability and asset delivery before a
  deployment is considered successful.

## 8. Modernization-aware deployment (Strangler Fig)

While legacy and modern frontends coexist during a migration (Chapter 7), deployment
must preserve a single, consistent identity/session context across the legacy shell and the
new micro frontend routes — via a shared identity provider and backend-mediated session
validation, never client-side state sharing across app boundaries.
