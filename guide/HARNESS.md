# The harness: how every file fits

A coding agent is a model plus a harness. The harness is everything around the model that decides what it sees, what it may do, and how its work is checked. In this repo, **every file belongs to one part of the harness**. That is the reason the files exist.

When the agent makes the same mistake twice, you do not hope it learns. You change the harness: a rule, a check, a better file. That loop is the point of the whole repo.

## The seven building blocks

The blocks below come from my harness engineering explainer (six slides), which was inspired by Ed Donner's course. Context engineering is the foundation, and the other six sit on top of it. Other people draw the line in slightly different places, so treat the list as a useful way to think, not a standard.

| Block | What it means | Files in this repo |
|---|---|---|
| **Context** | What the agent reads: instructions, tools, memory | [`AGENTS.md`](../AGENTS.md), [`docs/spec.md`](../docs/spec.md), [`docs/specs/`](../docs/specs/), [`docs/STANDARDS.md`](../docs/STANDARDS.md), [`docs/TECH_STACK.md`](../docs/TECH_STACK.md), `.claude/skills/`, [`guide/presets/`](presets/), an MCP config if you add one |
| **Workflow** | The loop the agent runs, and the order of the work | [`guide/PLAYBOOK.md`](PLAYBOOK.md), `docs/changes/<name>/intent.md` and `plan.md`, the `new-change` skill, one commit per stage |
| **State** | What is carried between steps and sessions | [`docs/STATUS.md`](../docs/STATUS.md), [`docs/changes/`](../docs/changes/) (one folder per change), the git history, [`docs/spec.md`](../docs/spec.md) |
| **Sub-agents** | Helpers with their own context and limits | `.claude/agents/reviewer.md`, `.claude/agents/ui-check.md`, parallel sessions in worktrees, a second model for [`docs/INDEPENDENT_REVIEW.md`](../docs/INDEPENDENT_REVIEW.md) |
| **Permissions** | What the agent may and may not do | `.claude/settings.json`, the hooks in [`guide/levels/settings.level2.json`](levels/settings.level2.json), `scripts/agent-guard-*.mjs`, `.gitleaks.toml` and `.gitleaks-worktree.toml`, the sandbox in Claude Code |
| **Observability** | Seeing what happened and whether it worked | [`checks.config.json`](../checks.config.json), [`scripts/check.mjs`](../scripts/check.mjs), `.github/workflows/ci.yml`, [`lefthook.yml`](../lefthook.yml), [`scripts/session-log-report.mjs`](../scripts/session-log-report.mjs), the UI-check screenshots, [`docs/REVIEW.md`](../docs/REVIEW.md) |
| **Self-improvement** | Turning mistakes into better rules | [`docs/IMPROVE.md`](../docs/IMPROVE.md), the "seen once" and "twice becomes a rule" habit |

## The blocks, the levels and the setups on one page

![The seven parts of a harness: Context, Workflow, State, Sub-agents, Permissions, Observability and Self-improvement. Level 1 covers them with files, Level 2 enforces them, and Level 3 adds scale.](images/seven-blocks.png)

Each block gets stronger as you move up the levels. Level 1 covers every block with files and habits. Level 2 adds enforcement, which means hooks, checks, CI and a sandbox. Level 3 adds scale and control for teams.

| Block | Level 1 | Level 2 | Level 3 |
|---|---|---|---|
| **Context** | [`AGENTS.md`](../AGENTS.md), spec, standards, tech stack | Skills, optional plugins and MCP servers | Rules per folder in a large codebase |
| **Workflow** | Intent, spec, plan, build, review in a branch per change | A playbook prompt per stage, the `new-change` skill | Several changes at once in worktrees |
| **State** | [`docs/STATUS.md`](../docs/STATUS.md), change folders, git history | Session logs read for repeated mistakes | Shared status for several agents |
| **Sub-agents** | A fresh session as reviewer | Reviewer subagent, second model | Agent teams, parallel sessions |
| **Permissions** | `.claude/settings.json` (ask before push, deny `.env`) | Hooks, `/sandbox`, gitleaks | Dev containers, cloud sessions, managed settings ([`guide/SANDBOXING.md`](SANDBOXING.md)) |
| **Observability** | Run your test command and read the diff | `./check`, pre-commit hook, CI | Merge checks across branches |
| **Self-improvement** | Note mistakes in [`docs/STATUS.md`](../docs/STATUS.md) | [`docs/IMPROVE.md`](../docs/IMPROVE.md), a rule or check when a mistake repeats | Review the rules on a schedule |

The Level 1 and Level 3 cells for State, Self-improvement and Observability are my reading of how the method scales, not something I have tested. The Level 2 cells match files in this repo.

## Locked tests

An agent can rewrite a test so that it passes, which hides a bug. A rule saying "never weaken a test" is guidance, so it depends on the agent following it. A locked test is enforcement.

1. A person watches the test fail for the right reason.
2. The test's path goes in [`locked-tests.txt`](../locked-tests.txt) (a folder locks everything inside it).
3. At Level 2, the guard [`scripts/agent-guard-locked-tests.mjs`](../scripts/agent-guard-locked-tests.mjs) stops any edit to a listed path, and to the list itself. The agent can still run the test, so it has to change the code.

To unlock a test, delete its line yourself. The guard is a safety net, not a sandbox. It covers the edit tools and common shell writes, and a determined agent could find a gap, so review still reads every test change. Anthropic's playbook (21 Aug 2026) says an agent fixing code must not be able to weaken the check on that code, and suggests a hook that blocks edits to test files during a fix task, or checking the diff in review. Letting a person lock each test after watching it fail is this kit's way of applying that.

## Rules are guidance. Hooks are enforcement.

[`AGENTS.md`](../AGENTS.md) and [`docs/STANDARDS.md`](../docs/STANDARDS.md) are context. The agent reads them, but nothing forces it to follow them. Claude Code's own docs say this about its instruction files: to block an action no matter what the agent decides, use a hook.

| You want | Use |
|---|---|
| The agent usually does X | A line in [`AGENTS.md`](../AGENTS.md) |
| The agent must never do X | A hook or a permission rule |
| A mistake caught every time | A check in [`checks.config.json`](../checks.config.json) |

Start with a line in the rules file. If the agent breaks it twice, promote it to a check or a hook.

## Every mistake feeds the harness

Yes: each time the agent makes a mistake, a test fails for a good reason, or you hit an error, the fix goes into the harness as well as into the code. If you fix only the code, the next session makes the same mistake again, because it starts with no memory of this one.

One refinement. Do not add a rule for every single slip, or the rules file grows long and the agent follows it less well. [`docs/IMPROVE.md`](../docs/IMPROVE.md) uses two steps:

- **First time:** write it down in the "Seen once" list in [`docs/IMPROVE.md`](../docs/IMPROVE.md), with the change it came from and the fix you would make if it comes back.
- **Second time:** turn it into a rule, a check or a hook, and take it off the "Seen once" list.

| What happened | Add this to the harness |
|---|---|
| The agent keeps ignoring a convention | A line in [`AGENTS.md`](../AGENTS.md) or [`docs/STANDARDS.md`](../docs/STANDARDS.md) |
| The agent changed a test or a rule to get to green | A line in [`AGENTS.md`](../AGENTS.md), and a check that fails if the rule is loosened |
| A bug got through that a tool could have caught | A check in [`checks.config.json`](../checks.config.json) |
| A test fails only on CI, or only sometimes | A note in [`guide/presets/test-conventions.md`](presets/test-conventions.md), then a fix for the cause |
| The agent touched something it must never touch | A permission rule or a hook |
| The reviewer keeps missing the same kind of problem | A line in [`docs/REVIEW.md`](../docs/REVIEW.md) |
| The agent keeps repeating a long procedure | A skill in `.claude/skills/` |
| The plan or spec keeps being wrong in the same way | A question in the intent interview, or a section in the template |

Run [`docs/IMPROVE.md`](../docs/IMPROVE.md) at the end of each change, after the review fixes and before the merge. It looks at what went wrong, promotes the repeats, and trims out-of-date rules, so the harness gets better with every change.

## Progressive disclosure: show the agent only what it needs, when it needs it

Everything you put in context costs space and attention, on every session. A long rules file also makes the agent follow it less well. So the harness is built in layers, and the agent opens the next layer only when the work needs it.

```mermaid
flowchart TB
    A["Always loaded<br/>AGENTS.md (short, an index)"] --> B["Opened when needed<br/>docs/spec.md, an index of the product"]
    B --> C["Opened for the area you touch<br/>docs/specs/area.md"]
    A --> D["Opened for the current change only<br/>docs/changes/branch-name/"]
    A --> E["Opened by the job<br/>STANDARDS, REVIEW, IMPROVE"]
    F["Loaded only when used<br/>skills and subagents"] -.-> A
```

How this repo does it:

- **[`AGENTS.md`](../AGENTS.md) is short and points to the rest.** It says where things are, not everything about them. Claude Code's docs suggest keeping an instruction file under about 200 lines. This one is under 50 lines.
- **Point to files by path. Do not import them.** In Claude Code, an `@path` import is loaded together with the file that imports it, so it organises a long file but does not make it cheaper. A plain path in a sentence is read only if the agent opens it.
- **One folder per change.** The agent reads only the folder for the current branch. Older changes are a record.
- **The spec is an index plus area files.** [`docs/spec.md`](../docs/spec.md) summarises the whole product and lists the area files. The detail sits in [`docs/specs/`](../docs/specs/). If the spec grows past about 800 lines, split it by area (the playbook says how).
- **Skills load on demand.** A skill's body loads only when it is used, so a long procedure costs almost nothing until you need it. When a section of your rules file turns into a procedure, move it into a skill.
- **Subagents have their own context.** A reviewer reads the whole diff in its own window and sends back a short report, so the main session stays clean.
- **Keep the intent short too.** An intent that is five clear sections is easy to check against. Put detail in the spec, not in the intent.

### A note on AGENTS.md and CLAUDE.md

Claude Code (v2.1.277 or later) reads [`AGENTS.md`](../AGENTS.md) by default, but only when your project has no `CLAUDE.md`. If you add a `CLAUDE.md`, Claude reads that and skips [`AGENTS.md`](../AGENTS.md) unless the `CLAUDE.md` imports it. In that case, make the `CLAUDE.md` one line: `@AGENTS.md`. That import is the one good use of an import, because it stops you keeping two copies. Check the [memory docs](https://code.claude.com/docs/en/memory) for your version.

## Add to the harness slowly

1. Get one real change through intent, spec and plan (see [`START-HERE.md`](../START-HERE.md)).
2. When a mistake repeats, add a rule, then a check, then a hook, in that order.
3. Keep every file short. Move detail one layer down and point to it.
4. Read the docs and release notes before you change how you work.

## Read more

- Anthropic, [The AI-native SDLC playbook](https://claude.com/resources/articles/the-ai-native-sdlc-playbook), 21 August 2026.
- Claude Code docs: [memory and instruction files](https://code.claude.com/docs/en/memory), [skills](https://code.claude.com/docs/en/skills), [subagents](https://code.claude.com/docs/en/sub-agents) and [costs](https://code.claude.com/docs/en/costs).

Last checked against these sources: 17 December 2026.
