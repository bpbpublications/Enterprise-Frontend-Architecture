import { CanActivate, ExecutionContext, Injectable, UnauthorizedException } from '@nestjs/common';
import { GqlExecutionContext } from '@nestjs/graphql';
import { verifyAccessToken, type WgbTokenClaims } from '@wgb/token-service';

/**
 * Verifies the `Authorization: Bearer <token>` header the book's
 * interceptor examples (Angular HttpInterceptor, Axios request
 * interceptor) attach to every request, and makes the decoded claims
 * available as `req.user` for RolesGuard and route handlers. Works for
 * both REST controllers and GraphQL resolvers via `GqlExecutionContext` -
 * one guard, both transports, since they're the same access token either way.
 */
@Injectable()
export class JwtAuthGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    const request = this.getRequest(context);
    const authHeader: string | undefined = request.headers?.authorization;

    if (!authHeader?.startsWith('Bearer ')) {
      throw new UnauthorizedException('Missing bearer token.');
    }

    try {
      const claims = verifyAccessToken(authHeader.slice('Bearer '.length));
      request.user = claims;
      return true;
    } catch {
      throw new UnauthorizedException('Access token is invalid or expired.');
    }
  }

  private getRequest(context: ExecutionContext): { headers: Record<string, string>; user?: WgbTokenClaims } {
    if (context.getType<'graphql'>() === 'graphql') {
      return GqlExecutionContext.create(context).getContext().req;
    }
    return context.switchToHttp().getRequest();
  }
}
