# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Overview

Final project for Coding Factory. ASP.NET Core Web API (.NET 10, `net10.0`, controllers) for managing projects, tasks and users, with JWT authentication and capability-based permissions. Backed by PostgreSQL 18 (Docker) via EF Core (Npgsql).

Solution `TaskManager.slnx` (new XML format) has two projects:
- `TaskManager/` – the API.
- `TaskManager.Tests/` – xUnit integration tests (`WebApplicationFactory`) and unit tests (Moq) in `Unit/`.

`README.md` is the user-facing documentation (setup, endpoints, roles and rules). Keep it in sync when behaviour changes.

## How we work

- **The user writes the code.** Claude answers questions, explains, and reviews the code the user has written.
- Claude does not write, scaffold or change code files unless the user explicitly asks for it.
- Code suggestions are shown in the chat (as a diff), not applied to files.

## Commands

```bash
dotnet build TaskManager.slnx
dotnet run --project TaskManager                     # https://localhost:7000 (HTTPS only)
dotnet test TaskManager.Tests                        # in-memory SQLite, no setup
dotnet ef migrations add <Name> --project TaskManager
dotnet ef database update --project TaskManager
docker compose up -d postgres                        # PostgreSQL only, for local development (port from .env, 5433)
docker compose up -d --build                         # deploy: API (Production, http://localhost:8081) + PostgreSQL
```

- PostgreSQL tests + PDF report (`TaskManager.Tests/TestReport.pdf`): `powershell -ExecutionPolicy Bypass -File TaskManager.Tests\run-tests.ps1 -Postgres`. It starts its own temporary container `taskmanager-test-db` on port 5434 and never touches `taskmanager-db`.
- In Development, or when `Swagger:Enabled` is true (set in the Docker deploy): OpenAPI at `/openapi/v1.json`, Swagger UI at `/swagger` (Bearer scheme, paste only the token).
- `TaskManager/TaskManager.http` holds ad-hoc HTTP requests.
- `postman/`: collection (24 requests in folders Auth, Users, Projects, Tasks, Cleanup, against the Docker deploy) and environment `TaskManager Docker`. The user runs it by hand, copying tokens and UUIDs into variables: no `pm.*` scripts, by the user's choice. Requests 8–9 use `{{employeeToken}}`, "Request without token" uses No Auth, the rest inherit `{{token}}`. Postman exports no variable values, so the committed environment file has only the non-secret values filled in by hand (`baseUrl`, `employeeUsername`, `employeePassword`); never commit admin passwords or tokens there.

## Configuration and secrets

- Secrets live in .NET user secrets, never in committed files: `ConnectionStrings:DefaultConnection`, `Jwt:Secret` (startup throws if missing), `Admin:Username`, `Admin:Password`.
- `appsettings.json`: `Jwt:Issuer`, `Jwt:Audience`, `Jwt:ExpiresInMinutes` (60).
- `.env` is only for docker-compose. Local development uses only its `DB_*` values; the `webapp` service gets everything from it (`Jwt__Secret`, `Admin__*`, connection string with `Host=${DB_HOST}` = `postgres`, `ASPNETCORE_ENVIRONMENT` = Production).
- Docker deploy: multi-stage `Dockerfile` in the root (SDK publish → aspnet runtime, listens on 8080, mapped to `APP_PORT` 8081, HTTP only). `.dockerignore` keeps out bin/obj, `.env` and the tests.
- Settings only the container sets: `Database:MigrateOnStartup` (runs `MigrateAsync` before the seeder; must stay off for the tests, whose SQLite DB comes from `EnsureCreated`) and `Swagger:Enabled`.
- CORS policy `Frontend` allows `Cors:Origin`, default `http://localhost:5173`.
- Never show values from `.env` or user secrets in the chat.

## Architecture

Controller → Service → Repository → `TaskManagerContext`, one project, namespace `TaskManager.<Folder>`:

- `Controllers/` – `[ApiController]`, routes under `api/v1/...`. The caller's Uuid comes from `ClaimTypes.NameIdentifier`. XML doc comments + `[ProducesResponseType]` on every action (shown in Swagger). Read endpoints take a `CancellationToken` and pass it down.
- `Services/` – business rules and permission checks (interfaces `I...Service`). Services call `_context.SaveChangesAsync()` themselves (repositories never save).
- `Repositories/` – `BaseRepository<T>` (`GetByUuidAsync`, `Add`, `Update` sets `UpdatedAt`, `SoftDeleteByUuidAsync`, `PaginateAsync`) plus `UserRepository`, `ProjectRepository`, `ProjectTaskRepository` for specific queries.
- `Models/` – `User`, `Project`, `ProjectTask` inherit `BaseEntity` (`Uuid`, `CreatedAt`, `UpdatedAt`, `IsDeleted`, `DeletedAt`, `SoftDelete()`). Each has an `int Id` (PK, internal) and a `Guid Uuid` (public identifier, unique index). `Role` and `Capability` are lookup entities without `BaseEntity`.
- `Data/TaskManagerContext.cs` – Fluent API with explicitly named constraints (`FK_<Table>_<Ref>_<Col>`, `IX_...`, `UQ_...`) and a global query filter `!IsDeleted` on the three `BaseEntity` types. `Data/DbSeeder.cs` creates the first admin from `Admin:*` on startup.
- `DTO/` – suffix `DTO` (`Create...`, `Update...`, `...ReadOnlyDTO`, `...SummaryDTO`, `...DetailsDTO`). Mapping with AutoMapper in `Configuration/MapperConfig.cs`.
- `Core/PaginatedResult<T>` – paging wrapper. List endpoints take `pageNumber`, `pageSize`, `sortBy` (`Enums/ProjectSortBy`, `Enums/UserSortBy`).
- `Enums/` – explicitly numbered from 1. `JsonStringEnumConverter` is registered globally.
- `Security/` – `EncryptionUtil` (BCrypt) and `TokenService` (JWT with `sub` = Uuid, `unique_name`, `role`, and one `capability` claim per capability; ASP.NET Core maps the first three back to `ClaimTypes` when it reads the token).
- `Exceptions/` + `Handlers/GlobalExceptionHandler.cs` – `AppException` (with `Code`) subclasses map to ProblemDetails: `EntityNotFound` 404, `EntityAlreadyExists` 409, `InvalidArgument` 400, `EntityNotAuthorized` 401, `EntityForbidden` 403, anything else 500.

## Permissions

- Roles (seeded by migration): ADMIN (1), MANAGER (2), EMPLOYEE (3). `Role` ↔ `Capability` many-to-many via `RolesCapabilities`.
- Capabilities: `MANAGE_USERS`, `CREATE_PROJECT`, `EDIT_PROJECT`, `DELETE_PROJECT`, `MANAGE_TASKS`, `VIEW_USERS` (admin and manager). Each is an authorization policy (`[Authorize(Policy = "...")]`) that checks the `capability` claim.
- View capabilities without a policy: `VIEW_PROJECTS` (admin and manager), `VIEW_OWN_PROJECTS` (employee), `VIEW_TASKS` (everyone).
- Project visibility: with `VIEW_PROJECTS` the caller sees every project, and `GET /projects?myProjects=true` limits the list to the projects they are a member of. Without it (employee) they only ever see the projects they are a member of, and the tasks of those projects.
- Services check again against the database (e.g. `user.Role.Capabilities`) and apply ownership/membership rules (task creator or admin, task members must be project members, last admin is protected). The full rule list is in `README.md` under "Roles and rules".

## Domain model

- `User` → one `Role`.
- `Project` and `ProjectTask` each have a creator (`UserId`/`User`) and a many-to-many `Users` collection (members). `User` exposes both sides as `Projects`/`CreatedProjects` and `Tasks`/`CreatedTasks`, so every such relationship must be mapped explicitly in `OnModelCreating`.
- Project names are unique; task names are unique within a project.
- Deleting a project soft-deletes its tasks.

## Tests

- `TaskManager.Tests/ApiTests.cs`: `ApiFactory : WebApplicationFactory<Program>` runs the real API in-process with environment `Testing` and test JWT/admin settings. Only the database is replaced: in-memory SQLite (`EnsureCreated`) by default, or a fresh PostgreSQL database per test built with the real migrations when `TASKMANAGER_TEST_POSTGRES` is set (by `run-tests.ps1 -Postgres`).
- 86 integration tests, all passing on PostgreSQL (97.3% line / 94.6% branch coverage, report made before the unit tests).
- `TaskManager.Tests/Unit/`: 20 unit tests for `ProjectService`, `TaskService` and `UserService` with Moq mocks of the repositories, `IEncryptionUtil`, `ITokenService` and `IMapper`. `TestData.Context()` gives a SQLite context that is never opened: with mocked repositories nothing is tracked, so `SaveChangesAsync` returns 0. Methods that query `TaskManagerContext` directly (`SignUpAsync`, `AdminUpdateAsync`, `DeleteAsync` of `UserService`) are covered only by the integration tests.

## Logging

Built-in `ILogger<T>` only (no Serilog or other logging library), injected into services.

## Known leftovers

- The migrations' model snapshot is still named `TaskMangerContextModelSnapshot.cs` (old spelling of the context).
