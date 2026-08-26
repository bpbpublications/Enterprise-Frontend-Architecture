# Chapter 5 — Advanced Frontend Techniques

> Book section: *"Advanced Frontend Techniques"* — micro frontends, Module Federation,
> functional programming concepts, and reactive programming with RxJS.

## What this chapter covers

Patterns that go beyond a single app's internal structure: sharing UI across
independently-deployed applications at runtime (Module Federation), when RxJS is the right
tool for asynchronous state versus a plain signal, and functional programming as an
architectural discipline (pure functions, composition, immutability) rather than an
academic exercise.

## What was built

### 1. Module Federation — a real, separate remote app

`apps/mf-notifications` is a **standalone application**, not a folder inside
customer-portal. It has its own `package.json`, builds and previews independently on port
4210, and exposes exactly one component — `NotificationsBell` — via
`@originjs/vite-plugin-federation` (the Vite-ecosystem implementation of the same idea
Webpack 5 introduced, which is what the book's examples reference).

`apps/customer-portal/vite.config.mf.ts` is a **second, separate build config** from the
app's normal `vite.config.ts`, used only when building customer-portal as a federation
host. This is a deliberate architectural choice, not a limitation worked around: federating
through `vite build && vite preview` is reliable; forcing federation into the everyday `nx
serve` HMR dev loop is not, and there's no reason to slow down or destabilize the dev
experience for the ~95% of work on this app that has nothing to do with federation.

The host-side integration lives behind its own entry point
(`mf-demo.html` / `src/main.mf.tsx`), **not** wired into the main `App.tsx`/`AppLayout` —
so a misconfigured or unreachable remote can never break the real customer-portal build.
`RemoteNotificationsBell.tsx` wraps the federated import in `RemoteBoundary`, an error
boundary that degrades to a plain bell icon if `mf-notifications` is down — a federated
module is a network dependency someone else deploys, and this app treats it like one.

### 2. RxJS where it earns its keep (employee-dashboard)

`cases-list.component.ts`'s search box is the chapter's core example: user keystrokes are a
genuine asynchronous, cancellable event stream, which is exactly what RxJS is for.
`searchControl.valueChanges` flows through `debounceTime(300) → distinctUntilChanged() →
switchMap(term => casesService.search(term))` — `switchMap` cancels any in-flight search
the moment a new keystroke arrives, so a slow response for "cred" can't overwrite the
result for "credit limit" that arrives first. The resulting stream is converted to a signal
once, at the boundary, with `toSignal()` — the template only ever reads a signal.

Contrast this with `AppComponent.isNavCollapsed` (Chapter 2), a plain `signal()` for a
boolean toggle. That's the distinction this chapter's RxJS section makes explicitly:
reach for RxJS when something is genuinely a stream (search, WebSocket feeds, resize
events); reach for a signal when it's just state.

### 3. Functional utilities

`libs/utilities/src/functional/compose.ts` adds `pipe()` and `groupBy()` — small, pure,
dependency-free. Redux Toolkit (already in use since Chapter 2) uses Immer internally, so
every `createSlice` reducer in this repo already writes "mutating-looking" code that
compiles to immutable updates — WGB gets Chapter 5's immutability principle for free from
a tool decision made in Chapter 2, which is worth noticing rather than re-solving.

## Try it yourself

```bash
# Module Federation demo (two terminals):
npx nx build mf-notifications && npx nx run mf-notifications:preview   # remote on :4210
cd apps/customer-portal && npx vite build --config vite.config.mf.ts && npx vite preview --config vite.config.mf.ts --port 4300
# visit http://localhost:4300/mf-demo.html

# RxJS search:
npx nx serve employee-dashboard   # go to /cases, type in the search box, watch requests debounce
npx nx test utilities             # runs compose.spec.ts
```

## What's next

Chapter 6 goes deep on the design system these components already lean on — layout,
forms, accessibility, and internationalization — turning `libs/design-system` from "a
Button and a Card" into a real component library.
