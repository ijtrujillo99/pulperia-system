# Pulperia System

Pulperia System is a monorepo scaffold for a grocery store inventory and point-of-sale platform.

## Applications

- `backend-api` — ASP.NET Core Web API (.NET 9) using clean architecture, repository abstractions, JWT authentication, Swagger, and SQL Server infrastructure wiring.
- `web-admin` — Vue.js admin panel scaffold with Vite, ESLint, Prettier, and environment-based API configuration.
- `mobile-app` — React Native mobile app scaffold using Expo, ESLint, Prettier, and environment-based API configuration.
- `node-services` — Node.js microservices workspace for independently deployable services.
- `database` — SQL Server folders for tables, stored procedures, views, seeds, and migrations.
- `docs` — architecture and operational documentation.

## Quick Start

Copy example environment files before running services locally:

```bash
cp backend-api/.env.example backend-api/.env
cp web-admin/.env.example web-admin/.env
cp mobile-app/.env.example mobile-app/.env
cp node-services/.env.example node-services/.env
```

Run the local stack with Docker Compose:

```bash
docker compose up --build
```

## Repository Layout

```text
/backend-api
/web-admin
/mobile-app
/node-services
/database
/docs
```

This repository currently contains architecture and project scaffolding only. Business workflows and persistence models will be added in later iterations.
