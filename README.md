# iix

A cabin and room booking app (iix is a working name).

| Folder     | What                                                |
| ---------- | --------------------------------------------------- |
| `apps/api` | Backend: NestJS, Postgres with Drizzle, Better Auth |

## Start

You need Node 24, Docker and pnpm (`npm install -g pnpm`).

```bash
pnpm install
cp apps/api/.env.example apps/api/.env   # then set BETTER_AUTH_SECRET
pnpm develop                             # starts the database and the API
pnpm --filter api db:migrate             # in a second terminal: the first time and after new migrations
```

The API runs on http://localhost:3000/api, with its docs on http://localhost:3000/api/reference.

## Commands

Run them from the root.

| Command                      | What it does                                              |
| ---------------------------- | --------------------------------------------------------- |
| `pnpm develop`               | Starts the database and the API, restarts on file changes |
| `pnpm build`                 | Builds all apps                                           |
| `pnpm lint`                  | Checks the code and fixes what it can                     |
| `pnpm typecheck`             | Checks the types                                          |
| `pnpm format`                | Formats the code with Prettier                            |
| `pnpm test`                  | Runs the unit tests                                       |
| `pnpm test:e2e`              | Runs the e2e tests, needs the database                    |
| `pnpm --filter api <script>` | Runs a script from `apps/api/package.json`                |

[CLAUDE.md](CLAUDE.md) describes how we work and the code rules, [apps/api/CLAUDE.md](apps/api/CLAUDE.md) the backend.
