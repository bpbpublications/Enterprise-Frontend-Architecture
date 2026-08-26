import { Injectable, UnauthorizedException } from '@nestjs/common';
import { prisma } from '@wgb/data-access';
import {
  hashToken,
  issueRefreshToken,
  signAccessToken,
  verifyRefreshToken,
  type WgbTokenClaims,
} from '@wgb/token-service';

export interface TokenPair {
  accessToken: string;
  refreshToken: string;
  refreshTokenExpiresAt: Date;
}

/**
 * A stand-in for a real Identity Provider. Production WGB authenticates
 * customers through Azure AD B2C / Okta via Authorization Code Flow +
 * PKCE, exactly as Chapter 8 recommends - this repo has no external IdP to
 * redirect to, so `login()` looks the email up directly and treats any
 * password as valid. Everything *after* that point - token issuance,
 * rotation, reuse detection, RBAC - is the real thing, not simplified.
 * See this chapter's README for the honest line between "demo" and "real."
 */
@Injectable()
export class AuthService {
  async login(email: string): Promise<TokenPair> {
    const customer = await prisma.customer.findUnique({ where: { email } });
    if (!customer) {
      throw new UnauthorizedException('No WGB customer found for that email.');
    }

    const claims: WgbTokenClaims = {
      sub: customer.id,
      roles: ['customer'],
      displayName: `${customer.firstName} ${customer.lastName}`,
    };

    return this.issueTokenPair(claims);
  }

  private async issueTokenPair(claims: WgbTokenClaims, familyId?: string): Promise<TokenPair> {
    const accessToken = signAccessToken(claims);
    const refresh = issueRefreshToken(claims.sub, familyId);

    await prisma.refreshToken.create({
      data: {
        userId: claims.sub,
        familyId: refresh.familyId,
        tokenHash: refresh.tokenHash,
      },
    });

    return {
      accessToken,
      refreshToken: refresh.token,
      refreshTokenExpiresAt: refresh.expiresAt,
    };
  }

  /**
   * Token rotation + reuse detection, matching Chapter 8's workflow
   * exactly: R1 is marked used the moment it's redeemed for R2. If R1 (or
   * any already-used token in its family) is presented again, that is
   * unambiguous evidence of token theft - the entire family is revoked
   * and the caller is forced to log in again, "clearing all local session
   * artifacts."
   */
  async rotateRefreshToken(presentedToken: string): Promise<TokenPair> {
    let claims: { sub: string; familyId: string };
    try {
      claims = verifyRefreshToken(presentedToken);
    } catch {
      throw new UnauthorizedException('Refresh token is invalid or expired.');
    }

    const tokenHash = hashToken(presentedToken);
    const stored = await prisma.refreshToken.findUnique({ where: { tokenHash } });

    if (!stored || stored.revokedAt) {
      throw new UnauthorizedException('Refresh token has been revoked.');
    }

    if (stored.usedAt) {
      // Reuse detected - this exact token was already redeemed once
      // before. Revoke every token in the family and force re-authentication.
      await prisma.refreshToken.updateMany({
        where: { familyId: stored.familyId, revokedAt: null },
        data: { revokedAt: new Date() },
      });
      throw new UnauthorizedException(
        'Refresh token reuse detected - session has been terminated for security.',
      );
    }

    await prisma.refreshToken.update({
      where: { tokenHash },
      data: { usedAt: new Date() },
    });

    const customer = await prisma.customer.findUnique({ where: { id: stored.userId } });
    if (!customer) {
      throw new UnauthorizedException('Account no longer exists.');
    }

    return this.issueTokenPair(
      { sub: customer.id, roles: ['customer'], displayName: `${customer.firstName} ${customer.lastName}` },
      stored.familyId,
    );
  }

  async logout(presentedToken: string): Promise<void> {
    const tokenHash = hashToken(presentedToken);
    const stored = await prisma.refreshToken.findUnique({ where: { tokenHash } });
    if (!stored) return;

    await prisma.refreshToken.updateMany({
      where: { familyId: stored.familyId, revokedAt: null },
      data: { revokedAt: new Date() },
    });
  }
}
