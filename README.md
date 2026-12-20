# Coffee Me

Coffee ordering app: an Express API, a Next.js web app (front office and back office) and shared types, in one npm workspaces monorepo.

## Requirements

- Node.js 24 or later, npm 11 or later
- Docker with Compose v2 (Docker Desktop includes both)

## Setup

1. Clone the repo and open it: `git clone <repo-url> && cd coffee-me`
2. Install dependencies (this also turns on the git hooks): `npm install`
3. Create your env file: `cp .env.example .env`
4. Check everything works: `npm run lint && npm run typecheck`

## Run locally with Docker

```bash
docker compose up --build
```

| Service | URL                                                   | Notes                                      |
| ------- | ----------------------------------------------------- | ------------------------------------------ |
| web     | http://localhost:3000                                 | Reloads on save                            |
| api     | http://localhost:4000/health                          | Reloads on save, waits for db healthy      |
| db      | `postgresql://coffee:coffee@localhost:5432/coffee_me` | Postgres 16, data kept in `db-data` volume |

- Stop: `docker compose down` (keeps data). Wipe the database too: `docker compose down -v`.
- Open psql: `docker compose exec db psql -U coffee -d coffee_me`
- Build the production API image: `docker build -f apps/api/Dockerfile --target prod -t coffee-me-api:prod .`

## Project structure

| Folder            | What it is                                  |
| ----------------- | ------------------------------------------- |
| `apps/api`        | Express + TypeScript API                    |
| `apps/web`        | Next.js PWA (front office and back office)  |
| `packages/shared` | Types and Zod schemas shared by api and web |

## Scripts (run from the root)

| Script                 | What it does                          |
| ---------------------- | ------------------------------------- |
| `npm run lint`         | Check code with ESLint                |
| `npm run lint:fix`     | Fix what ESLint can fix automatically |
| `npm run format`       | Format all files with Prettier        |
| `npm run format:check` | Report files that need formatting     |
| `npm run typecheck`    | Type check every package              |

## Commits

Commits follow Conventional Commits and must include the Jira key, for example `feat(orders): add pickup slots CM-20`. A git hook checks every message.
