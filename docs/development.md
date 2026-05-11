# Development Setup

## Prerequisites

- .NET 9 SDK
- Node.js 22 or later
- Docker and Docker Compose
- SQL Server tooling such as `sqlcmd` or Azure Data Studio

## Local Workflow

1. Copy each `.env.example` to `.env`.
2. Start SQL Server and services with `docker compose up --build`.
3. Run project-specific lint, build, and test commands before opening a pull request.

## Configuration

Secrets must be supplied through environment variables, user secrets, or the deployment platform secret store. Do not commit real credentials.
