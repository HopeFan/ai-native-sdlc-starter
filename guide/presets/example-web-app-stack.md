# Example: a web app stack

One worked example of a filled-in [`docs/TECH_STACK.md`](../../docs/TECH_STACK.md), for a web app (React and Python, with a hosted database). **Your stack can be anything.** Use this to see what a finished file looks like, then write your own.

This project will use the following high level technical stack:

1. **Frontend** (default): Node.js LTS / TypeScript, React and Vite, in `frontend/`
2. **Backend** (default): Python 3.12 with uv and FastAPI, in `backend/`, with `pyproject.toml` and `uv.lock` at the repo root
   *(or: <Node/Hono/Express, Go, ...>)*
3. **API:** the frontend gets all its data from the backend's JSON API. The backend checks every value itself, never trusts totals or identities sent from the browser, and takes the signed-in user from the token, never from the request.
4. **Data** (default): SQLAlchemy Core with no raw SQL, Alembic migrations that run by themselves when the backend starts, so later features never wipe real data. A new database is filled with realistic sample data.
5. **Libraries** (default rule): prefer popular, well-supported libraries to custom code, such as for data tables, charts, drag-and-drop, PDFs and signing in. Don't hand-roll what a mature library does well. All charts use one library, one palette, one tooltip style. No new dependency unless the plan makes the case for it.
6. **Auth:** <none yet | Supabase Auth with email and password, sign-ups off, the browser holds only the publishable key | other>
7. **Hosting:** <where the shared app runs, what deploys it, which branch>
8. **Optional LLM features** (default if needed): OpenRouter, with the model as a setting (`OPENROUTER_MODEL`) and the key in `.env`. The tests never call a real model.

## Two ways to run it (default)

- **The local copy** runs on your own computer with `npm run dev`. Its data is in a SQLite file, with the sample data and made-up teammates to sign in as. It needs neither the hosted database nor the internet (apart from any LLM feature), and nothing done in it reaches shared data. It's where the app is built and tried out.
- **The shared app** is the team's: hosted, with its data in Postgres and real sign-in. `npm start` builds the frontend and runs it the way the host does, against the real database. Its settings are environment variables in `.env` on your computer and in the host's settings, for example `DATABASE_URL`, `<AUTH_URL>`, `<AUTH_PUBLISHABLE_KEY>`.

## Commands (default; they're npm scripts in a root [`package.json`](../../package.json), with `frontend/` as an npm workspace, so they work the same on Mac, Linux and Windows)

- `npm run dev` fetches whatever is missing on the first run, then starts the local copy's backend and frontend together and prints the app's address
- `npm start` builds the frontend and runs the shared app on your own computer the way the host does
- `npm test` runs all the tests and fails if any test fails
- `npm run check` runs the formatting, lint, complexity, type and secrets checks and all the tests, and fails if any of them fail. `npm run check:quick` leaves out the end-to-end tests
- `npm run format` fixes the formatting
- A git pre-commit hook, through lefthook, formats the staged files, then runs the lint, type and secrets checks
- GitHub Actions runs gitleaks and then `npm run check:quick` on every push, to any branch, so the end-to-end tests run only on your own computer
- `npm run seed` resets the local copy's database to the sample data, after asking
- `npm run empty` empties the local copy's database, after asking. Neither ever touches the hosted database.
- [`docs/STATUS.md`](../../docs/STATUS.md) says how to run the app

## Testing (default)

1. Unit tests for the frontend, using Vitest
2. Unit tests for the backend, using pytest
3. End-to-end tests of the whole app in a browser, in `e2e/`, using Playwright Test with the installed Google Chrome. CI leaves them out. They start the app themselves, so `npm test` needs nothing else running.

Unit test coverage of at least 80%. Every unit test runs in under a second. The tests use SQLite databases of their own and never touch the hosted database, so running them never changes your data, and CI needs no secrets. Details: [`guide/presets/test-conventions.md`](test-conventions.md).

## Quality tools (default)

Prettier and ESLint (recommended TypeScript, React Hooks and accessibility rules), ruff format and ruff check, a maximum cyclomatic complexity of 15 (ESLint `complexity`, ruff `C901`), tsc for the frontend and ty for the backend, gitleaks (only the working-folder scan skips the git-ignored `.env`). Details: [`guide/presets/checks-catalog.md`](checks-catalog.md).

## Standing safety rules (default)

- Row-level security on every table of a hosted Postgres, turned on in a migration, including tables later changes add.
- The browser holds only publishable keys. Secrets live in `.env` (git-ignored, the agent can't read it) and in the host's settings.
- Money is whole cents, never decimals. Gap-free numbers are given inside a transaction.
- Anything a person types is untrusted: shown as plain text, never as markup or instructions. Uploads are checked by content, not file name.
- A database MCP server is connected read-only and to one project. Changes go through migrations in git.

## Hosting notes (default if Render + Supabase)

One web service described by `render.yaml`, where the backend serves the built frontend and the API. The host deploys `main` each time CI passes. Set the region next to the database, the time zone and the runtime version explicitly, and leave out a `branch:` line. Use the database's IPv4 session pooler string, with a letters-and-numbers password. Secrets are entered in the host, not in the file. See [`guide/presets/tech-stack-menu.md`](tech-stack-menu.md).
