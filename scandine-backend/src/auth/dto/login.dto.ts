import { IsEmail, IsString, MinLength } from 'class-validator';

export class LoginDto {
  @IsEmail()
  email: string;

  @IsString()
  @MinLength(1)
  password: string;

  // A given email is only unique *within* a restaurant tenant, so the
  // client must tell us which restaurant it's logging into. The public
  // menu/login page derives this from the restaurant's slug/subdomain.
  @IsString()
  @MinLength(2)
  restaurantSlug: string;
}
