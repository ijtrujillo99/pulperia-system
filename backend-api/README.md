# Backend API

ASP.NET Core Web API scaffold targeting .NET 9.

## Architecture

The API follows clean architecture boundaries:

- `Pulperia.Domain` — enterprise entities, value objects, domain events, and common domain abstractions.
- `Pulperia.Application` — application contracts, use-case interfaces, validation, and repository abstractions.
- `Pulperia.Infrastructure` — SQL Server persistence, external providers, repository implementations, and infrastructure services.
- `Pulperia.Api` — HTTP API surface, authentication, Swagger, middleware, controllers, and dependency composition.

## Local Configuration

Copy `.env.example` or use `appsettings.Development.json` for local development values. Secrets should be supplied through environment variables in deployed environments.

## Commands

```bash
dotnet restore Pulperia.sln
dotnet build Pulperia.sln
dotnet test Pulperia.sln
dotnet run --project src/Pulperia.Api
```
