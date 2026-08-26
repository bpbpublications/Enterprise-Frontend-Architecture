# WGB Brand & Design System Guidelines

> Book reference: Chapter 6, *"User Interface and Interactions"* (layout, accessibility,
> design tokens at the component level) and Chapter 7, *"Integrations and Modernization"* →
> *"building scalable design systems, reusable component libraries, design tokens, theming
> strategies, governance models, and consistency across products, brands, and regions."*
> This document is the concrete artifact those sections describe, applied to WGB.

## 1. Why WGB has a design system

WGB runs three frontend applications on two frameworks (React and Angular) plus a
server-rendered marketing site (Next.js). Without a shared system, each team re-solves
color, type, spacing, and component behavior independently, and the bank ends up with
three different "blues" and three different button paddings. The design system in
`libs/design-system` exists to make **consistency the path of least resistance**, not a
policy someone has to enforce by hand — the same governance argument the book makes in
Chapter 7.

## 2. Logo

| Asset | File | Use |
|---|---|---|
| Mark only | `logo/wgb-mark.svg` | App icons, favicons, avatar badges, compact nav |
| Horizontal lockup (light bg) | `logo/wgb-lockup.svg` | Primary usage — headers, docs, marketing site |
| Horizontal lockup (dark bg) | `logo/wgb-lockup-dark.svg` | Dark-mode headers, footers, dark hero sections |
| Favicon | `logo/wgb-favicon.svg` | Browser tab icon |

**Construction:** a shield (trust, security — appropriate for a regulated financial
institution) containing a globe grid (global reach), with three ascending bars at its base
signaling growth. This mirrors WGB's own positioning throughout the book: a global,
security-conscious, digitally modernizing bank.

**Clear space:** maintain clear space around the mark equal to the height of the shield's
top edge (i.e., do not let other UI crowd closer than ~1 mark-height on any side).

**Minimum size:** mark: 24px height. Full lockup: 120px width.

**Don'ts:** do not recolor the shield outside the approved palette, do not stretch
non-uniformly, do not place the light lockup on a background darker than `neutral.slate-200`.

## 3. Color

Source of truth: [`tokens/colors.json`](tokens/colors.json). Never hardcode hex values in
component code — reference the generated CSS custom properties (`--wgb-color-*`) or the
TypeScript `tokens` export from `@wgb/design-system/tokens`.

- **Brand navy** (`navy-900` `#0B2545`) — primary brand color, headers, primary buttons.
- **Brand gold** (`gold-500` `#D4AF37`) — accents, CTAs, growth/positive indicators. Use
  sparingly — it is an accent, not a background color.
- **Semantic colors** (`success` / `danger` / `warning` / `info`) are reserved for
  transaction states and system feedback (e.g., the debit/credit feed in Chapter 7's
  WebSocket example) — never reuse them for purely decorative purposes.
- All text/background pairings must meet **WCAG 2.1 AA** contrast (4.5:1 for body text),
  per the accessibility requirements in Chapter 6.

## 4. Typography

Source of truth: [`tokens/typography.json`](tokens/typography.json). Base typeface is
**Inter**, used identically across the React, Angular, and Next.js apps so the product
feels like one bank, not three teams. A `fontSize` scale (`xs`→`4xl`) and consistent
`lineHeight` pairing prevent ad hoc pixel values in component styles.

## 5. Spacing, radius, elevation

Source of truth: [`tokens/spacing.json`](tokens/spacing.json). A 4px base grid. Components
must build their padding/margin from this scale rather than arbitrary pixel values, so
that density stays consistent as the Customer Portal, Employee Dashboard, and Marketing
Site evolve independently.

## 6. Token pipeline (how these files become real styles)

```text
docs/design-system/tokens/*.json   (source of truth — this document set)
        │
        ▼
libs/design-system/src/tokens/     (build step: JSON → CSS custom properties
                                     + TS constants, generated for both
                                     React/Next.js and Angular consumption)
        │
        ├──▶ apps/customer-portal   (Tailwind config extends these tokens)
        ├──▶ apps/marketing-site    (same Tailwind config, shared)
        └──▶ apps/employee-dashboard (Angular SCSS variables generated
                                       from the same JSON)
```

This is the practical implementation of Chapter 7's theming/governance guidance:
**one JSON source, many framework-specific outputs**, so a rebrand or theme change is a
token edit, not a hunt-and-replace across three codebases.

## 7. Governance

- Token and component changes go through `libs/design-system` and are versioned with
  SemVer (see `docs/coding-standards.md` → Versioning). A `MAJOR` bump in
  `@wgb/design-system` means a breaking visual or API change for every consuming app.
- Component proposals and visual review happen in Storybook (`npx nx storybook
  design-system`) before merge — this is WGB's design/engineering handoff point,
  referenced in Chapter 9's UI development journey.
