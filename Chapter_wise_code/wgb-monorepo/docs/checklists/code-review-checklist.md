# Code Review Checklist

> Book reference: Chapter 3 (tooling that enforces standards), Chapter 9's *"Regressions
> are prevented at the pull request stage, not during staging."* This is the checklist a
> WGB reviewer runs through - CI already enforces the mechanical parts (lint, type-check,
> coverage gate); a human reviewer is for the parts CI can't check.

## Correctness and scope

- [ ] The PR does what its description says, and only that - unrelated drive-by changes
      are called out separately or split into their own PR.
- [ ] If this changes `apps/` or `libs/` behavior, no stray edits were made inside
      `chapters/*/code/` (those are snapshots - see `CLAUDE.md`).

## Security and auth (if applicable)

- [ ] New BFF routes are guarded, not left open by omission.
- [ ] Ownership is checked server-side before a write (e.g. does this account/case belong
      to the requesting user), not just filtered client-side.
- [ ] No secret, token, or credential is logged, committed, or sent to the client that
      shouldn't be.

## Consistency with existing patterns

- [ ] Reuses `libs/design-system` components rather than re-implementing a button/field/
      card from scratch.
- [ ] Matches the mock/real data-fetching split already established in the file/feature
      being touched.
- [ ] New feature flags follow `libs/feature-flags`'s `FeatureFlagDefinition` shape.

## Tests

- [ ] Tests actually exercise the new behavior, not just "renders without crashing."
- [ ] A failing test was seen to fail before the fix, when practical (proves the test
      would have caught the bug).

## Readability

- [ ] Comments explain *why*, not *what* - the code itself should already say what it
      does.
- [ ] Naming matches `docs/coding-standards.md` §3.

## Honesty

- [ ] Anything simplified, mocked, or deferred for this PR is stated plainly in a comment
      or the PR description - not silently implied to be complete.
