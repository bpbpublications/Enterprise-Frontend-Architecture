import { createHash, randomUUID } from 'node:crypto';
import jwt from 'jsonwebtoken';

/**
 * Shared between bff-customer and bff-employee via one env var
 * (JWT_SECRET) - this is the "shared identity provider" the book's
 * Strangler Fig section calls for ("coordination should occur through
 * well-defined contracts," not each app inventing its own token format).
 * In a real WGB deployment this constant is replaced entirely by an
 * external OIDC provider (Azure AD/Okta) issuing and signing the tokens -
 * see this chapter's README for why a local HS256 secret is a stand-in,
 * not a production recommendation.
 */
const JWT_SECRET = process.env['JWT_SECRET'] ?? 'wgb-local-dev-secret-do-not-use-in-production';
const ACCESS_TOKEN_TTL_SECONDS = 15 * 60; // 15 minutes
const REFRESH_TOKEN_TTL_SECONDS = 7 * 24 * 60 * 60; // 7 days

export interface WgbTokenClaims {
  sub: string; // Customer.id or Employee.id
  roles: string[];
  displayName: string;
}

export function signAccessToken(claims: WgbTokenClaims): string {
  return jwt.sign(claims, JWT_SECRET, { expiresIn: ACCESS_TOKEN_TTL_SECONDS });
}

export interface RefreshTokenPayload {
  token: string;
  familyId: string;
  tokenHash: string;
  expiresAt: Date;
}

/**
 * `familyId` is what makes reuse detection possible: every refresh token
 * that a given login session ever rotates into shares one familyId. If a
 * token from a family is presented after already being used, the whole
 * family gets revoked - see apps/bff-customer/src/auth/auth.service.ts's
 * `rotateRefreshToken()`.
 */
export function issueRefreshToken(userId: string, familyId = randomUUID()): RefreshTokenPayload {
  const token = jwt.sign({ sub: userId, familyId }, JWT_SECRET, {
    expiresIn: REFRESH_TOKEN_TTL_SECONDS,
  });

  return {
    token,
    familyId,
    tokenHash: hashToken(token),
    expiresAt: new Date(Date.now() + REFRESH_TOKEN_TTL_SECONDS * 1000),
  };
}

export function verifyAccessToken(token: string): WgbTokenClaims {
  return jwt.verify(token, JWT_SECRET) as WgbTokenClaims;
}

export interface RefreshTokenClaims {
  sub: string;
  familyId: string;
}

export function verifyRefreshToken(token: string): RefreshTokenClaims {
  return jwt.verify(token, JWT_SECRET) as RefreshTokenClaims;
}

/**
 * Refresh tokens are stored hashed, never in plaintext - the DB row exists
 * to detect *reuse*, not to look the token back up for its own sake, so
 * there's no need to be able to reverse it.
 */
export function hashToken(token: string): string {
  return createHash('sha256').update(token).digest('hex');
}
