import { SetMetadata } from '@nestjs/common';

export const ROLES_KEY = 'roles';
export type AppRole = 'OWNER' | 'MANAGER' | 'STAFF';

/**
 * Usage: @Roles('OWNER', 'MANAGER')
 * Combine with RolesGuard to restrict an endpoint to specific tenant roles.
 */
export const Roles = (...roles: AppRole[]) => SetMetadata(ROLES_KEY, roles);
