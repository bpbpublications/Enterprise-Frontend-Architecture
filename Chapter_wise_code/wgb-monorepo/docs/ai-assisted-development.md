# AI-Assisted Development at WGB

> Book reference: Chapter 11, *"Resources, AI Tooling, and Strategic Future"* —
> AI-assisted development as a repo-tooling concern, not just an individual habit.

## 1. Guiding principle

An AI coding assistant (GitHub Copilot, Claude, or similar) is only as consistent as the
context it's given. WGB treats that context as a repo artifact - checked in, reviewed,
and updated alongside the code it describes - rather than something each engineer
re-explains in a chat window every time. This file, `CLAUDE.md` (repo root), and
`.github/copilot-instructions.md` are that artifact, in the two shapes different tools
expect it.

## 2. What every assistant should already know about this repo

Rather than repeat WGB's standards here, both `CLAUDE.md` and
`.github/copilot-instructions.md` point at the same three documents every human
contributor already reads:

- [`docs/coding-standards.md`](./coding-standards.md) - naming, testing pyramid,
  TypeScript rules, accessibility baseline.
- [`docs/deployment-standards.md`](./deployment-standards.md) - environments, feature
  flags, CI/CD shape.
- [`docs/design-system/brand-guidelines.md`](./design-system/brand-guidelines.md) - when
  a UI change should reach for an existing `libs/design-system` component instead of a
  bespoke one.

The instructions files add the things a standards doc doesn't usually say out loud but a
contributor picks up by osmosis after a week on the team - see §3.

## 3. The one rule generic instructions always miss: chapters/ vs. apps/+libs/

This repository is organized two ways at once (see the root `README.md`): `apps/` and
`libs/` are the single, continuously-evolving WGB platform; `chapters/chapter-NN-*/code/`
are **full point-in-time snapshots** of `apps/`+`libs/`, one per book chapter, copied
verbatim - never hand-edited independently.

This is the single most important thing an AI assistant working in this repo needs to
know, because it is exactly the kind of repo-specific convention a generic model will
get wrong by default:

- **Always edit `apps/` and `libs/`.** Never edit a file under `chapters/*/code/`
  directly - it will silently drift from the "current" codebase and from every later
  chapter's snapshot, which is the one thing this structure exists to prevent.
- After a chapter's features land in `apps/`+`libs/`, that chapter's `code/` folder is
  refreshed with a full copy (`cp -r apps libs chapters/chapter-NN-*/code/`) - not a
  targeted diff, not a partial update.
- A chapter's own `README.md` (prose) is the one thing that *is* hand-written per
  chapter and never copied.

An assistant that doesn't know this rule will "helpfully" fix a bug in
`chapters/chapter-07-.../code/apps/bff-customer/...` and leave the actual bug sitting in
`apps/bff-customer/...` untouched - worse than not fixing it at all, because it looks
fixed.

## 4. Prompting patterns that work well here

- **Point at the pattern, not just the goal.** "Add a `PATCH` endpoint for X, following
  the same ownership-check-then-guard shape as `AccountsController.rename` /
  `AccountsService.renameAccount`" gets far more consistent output than "add an endpoint
  to update X."
- **Name the mock/real split explicitly.** Every data-fetching function in this repo
  branches on `VITE_USE_MOCKS`/`environment.useMocks` (see any `*.api.ts` or Angular
  `*.service.ts`). An assistant asked to "add a new API call" without this context will
  often write a real-only fetch and silently break every earlier chapter's "just run it,
  no backend needed" promise.
- **State the guard requirement up front for anything under `apps/bff-*`.** "Guarded like
  the existing routes in this controller" is enough context once `JwtAuthGuard` +
  `RolesGuard` + `@Roles(...)` exist elsewhere in the same file for the model to copy
  correctly.
- **Ask for the honest gaps.** This repo's own READMEs (Chapter 7's Strangler Fig note,
  Chapter 8's "demo login form" callout, Chapter 10's percentage-rollout scope note) model
  the tone WGB wants from AI-assisted work too: say plainly what's simulated for the
  demo versus what's the real, production-shaped implementation. Don't let generated code
  or docs imply more than what's actually there.

## 5. What AI assistance is not used for here

Consistent with `docs/coding-standards.md` §4 (PR review, CI gates), AI-generated code in
this repo goes through the same review and CI pipeline as anyone else's - it is not
merged on the strength of "an AI wrote it" or exempted from lint/test/coverage gates. AI
assistance here is a drafting aid, not a review substitute.
