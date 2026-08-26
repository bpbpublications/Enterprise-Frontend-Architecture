# tools/linting-config

> Book reference: Chapter 3, *"Development Workflow and Tooling"*.

WGB's actual ESLint and Prettier configuration lives at the workspace root
(`.eslintrc.json`, `.prettierrc`) and applies to every app and lib uniformly - one
standard, not one per project, per `docs/coding-standards.md` §1's "component reuse
through the centralized design system is an architectural mandate" principle applied to
tooling as well as code.

This folder is intentionally empty right now. It's reserved for the day a specific
project genuinely needs an override the root config can't express (for example, a
stricter ruleset for generated Prisma client code in `libs/data-access`) - at that point,
a project-specific config would live here rather than being improvised inline in that
project's own folder. Until that need is real, adding speculative config here would just
be complexity nobody's using.
