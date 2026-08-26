import { Injectable, inject, signal } from '@angular/core';
import { HttpClient, HttpContext, HttpContextToken } from '@angular/common/http';
import { Router } from '@angular/router';
import { catchError, firstValueFrom, of, tap } from 'rxjs';
import { decodeJwtPayload } from './decode-jwt';
import { WGB_AUTH_CONFIG } from './auth-config';
import type { WgbAuthStatus, WgbRole, WgbSession, WgbUserProfile } from './session.types';

interface AccessTokenClaims {
  sub: string;
  roles: WgbRole[];
  displayName: string;
  exp: number;
}

/**
 * `SKIP_AUTH` marks the login/refresh calls themselves so
 * `authTokenInterceptor` doesn't try to attach an (nonexistent, about to
 * be replaced) access token to the very requests that establish one -
 * see auth.interceptors.ts.
 */
export const SKIP_AUTH = new HttpContextToken<boolean>(() => false);

/**
 * Angular counterpart to @wgb/auth-react's AuthProvider - same token
 * lifecycle (memory-only access token, HttpOnly-cookie refresh token,
 * silent refresh, mock-mode passthrough), expressed as an injectable
 * service with signals instead of a context provider, since that's the
 * idiomatic Angular shape for cross-cutting app state (Chapter 5).
 */
@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly http = inject(HttpClient);
  private readonly router = inject(Router);
  private readonly config = inject(WGB_AUTH_CONFIG);

  readonly status = signal<WgbAuthStatus>('authenticating');
  readonly session = signal<WgbSession | null>(null);

  private refreshTimeoutHandle?: ReturnType<typeof setTimeout>;

  constructor() {
    if (this.config.mockUser) {
      this.status.set('authenticated');
      this.session.set({ accessToken: 'mock', expiresAt: Infinity, user: this.config.mockUser });
    } else {
      void this.refresh();
    }
  }

  /** Synchronous, for authTokenInterceptor - see that file. */
  getAccessToken(): string | null {
    return this.session()?.accessToken ?? null;
  }

  hasRole(role: WgbRole): boolean {
    return this.session()?.user.roles.includes(role) ?? false;
  }

  async login(email: string): Promise<void> {
    if (this.config.mockUser) return;
    this.status.set('authenticating');

    try {
      const { accessToken } = await firstValueFrom(
        this.http.post<{ accessToken: string }>(
          `${this.config.apiBaseUrl}/auth/login`,
          { email },
          { withCredentials: true, context: new HttpContext().set(SKIP_AUTH, true) },
        ),
      );
      this.applyAccessToken(accessToken);
    } catch {
      this.status.set('error');
    }
  }

  async refresh(): Promise<void> {
    if (this.config.mockUser) return;

    await firstValueFrom(
      this.http
        .post<{ accessToken: string }>(
          `${this.config.apiBaseUrl}/auth/refresh`,
          {},
          { withCredentials: true, context: new HttpContext().set(SKIP_AUTH, true) },
        )
        .pipe(
          tap(({ accessToken }) => this.applyAccessToken(accessToken)),
          catchError(() => {
            // No valid refresh cookie - expected for "not logged in," not an error.
            this.status.set('anonymous');
            return of(null);
          }),
        ),
    );
  }

  async logout(): Promise<void> {
    if (this.config.mockUser) return;
    if (this.refreshTimeoutHandle) clearTimeout(this.refreshTimeoutHandle);

    await firstValueFrom(
      this.http
        .post(
          `${this.config.apiBaseUrl}/auth/logout`,
          {},
          { withCredentials: true, context: new HttpContext().set(SKIP_AUTH, true) },
        )
        .pipe(catchError(() => of(null))),
    );

    this.status.set('anonymous');
    this.session.set(null);
    void this.router.navigate(['/login']);
  }

  /**
   * Called by authErrorInterceptor on a 401 that survives one refresh
   * attempt - "detect reuse errors returned by the server and trigger
   * immediate logout" (Chapter 8).
   */
  forceLogoutFromExpiredSession(): void {
    this.session.set(null);
    this.status.set('anonymous');
    void this.router.navigate(['/login']);
  }

  private applyAccessToken(accessToken: string): void {
    const claims = decodeJwtPayload<AccessTokenClaims>(accessToken);
    if (!claims) {
      this.status.set('error');
      return;
    }

    const user: WgbUserProfile = {
      id: claims.sub,
      displayName: claims.displayName,
      email: '',
      roles: claims.roles,
    };

    this.session.set({ accessToken, expiresAt: claims.exp * 1000, user });
    this.status.set('authenticated');
    this.scheduleRefresh(claims.exp * 1000);
  }

  private scheduleRefresh(expiresAt: number): void {
    if (this.refreshTimeoutHandle) clearTimeout(this.refreshTimeoutHandle);
    const msUntilRefresh = Math.max(expiresAt - Date.now() - 60_000, 5_000);
    this.refreshTimeoutHandle = setTimeout(() => void this.refresh(), msUntilRefresh);
  }
}
