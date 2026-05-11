# Architecture

Pulperia System is organized as a monorepo with separate deployable applications and services.

## Backend API

The ASP.NET Core API uses clean architecture:

1. Domain layer contains enterprise abstractions and domain types.
2. Application layer contains use-case contracts and repository interfaces.
3. Infrastructure layer provides SQL Server persistence and integration implementations.
4. API layer exposes HTTP endpoints, Swagger, JWT authentication, and composition root wiring.

## Frontend Applications

- The Vue admin panel is intended for back-office inventory, reporting, purchasing, and user administration.
- The Expo React Native app is intended for store-floor POS and inventory tasks.

## Node Services

Node.js services are organized as independent workspaces for supporting asynchronous or specialized capabilities. Each service owns its HTTP entrypoint and can be containerized independently.

## Database

SQL Server scripts are grouped by object type and migrations to keep database changes auditable and reviewable.
