import { Body, Controller, Post, Req, Res, UnauthorizedException } from '@nestjs/common';
import type { Request, Response } from 'express';
import { AuthService, type TokenPair } from './auth.service';

const REFRESH_COOKIE_NAME = 'wgb_refresh_token';

/**
 * Chapter 8's storage guidance: "Minimize token exposure by storing
 * refresh tokens in HttpOnly cookies." The access token goes in the JSON
 * response body and is kept in memory client-side (never localStorage -
 * see libs/auth/react-auth's AuthProvider); the refresh token never
 * touches JavaScript at all.
 */
@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('login')
  async login(
    @Body('email') email: string,
    @Res({ passthrough: true }) res: Response,
  ): Promise<{ accessToken: string }> {
    const tokens = await this.authService.login(email);
    this.setRefreshCookie(res, tokens);
    return { accessToken: tokens.accessToken };
  }

  @Post('refresh')
  async refresh(
    @Req() req: Request,
    @Res({ passthrough: true }) res: Response,
  ): Promise<{ accessToken: string }> {
    const presentedToken = req.cookies?.[REFRESH_COOKIE_NAME];
    if (!presentedToken) {
      throw new UnauthorizedException('No refresh token cookie present.');
    }

    const tokens = await this.authService.rotateRefreshToken(presentedToken);
    this.setRefreshCookie(res, tokens);
    return { accessToken: tokens.accessToken };
  }

  @Post('logout')
  async logout(@Req() req: Request, @Res({ passthrough: true }) res: Response): Promise<void> {
    const presentedToken = req.cookies?.[REFRESH_COOKIE_NAME];
    if (presentedToken) {
      await this.authService.logout(presentedToken);
    }
    res.clearCookie(REFRESH_COOKIE_NAME);
  }

  private setRefreshCookie(res: Response, tokens: TokenPair): void {
    res.cookie(REFRESH_COOKIE_NAME, tokens.refreshToken, {
      httpOnly: true,
      sameSite: 'lax',
      secure: process.env['NODE_ENV'] === 'production',
      expires: tokens.refreshTokenExpiresAt,
      path: '/api/auth',
    });
  }
}
