# How it works

This is the map. Read it once, then use the other pages when you need them.

**I built a product from start to finish with this method** (P2I Job Tracker), and I tested the beginner path with fresh copies of this repo. I have not tested every guide page on other projects. This is not the only way. Use it as a starting point, then keep what works for you and change what does not.

The six stages (Plan, Design, Build, Test, Deploy, Maintain) come from Anthropic's [AI-native SDLC playbook](https://claude.com/resources/articles/the-ai-native-sdlc-playbook). This repo turns them into files and prompts you can copy. Read the playbook for the full reasoning.

## The idea in one picture

You work in six stages. Each stage ends with a file you read, fix and commit before the next stage starts. The agent reads those files, not your chat history, so the repo is its memory.

```mermaid
flowchart LR
    A["Plan<br/>intent.md"] --> B["Design<br/>spec.md"]
    B --> C["Build<br/>plan.md, then code"]
    C --> D["Test<br/>checks pass"]
    D --> E["Deploy<br/>review, then merge"]
    E --> F["Maintain<br/>use it, note fixes"]
    F -. "a problem becomes the next intent" .-> A
```

## How the repo is organised

```mermaid
flowchart TB
    R["AGENTS.md<br/>rules the agent reads first"] --> S["docs/spec.md<br/>the product today"]
    R --> ST["docs/STANDARDS.md<br/>how code is written"]
    R --> CH["docs/changes/name/<br/>intent.md and plan.md"]
    R --> RV["docs/REVIEW.md<br/>what a review checks"]
    CL[".claude/<br/>permissions, subagents, skills"] --> R
    SC["scripts/ and checks.config.json<br/>Level 2 checks"] --> CL
```

[`guide/FILES.md`](FILES.md) explains every file. [`guide/LEVELS.md`](LEVELS.md) says what to switch on and when.

## Prompts: when to use which

[`guide/PLAYBOOK.md`](PLAYBOOK.md) holds a copy-paste prompt for every step. **The prompts are shortcuts. You can change them or skip them.**

- Use a prompt when you want a repeatable result, or when you are new and do not yet know what to ask.
- Skip it when you already know what you want. What matters is the file the step produces (intent, spec, plan). The exact words you used matter less.
- Edit it freely. Replace anything in `<angle brackets>`, and add your own notes.
- Never skip the reading. After every step, read what the agent wrote, fix it, and only then commit.

| You want to | Go to | What you end up with |
|---|---|---|
| Start a new product | [`guide/PLAYBOOK.md`](PLAYBOOK.md) phases A, B, C | Intent, rules, first working version |
| Add a feature | [`guide/PLAYBOOK.md`](PLAYBOOK.md) phase D | A branch, `intent.md`, spec change, `plan.md`, code, a review, a merge |
| Choose how it looks (only if your project has screens or visible output) | [`guide/PLAYBOOK.md`](PLAYBOOK.md) step C2 and [`guide/presets/brand-skill.md`](presets/brand-skill.md) | A style guide you define, in your own words |
| Test it | [`guide/PLAYBOOK.md`](PLAYBOOK.md) steps C5 and D5 | One command that runs every check (add a UI check for a web app) |
| Get an independent review | [`docs/REVIEW.md`](../docs/REVIEW.md) and [`docs/INDEPENDENT_REVIEW.md`](../docs/INDEPENDENT_REVIEW.md) | A review from a fresh agent, and a second opinion from another company's model |
| Fix a bug or keep it running | [`guide/PLAYBOOK.md`](PLAYBOOK.md) section 10 (recovery prompts) and step C7 | Root cause, a test that fails without the fix, then the fix |
| Run several agents at once | [`guide/WHEN-TO-USE-WHAT.md`](WHEN-TO-USE-WHAT.md) and [`guide/PLAYBOOK.md`](PLAYBOOK.md) phase E | Parallel sessions, one branch each |
| Work in a large existing codebase | [`guide/LEVELS.md`](LEVELS.md) Level 3 | Tests first, one area at a time |

## Five common jobs, step by step

### Add a feature

1. `git checkout -b my-feature`, then start a new session.
2. Plan: write `docs/changes/my-feature/intent.md`. Commit.
3. Design: update [`docs/spec.md`](../docs/spec.md) so it describes the product as it will be after the change. Read the diff. Commit.
4. Build: write `plan.md`, question it, commit. Start a new session, then build from the plan.
5. Test: run the check command and fix what fails. Click through it yourself.
6. Deploy: review in a fresh session, fix, commit, then merge.

### Design (how it looks)

Only if your project has a screen or visible output. Ask for three or four mockups in different styles. Pick one, or use your own style guide. Turn that choice into a short style file (the brand skill) so every later screen matches. Commit it so the choice stays on record. You define the style. Nothing here is a default you must follow.

### Test

Level 1 is one command that runs your tests, which the agent runs to check its own work. Level 2 adds pre-commit checks and CI. Fix the code, never the rule. If an agent weakens a test to get green, use the "agent weakened a check" recovery prompt.

### Independent review

The agent that wrote the code is the worst judge of it. Start a fresh session, or use the reviewer subagent, so it reads the change cold. For risky changes (sign-in, money, migrations, anything that handles untrusted text), also ask a model from another company, following [`docs/INDEPENDENT_REVIEW.md`](../docs/INDEPENDENT_REVIEW.md).

### Maintain

Use the product. Write what you find in [`docs/STATUS.md`](../docs/STATUS.md). A bug becomes the next `intent.md`. When the same mistake happens twice, turn it into a rule in [`AGENTS.md`](../AGENTS.md) or a check, using [`docs/IMPROVE.md`](../docs/IMPROVE.md).

## Make it your own

Every person ends up with a slightly different version, and that is the aim. Change the stage names, the commit messages, the review policy or the prompts. Keep the one idea that does not change: **write down what you decided, read what the agent produced, and keep a person in charge of what gets merged.**
