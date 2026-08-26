# Pre-Deployment Checklist

> Book reference: Chapter 9's CI/CD pipeline shape, Chapter 10's feature-flag-driven
> deployment strategy, `docs/deployment-standards.md` in full. Run through this before a
> release reaches Staging/UAT, and again before Production.

## Before Staging/UAT

- [ ] `nx affected --target=lint,test,build,e2e` is green on the merge commit.
- [ ] Environment config for the target tier is correct - no hardcoded
      development-only values leaking through (`.env.staging` / `environment.staging.ts`
      reviewed, not assumed).
- [ ] New/changed feature flags default to the intended state for `staging` in
      `libs/feature-flags/src/registry.ts`.
- [ ] Any new BFF route has been exercised against the real database (not just mocks) at
      least once.

## QA / compliance sign-off (Staging/UAT)

- [ ] Functional walkthrough of the changed journey(s) against the real backend.
- [ ] Accessibility spot-check (keyboard-only pass through the changed screens).
- [ ] Regional/regulatory copy reviewed if the change touches customer-facing text
      (`docs/deployment-standards.md` §4).

## Before Production

- [ ] Rollout flags intended to stay off at launch are confirmed off in
      `defaultsByEnvironment.production`.
- [ ] Kill switches for any recently-shipped risky feature are confirmed working (flip
      off in staging, confirm the feature actually disables, flip back on).
- [ ] Monitoring/alerting exists for the changed surface (Sentry/LogRocket wiring,
      Lighthouse CI budgets still passing - `docs/deployment-standards.md` §7).
- [ ] Rollback plan is known before deploying, not improvised after something breaks.

## After Production deploy

- [ ] Synthetic post-deploy checks pass (route availability, asset delivery -
      `docs/deployment-standards.md` §3).
- [ ] Error rate and Core Web Vitals watched for the first release window, not just
      checked once immediately after deploy.
- [ ] Any flag flipped on for this release has its removal date tracked - don't let it
      become permanent tech debt silently.
