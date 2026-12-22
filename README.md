# AI-Native SDLC Starter

![AI-Native SDLC Starter. Build software with an AI coding agent. Write down what you want, agree it, and check each step before the next one starts.](guide/images/readme-banner.png)

A starter for building software with an AI coding agent. You write down what you want and why, agree it with the agent, and check each step before the next one starts. The agent reads your files, not your chat history, so it does not drift from what you agreed or forget an earlier decision.

**What is an SDLC?** The software development lifecycle is the process a team follows to make software. It has six steps: plan, design, build, test, deploy and maintain. In the AI-native version, each step produces a file, and the next step starts by reading it. That is what lets an agent pick up where the last step stopped. I explain it in [Part 2 of my series](https://pipeline2insights.substack.com/p/ai-native-software-development-lifecycle).

It works for any kind of project (a web app, a script, a data pipeline, a service or an agent) and any language. It was written for Claude Code, and every tool named here is an example you can replace. The six steps follow Anthropic's [AI-native SDLC playbook](https://claude.com/resources/articles/the-ai-native-sdlc-playbook). This repo is my own arrangement of those ideas.

## Who it is for

You write code, whatever your title, and you have used an AI assistant but have not yet given it a structure. You need Git, some coding and a little system design. It suits one person on a side project as well as a team. New to software engineering or to the software development lifecycle (SDLC)? Read [Part 1 of my series](https://pipeline2insights.substack.com/p/introduction-to-ai-coding-agents-ai-sdlc) first, then come back.

## Start here

Open [`START-HERE.md`](START-HERE.md). It is one page, with the prompts to paste. You need Claude Code and Git, and about 30 minutes gets you through setup and an agreed intent. Your first full change takes longer. In short:

1. Copy this repo into a new folder (or click **Use this template** on GitHub), run `git init -b main` and make your first commit.
2. Give your project a name and one sentence in [`AGENTS.md`](AGENTS.md).
3. Make a branch and a folder for your first change, and write a rough intent.
4. Have Claude Code interview you, then write the spec and the plan. Read every file it writes, fix it, and commit it yourself.
5. Build from the plan in a fresh session, check it, get a review and merge.

`.claude/settings.json` already asks before `git push` and stops the agent's file tools reading your `.env` file. Shell commands can still read it until you add the Level 2 hook, and no setting here is a sandbox. [`guide/SANDBOXING.md`](guide/SANDBOXING.md) explains what each level stops.

## How the work flows

![How the work flows: Plan ends in intent.md, Design in spec.md, Build in plan.md and then the code, Test in passing checks, Deploy in a review and a merge, and Maintain in using it and noting what to fix next. What you find becomes the next intent, and a problem in the plan or spec sends you back to the intent.](guide/images/how-it-flows.png)

Each stage ends with a file you read and approve before the next one starts.

## Three levels

![Three levels: Level 1 Minimum uses Claude Code and Git only. Level 2 Harness adds hooks, checks, CI, a sandbox and a reviewer, and is for solo developers too. Level 3 Scale adds worktrees, dev containers and managed settings for a team or a large codebase.](guide/images/levels-overview.png)

Start at Level 1 to learn the loop. Add the safety nets (Level 2) once it feels easy, even if you work alone. Add Level 3 when you work with others or on a large codebase. [`guide/LEVELS.md`](guide/LEVELS.md) lists exactly what to change at each level.

## Read more

The [`guide/`](guide/) folder explains the method. You do not need to read it. Open one page when a step points to it, and delete the folder when you are done (`START-HERE.md` shows how).

**Understand the method**
- [`guide/HOW-IT-WORKS.md`](guide/HOW-IT-WORKS.md): the map, and when to use which prompt.
- [`guide/INTENT-SPEC-PLAN.md`](guide/INTENT-SPEC-PLAN.md): what an intent, a spec and a plan are, and why you go back to the intent.
- [`guide/PLAYBOOK.md`](guide/PLAYBOOK.md): every step and prompt, from idea to deployed product.
- [`guide/HARNESS.md`](guide/HARNESS.md): how the files fit together around the agent.
- [`guide/OTHER-LIFECYCLES.md`](guide/OTHER-LIFECYCLES.md): how this relates to the AWS, Google, OpenAI and Atlassian lifecycles.
- [`guide/EXAMPLE-P2I-JOB-TRACKER.md`](guide/EXAMPLE-P2I-JOB-TRACKER.md): a real product I built with this method, with a link to its repo.

**Run it safely, and choose your tools**
- [`guide/LEVELS.md`](guide/LEVELS.md): what to turn on at each level.
- [`guide/SANDBOXING.md`](guide/SANDBOXING.md): limit what the agent can reach.
- [`guide/WHEN-TO-USE-WHAT.md`](guide/WHEN-TO-USE-WHAT.md): subagents, parallel sessions and agent teams, and which to use when.
- [`guide/SWAP-YOUR-TOOLS.md`](guide/SWAP-YOUR-TOOLS.md): replace any tool named here.

**Look something up**
- [`guide/FILES.md`](guide/FILES.md): what every file means.
- [`guide/COMMANDS.md`](guide/COMMANDS.md): Git and session commands, and when to use them.
- [`guide/GLOSSARY.md`](guide/GLOSSARY.md): Git, hooks, CI and other words, in plain language.

I explain the ideas step by step in my [AI SDLC series](https://pipeline2insights.substack.com/t/ai-sdlc) on Pipeline to Insights. Follow it to get each new part:
- Part 1: [What coding agents are and what the evidence says](https://pipeline2insights.substack.com/p/introduction-to-ai-coding-agents-ai-sdlc) (30 November 2026)
- Part 2: [Understanding the AI-Native Software Development Lifecycle](https://pipeline2insights.substack.com/p/ai-native-software-development-lifecycle), which compares five lifecycles (12 December 2026)
- Related: [How to Prepare Your Codebase for AI Coding Agents](https://pipeline2insights.substack.com/p/how-to-prepare-your-codebase-for-ai-coding-agents) (24 October 2026)

## Credit

Inspired by Ed Donner's course, [*AI SDLC: The AI-Native Software Engineer in the Agentic Era*](https://www.udemy.com/course/ai-sdlc-the-ai-native-software-engineer-in-the-agentic-era/). The course teaches the method. This repo is my own write-up of it, built while doing the course project, so I could reuse it on other projects.

## Feedback and changes

Something confusing, a step that did not work, or a command that is out of date? Open an issue and say which file and step. Claude Code changes often, so reports of stale commands help most.

To change something, open a pull request from a branch, keep it to one change and run `./check quick` first. Keep the repo tool-agnostic: a new tool belongs in [`guide/SWAP-YOUR-TOOLS.md`](guide/SWAP-YOUR-TOOLS.md) as an option, not in the main steps.
