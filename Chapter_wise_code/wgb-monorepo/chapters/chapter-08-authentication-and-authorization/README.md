# Chapter 8 — Authentication and Authorization

> Book section: *"Authentication and Authorization"* — OAuth 2.0/OIDC, token storage and
> refresh, token rotation and reuse detection, secure API consumption (interceptors/
> middleware), route guards, and role-based/attribute-based/permission-based access control.

## What this chapter covers

Everything about *who* is using WGB's apps and *what* they're allowed to do: how identity
is established, how tokens are stored and kept alive without either annoying the user or
staying valid forever, what happens when a refresh token is stolen and reused, and how
routes and API endpoints are protected from unauthorized access - not just hidden from it.

## The honest line between "demo" and "real" in this chapter

Chapter 8 recommends **Authorization Code Flow + PKCE against an external OIDC provider**
(Azure AD, Okta) for both customer- and employee-facing apps - "applications will never
store client secrets in front-end apps." This repository has no external IdP to redirect
to, so `LoginPage`/`login.component` are same-origin forms that call each BFF's `/auth/login`
directly, standing in for that redirect. **Everything downstream of that one simplification
is the real thing**: token issuance, in-memory access tokens, HttpOnly-cookie refresh
tokens, silent refresh, rotation, reuse detection, and server-enforced RBAC. Swapping the
login form for a real `signinRedirect()` against Azure AD would not require touching any of
that.

## What was built

### 1. Token issuance and lifecycle (`libs/auth/token-service` + both BFFs)

- `@wgb/token-service` — shared, framework-agnostic JWT signing/verification (`jsonwebtoken`),
  used identically by both BFFs so they trust the same tokens (one `JWT_SECRET`, standing in
  for "one identity provider" in production).
- **Access tokens**: 15-minute JWTs carrying `sub`, `roles`, `displayName`.
- **Refresh tokens**: 7-day JWTs, but never trusted on their own - `libs/data-access`'s new
  `RefreshToken` table (`familyId`, `tokenHash`, `usedAt`, `revokedAt`) is the real source of
  truth for whether one is still valid.
- **Token rotation + reuse detection** (`auth.service.ts` in both BFFs), matching Chapter 8's
  workflow exactly: redeeming a refresh token marks it `usedAt` and issues a new one in the
  same `familyId`. If a token is presented a *second* time, every token in that family is
  revoked immediately and the caller is forced to re-authenticate - "reuse of R1 triggers a
  server-side alert and session termination."
- **Storage**: refresh tokens live only in an **HttpOnly cookie** (`auth.controller.ts`,
  `cookie-parser` + `res.cookie(..., { httpOnly: true })`); access tokens are returned in the
  JSON body and kept **in memory only** on the client - never `localStorage`.

### 2. Secure API consumption (interceptors, both frameworks)

- **Angular** (`auth.interceptors.ts`): `authTokenInterceptor` and `authErrorInterceptor` are
  close to line-for-line matches of the book's Angular `HttpInterceptor` examples, updated to
  the functional `HttpInterceptorFn` shape Angular 15+ (this repo targets 19) prefers. A 401
  forces logout; a 403 redirects to `/unauthorized` - exactly the book's error-handling table.
- **React** (`auth-provider.tsx`'s `authorizedFetch`): the same behavior without an
  interceptor library - attach the header, and on a 401, refresh-and-retry exactly once
  before giving up and logging out (the book's Axios response-interceptor example, adapted to
  `fetch`).
- **GraphQL**: `OffersPage`'s Apollo `useQuery` attaches the token via per-operation
  `context.headers` - same header, same rule, different transport.

### 3. Authorization: guards and RBAC, enforced twice

- **Server-side (the real boundary)**: `JwtAuthGuard` + `RolesGuard` + `@Roles(...)` on every
  controller and resolver in both BFFs. `bff-customer` only ever grants `customer`;
  `bff-employee` checks for `teller` / `relationship-manager` / `ops-admin`. This is what
  actually stops an unauthorized request - "attribute of the user... resource... environment"
  decisions belong on the server, not just the UI.
- **Client-side (UX, not security)**: `ProtectedRoute` (React, `role` prop) and
  `authGuard`/`roleGuard(...)` (Angular, `canActivate`) are close to verbatim ports of the
  book's own guard examples. They exist so an unauthorized user sees a clean redirect instead
  of a broken screen or a flash of content - never as the actual access-control decision.

### 4. Mock mode still works, on purpose

Every earlier chapter promised "just run `nx serve`, no backend needed." Auth doesn't break
that: both `AuthProvider` (React, `mockUser` prop) and `AuthService` (Angular,
`WGB_AUTH_CONFIG.mockUser`) accept a pre-authenticated user and skip the network entirely
when `VITE_USE_MOCKS`/`environment.useMocks` is true. Flip it to `false` and the exact same
components go through the real login/refresh/rotation flow against a running BFF - nothing
in `DashboardPage`, `TransactionsPage`, `TransferPage`, or `CasesListComponent` changes.

### 5. The hardcoded customer id, retired

`CURRENT_CUSTOMER_ID = 'cus_001'`, present since Chapter 3, is gone. Every page now reads
`session.user.id` (React) or the equivalent Angular signal - falling back to the same mock id
only in mock mode, where there genuinely is no session to read from yet.

## Try it yourself

```bash
# Terminals from Chapter 7, plus:
cd apps/customer-portal
# .env.local: VITE_USE_MOCKS=false
npm run dev
# Visit /login, sign in as maria.alvarez@example.com (any password)

cd apps/employee-dashboard
# environment.ts: useMocks: false
npm start
# Visit /login, sign in as "Rachel Kim" (any password)
```

To see reuse detection fire: open DevTools, copy the `wgb_refresh_token` cookie value, sign
out (which revokes it), then manually POST it to `/api/auth/refresh` - the response is a 401
and, if you'd stayed logged in on another tab, that session is now revoked too.

## What's next

Chapter 9 is the capstone: one feature, built through every layer this repo now has -
design system, BFF, GraphQL, auth, tests - as a single guided journey referencing every
prior chapter by name.
