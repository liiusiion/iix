# iix

A cabin and room booking app (iix is a working name). One repo with pnpm workspaces:

- `apps/api`: NestJS backend, the only backend and the only code that touches the DB. Its rules are in `apps/api/CLAUDE.md`.
- `apps/web`: Next.js frontend (planned, II-11). No API routes and no DB access there.
- `docs/`: how the finished features work (starts with the first feature).

## Commands

Run from the root:

- `pnpm develop` starts the DB container and the API in watch mode
- `pnpm lint` (oxlint in type-aware mode, with `--fix`), `pnpm format`, `pnpm typecheck`, `pnpm build`
- `pnpm test`, `pnpm test:e2e`
- `pnpm --filter api <script>` runs a script of one app, e.g. `pnpm --filter api db:migrate`

Add a dependency to the app that uses it: `pnpm --filter api add <package>`. Only tools shared by all apps (oxlint, Prettier) go in the root `package.json`. pnpm blocks install scripts of dependencies, the allowed ones are listed in `pnpm-workspace.yaml`.

## Way of working

Work is tracked in Jira, project `II` (https://liiusion.atlassian.net). The ticket is the plan, `docs/` is how the app works now.

1. **Idea** (status Go): a short ticket with the goal, rules and open questions.
2. **Prepare** (Go): design on the canvas, the user answers the open questions, the details go in the ticket.
3. **Build** (In Progress): API contract, then backend with tests, then frontend. When the plan changes, update the ticket at once and write why.
4. **Check** (Check): Claude tests the feature first, then the user tries it. How Claude tests (manual QA or similar) is not decided yet.
5. **Finish** (Готово): write or update the docs page, commit it together with the code when the user says so, and link the page in the ticket. After that the ticket is history and isn't edited.

- `docs/<feature>.md` is a short page with the rules, flows, roles and special cases of a built feature. `docs/decisions.md` has the big choices with the reason, 2-3 lines each. Don't repeat the endpoint list, Swagger has it.
- A change to a feature updates its docs page in the same commit.
- Commit messages end the subject with the ticket number: `feat: add password reset (II-5)`. A small fix needs no ticket.
- New ideas that come up during the work go to II-10, not into the current ticket. Ask before creating tickets the user didn't ask for.
- Work on `main`. Branches and pull requests come with CI and the first deploy.

## Conventions

- **Comments** only for things that aren't obvious from the code (why a workaround exists, hidden behavior, a rule enforced elsewhere). No comments that restate the code.
- **JSDoc** (`/** … */`) for comments that describe a declaration: a function, class, method, constant, type, table or column, so the text shows on hover where it's used. Use `//` only inside function bodies, for notes on a value in an object or config, and for `TODO`s.
- **Formatting** is Prettier (single quotes, trailing commas, width 100, LF line endings). Control statements always use braces (oxlint `curly`).
