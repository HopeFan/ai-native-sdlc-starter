# Swap your tools

Everything named in this repo is an example. The method (intent, spec, plan, checks, review, and turning mistakes into rules) does not depend on any one tool. Use what fits your project and your team.

| Part | What this repo uses | Other choices |
|---|---|---|
| Coding agent | Claude Code | Any coding agent that can read your files and run commands. Check how yours reads its rules file |
| Rules file | [`AGENTS.md`](../AGENTS.md) | `CLAUDE.md`, or whatever file your agent reads |
| Project folder layout | [`docs/`](../docs/) with intent, spec and plan | Keep the same ideas in your own folder names |
| Secret scanning | gitleaks | TruffleHog, detect-secrets, or your host's built-in scanning |
| Pre-commit checks | lefthook | pre-commit, husky, or plain git hooks |
| CI | GitHub Actions | GitLab CI, CircleCI, or any CI you already use |
| Check command | `./check`, which runs [`checks.config.json`](../checks.config.json) through [`scripts/check.mjs`](../scripts/check.mjs) (Node) | Edit the `check` file to call a Makefile, `just`, `uv run`, a Python script or anything else. Hooks, CI and docs call `./check`. The one exception is [`scripts/agent-check-on-stop.mjs`](../scripts/agent-check-on-stop.mjs), which calls the Node runner directly (it avoids a shell wrapper so it also works on Windows), so change that line too. Nothing else changes |
| Hook scripts | `scripts/agent-*.mjs` (Node) | Rewrite them in Python or shell. They read one JSON object from stdin and print one JSON reply. [`scripts/agent-hooks.test.mjs`](../scripts/agent-hooks.test.mjs) shows the expected behaviour |
| [`package.json`](../package.json) | Kept only as a shortcut for `npm run check` | Delete it if your project does not use Node. This starter's Level 2 checks and hook scripts are written in Node, so you need Node for them unless you rewrite them (see the row above) |
| Browser checks (web apps only) | A UI-check subagent and the Playwright MCP server | Cypress, Selenium or manual checks |
| Language and stack | Whatever you choose in [`docs/TECH_STACK.md`](../docs/TECH_STACK.md) | Anything |
| Plugins and MCP servers | Optional. See [`guide/presets/plugins-and-mcp.md`](presets/plugins-and-mcp.md) | None, or others that suit you |
| Style guide | The optional brand skill, which you define yourself | None, or your company's own |
| Second-model review | A model from another company | Any independent reviewer, human or model |

## How to swap one

1. Find the file that names the tool (for example [`lefthook.yml`](../lefthook.yml) for pre-commit checks).
2. Ask your agent: "Replace <tool> with <other tool> in this project, keep the same checks, and tell me what changed."
3. Run your test command and read the diff before you commit.

## What to keep

Keep the shape, whatever the tools are:

- Decisions written in files the agent reads.
- One command that checks the work.
- A reviewer that is not the agent that wrote the code.
- A rule or check added each time a mistake repeats.
- A person who decides what gets merged.
