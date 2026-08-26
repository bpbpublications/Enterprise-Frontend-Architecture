## What changed and why

<!-- Link the book chapter/section this relates to, if any. -->

## Checklist

- [ ] `nx affected --target=lint,test,build` passes locally
- [ ] New/changed logic has a Jest unit test (`docs/coding-standards.md` §5)
- [ ] If this touches an `apps/bff-*` route: it's guarded the same way sibling routes are
      (`JwtAuthGuard` + `RolesGuard` + `@Roles(...)`)
- [ ] If this touches `apps/` or `libs/` behavior that a chapter snapshot documents: the
      relevant `chapters/chapter-NN-*/code/` folder has been refreshed with a full copy,
      not a partial edit
- [ ] If this adds a feature flag: it's registered in `libs/feature-flags/src/registry.ts`
      with an owner, a `kind`, and (for `kind: 'rollout'`) a `removalDate`
- [ ] No new `any` without a `// eslint-disable-next-line` and a comment explaining why
- [ ] Accessibility: interactive elements are keyboard-navigable and correctly labeled
      (`docs/coding-standards.md` §7)

## Screenshots / recordings (UI changes only)

<!-- Optional but encouraged for anything visual. -->
