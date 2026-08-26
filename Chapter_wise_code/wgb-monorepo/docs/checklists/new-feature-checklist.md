# New Feature Checklist

> Book reference: Chapter 9's lifecycle (research → design → development → testing →
> deployment → monitoring → continuous improvement), Chapter 10's feature-flag
> discipline. Walk through this top to bottom for anything bigger than a copy fix - see
> `chapters/chapter-09-.../README.md`'s account-nickname-editing walkthrough for a worked
> example of every step below.

## 1. Research and requirements

- [ ] The requirement is written down somewhere before code starts (ticket, ADR, or PR
      description) - not just implied by a Slack message.
- [ ] Non-functional requirements are explicit: who's allowed to use this (RBAC), does it
      need to work in mock mode, does it touch money/PII (extra review).

## 2. Design

- [ ] Checked `libs/design-system` for an existing component/pattern before designing a
      new one.
- [ ] For anything editing data: in-place editing considered for low-risk single-field
      changes vs. a dedicated screen for higher-stakes actions (Chapter 9's guidance).

## 3. Development

- [ ] Data layer changes (if any) reviewed for whether they need a Prisma migration.
- [ ] New BFF routes guarded (`JwtAuthGuard` + `RolesGuard` + `@Roles(...)`), matching
      neighboring routes in the same controller.
- [ ] New client-side data access follows the mock/real split
      (`VITE_USE_MOCKS`/`environment.useMocks`).
- [ ] New Redux thunks/Angular service methods have their own pending/fulfilled/rejected
      (or equivalent) handling - not folded into an unrelated existing one.

## 4. Feature flags (skip if this ships to 100% immediately with no rollback concern)

- [ ] Registered in `libs/feature-flags/src/registry.ts` with an `owner`.
- [ ] `kind: 'rollout'` has a `removalDate`; `kind: 'kill-switch'` is justified as a
      genuinely permanent operational control, not a rollout flag that forgot its date.
- [ ] Default per environment (`development`/`staging`/`production`) chosen deliberately,
      not copy-pasted from another flag.

## 5. Testing

- [ ] Unit test for new reducer/service/thunk logic.
- [ ] E2E spec added or updated if this is a journey a user would actually walk through
      end to end (not every permutation - see `docs/coding-standards.md` §5).
- [ ] Accessibility: keyboard-navigable, labeled, checked against
      `docs/coding-standards.md` §7.

## 6. Deployment

- [ ] No forked code path per environment - configuration only
      (`docs/deployment-standards.md` §1).
- [ ] `nx affected --target=lint,test,build,e2e` passes.

## 7. Monitoring

- [ ] Anything genuinely new/risky has a way to notice if it's failing in production
      (error tracking, a log line, a synthetic check) - doesn't need to be elaborate for
      a small feature, but shouldn't be silent.

## 8. Continuous improvement

- [ ] Known follow-ups are written down (in the PR description or a follow-up ticket),
      not left implicit - future readers/contributors shouldn't have to guess what was
      deliberately deferred versus simply forgotten.
