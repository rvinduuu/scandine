import { Injectable } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';

/**
 * Apply with @UseGuards(JwtAuthGuard) on any restaurant-dashboard route.
 * Public customer-facing menu/order routes should NOT use this guard.
 */
@Injectable()
export class JwtAuthGuard extends AuthGuard('jwt') {}
