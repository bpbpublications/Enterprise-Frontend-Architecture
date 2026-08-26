# Chapter 6 — User Interface and Interactions

> Book section: *"User Interface and Interactions"* — layout systems, page composition,
> interaction models, accessibility, internationalization, form architecture, responsive
> design.

## What this chapter covers

Everything about how WGB's applications actually feel to use: consistent layout primitives,
forms that are accessible by construction rather than by afterthought, a real (if small)
internationalization layer, and responsive behavior that changes layout structure at
breakpoints rather than just shrinking things.

## What was built

### 1. Layout and form primitives (`libs/design-system`)

- **`Stack`** — the flexbox layout primitive every feature should reach for instead of
  hand-rolled `display: flex` + hardcoded margins. Gaps are token keys (`gap="4"`), not
  raw pixels.
- **`TextField` / `Select`** — labeled fields with `aria-describedby`/`aria-invalid` wired
  automatically whenever an `error` prop is set, and a real `<label for>` always present.
  This is Chapter 6's "form architecture" section made structurally true rather than a
  convention someone has to remember per form.
- **`VisuallyHidden`** — screen-reader-only content, for icon-only controls that need a
  text alternative without a visible label.
- Storybook's `@storybook/addon-a11y` is now enabled (`libs/design-system/.storybook/main.ts`),
  running axe-core against every story so accessibility issues surface while a component is
  being built, not just in CI.

### 2. A real internationalization layer

`libs/utilities/src/i18n/translations.ts` is intentionally small — a typed dictionary for
`en`/`de` and a `translate(key, locale)` function that falls back to English rather than
printing a raw key on screen. It's wired into `customer-portal`'s Redux `ui` slice
(`locale` field) and the app header now has a **working** language switcher — not a
decorative dropdown — that changes every nav label and the Transfer form live. This proves
the i18n architecture rather than just asserting it exists.

### 3. Transfer money — the form architecture example, in the real app

`features/transfer/TransferPage.tsx` is new: a full form built from `Select` + `TextField`
+ `Stack` + `Button`, validated with the *exact same* `isValidAccountNumber` /
`validateTransferAmount` functions from `@wgb/utilities` that Chapter 7/8 will later
enforce again on the server — one validation rule, defined once, not duplicated and
potentially drifting between client and server. Success is announced through an
`aria-live="polite"` region so screen reader users hear confirmation without their focus
being moved. There's no real money-movement backend behind this (and never will be — see
the file's own comment); the point is the form architecture, not a transfer engine.

### 4. Responsive design, structurally

Both `AppLayout.css` (customer-portal) and `app.component.scss` (employee-dashboard) add
the same breakpoint rule: below 640px, the fixed sidebar becomes a horizontal, scrollable
tab strip above the content — an actual layout restructuring, not just smaller versions of
the same fixed layout. Written twice (React CSS, Angular SCSS) because the two apps don't
share a stylesheet, not because the responsive *rule* differs — one design system, applied
consistently.

## Try it yourself

```bash
npx nx storybook design-system    # TextField stories, with the a11y panel open
npx nx serve customer-portal      # visit /transfer, submit with an invalid account number
                                   # then switch Language to Deutsch and watch nav/form labels change
npx nx test utilities             # runs translations.spec.ts, account-validation.spec.ts
```

Resize the browser below ~640px on either app to see the responsive nav restructure.

## What's next

Chapter 7 is the big one: a real NestJS backend (two BFFs — customer and employee-facing),
SQLite via Prisma seeded from this repo's sample data, GraphQL, and a live WebSocket
transaction feed — the point where `VITE_USE_MOCKS`/`environment.useMocks` finally flips to
`false`.
