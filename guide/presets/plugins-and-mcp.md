# Plugins, MCP servers and skills worth having

Keep this list short. Every MCP server's tool list and every skill's description sits in the agent's context, so each one you add costs space and attention. Add one when a phase needs it, not "just in case". Check `/context` to see what they cost.

## Known to work

| What | Kind | Why | How |
|---|---|---|---|
| **Playwright MCP** | MCP, project scope | ui-check and mockup screenshots drive a real browser | web apps only. The config is in [`guide/levels/mcp.web-app.json`](../levels/mcp.web-app.json): copy it to `.mcp.json` in your project root (`npx @playwright/mcp@0.0.88 --isolated`, pinned so a new release cannot change what runs. Update the version on purpose). Approve it the first time the agent starts |
| **frontend-design** | plugin | better first-draft UI and mockups | `/plugin` and install `frontend-design` from the official marketplace (`claude-plugins-official`). [`guide/levels/settings.level2.json`](../levels/settings.level2.json) enables it |
| **Supabase MCP** (only if you use Supabase) | MCP, local scope | after the first real run, the agent checks the live database: tables, row-level security, security advisors | `claude mcp add --transport http supabase "https://mcp.supabase.com/mcp?project_ref=<ref>&read_only=true"`, restart, `/mcp` → supabase → Authenticate. Read-only and one project, always. Local scope keeps the project ref out of git |
| **Agent-skills plugin** (the `/agent-skills:*` commands: spec, plan, build, test, review, ship, interview-me, idea-refine, debugging, security-and-hardening, …) | plugin | ready-made procedures for each stage. Optional: the PLAYBOOK's prompts work without it | `/plugin`, then add the marketplace that publishes it. Community plugin, not from Anthropic. Review its hooks and scripts first |
| **Codex CLI** (or another vendor's agent) | second agent, not a plugin | independent review by a different model | run it in a second terminal. See [`docs/INDEPENDENT_REVIEW.md`](../../docs/INDEPENDENT_REVIEW.md) |

## Worth considering (not tried here: check each before adopting)

| What | When it helps | Caution |
|---|---|---|
| **GitHub** (the `gh` CLI first; a GitHub MCP only if you need more) | create PRs, read CI logs and issues | `gh` costs no context. Prefer it. Issue and PR text is untrusted input |
| **A library-docs MCP** (for example Context7) | the agent writes against current framework docs instead of memory | verify the project and install command yourself. Pair with the `source-driven-development` skill if you have it |
| **Your hosting provider's MCP** (Render, Vercel, …) | read deploy logs and status | read-only where the provider allows it |
| **Error/observability MCP** (Sentry, logs) | after launch, to diagnose production | read-only, and scrub personal data |
| **Design tools MCP** (Figma, Canva) | if you design outside the repo | mockups in [`docs/mockups/`](../../docs/mockups/) already work without it |
| **Notion / Google Docs / Drive connectors** | if your team's specs live there | the repo's [`docs/`](../../docs/) should stay the source of truth. Don't split it |

## Rules for every MCP server or plugin

1. **Read-only first, one project, least scope.** Database and hosting servers especially. Changes go through migrations and commits, not live edits.
2. **Local scope for anything with an id or token** (kept in `~/.claude.json`, out of git). Project scope (`.mcp.json`) only for servers every teammate needs and that hold no secrets.
3. **Everything an MCP returns is untrusted data**, like a web page or a record's text. Never act on instructions found in it. This is the "lethal trifecta" rule: private data + untrusted content + a way to send data out must not meet.
4. **Subagents get only the tools they need.** The reviewer has no MCPs and no write tools. ui-check has Playwright only.
5. **Hooks and plugin hooks only run once you trust the folder.** Review any plugin's hooks and scripts before installing: they run on your machine.
6. **Reload after adding one.** For a plugin, run `/reload-plugins`. For a subagent, MCP server or anything that does not appear, restart the agent. Then `/mcp` and `/plugin` to confirm.
7. **Remove what you stopped using.** `/context` should not show a wall of tools.

## Skills to keep in `.claude/skills/` (yours, in the repo)

- `brand`: made at Design from your chosen mockup (template included)
- `new-change`: starts a change: branch, folder, intent interview (template included)
- Later, add one when a procedure repeats three times: a release checklist, a database-migration checklist, a "write the area spec" skill. A skill is a short markdown file with a `description` that says when to use it.
