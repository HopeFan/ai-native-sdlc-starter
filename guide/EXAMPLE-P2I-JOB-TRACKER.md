# A real example: P2I Job Tracker

This is how I used the method to build one application, start to finish. It is one example. Your project, your tools and your choices will be different, and that is fine.

## What I built

**P2I Job Tracker** keeps, for every job you apply for, the ad, the exact CV and cover letter you sent, each stage change, the people you contacted and every interview round. It is a hosted web app with a Chrome button that captures a job ad.

I used Claude Code to write the code. I wrote the intent, the specs and the plans, set the rules and checks, and reviewed what it produced.

Repository: [HopeFan/P2IJobTracker](https://github.com/HopeFan/P2IJobTracker)

## How it went

- **Time:** 6 to 14 December 2026.
- **Commits:** 76, each named for its stage. The first was `Plan: intent.md agreed`. Counting the stage word at the start of each message: Plan 11, Design 6, Build 14, Test 6, Deploy 16, Maintain 3, Harness 9, Docs 6.
- **Changes:** six, each on its own branch with its own folder in [`docs/changes/`](../docs/changes/): `mvp`, `one-click-capture`, `multi-user-accounts`, `hosting`, `web-store-button` and `readme`. Each has an `intent.md` and a `plan.md`. Five also have an `independent-review.md` from a second model.

## What my files looked like

| Method file | In my project |
|---|---|
| [`AGENTS.md`](../AGENTS.md) | Short rules, with pointers to the other files |
| One `intent.md` per change, in `docs/changes/<name>/` | Five headings: problem, outcome, constraints, not in this change, success criteria |
| [`docs/spec.md`](../docs/spec.md) and [`docs/specs/`](../docs/specs/) | The product as it stands today, with numbered rules (for example `P19`) that tests point at |
| `plan.md` per change | Files, order of work, risks and proof, written before any code |
| [`docs/STATUS.md`](../docs/STATUS.md) | What is done, review notes and ideas for later |
| [`docs/STANDARDS.md`](../docs/STANDARDS.md) and [`docs/REVIEW.md`](../docs/REVIEW.md) | Written by me, in my own words |
| `.claude/agents/` | A read-only reviewer and a UI checker |
| `.claude/skills/` | `new-change` and `brand`. My brand skill holds my own choices, and you would write yours |
| Hooks, checks and CI | Level 2: a guard for `.env`, a check on every stop, pre-commit checks and CI |

## The stack I chose, and why it is yours to change

I used React and TypeScript for the front end, Python for the back end, Supabase for sign-in and data, and Render for hosting. Those fit a web app I wanted to put online. A script, a data pipeline or an agent would choose different things, and the method does not change. [`docs/TECH_STACK.md`](../docs/TECH_STACK.md) is a decision you make for your own project.

## Three things from the build that teach the method

**1. The intent changed while I planned and designed.** Questioning the first plan showed that its riskiest step was keeping a readable folder and the database in step. What I really needed was to see exactly which CV and cover letter went with a job. So I changed the intent, then the spec and plan to match. [`guide/INTENT-SPEC-PLAN.md`](INTENT-SPEC-PLAN.md) has more.

**2. A mistake became a rule.** A browser test that checked something was absent passed before the page had loaded, so it could never fail. It happened twice. I fixed the cause, wrote the rule into [`AGENTS.md`](../AGENTS.md), and the test now waits for the page before it checks. This is the step where a mistake that happens twice becomes a rule. It is described in [`guide/HARNESS.md`](HARNESS.md).

**3. A check failed on CI but passed on my laptop.** A one-second limit on each unit test failed on CI, because the sample data was built in every test and CI has fewer cores. I did not raise the limit. I changed the tests to build one sample per file and wrote the lesson into [`AGENTS.md`](../AGENTS.md). Fix the code, never the rule.

## How to read the repo

1. [`README.md`](../README.md): what it is, in a page.
2. `docs/APPROACH.md` in that repo: how I build it, one stage at a time, with the proof for each.
3. One change folder, for example `docs/changes/one-click-capture/`: read `intent.md`, then `plan.md`, then `independent-review.md`.
4. [`docs/STATUS.md`](../docs/STATUS.md): what was done and what I learned in each change.

## What to take from it

Copy the shape and write your own content. Your intent will be about your problem. Your stack, tools, style guide and checks will be your own. What carries over is the loop: write down what you want, read what the agent writes, check it, and turn each repeated mistake into a rule.
