# ScanDine

ScanDine is a multi-tenant SaaS digital QR-code menu platform for restaurants.

## Repository Layout

This is a monorepo-style repository structured as follows:

*   **[scandine-backend](file:///home/candy/scandine/scandine-backend)**: The backend API built with NestJS, TypeScript, Prisma ORM, and PostgreSQL. It handles tenant registration, authentication, authorization, role management, categories, menu items, table QR codes, and ordering flow.
*   **[scandine-frontend](file:///home/candy/scandine/scandine-frontend)**: The directory reserved for the frontend applications (dashboard for restaurants, public menu for customers). Currently contains recommendations and architectural plans.

## Quick Start

### Backend

To get the backend server running locally:

1.  Navigate into the backend directory:
    ```bash
    cd scandine-backend
    ```
2.  Install dependencies:
    ```bash
    npm install
    ```
3.  Configure your environment variables:
    ```bash
    cp .env.example .env
    ```
4.  Start the local PostgreSQL database using Docker:
    ```bash
    docker compose up -d
    ```
5.  Generate the Prisma Client and run migrations:
    ```bash
    npx prisma generate
    npx prisma migrate dev --name init
    npm run prisma:seed
    ```
6.  Start the development server:
    ```bash
    npm run start:dev
    ```

Refer to the backend's internal **[README.md](file:///home/candy/scandine/scandine-backend/README.md)** for detailed documentation on endpoints and multi-tenancy design patterns.
