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
 * Mirrors apps/bff-customer/src/auth/auth.service.ts's rotation/reuse
 * logic exactly - same token semantics, same @wgb/token-service - but
 * looks the caller up in `Employee`, not `Customer`, and issues that
 * employee's actual role (`teller` / `relationship-manager` / `ops-admin`)
 * rather than a hardcoded `customer` role. In production this is Azure AD
 * SSO ("WGB used enterprise-grade SSO via Azure AD to integrate internal
 * tools securely" - Chapter 8) rather than an email lookup.
 */
@Injectable()
export class AuthService {
  async login(email: string): Promise<TokenPair> {
    // Employees aren't looked up by email in the seed data (only
    // customers have one) - this demo matches by display name instead.
    // A real Azure AD integration wouldn't need this at all.
    const employee = await prisma.employee.findFirst({
      where: { displayName: { contains: email } },
    });
    if (!employee) {
      throw new UnauthorizedException('No WGB employee found for that name.');
    }

    return this.issueTokenPair({
      sub: employee.id,
      roles: [employee.role],
      displayName: employee.displayName,
    });
  }

  private async issueTokenPair(claims: WgbTokenClaims, familyId?: string): Promise<TokenPair> {
    const accessToken = signAccessToken(claims);
    const refresh = issueRefreshToken(claims.sub, familyId);

    await prisma.refreshToken.create({
      data: { userId: claims.sub, familyId: refresh.familyId, tokenHash: refresh.tokenHash },
    });

    return {
      accessToken,
      refreshToken: refresh.token,
      refreshTokenExpiresAt: refresh.expiresAt,
    };
  }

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
      await prisma.refreshToken.updateMany({
        where: { familyId: stored.familyId, revokedAt: null },
        data: { revokedAt: new Date() },
      });
      throw new UnauthorizedException('Refresh token reuse detected - session terminated.');
    }

    await prisma.refreshToken.update({ where: { tokenHash }, data: { usedAt: new Date() } });

    const employee = await prisma.employee.findUnique({ where: { id: stored.userId } });
    if (!employee) {
      throw new UnauthorizedException('Account no longer exists.');
    }

    return this.issueTokenPair(
      { sub: employee.id, roles: [employee.role], displayName: employee.displayName },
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
