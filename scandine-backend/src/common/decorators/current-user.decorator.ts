import { createParamDecorator, ExecutionContext } from '@nestjs/common';

export interface AuthenticatedUser {
  userId: string;
  restaurantId: string;
  role: 'OWNER' | 'MANAGER' | 'STAFF';
  email: string;
}

/**
 * Pulls the authenticated user (attached by JwtStrategy) off the request.
 * Usage: findAll(@CurrentUser() user: AuthenticatedUser)
 */
export const CurrentUser = createParamDecorator(
  (_data: unknown, ctx: ExecutionContext): AuthenticatedUser => {
    const request = ctx.switchToHttp().getRequest();
    return request.user;
  },
);
