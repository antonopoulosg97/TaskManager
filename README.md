# TaskManager

An app for managing projects, tasks and users. It has two parts:

- **API** (the [`TaskManager`](TaskManager) folder): a REST API with JWT authentication and capability-based permissions, built with ASP.NET Core (.NET 10), Entity Framework Core and PostgreSQL 18.
- **Frontend** (the [`client`](client) folder): a React app built with TypeScript, Vite, Tailwind CSS and React Router. See [Frontend](#frontend).

There are two ways to run the API:

- [Build and deploy with Docker](#build-and-deploy-with-docker): the API and the database run in containers, in the Production environment. Only Docker is needed.
- [Local development](#local-development): the database runs in Docker and the API runs on your machine with `dotnet run`, in the Development environment.

## Requirements

- [Docker Desktop](https://www.docker.com/products/docker-desktop/), for both ways.
- For local development only:
  - [.NET 10 SDK](https://dotnet.microsoft.com/download)
  - The EF Core command-line tool:

    ```bash
    dotnet tool install --global dotnet-ef
    ```
- For the frontend: [Node.js](https://nodejs.org/) 22 or later.

## Build and deploy with Docker

Run these commands from the solution folder.

### 1. Create the settings file

```bash
cp .env.example .env
```

Fill in the values in `.env`. Docker Compose reads them and passes them to the containers.

| Variable | Example | Purpose |
|---|---|---|
| `DB_HOST` | `postgres` | Database host as the API sees it. Inside Docker it is the service name, `postgres` |
| `DB_PORT` | `5433` | Port of the database on your machine |
| `DB_NAME` | `taskmanager` | Database name |
| `DB_USER` | `taskmanager` | Database user |
| `DB_USER_PASSWORD` | `choose-a-password` | Database password |
| `JWT_SECRET` | `a-random-key-of-at-least-32-characters` | Key that signs the login tokens, at least 32 characters |
| `JWT_ISSUER` | `https://localhost:8081` | Issuer written in the tokens |
| `JWT_AUDIENCE` | `https://localhost:8081` | Audience written in the tokens |
| `ADMIN_USERNAME` | `admin` | Username of the first admin |
| `ADMIN_PASSWORD` | `choose-an-admin-password` | Password of the first admin |
| `CORS_ORIGIN` | `http://localhost:5173` | Address of the frontend that may call the API |
| `ASPNETCORE_ENVIRONMENT` | `Production` | Environment of the API container |
| `APP_PORT` | `8081` | Port of the API on your machine |

### 2. Build and start

```bash
docker compose up -d --build
```

This command:

1. Builds the API image from the `Dockerfile`. The build has two stages: the .NET SDK image restores and publishes the app in Release mode, and the final image keeps only the ASP.NET runtime and the published files.
2. Starts PostgreSQL (`taskmanager-db`) and waits until its health check passes.
3. Starts the API (`taskmanager-app`). On startup it applies the EF Core migrations (`Database__MigrateOnStartup`) and creates the first admin from `ADMIN_USERNAME` and `ADMIN_PASSWORD` if there is none.

The first build downloads the .NET images and takes a few minutes. Later builds reuse them and take seconds.

The API runs at `http://localhost:8081` and Swagger UI at `http://localhost:8081/swagger`. Inside the container the API listens on port 8080 over HTTP; `APP_PORT` maps it to your machine.

### Useful commands

| Command | What it does |
|---|---|
| `docker compose logs -f webapp` | Follow the API logs |
| `docker compose up -d --build` | Rebuild and restart after a code change |
| `docker compose stop webapp` | Stop only the API, the database keeps running |
| `docker compose down` | Stop and remove the containers. The data stays in the `pgdata` volume |
| `docker compose down -v` | Same, and **delete all data** |

### Build without Docker

```bash
dotnet build TaskManager.slnx
dotnet publish TaskManager -c Release -o publish
```

`publish` holds the compiled app, which runs with `dotnet publish/TaskManager.dll` and the same settings as environment variables.

## Local development

Run these commands from the solution folder.

### 1. Start the database

Create `.env` from the example as described in [Create the settings file](#1-create-the-settings-file). Local development needs only the `DB_*` values. Then start only PostgreSQL:

```bash
docker compose up -d postgres
```

### 2. Set the secrets

Secrets are kept in .NET user secrets and are never committed. Use the same database values you put in `.env`.

```bash
dotnet user-secrets --project TaskManager set "ConnectionStrings:DefaultConnection" "Host=localhost;Port=5433;Database=taskmanager;Username=taskmanager;Password=choose-a-password"
dotnet user-secrets --project TaskManager set "Jwt:Secret" "a-random-key-of-at-least-32-characters"
dotnet user-secrets --project TaskManager set "Admin:Username" "admin"
dotnet user-secrets --project TaskManager set "Admin:Password" "choose-an-admin-password"
```

| Secret | Purpose |
|---|---|
| `ConnectionStrings:DefaultConnection` | PostgreSQL connection string |
| `Jwt:Secret` | Key that signs the login tokens (at least 32 characters) |
| `Admin:Username` | Username of the first admin |
| `Admin:Password` | Password of the first admin |

### 3. Create the database tables

```bash
dotnet ef database update --project TaskManager
```

### 4. Run the API

The API runs over HTTPS. Trust the .NET development certificate once per machine, so the browser accepts it:

```bash
dotnet dev-certs https --trust
```

Then start the API:

```bash
dotnet run --project TaskManager
```

The API runs at `https://localhost:7000`.

On first start, the app creates an admin user from `Admin:Username` and `Admin:Password`.

### Swagger

In Development, Swagger UI is at `https://localhost:7000/swagger`. The OpenAPI document it reads is at `/openapi/v1.json`. In other environments Swagger is off unless `Swagger:Enabled` is `true`, as it is in the Docker deploy.

To call protected routes from Swagger:

1. Call `POST /api/v1/auth/login` and copy the `token` from the response.
2. Click **Authorize** and paste only the token, without the word `Bearer`.

Each route shows its description and its possible responses.

### Connecting a frontend

Browsers only allow calls from the address in the `Cors:Origin` setting. Without it the API allows `http://localhost:5173`. In Docker the address comes from `CORS_ORIGIN` in `.env`.

## Frontend

The frontend is in the [`client`](client) folder. It is a work in progress: the pages show mock data and are not connected to the API yet.

Built with React 19, TypeScript, Vite, Tailwind CSS v4 and React Router.

### Run it

```bash
cd client
npm install
npm run dev
```

Then open http://localhost:5173. This is the address the API allows by default (see [Connecting a frontend](#connecting-a-frontend)).

### Pages

| Route | Page |
|---|---|
| `/login` | Sign in |
| `/register` | Create an account |
| `/projects` | Projects list, with sorting and pagination kept in the URL |
| `/projects/:uuid` | A project's details, members and tasks |

### Folder structure

The code is organised by feature:

```
client/src/
├── features/       auth, projects: the pages and components of each feature
├── components/     shared components: layout (Header, Footer) and ui (Button, Pagination, badges)
├── pages/          pages that belong to no feature (Not Found)
├── types/api.ts    TypeScript types that match the API's DTOs
└── utils/          helpers, such as date formatting
```

## Using the API

All routes start with `/api/v1`. Log in through `POST /api/v1/auth/login`, then send the token on every other request:

```
Authorization: Bearer <token>
```

### Auth

| Method | Route | Access | Description |
|---|---|---|---|
| POST | `/auth/register` | Public | Create an account with the EMPLOYEE role |
| POST | `/auth/login` | Public | Get a login token |

### Users

| Method | Route | Access | Description |
|---|---|---|---|
| GET | `/users` | Manager or admin | List users, with paging and sorting |
| GET | `/users/{uuid}` | Logged in | Get a user |
| PUT | `/users/me` | Logged in | Update your own profile |
| PUT | `/users/me/password` | Logged in | Change your password |
| PUT | `/users/{uuid}` | Admin | Update a user and their role |
| DELETE | `/users/{uuid}` | Admin | Delete a user |

### Projects

| Method | Route | Access | Description |
|---|---|---|---|
| GET | `/projects` | Logged in | List projects, with paging and sorting. Employees get only the projects they are a member of |
| GET | `/projects/{uuid}` | Project member, manager or admin | Get a project with its members and tasks |
| POST | `/projects` | Manager or admin | Create a project |
| PUT | `/projects/{uuid}` | Manager or admin | Update a project and replace its members |
| DELETE | `/projects/{uuid}` | Manager or admin | Delete a project and its tasks |
| POST | `/projects/{uuid}/join` | Manager or admin | Join a project |
| POST | `/projects/{uuid}/leave` | Manager or admin | Leave a project |

### Tasks

| Method | Route | Access | Description |
|---|---|---|---|
| GET | `/tasks/{uuid}` | Project member, manager or admin | Get a task |
| POST | `/tasks` | Project member with manager or admin role | Create a task |
| PUT | `/tasks/{uuid}` | Task creator or admin | Update a task and replace its members |
| DELETE | `/tasks/{uuid}` | Task creator or admin | Delete a task |

List routes accept the query parameters `pageNumber`, `pageSize` and `sortBy`. `/projects` also accepts `myProjects=true`, which returns only the projects the caller is a member of. `/users` also accepts `descending=true`, which reverses the sort order. Users can be sorted by `Lastname` (default), `Role`, `CreatedAt` or `Username`.

## Roles and rules

| Role id | Role | Can do |
|---|---|---|
| 1 | ADMIN | Everything, including managing users |
| 2 | MANAGER | Create, edit and delete projects and tasks |
| 3 | EMPLOYEE | View the projects they are a member of and the tasks in them |

New accounts are employees. An admin changes a role with `PUT /users/{uuid}`.

- Admins and managers can see all projects, their members and their tasks. Employees see only the projects they are a member of, with all the tasks in them.
- Project creators are added as members automatically, and so are task creators.
- Every task member must also be a member of the project.
- Managers join and leave projects on their own. Employees are added and removed by managers.
- The project creator can only leave the project themselves; nobody else can remove them. After leaving, they can only come back by joining again.
- When someone leaves a project or is removed from it, they are removed from its tasks and the tasks they created are deleted.
- When a user is deleted, the projects and tasks they created pass to the admin who deleted them.
- The last admin can't be deleted or lose the ADMIN role.
- Project names are unique, and task names are unique within a project.
- Phone numbers are optional: 10–15 characters (spaces count), only digits with single spaces between them and an optional `+` at the start, for example `+30 6965656565`.
- Deletes are soft: rows are marked as deleted and hidden from every query.

## Tests

The test project has two kinds of tests, both written with xUnit:

| Kind | Where | What they test |
|---|---|---|
| Integration tests (111) | `TaskManager.Tests/ApiTests.cs` | The real API inside the test process: HTTP request → controller → service → repository → database |
| Unit tests (26) | `TaskManager.Tests/Unit/` | One service at a time (`ProjectService`, `TaskService`, `UserService`) with mocked repositories (Moq). No database and no HTTP |

Run them all:

```bash
dotnet test TaskManager.Tests
```

That command uses an in-memory SQLite database for the integration tests and needs no setup. To run only the unit tests:

```bash
dotnet test TaskManager.Tests --filter "FullyQualifiedName~TaskManager.Tests.Unit"
```

To test on PostgreSQL with the real migrations and create `TaskManager.Tests/TestReport.pdf`, make sure Docker is running and use this Windows command:

```powershell
powershell -ExecutionPolicy Bypass -File TaskManager.Tests\run-tests.ps1 -Postgres
```

It starts its own temporary database on port 5434 and removes it afterwards, so your data isn't touched.

Latest report on PostgreSQL: 137 of 137 tests passing, 95.5% of lines and 94.9% of branches covered.

### Postman

The `postman/` folder has a Postman collection with a request for every endpoint, and an environment with its variables. The requests run against the Docker deploy at `http://localhost:8081`.

1. Start the API with Docker, as described in [Build and deploy with Docker](#build-and-deploy-with-docker).
2. In Postman, click **Import** and choose both files in `postman/`.
3. Select the **TaskManager Docker** environment in the top right corner.
4. In the environment, fill in `adminUsername` and `adminPassword` with the `ADMIN_USERNAME` and `ADMIN_PASSWORD` from your `.env`, and save.
5. Run the requests in order, from top to bottom.

The collection sends `{{token}}` as a Bearer token on every request. The two requests marked "as employee" send `{{employeeToken}}`, and "Request without token" sends none. After a request returns a value that later requests need, copy it from the response into the environment:

| Request | Copy | Into |
|---|---|---|
| Register employee | `uuid` | `userUuid` |
| Login admin | `token` | `token` |
| Login employee | `token` | `employeeToken` |
| Get all users | `uuid` of the admin | `adminUuid` |
| Create project | `uuid` | `projectUuid` |
| Create task | `uuid` | `taskUuid` |

After **Change my password**, set `employeePassword` to the new password (`Employee#456`) if you want to log in as the employee again.

| Folder | Requests | What they show |
|---|---|---|
| Auth | Register, login as admin and employee, wrong password (401), request without token (401) | Sign-up, login and that protected routes need a token |
| Users | List users, get a user, update own profile, change own password, admin changes a role | Own-profile routes and admin-only routes |
| Projects | Create, same name again (409), list with paging and sorting, get, update, leave, join | Project rules: unique names, members, join and leave |
| Tasks | Create, get, update | Task members must be project members; the creator stays a member |
| Cleanup | Delete task, delete project, get deleted project (404), delete user | Soft deletes. The database ends as it started, so the collection can run again |

Tokens expire after 60 minutes. If requests start returning 401, send **Login admin** again and copy the new token.

## Architecture

### Layers

The API is one ASP.NET Core project split into layers. Each layer only calls the layer below it, through an interface registered for dependency injection in `Program.cs`.

```mermaid
flowchart LR
    Client -->|HTTP + JWT| Controllers
    Controllers -->|DTOs| Services
    Services -->|entities| Repositories
    Repositories --> DbContext[TaskManagerContext]
    DbContext -->|Npgsql| DB[(PostgreSQL)]
```

| Layer | Folder | What it does |
|---|---|---|
| Controllers | `Controllers/` | Receive HTTP requests under `api/v1/...`, check the login and capability policies, read the caller's id from the token, call a service and return the result. They contain no business logic. |
| Services | `Services/` | Hold the business rules: permission checks against the database, ownership and membership rules, uniqueness checks. They map entities to DTOs with AutoMapper and save the changes with `SaveChangesAsync()`. |
| Repositories | `Repositories/` | Run the database queries. `BaseRepository<T>` has the shared operations (find by UUID, add, update, soft delete, paging). `UserRepository`, `ProjectRepository` and `ProjectTaskRepository` add their own queries. Repositories never save; the service decides when a unit of work is complete. |
| Data | `Data/` | `TaskManagerContext` (EF Core) maps the entities to tables with the Fluent API. `DbSeeder` creates the first admin at startup. |

Supporting folders:

| Folder | Contents |
|---|---|
| `Models/` | The domain entities |
| `DTO/` | Request and response objects, so entities are never sent or received directly |
| `Configuration/` | AutoMapper profile (`MapperConfig`) |
| `Core/` | `PaginatedResult<T>`, the response of every list route |
| `Enums/` | `WorkStatus`, `ProjectTaskPriority` and the sort options |
| `Security/` | Password hashing (BCrypt) and JWT creation |
| `Exceptions/` | Application exceptions, each with an error code |
| `Handlers/` | Global exception handler |
| `Migrations/` | EF Core migrations that build the database |
| `TaskManager.Tests/` | Integration tests, unit tests (`Unit/`) and the report script |
| `postman/` | Postman collection and environment for manual API testing |
| `Dockerfile`, `docker-compose.yml` | Docker image of the API and the two containers (API and PostgreSQL) |

### Domain model

```mermaid
erDiagram
    Role }o--o{ Capability : "RolesCapabilities"
    Role ||--o{ User : has
    User ||--o{ Project : creates
    User ||--o{ ProjectTask : creates
    Project ||--o{ ProjectTask : contains
    Project }o--o{ User : "members (ProjectsUsers)"
    ProjectTask }o--o{ User : "members (ProjectTasksUsers)"
```

- **User** has one **Role**. A role has many **Capabilities** (`MANAGE_USERS`, `VIEW_USERS`, `CREATE_PROJECT`, `EDIT_PROJECT`, `DELETE_PROJECT`, `MANAGE_TASKS`, `VIEW_PROJECTS`, `VIEW_OWN_PROJECTS`, `VIEW_TASKS`).
- **Project** has a creator, a list of members, a status (`Todo`, `InProgress`, `Done`, `Cancelled`) and an optional due date.
- **ProjectTask** belongs to one project and has a creator, members, a status, a priority (`Low`, `Medium`, `High`, `Critical`) and an optional due date.
- `User`, `Project` and `ProjectTask` inherit `BaseEntity`: a `Uuid`, `CreatedAt`, `UpdatedAt`, `IsDeleted` and `DeletedAt`.

### Database

The database is created from the model (code first). `TaskManagerContext` describes tables, relationships, indexes and unique constraints with the Fluent API, and the migrations in `Migrations/` turn that into PostgreSQL tables: with `dotnet ef database update` in local development, or on startup in Docker when `Database:MigrateOnStartup` is `true`. Roles, capabilities and the links between them are seeded by a migration.

- Every entity has an internal `int Id` (primary key, used for joins) and a public `Guid Uuid` (unique index). The API only shows UUIDs, so ids can't be guessed.
- Constraints have explicit names, such as `FK_<Table>_<Ref>_<Col>`, `IX_...` and `UQ_...`.
- Deletes are soft. A global query filter `!IsDeleted` hides deleted rows from every query. Unique indexes on names only count rows that aren't deleted.

### Authentication and authorization

1. `POST /auth/login` checks the password against its BCrypt hash and returns a JWT signed with `Jwt:Secret`, valid for `Jwt:ExpiresInMinutes`.
2. The token holds the user's UUID, username, role and one `capability` claim for each capability of the role.
3. Each capability that protects a route is an authorization policy. `VIEW_PROJECTS` has no policy: the project and task controllers read it to decide whether the caller sees every project or only their own. Controllers use `[Authorize]` for logged-in routes and `[Authorize(Policy = "...")]` for routes that need a capability.
4. Services check the capability again against the database, so a token issued before a role change can't be used for something the new role doesn't allow. Then they apply the ownership and membership rules listed in [Roles and rules](#roles-and-rules).

### Errors

Services throw application exceptions. `GlobalExceptionHandler` turns them into a [Problem Details](https://www.rfc-editor.org/rfc/rfc7807) response with an error `Code` and a `TraceId`, and logs them with `ILogger`:

| Exception | Status |
|---|---|
| `InvalidArgumentException` | 400 |
| `EntityNotAuthorizedException` | 401 |
| `EntityForbiddenException` | 403 |
| `EntityNotFoundException` | 404 |
| `EntityAlreadyExistsException` | 409 |
| Any other exception | 500, without internal details |
