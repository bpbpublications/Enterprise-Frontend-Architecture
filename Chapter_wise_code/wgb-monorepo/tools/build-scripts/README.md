# tools/build-scripts

> Book reference: Chapter 3, *"Development Workflow and Tooling"*.

`.github/workflows/ci.yml` calls `nx affected --target=...` directly for lint, test,
build, and e2e - that's been sufficient at this repository's size, so no custom Nx
generators or CI helper scripts exist yet.

This folder is reserved for the day one is genuinely needed - the book's tooling section
mentions custom Nx generators (e.g., scaffolding a new BFF module with the guard/service/
controller shape already established in `apps/bff-customer`) as a natural next step once
a team is creating enough new modules that copy-pasting an existing one stops being
faster than generating it. Add that generator here when that day comes, rather than
before there's a real use for it.
