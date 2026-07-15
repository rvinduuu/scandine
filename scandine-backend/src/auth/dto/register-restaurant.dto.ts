import {
  IsEmail,
  IsString,
  MinLength,
  MaxLength,
  Matches,
} from 'class-validator';

/**
 * Registers a brand new tenant: creates the Restaurant record AND its
 * first dashboard user (role = OWNER) in a single call.
 */
export class RegisterRestaurantDto {
  @IsString()
  @MinLength(2)
  @MaxLength(80)
  restaurantName: string;

  @IsString()
  @MinLength(2)
  @MaxLength(80)
  @Matches(/^[a-z0-9-]+$/, {
    message:
      'slug may only contain lowercase letters, numbers, and hyphens (e.g. "marios-pizzeria")',
  })
  slug: string;

  @IsString()
  @MinLength(2)
  @MaxLength(80)
  ownerName: string;

  @IsEmail()
  email: string;

  @IsString()
  @MinLength(8, { message: 'password must be at least 8 characters' })
  @MaxLength(72)
  password: string;
}
