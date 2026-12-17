# Tech stack menu (starting points, not rules)

The table below is written for a web app, because that is the example this repo grew from. If your project is a script, a data pipeline, a command line tool, a service or an agent, pick only the rows that apply and ignore the rest. Your stack can be anything.

Ask the agent to propose a stack for your intent, then choose. Prefer popular, well-supported tools. Don't hand-roll what a mature library does well (data tables, charts, drag and drop, auth, PDFs).

## Prompt

```
Read the intent for this change (docs/changes/<name>/intent.md). Propose a tech stack for it. For each choice give the one-line reason and the main alternative you rejected. Prefer popular, well-supported tools, and anything I can run locally with one command. Then write docs/TECH_STACK.md. Don't write code.
```

## Decisions every product needs

| Decision | Example options | Notes |
|---|---|---|
| Frontend | React + Vite + TypeScript | any framework works; keep it in `frontend/` |
| Backend | Python + FastAPI + uv | or Node/Express/Hono; keep it in `backend/` |
| Data | SQLAlchemy Core (SQLite local, Postgres shared) + Alembic migrations that run on start | migrations upgrade whatever DB the app starts on and nothing takes them back |
| Auth | Supabase Auth (email + password), sign-ups OFF, backend checks the token on every request and takes the user from it | or Clerk/Auth0; the browser holds only a publishable key |
| Two ways to run | **local copy**: SQLite, sample data, made-up teammates, no internet; **shared app**: hosted DB + real sign-in | local never touches the shared data |
| Hosting | Render (one web service, `render.yaml`, deploys `main` after CI passes) | pick the region nearest the DB; set `TZ`; pin the runtime version; secrets are entered in the host, not in the file |
| Sample data | a new database is filled with realistic sample data (full from the first visit); `npm run seed`, `npm run empty` | one coherent story across areas |
| Charts / tables / DnD | pick one mature library each and reuse it everywhere | all charts share one library, colours, tooltips |
| LLM features | OpenRouter (model is a setting, key in `.env`), tools call the app's own API as the signed-in user, confirm before any change, stored text is untrusted data | tests use a fake model server |
| Git | one branch per change, you commit | |
| CI | GitHub Actions: gitleaks first, then `check:quick` | e2e only on your machine |

## Standing safety rules to carry into every stack

- Row-level security on every table in a hosted Postgres (Supabase serves `public` tables to anyone with the publishable key otherwise), turned on in a migration, including tables later changes add.
- The browser holds only publishable keys. Secrets live in `.env` (git-ignored, agent can't read it) and in the host's settings.
- Use the connection string your host's IPv4 pooler gives; use letters and numbers only in database passwords.
- Money stored as whole cents. Numbers with no gaps or repeats are given inside a transaction.
- Anything a user types is untrusted: PDFs and answers render it as plain text, uploads are checked by content, not file name.
- Connect database MCP servers read-only and to one project. Changes go through migrations in git.
