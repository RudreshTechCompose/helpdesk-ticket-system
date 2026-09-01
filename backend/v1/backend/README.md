# Backend — Node.js + TypeScript + Prisma (Layered Architecture + DI)

Single-database backend scaffold (no multi-tenancy). Structure only — the
`auth` module has empty method bodies (`throw new Error('Not implemented')` /
`TODO`) so you can drop in your own logic without fighting existing code.

## Architecture

Request flow: **Route → Middleware → Controller → Service → Repository → Prisma**

```
src/
├── config/              # env, prisma client, logger
├── container/            # tsyringe DI container + token registry
├── middlewares/          # error handler, auth guard, validation
├── modules/
│   └── auth/
│       ├── controllers/  # HTTP layer only — req/res, no business logic
│       ├── dto/          # zod schemas + inferred types
│       ├── interfaces/   # IAuthService / IAuthRepository contracts
│       ├── repositories/ # all Prisma/database calls
│       ├── routes/       # express Router, resolves controller from container
│       └── services/     # business logic, depends on interfaces only
├── routes/               # mounts every module's routes under /api/v1
├── utils/                # ApiError, ApiResponse, asyncHandler
├── app.ts                # express app (middleware, routes, error handlers)
└── server.ts             # bootstraps DI, DB connection, starts listening
prisma/
└── schema.prisma         # User + RefreshToken models
```

### Why this layering

- **Controller** — parses `req`, calls a service, shapes the HTTP response. Never touches Prisma.
- **Service** — business rules (hashing, token issuing, validation logic). Depends only on the repository *interface*.
- **Repository** — the only layer that talks to Prisma/the database.
- **Interfaces** (`IAuthService`, `IAuthRepository`) — decouple layers so each can be mocked/swapped independently.
- **DI container** (`src/container`) — `tsyringe` wires concrete classes to interfaces at startup (`registerDependencies()`), so routes never do `new AuthService(new AuthRepository())` by hand.

### Adding a new module (e.g. `users`)

1. Copy the `auth` folder shape: `controllers/ dto/ interfaces/ repositories/ routes/ services/`.
2. Define `IUsersRepository` / `IUsersService`.
3. Add tokens in `src/container/tokens.ts`, register them in `src/container/index.ts`.
4. Mount the router in `src/routes/index.ts`.

## Getting started

```bash
npm install
cp .env.example .env      # fill in DATABASE_URL and JWT secrets
npm run prisma:generate
npm run prisma:migrate    # creates users / refresh_tokens tables
npm run dev
```

## Scripts

| Script                  | Purpose                                  |
|--------------------------|-------------------------------------------|
| `npm run dev`            | Start with hot-reload (ts-node-dev)      |
| `npm run build`          | Compile TypeScript to `dist/`            |
| `npm start`              | Run compiled JS                          |
| `npm run prisma:generate`| Generate Prisma client                   |
| `npm run prisma:migrate` | Run dev migration                        |
| `npm run lint` / `format`| Lint / format source                     |

## Notes on versions

Latest **stable** (non-RC/beta) versions were pinned as of the time this was
generated: `express@5`, `prisma`/`@prisma/client@7`, `zod@4`, `tsyringe@4`,
etc. TypeScript was pinned to the latest **5.x** (`5.9.3`) rather than the
brand-new `7.x` line, since tooling like `ts-node-dev` and some type
definitions haven't fully caught up to it yet — bump it yourself once the
ecosystem stabilizes.
