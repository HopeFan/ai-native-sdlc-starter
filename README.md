# AI-Native SDLC Starter

![The six stages: Plan (intent.md), Design (spec.md), Build (plan.md), Test (checks), Deploy (review) and Maintain (next intent)](guide/images/readme-banner.png)

A starter repo for building software with a coding agent, using the stages in Anthropic's AI-native software development lifecycle (SDLC) playbook: **Plan, Design, Build, Test, Deploy, Maintain**.

Copy it, fill in a few files, and you have a project where the agent reads your rules, works one stage at a time, and every change is checked and reviewed before it merges.

It works for any kind of project (a web app, a script, a data pipeline, a service or an agent) and any language or stack. Every tool named here is an example you can replace. It was written for Claude Code, and the ideas carry over to other coding agents.

**New here? Open [`START-HERE.md`](START-HERE.md). It is one page.**

**The source:** the stages follow Anthropic's [AI-native SDLC playbook](https://claude.com/resources/articles/the-ai-native-sdlc-playbook). Read it alongside this repo. This repo is my own arrangement of those ideas, written for beginners. It is not an Anthropic product and Anthropic has not reviewed it.

## Who it is for

Anyone who writes code, whatever your title, and who has used an AI assistant but has not yet built agent use into how you work. You need Git, some coding, and a little system design. It works for one person on a side project as well as for a team.

## Start in 30 minutes (Level 1)

You need Claude Code and Git. You do not need to know GitHub, CI or hooks. Those come later, and [`guide/GLOSSARY.md`](guide/GLOSSARY.md) explains the words in plain language.

The full steps, with the prompts to paste, are in [`START-HERE.md`](START-HERE.md). About 30 minutes gets you through setup and an agreed intent, and the first full change takes longer. In short:

1. Copy this repo into a new folder (or click **Use this template** on GitHub), then run `git init -b main` and make your first commit.
2. Fill in the top of [`AGENTS.md`](AGENTS.md): a project name and one sentence.
3. Make a branch and a change folder for your first change, and write a rough intent in it.
4. Open Claude Code and have it interview you, then write the spec and the plan. Read every file it writes, fix it, and commit it yourself with the stage name, for example `Plan: intent.md agreed`.
5. Build from the plan in a fresh session, check it, get a review, and merge.

`.claude/settings.json` already asks before `git push` and blocks reading your `.env` file.

When the loop feels easy, add the harness. Open [`guide/LEVELS.md`](guide/LEVELS.md). It lists exactly what to change for the harness (Level 2, for solo developers and teams) and for a team or large codebase (Level 3).

## How the work flows

![How the work flows: Plan ends in intent.md, Design in spec.md, Build in plan.md and then the code, Test in passing checks, Deploy in a review and a merge, and Maintain in using it and noting what to fix next. What you find becomes the next intent, and a problem in the plan or spec sends you back to the intent.](guide/images/how-it-flows.png)

Each stage ends with a file you read and approve before the next stage starts. The repo is the memory: the agent reads the files, not the chat history.

## Three levels

![Three levels: Level 1 Minimum uses Claude Code and Git only. Level 2 Harness adds hooks, checks, CI, a sandbox and a reviewer, and is for solo developers too. Level 3 Scale adds worktrees, dev containers and managed settings for a team or a large codebase.](guide/images/levels-overview.png)

| Level | For | What you add | Where to look |
|---|---|---|---|
| 1. Minimum | One person, 30 minutes, no extra tools | Rules file, permissions, branch per change, you commit | [`AGENTS.md`](AGENTS.md), `.claude/settings.json` |
| 2. Harness | Anyone, solo or a team. Recommended once intent, spec and plan feel easy | Hooks, a test command, pre-commit checks, CI, a reviewer subagent, a second-model review | [`guide/levels/`](guide/levels/), [`checks.config.json`](checks.config.json), [`lefthook.yml`](lefthook.yml), `.github/`, `.claude/agents/`, [`docs/REVIEW.md`](docs/REVIEW.md) |
| 3. Scale | A team, a large or existing codebase, or several agents at once | Parallel sessions in worktrees, a harness-improvement loop | [`guide/PLAYBOOK.md`](guide/PLAYBOOK.md) phase E, [`docs/IMPROVE.md`](docs/IMPROVE.md) |

Start at Level 1 to learn the loop. Then add the harness (Level 2), which a solo developer should use too. Add Level 3 when you work with others or on a large codebase.

## Subagents, parallel sessions and agent teams

Anthropic keeps updating these, so this repo does not tell you to adopt all of them. Pick one approach, use it for a while, and read the current docs and release notes before you change it. [`guide/WHEN-TO-USE-WHAT.md`](guide/WHEN-TO-USE-WHAT.md) explains each option in plain words, with the date it was last checked against the primary sources.

## What is in the repo

The repo has two kinds of file, in separate places.

**Your project's files.** The agent reads these, and you fill them in. They stay when you start your own project.

| Path | What it does |
|---|---|
| [`AGENTS.md`](AGENTS.md) | The rules every agent follows. Read it first |
| [`docs/`](docs/) | Your spec, standards, tech stack, status, review policy and a folder per change |
| `.claude/` | Permissions, a reviewer subagent, a UI-check subagent and two skills |
| `check`, [`checks.config.json`](checks.config.json), [`locked-tests.txt`](locked-tests.txt), [`scripts/`](scripts/) | The check command, the hook scripts (with tests) and the list of locked tests. Level 2 |
| [`lefthook.yml`](lefthook.yml), `.gitleaks.toml`, `.github/workflows/ci.yml` | Pre-commit checks, secret scanning and the final gate on a clean machine. Level 2 |

**The guide.** Everything in [`guide/`](guide/) explains the method. Read it, then delete the folder when you no longer need it ([`START-HERE.md`](START-HERE.md) shows how).

| Path | What it does |
|---|---|
| [`START-HERE.md`](START-HERE.md) | The shortest path. Start here (it stays at the top level) |
| [`guide/PLAYBOOK.md`](guide/PLAYBOOK.md) | Every step and prompt, from idea to deployed product |
| [`guide/INTENT-SPEC-PLAN.md`](guide/INTENT-SPEC-PLAN.md) | What intent, spec and plan are, and why you go back to the intent |
| [`guide/HOW-IT-WORKS.md`](guide/HOW-IT-WORKS.md) | The map, when to use which prompt, five common jobs |
| [`guide/FILES.md`](guide/FILES.md) | What every file means |
| [`guide/LEVELS.md`](guide/LEVELS.md) | What to turn on, and what to change, at each level. The hooks are in [`guide/levels/`](guide/levels/) until you turn them on |
| [`guide/HARNESS.md`](guide/HARNESS.md) | How every file fits the agent harness, and why the files stay short |
| [`guide/COMMANDS.md`](guide/COMMANDS.md) | Git and session commands, and when to use them |
| [`guide/WHEN-TO-USE-WHAT.md`](guide/WHEN-TO-USE-WHAT.md) | Subagents, parallel sessions and agent teams: which to use and when |
| [`guide/SANDBOXING.md`](guide/SANDBOXING.md) | The sandbox options, and how to pick one fast |
| [`guide/SWAP-YOUR-TOOLS.md`](guide/SWAP-YOUR-TOOLS.md) | Every tool here is an example. How to replace each |
| [`guide/OTHER-LIFECYCLES.md`](guide/OTHER-LIFECYCLES.md) | How this relates to AWS, Google, OpenAI and Atlassian lifecycles |
| [`guide/EXAMPLE-P2I-JOB-TRACKER.md`](guide/EXAMPLE-P2I-JOB-TRACKER.md) | A real project built with the method |
| [`guide/GLOSSARY.md`](guide/GLOSSARY.md) | Git, hooks, CI and other words, in plain language |
| [`guide/presets/`](guide/presets/) | Checks, test conventions, tech stack choices, plugins and MCP servers |

## Check it works (Level 2)

```
npm install   # only for the pre-commit hook (lefthook); skip it if you do not use Node. Its placeholder `npm test` script is not used, because ./check runs your commands from checks.config.json
node --test scripts/agent-hooks.test.mjs
./check quick
```

`./check quick` needs [gitleaks](https://github.com/gitleaks/gitleaks) installed. You do not need this at Level 1.

## Not included on purpose

Hosting files, database and auth setup, and sample data. [`guide/presets/tech-stack-menu.md`](guide/presets/tech-stack-menu.md) lists what each one needs.

## Learn more

- Anthropic: [The AI-native SDLC playbook](https://claude.com/resources/articles/the-ai-native-sdlc-playbook) (21 August 2026). The stages and the review points here follow it.
- The series that explains the ideas step by step, in plain words, on [Pipeline to Insights](https://pipeline2insights.substack.com):
  - Part 1: [What coding agents are and what the evidence says](https://pipeline2insights.substack.com/p/introduction-to-ai-coding-agents-ai-sdlc) (30 November 2026)
  - Part 2: [Understanding the AI-Native Software Development Lifecycle](https://pipeline2insights.substack.com/p/ai-native-software-development-lifecycle), which compares five lifecycles (12 December 2026)
  - Related: [How to Prepare Your Codebase for AI Coding Agents](https://pipeline2insights.substack.com/p/how-to-prepare-your-codebase-for-ai-coding-agents) (24 October 2026)
  - More parts are on the way. Subscribe to follow them.
- A product I built from start to finish with this method: P2I Job Tracker. [`guide/EXAMPLE-P2I-JOB-TRACKER.md`](guide/EXAMPLE-P2I-JOB-TRACKER.md) shows how it went and links to the repo. [`guide/INTENT-SPEC-PLAN.md`](guide/INTENT-SPEC-PLAN.md) uses real examples from it.

## Credit

Inspired by Ed Donner's course, [*AI SDLC: The AI-Native Software Engineer in the Agentic Era*](https://www.udemy.com/course/ai-sdlc-the-ai-native-software-engineer-in-the-agentic-era/). The course teaches the method. This repo is my own write-up of it, built while doing the course project, so I could reuse it on other projects. If you want to learn the method properly, take the course.

## Feedback and changes

This repo is meant to get better when people use it.

- **Something confusing, a step that did not work, or a command that is out of date?** Open an issue. Say which file and step, and what you expected. Claude Code changes often, so reports of stale commands help most.
- **Want to change something?** Open a pull request from a branch, keep it to one change, and run `./check quick` first. Explain what you changed and why.
- Please keep the repo tool-agnostic. Tools named here are examples, so a new tool belongs in [`guide/SWAP-YOUR-TOOLS.md`](guide/SWAP-YOUR-TOOLS.md) as an option, not in the main steps.

## Licence

MIT. See `LICENSE`.
