# GitHub Copilot instructions for the WGB monorepo

See `CLAUDE.md` (repo root) and `docs/ai-assisted-development.md` for the full
rationale - this file is the same guidance in the shape GitHub Copilot's repo-custom-
instructions convention expects.

## Repository shape

- `apps/` and `libs/` are the live, continuously-evolving codebase. **Suggest edits
  here.**
- `chapters/chapter-NN-*/code/` are point-in-time snapshots, copied verbatim from
  `apps/`+`libs/` at each book chapter's checkpoint. **Never suggest edits inside
  `chapters/*/code/`** - a fix there does not fix the real code and will look done when
  it isn't.

## Before suggesting new code

- Prefer existing `libs/design-system`, `libs/utilities`, `libs/feature-flags`, and
  `libs/auth/*` exports over new bespoke implementations.
- Match the mock/real data-fetching split already used in every `*.api.ts` /
  `*.service.ts` file (`VITE_USE_MOCKS` / `environment.useMocks`).
- Guard new `apps/bff-*` routes the same way sibling routes in the same controller are
  guarded (`JwtAuthGuard`, `RolesGuard`, `@Roles(...)`).
- Check `libs/feature-flags/src/registry.ts` before adding a new rollout flag - reuse the
  `FeatureFlagDefinition` shape (`owner`, `kind`, `rolloutNotes`, `removalDate`) rather
  than an ad hoc boolean.

## Style

- Comments explain *why* a decision was made (often citing a book chapter/section), not
  *what* the next line does.
- Don't introduce a new dependency or bump a pinned version in `package.json` without
  flagging it - versions here are pinned to match the book's stack.
- Match `docs/coding-standards.md` naming conventions: kebab-case files/folders,
  PascalCase React components, standard Angular CLI file suffixes.

Full standards: `docs/coding-standards.md`, `docs/deployment-standards.md`.
