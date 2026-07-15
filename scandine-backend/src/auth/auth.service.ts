import {
  ConflictException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { PrismaService } from '../prisma/prisma.service';
import { RegisterRestaurantDto } from './dto/register-restaurant.dto';
import { LoginDto } from './dto/login.dto';
import { JwtPayload } from './jwt-payload.interface';

const SALT_ROUNDS = 12;

@Injectable()
export class AuthService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly jwtService: JwtService,
  ) {}

  /**
   * Registers a brand-new restaurant tenant plus its first OWNER user,
   * as one atomic transaction so we never end up with an orphaned
   * restaurant-with-no-owner or user-with-no-restaurant.
   */
  async registerRestaurant(dto: RegisterRestaurantDto) {
    const existingSlug = await this.prisma.restaurant.findUnique({
      where: { slug: dto.slug },
    });
    if (existingSlug) {
      throw new ConflictException(
        `The URL slug "${dto.slug}" is already taken. Please choose another.`,
      );
    }

    const passwordHash = await bcrypt.hash(dto.password, SALT_ROUNDS);

    const { restaurant, owner } = await this.prisma.$transaction(async (tx) => {
      const restaurant = await tx.restaurant.create({
        data: {
          name: dto.restaurantName,
          slug: dto.slug,
          status: 'PENDING',
        },
      });

      const owner = await tx.user.create({
        data: {
          restaurantId: restaurant.id,
          name: dto.ownerName,
          email: dto.email.toLowerCase(),
          passwordHash,
          role: 'OWNER',
        },
      });

      return { restaurant, owner };
    });

    const accessToken = this.signToken({
      sub: owner.id,
      restaurantId: restaurant.id,
      role: owner.role,
      email: owner.email,
    });

    return {
      accessToken,
      restaurant: {
        id: restaurant.id,
        name: restaurant.name,
        slug: restaurant.slug,
        status: restaurant.status,
      },
      user: {
        id: owner.id,
        name: owner.name,
        email: owner.email,
        role: owner.role,
      },
    };
  }

  async login(dto: LoginDto) {
    const restaurant = await this.prisma.restaurant.findUnique({
      where: { slug: dto.restaurantSlug },
    });
    if (!restaurant) {
      // Same generic message as a bad password — don't leak which restaurants exist.
      throw new UnauthorizedException('Invalid credentials');
    }

    const user = await this.prisma.user.findUnique({
      where: {
        restaurantId_email: {
          restaurantId: restaurant.id,
          email: dto.email.toLowerCase(),
        },
      },
    });

    if (!user || !user.isActive) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const passwordMatches = await bcrypt.compare(dto.password, user.passwordHash);
    if (!passwordMatches) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const accessToken = this.signToken({
      sub: user.id,
      restaurantId: restaurant.id,
      role: user.role,
      email: user.email,
    });

    return {
      accessToken,
      restaurant: {
        id: restaurant.id,
        name: restaurant.name,
        slug: restaurant.slug,
        status: restaurant.status,
      },
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    };
  }

  private signToken(payload: JwtPayload): string {
    return this.jwtService.sign(payload);
  }
}
