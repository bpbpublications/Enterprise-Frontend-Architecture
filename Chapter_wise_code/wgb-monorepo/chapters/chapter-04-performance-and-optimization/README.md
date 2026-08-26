# Chapter 4 — Performance and Optimization

> Book section: *"Performance and Optimization"* — lazy loading, code splitting, SSR,
> hydration, caching, browser capabilities, Core Web Vitals, and performance monitoring.

## What this chapter covers

Strategies that directly affect what a user experiences in the first few seconds: lazy
loading and code splitting, server-side rendering and hydration, caching (browser, CDN,
and framework-level), and the Core Web Vitals metrics (LCP, CLS, INP) used to measure all
of the above objectively instead of by feel.

## What was built

### 1. Code splitting (customer-portal)

`App.tsx` now lazy-loads `TransactionsPage` with `React.lazy` + `Suspense`, wrapped in a
`RouteLoadingFallback` that renders *inside* the existing `AppLayout` rather than replacing
the whole screen — avoiding the layout shift that would otherwise hurt CLS. `Dashboard`
stays eager since it's the index route and would be fetched immediately anyway; splitting
it would just add a network round trip for no benefit.

`vite.config.ts` adds `manualChunks` to separate React/Router from Redux/Redux Toolkit
into their own vendor chunks — both change far less often than WGB's own feature code, so
they stay cached across deploys instead of being re-downloaded with every release.

### 2. Route preloading (employee-dashboard)

`app.config.ts` adds `withPreloading(PreloadAllModules)` to the router. The *first* route
still loads lazily (fast first paint, nothing fetched until needed), but once the app goes
idle, Angular preloads every other lazy route in the background — by the time a case
worker clicks "Customer Cases," its chunk is typically already cached.

### 3. Streaming SSR (marketing-site)

`/rates` is a new page demonstrating Chapter 4's "Stream HTML" pattern: the page shell
renders and reaches the browser immediately, and the (simulated) slow rates table streams
in afterward inside its own `<Suspense>` boundary — the App Router does this automatically
for any `async` server component. `next.config.js` also adds long-lived,
`immutable` cache headers for hashed static assets (`/_next/static/*`), consistent with
`docs/deployment-standards.md`'s "cache-first for static assets" rule — while explicitly
*not* caching pages themselves, since that's a CDN/region decision made at deploy time.

### 4. Core Web Vitals reporting

`libs/utilities/src/performance/report-web-vitals.ts` wraps the `web-vitals` library so
every app reports CLS/FCP/INP/LCP/TTFB the same way. It's dynamically imported (`await
import('web-vitals')` inside the function) so it never sits on the critical path of the
initial bundle — measuring performance shouldn't cost performance. Wired into
`customer-portal/src/main.tsx`, logging to the console for now; `docs/deployment-standards.md`
covers where this forwards to in production (Sentry/analytics).

### 5. Budgets enforced in CI

- `apps/employee-dashboard/project.json` already had Angular's bundle budgets (Chapter 2);
  this chapter is why they're there.
- `lighthouserc.json` + `.github/workflows/lighthouse.yml` run Lighthouse CI against
  `marketing-site` on every PR that touches it, failing the build if performance drops
  below 0.85, accessibility below 0.9, or CLS exceeds 0.1 — "the pipeline enforces
  policies," not just delivers code (Chapter 9).

## Try it yourself

```bash
npx nx build customer-portal        # inspect dist/apps/customer-portal for the vendor chunk split
npx nx serve customer-portal        # open DevTools > Network, navigate to /transactions, watch the lazy chunk load
npx nx dev marketing-site           # visit /rates, watch the response stream in two pieces
npx @lhci/cli@0.14 autorun          # requires `npx nx build marketing-site` first
```

## What's next

Chapter 5 goes further into advanced techniques that build on this chapter's
code-splitting foundation: Module Federation for true micro frontends, and where RxJS
earns its keep in the Angular app versus a plain signal.
