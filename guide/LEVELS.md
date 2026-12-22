# Levels: what to turn on, and what to change

Start at Level 1. Move up only when the level below feels easy. Level 2 is for solo developers too. They get the same benefit. Each level lists exactly what to change.

## Level 1: learn the loop, no extra tools (30 minutes)

You need: Claude Code and Git. Nothing else.

1. Copy this folder, run `git init`, and make your first commit.
2. Open [`AGENTS.md`](../AGENTS.md). Fill in the project name and one sentence. Leave the other `<angle brackets>` for later.
3. Open Claude Code in the folder and open [`guide/PLAYBOOK.md`](PLAYBOOK.md). Paste the first prompt.
4. For every change: make a branch, read the diff, and commit it yourself with the stage name (`Plan: intent.md agreed`, `Build: plan.md`).

`.claude/settings.json` already asks before `git push` and stops the agent's file tools reading `.env`. Shell commands can still read it until Level 2. You do not need to edit it.

Skip for now: [`package.json`](../package.json), [`lefthook.yml`](../lefthook.yml), `.github/`, [`scripts/`](../scripts/). They belong to Level 2. `.github/` runs when you push to GitHub with Actions turned on, and it passes on a fresh copy, but you can delete it until you want it.

## Level 2: add the harness (solo or team)

This is for anyone, including one person on a side project. Move here when intent, spec and plan feel easy. Hooks, checks, CI and a reviewer subagent catch mistakes you would otherwise miss on your own.

You need: Node, GitHub and [gitleaks](https://github.com/gitleaks/gitleaks) (`brew install gitleaks` on a Mac. See its page for Windows and Linux).

| Change | Where | What to do |
|---|---|---|
| Turn on the hooks | `.claude/settings.json` | Replace it with [`guide/levels/settings.level2.json`](levels/settings.level2.json). It adds a guard that stops the agent touching `.env`, and runs your quick checks when the agent finishes a turn. The hooks need Claude Code v2.1.295 or later. On Windows, check the scripts run in your shell. |
| Install the git hooks | project root | `npm install`. This runs `lefthook install` and sets up the checks before each commit. |
| List your checks | [`checks.config.json`](../checks.config.json) | Put your test, lint and type-check commands in `quick`. Slow tests go in `full`. Fix the code, never loosen a check. |
| Add your stack to the commit hook | [`lefthook.yml`](../lefthook.yml) | Add one job per tool, for example your linter. The file has examples. |
| Add your stack to CI | `.github/workflows/ci.yml` | Add the setup step for your language before `./check quick`. |
| Set your test command | [`package.json`](../package.json) | The `test` script is a placeholder that fails on purpose. Replace it with your real test command. Then add it under `permissions.allow` in `.claude/settings.json`, so the agent can run it without asking. |
| Protect the main branch | GitHub, Settings, Branches | Require a pull request and the `check` job to pass. Turn on required reviewers. |
| Name who reviews what | a `CODEOWNERS` file | List the person responsible for each folder. |
| Set your review rules | [`docs/REVIEW.md`](../docs/REVIEW.md) | Keep it short and specific to your codebase. |
| Add a second opinion | [`docs/INDEPENDENT_REVIEW.md`](../docs/INDEPENDENT_REVIEW.md) | Have a model from another company read each branch cold. |
| Share the settings | git | Commit `.claude/settings.json`. Keep personal overrides in `.claude/settings.local.json`, which stays out of git. |

### Check that Level 2 works

```
npm install   # only for the pre-commit hook (lefthook). Skip it if you do not use Node. Its placeholder `npm test` script is not used, because ./check runs your commands from checks.config.json
node --test scripts/agent-hooks.test.mjs
./check quick
```

`./check quick` needs [gitleaks](https://github.com/gitleaks/gitleaks) installed. You do not need any of this at Level 1.

## Level 3: a team, a large or existing codebase, or several agents at once

| Change | Where | What to do |
|---|---|---|
| Pin down current behaviour first | tests | Write tests that capture what the old code does before you change it. |
| Start in one area | [`AGENTS.md`](../AGENTS.md) | Say which folders the agent may work in. Widen it once your checks hold. |
| Split [`AGENTS.md`](../AGENTS.md) | per folder | Keep the root file short. Put area detail in files it points to. |
| Run parallel sessions | [`guide/PLAYBOOK.md`](PLAYBOOK.md) phase E | One worktree per task, two or three at a start. Read [`guide/WHEN-TO-USE-WHAT.md`](WHEN-TO-USE-WHAT.md) first. |
| Add a production gate | CI and your host | Block release until a named person approves. |
| Add logging | your app and agent | So you can see what an agent did when something goes wrong. |
| Cost limits | your Claude plan or API settings | Set spend caps and review usage on a schedule. |
| Set review depth by risk | [`docs/REVIEW.md`](../docs/REVIEW.md) | Fill in the table: which kinds of change get a spot-check, a full review, or two approvers. On a team the lead decides each change's level before work starts. |
| Limit what commands can reach | [`guide/SANDBOXING.md`](SANDBOXING.md) | Run `/sandbox` (a minute). For unattended or untrusted work, use a dev container or the cloud. |
| Run agents in the cloud | [`guide/PLAYBOOK.md`](PLAYBOOK.md) phase F | Not included. Read the cautions first, and only after Level 2 works well. |
| Improve the harness | [`docs/IMPROVE.md`](../docs/IMPROVE.md) | Turn each repeated mistake into a rule or a check. |

## Large codebase checklist

- Is [`AGENTS.md`](../AGENTS.md) short, and does it point to the detail?
- Can the agent run one command that checks its own work?
- Does every change have its own branch and folder in [`docs/changes/`](../docs/changes/)?
- Can a person always say who reviewed a change, and was it someone other than the agent?
