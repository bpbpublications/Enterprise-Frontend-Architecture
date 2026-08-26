import { SetMetadata } from '@nestjs/common';

export const ROLES_KEY = 'wgb:roles';

/** @Roles('customer') on a controller or handler - read by RolesGuard. */
export const Roles = (...roles: string[]) => SetMetadata(ROLES_KEY, roles);
