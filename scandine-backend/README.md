# ScanDine — Backend (Phase 1)

Multi-tenant SaaS API for the ScanDine QR digital-menu platform.

This is **Phase 1** of the roadmap: core infrastructure, the multi-tenant
database schema, and restaurant registration/login. Menu management, QR
generation, live orders, and billing are built in later phases on top of
this foundation.

## What's included in this phase

- NestJS + TypeScript project scaffolding
- PostgreSQL schema (via Prisma) covering: platform admins, subscription
  plans, restaurants (tenants), subscriptions, dashboard users, categories,
  menu items, tables, orders, and order items
- Restaurant self-service registration (creates the tenant + its first
  OWNER user in one transaction)
- Email/password login scoped per-tenant, returning a JWT
- JWT auth guard + roles guard for protecting future dashboard routes
- A protected example route (`GET /restaurants/me`) showing the
  tenant-scoping pattern every future module should follow
- Docker Compose for a local Postgres instance
- GitHub Actions CI pipeline (install → generate → migrate → type-check → build → test)

## Requirements

- Node.js 20+
- Docker (for local Postgres) — or your own Postgres 14+ instance

## Setup

```bash
# 1. Install dependencies
npm install

# 2. Copy env file and edit as needed
cp .env.example .env

# 3. Start Postgres locally
docker compose up -d

# 4. Generate the Prisma client (downloads Prisma's query engine — needs
#    normal internet access, which most dev machines/CI runners have)
npx prisma generate

# 5. Run the initial migration (creates all tables from prisma/schema.prisma)
npx prisma migrate dev --name init

# 6. Seed the three subscription plans (Basic / Professional / Premium)
npm run prisma:seed

# 7. Start the API in watch mode
npm run start:dev
```

The API listens on `http://localhost:3000/api/v1` by default.

## Endpoints in this phase

| Method | Path                    | Auth required | Description                                   |
|--------|-------------------------|----------------|------------------------------------------------|
| GET    | `/api/v1/health`        | No             | Basic liveness check                            |
| POST   | `/api/v1/auth/register` | No             | Register a new restaurant tenant + owner user   |
| POST   | `/api/v1/auth/login`    | No             | Log in to an existing restaurant tenant         |
| GET    | `/api/v1/restaurants/me`| Yes (JWT)      | Return the current user's restaurant profile    |

### Example: register a restaurant

```bash
curl -X POST http://localhost:3000/api/v1/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "restaurantName": "Mario'\''s Pizzeria",
    "slug": "marios-pizzeria",
    "ownerName": "Mario Rossi",
    "email": "mario@example.com",
    "password": "SuperSecret123"
  }'
```

Response includes an `accessToken` — send it as
`Authorization: Bearer <token>` on protected routes.

### Example: log in

```bash
curl -X POST http://localhost:3000/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "restaurantSlug": "marios-pizzeria",
    "email": "mario@example.com",
    "password": "SuperSecret123"
  }'
```

### Example: call a protected route

```bash
curl http://localhost:3000/api/v1/restaurants/me \
  -H "Authorization: Bearer <accessToken>"
```

## Multi-tenancy pattern used throughout this codebase

Every tenant-scoped table (`users`, `categories`, `menu_items`,
`restaurant_tables`, `orders`, `order_items`, `subscriptions`) carries a
`restaurantId` foreign key. The JWT issued at login/register embeds the
user's `restaurantId`, and `JwtStrategy` attaches it to `request.user`.

**Rule for every future controller/service:** never trust a `restaurantId`
that arrives in a request body, query string, or route param. Always read
it from `@CurrentUser()` (which comes from the verified JWT) and use it to
scope every Prisma query. See `RestaurantsService.findByIdForUser` for the
pattern.

For tenants that outgrow the shared-schema model, the same Prisma schema
can later be pointed at per-tenant databases without changing application
code — see Section 4.2 of the product blueprint.

## Project structure

```
src/
  auth/                  Registration, login, JWT strategy & guards
  common/
    decorators/          @CurrentUser, @Roles
    guards/              RolesGuard
  prisma/                PrismaService (injectable PrismaClient wrapper)
  restaurants/           Example protected, tenant-scoped module
  app.module.ts
  app.controller.ts      Health check
  main.ts                Bootstrap (helmet, validation pipe, global prefix)
prisma/
  schema.prisma          Full multi-tenant schema
  seed.ts                Seeds the three subscription plans
.github/workflows/ci.yml CI pipeline
docker-compose.yml       Local Postgres for development
```

## Security notes

- Passwords are hashed with bcrypt (12 salt rounds) — never stored in plain text.
- Login returns a generic "Invalid credentials" error for both "user not
  found" and "wrong password" so the API doesn't leak which emails/tenants exist.
- `ValidationPipe` runs with `whitelist` + `forbidNonWhitelisted`, so any
  unexpected field sent in a request body is rejected rather than silently accepted.
- `helmet()` is applied globally for standard HTTP security headers.
- Restaurant registration and user login are rate-limit candidates —
  add `@nestjs/throttler` before production launch.

## What's next (Phase 2+)

Per the product roadmap: menu/category CRUD + image upload, table + QR
code generation, the public customer-facing menu API, real-time order
flow, and subscription billing integration.
