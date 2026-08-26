import { CanActivate, ExecutionContext, ForbiddenException, Injectable } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { GqlExecutionContext } from '@nestjs/graphql';
import type { WgbTokenClaims } from '@wgb/token-service';
import { ROLES_KEY } from './roles.decorator';

/**
 * The book's RBAC pattern - "use user roles fetched after login to
 * conditionally... secure routes" - as server-side enforcement rather
 * than a frontend-only check. The frontend's ProtectedRoute
 * (libs/auth/react-auth) hides UI for the wrong role; this guard is what
 * actually stops the API call if someone bypasses the UI entirely.
 * Must run after JwtAuthGuard - it reads `request.user`, which only
 * exists once JwtAuthGuard has verified the token.
 */
@Injectable()
export class RolesGuard implements CanActivate {
  constructor(private readonly reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    const requiredRoles = this.reflector.getAllAndOverride<string[]>(ROLES_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);
    if (!requiredRoles || requiredRoles.length === 0) return true;

    const request =
      context.getType<'graphql'>() === 'graphql'
        ? GqlExecutionContext.create(context).getContext().req
        : context.switchToHttp().getRequest();

    const user: WgbTokenClaims | undefined = request.user;
    const hasRole = user?.roles.some((role) => requiredRoles.includes(role));

    if (!hasRole) {
      throw new ForbiddenException('You do not have permission to access this resource.');
    }
    return true;
  }
}
