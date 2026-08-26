# Chapter 11 — Resources, AI Tooling, and Strategic Future

> Book section: *"Resources, AI Tooling, and Strategic Future"* — reference material,
> checklists, and AI-assisted development configuration as repository tooling, plus a
> forward-looking close to the WGB code journey.

## What this chapter covers

Chapters 1–10 built WGB's platform and walked it through a full delivery lifecycle.
Chapter 11 doesn't add another feature - it adds the reference material a team (or a
reader working alone) actually reaches for once the initial build is done: checklists
that turn earlier chapters' principles into a repeatable process, a glossary tying
repo-specific terms back to where they're implemented, and AI-assisted development
configuration treated as a first-class repo artifact rather than personal chat history.

## What was built

### 1. Checklists (`docs/checklists/`)

Three checklists, each corresponding to a phase Chapter 9 already described in prose:

- **`new-feature-checklist.md`** - research through continuous improvement, structured
  exactly like Chapter 9's lifecycle and cross-referencing the account-nickname-editing
  capstone as a worked example of every step.
- **`code-review-checklist.md`** - what a human reviewer checks that CI can't (ownership
  checks on writes, pattern consistency, honesty about what's simplified).
- **`pre-deployment-checklist.md`** - split by Staging/UAT vs. Production, including
  confirming rollout-flag defaults and kill-switch behavior before a release - Chapter
  10's feature-flag discipline made procedural, not just architectural.

### 2. AI-assisted development (`docs/ai-assisted-development.md`, `CLAUDE.md`,
   `.github/copilot-instructions.md`)

The book's guidance treats AI-assisted development as something a repository should
configure for, not something left to each engineer's personal prompting habits.
`docs/ai-assisted-development.md` explains the reasoning and the prompting patterns that
work well against this specific codebase; `CLAUDE.md` and
`.github/copilot-instructions.md` are the same guidance in the two shapes Claude Code and
GitHub Copilot's repo-custom-instructions conventions expect, so either tool - or a human
reading either file - gets consistent context.

The single most important rule either file states: **`chapters/*/code/` is a snapshot,
never edit it directly; all real work happens in `apps/`+`libs/`.** This is exactly the
kind of repo-specific convention a generic AI assistant gets wrong by default, and it's
the reason this file exists at all rather than relying on the assistant's general
training.

### 3. Templates (`.github/`)

- **`PULL_REQUEST_TEMPLATE.md`** - a checklist-shaped PR description that mirrors
  `docs/coding-standards.md` and the feature-flag/snapshot rules above, so they're
  visible at the moment a contributor opens a PR, not just filed away in `docs/`.
- **`ISSUE_TEMPLATE/bug_report.md`** and **`ISSUE_TEMPLATE/feature_request.md`** - ask for
  the environment tier and (for feature requests) a sketched `FeatureFlagDefinition` up
  front, so Chapter 10's flag discipline starts at the idea stage, not as an
  afterthought during implementation.

### 4. Resources (`docs/glossary.md`)

A glossary of terms used throughout this repository (BFF, RBAC, Strangler Fig, kill
switch vs. rollout flag, snapshot, and more), each pointing at where it's actually
implemented rather than defined only in the abstract - consistent with this whole
repo's approach of pairing every architectural concept with real, runnable code.

## Strategic future

The book's own closing note, reflected here rather than restated: architecture is a set
of decisions made under the constraints and knowledge available at the time, recorded
(Chapter 1's ADR), and revisited as those constraints change - not a fixed blueprint. A
few concrete directions a reader could take this repository next, each building directly
on what already exists:

- **Real percentage-based flag rollouts** - `libs/feature-flags` documents rollout
  percentages in `rolloutNotes` but only enforces environment-level booleans (see Chapter
  10's honest scope note); stable per-user bucketing is a natural, self-contained next
  project.
- **A real identity provider** - swap `LoginPage`/`login.component`'s same-origin form for
  `signinRedirect()` against Azure AD/Okta (Chapter 8's recommended flow); nothing
  downstream of login needs to change.
- **Testing Library adoption** - this repo's specs are all reducer/service/thunk-level
  Jest tests; component-render tests with React/Angular Testing Library
  (`docs/coding-standards.md` §5's stated intent) are a logical next layer.
- **A real flag service** - `resolveFlags()` is the one seam a provider like LaunchDarkly
  or Unleash would replace; every call site (`useFeatureFlag`, `FeatureFlagsService`)
  stays the same.

## Try it yourself

There's no new app code to run in this chapter - it's entirely reference material. Start
here:

```text
docs/checklists/new-feature-checklist.md
docs/checklists/code-review-checklist.md
docs/checklists/pre-deployment-checklist.md
docs/ai-assisted-development.md
docs/glossary.md
CLAUDE.md
.github/copilot-instructions.md
.github/PULL_REQUEST_TEMPLATE.md
```

## This is the end of the guided chapter journey

`apps/` and `libs/` now hold one coherent WGB platform built up over eleven chapters. If
you're following along in the book, go back through `chapters/chapter-01-...` onward at
your own pace - every chapter's `README.md` still points at exactly the code that
illustrates it.
