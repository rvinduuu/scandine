import { Controller, Get, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { CurrentUser, AuthenticatedUser } from '../common/decorators/current-user.decorator';
import { RestaurantsService } from './restaurants.service';

@Controller('restaurants')
@UseGuards(JwtAuthGuard)
export class RestaurantsController {
  constructor(private readonly restaurantsService: RestaurantsService) {}

  // GET /api/v1/restaurants/me
  // Returns the tenant that belongs to the currently authenticated user.
  // Every query inside the service is scoped by user.restaurantId taken
  // from the verified JWT — never from a client-supplied parameter.
  @Get('me')
  getMyRestaurant(@CurrentUser() user: AuthenticatedUser) {
    return this.restaurantsService.findByIdForUser(user.restaurantId);
  }
}
