# What each file means

Plain words, in the order you meet them. [`guide/HARNESS.md`](HARNESS.md) shows how each file fits the agent harness (context, workflow, state, sub-agents, permissions, observability, self-improvement). **Precedence when two files disagree: intent beats spec, spec beats plan, plan beats code comments.**

## The three files for every change

| File | What it means | Who writes it | When |
|---|---|---|---|
| `docs/changes/<name>/intent.md` | What you want and why. Five parts: problem, proposed outcome, constraints, not in this change, success criteria. It is the authority for the change | You, with the agent interviewing you | Plan |
| [`docs/spec.md`](../docs/spec.md) and `docs/specs/*` | What the product does today. Always written as the product will be after this change merges. Read the diff: it is the design | The agent. You read it | Design |
| `docs/changes/<name>/plan.md` | How the agent will build it: files that change, order of work, risks, proof (the tests). Written before any code | The agent. You question it | Build |

Each change gets its own folder, named exactly like its git branch (`docs/changes/<branch name>/`), so a fresh session reads only the folder for the current branch. The older folders are a record.

## The rules files

| File | What it means | Who writes it |
|---|---|---|
| [`AGENTS.md`](../AGENTS.md) | The rules every agent follows. Short, and it points to the other files. Read first, every session | You and the agent. It grows from [`docs/IMPROVE.md`](../docs/IMPROVE.md) |
| [`docs/STANDARDS.md`](../docs/STANDARDS.md) | How code is written here and what good looks like. Short, in your own words | You. The agent must not change it |
| [`docs/TECH_STACK.md`](../docs/TECH_STACK.md) | The languages, tools and commands the project uses | The agent proposes, you decide |
| [`docs/REVIEW.md`](../docs/REVIEW.md) | What a review checks, which the reviewer subagent follows | You |
| [`docs/INDEPENDENT_REVIEW.md`](../docs/INDEPENDENT_REVIEW.md) | How to get a second opinion from another company's model | Template |
| [`docs/IMPROVE.md`](../docs/IMPROVE.md) | The loop that turns repeated mistakes into rules or checks. Run it at Deploy | Template. It improves itself |
| [`docs/STATUS.md`](../docs/STATUS.md) | The running summary: what is done, review notes, ideas for later. The change folders hold the per-stage record (intent, plan, independent review), so STATUS is updated once per change, before the merge, and again when you note what to fix next | The agent, once per change |

## The setup around the agent (the harness)

| File | What it does | Level |
|---|---|---|
| `.claude/settings.json` | Permissions. By default: ask before `git push`, and deny reading the common `.env` files. The Level 2 hook covers every `.env.*` name except the `.example`, `.sample` and `.template` ones | 1 |
| `.claude/agents/reviewer.md` | A read-only reviewer helper | 2 |
| `.claude/agents/ui-check.md` | A helper that checks pages in a real browser. For web apps only. Delete it if you have no screens | 2, web apps |
| `.claude/skills/new-change/` | The procedure for starting a change: branch, folder, intent interview | 1 |
| `.claude/skills/brand/` | An optional, blank style guide for projects that have screens or visible output. You define it. See [`guide/presets/brand-skill.md`](presets/brand-skill.md) | optional |
| [`guide/SANDBOXING.md`](SANDBOXING.md) | The sandbox options, how to pick one fast, and the risks each limits | 2 and 3 |
| [`locked-tests.txt`](../locked-tests.txt) | Tests the agent may run but not edit. You add a test after you have seen it fail | 2 |
| [`guide/levels/settings.level2.json`](levels/settings.level2.json) | The hooks, ready to copy over `settings.json`. They need Claude Code v2.1.295 or later | 2 |
| [`guide/levels/mcp.web-app.json`](levels/mcp.web-app.json) | An optional browser tool for web apps. Copy to `.mcp.json` to use it | optional |
| [`scripts/agent-guard-locked-tests.mjs`](../scripts/agent-guard-locked-tests.mjs) | The hook that enforces [`locked-tests.txt`](../locked-tests.txt) | 2 |
| [`checks.config.json`](../checks.config.json) | The list of checks `./check quick` runs | 2 |
| [`lefthook.yml`](../lefthook.yml) | Checks that run before each commit | 2 |
| `.gitleaks.toml` | Secret scanning rules for commits (pre-commit and CI). No file is let off | 2 |
| `.gitleaks-worktree.toml` | The same rules for `./check quick`, which scans the working folder and skips the git-ignored `.env` | 2 |
| `.github/workflows/ci.yml` | The same checks on a clean machine, on every push | 2 |

## Where the prompts live

[`guide/PLAYBOOK.md`](PLAYBOOK.md) has every prompt, step by step. [`guide/presets/`](presets/) holds the reusable catalogues: checks, test conventions, stack choices, plugins and MCP servers.
