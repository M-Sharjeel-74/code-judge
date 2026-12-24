# Code Judge

An online platform where teachers publish coding problems and students solve them in the browser.
This is the project skeleton (P00): the services start and report their health. Features follow in later steps.

**You only need Docker** (Docker Desktop on Windows and Mac). Run every command in this folder.

## Start

1. Create `.env` with random secrets. An existing `.env` is never overwritten.

   ```
   docker run --rm -v "${PWD}:/w" -w /w node:26-alpine node scripts/init-env.mjs
   ```

   Or copy `.env.example` to `.env` and fill in `POSTGRES_PASSWORD` and `RUNNER_TOKEN` (32+ characters) yourself.
2. Start everything:

   ```
   docker compose up --build
   ```
3. In a second terminal, apply database migrations. Repeat this whenever you pull new migrations.

   ```
   docker compose run --rm --build migrate
   ```

| Address | What |
|---|---|
| http://localhost:3000 | Website |
| http://localhost:3000/health | Database, queue and runner status (503 if one is down) |
| http://localhost:8025 | Mailpit, which catches all emails |

Stop with `docker compose down`. Adding `-v` also **deletes the database**.

## Develop with hot reload

```
docker compose -f compose.yaml -f compose.dev.yaml up --build --watch
```

Open http://localhost:5173. Page changes appear at once; API, worker and runner restart when saved.

## Test

```
docker compose run --rm --build lint
docker compose run --rm --build test
```

`test` also prints coverage and fails below 70% of backend lines.

## Layout

| Folder | What |
|---|---|
| `apps/web` | React page, served by the API in production |
| `apps/api` | Express API |
| `apps/worker` | Background jobs (heartbeat only for now) |
| `apps/runner` | Will run student code (health only for now); the only service that will get the Docker socket |
| `packages/shared` | Code used by several apps |
| `prisma` | Database schema and migrations |

## Troubleshooting

- **"Create .env first"**: do step 1 of Start.
- **"port is already allocated"**: change `APP_PORT` or `MAILPIT_PORT` in `.env`.
- **"password authentication failed"**: PostgreSQL keeps the password from its first start. Restore the old `.env`,
  or run `docker compose down -v` to start over with an empty database.
- **Something is unhealthy**: `docker compose ps`, then `docker compose logs <service>`.
