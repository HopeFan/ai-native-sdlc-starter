# Start here

You can use this if you have never heard of the AI software development lifecycle (the AI SDLC). It is for you if you use a coding agent today by chatting with it, with no real structure, and you want your results to be less random.

## The problem, in plain words

When you just chat with a coding agent, three things tend to happen. It forgets what you decided last time. It builds something close to what you meant, but not quite. And nobody checks the code before you rely on it.

The AI SDLC is a way of working that fixes this. In short:

1. You tell the agent clearly what you want and why.
2. You write the decisions down in files, so the agent can read them every time.
3. You check what it produces before you move on.

Anthropic published a playbook that describes this as six stages: **Plan, Design, Build, Test, Deploy, Maintain**. This repo turns those stages into files and prompts you can copy. Read [the playbook](https://claude.com/resources/articles/the-ai-native-sdlc-playbook) any time. You do not need it to start. Other companies publish similar lifecycles, and [`guide/OTHER-LIFECYCLES.md`](guide/OTHER-LIFECYCLES.md) explains how this relates to them.

**This works for any kind of project.** A web app, a script, a data pipeline, a service or an agent all go through the same loop.

## What you need

- A computer with a terminal.
- [Git](https://git-scm.com/downloads).
- A coding agent. These steps use [Claude Code](https://code.claude.com/docs/en/quickstart). Other coding agents can follow the same method. Check how yours reads its rules file.
- A real thing you want to build or change. It can be a new project or one change to an existing one, of any size.

Nothing else. No GitHub account, CI, hooks or plugins are needed to begin.

## The six stages in plain words

| Stage | In one line | The file you end with |
|---|---|---|
| Plan | Decide what you want and why | `intent.md` |
| Design | Describe the finished result | `spec.md` |
| Build | Write the order of work, then build it | `plan.md`, then the code |
| Test | Check it works | A passing test command |
| Deploy | Have it reviewed, then merge it | A reviewed change |
| Maintain | Use it and note what to fix next | Notes in [`docs/STATUS.md`](docs/STATUS.md) |

**Not sure what an intent, a spec or a plan is?** An intent is the reason ("I want this, because of that"). A spec is the finished picture. A plan is the order of work. [`guide/INTENT-SPEC-PLAN.md`](guide/INTENT-SPEC-PLAN.md) explains them with a short example in [`guide/examples/`](guide/examples/).

## Words you will meet

- **Intent, spec, plan:** the three files above. You write the intent, and the agent helps with the other two.
- **Stage:** one step of the loop (Plan, Design, Build, Test, Deploy, Maintain). Each ends with a file you read.
- **Branch:** a separate line of work in Git, so a change can be tried without touching `main`.
- **Commit:** a saved snapshot of your files, with a short message.
- **Merge:** bring a finished branch into `main`.
- **Fresh session:** a new conversation with the agent (type `/clear`), so it starts without the old chat.
- **Test command:** the one command that runs your tests, for example `python3 -m unittest`. You choose it in step 6.

## Do this today

You will take one change from idea to a reviewed, merged result. Setup through an agreed intent (steps 1 to 4) takes about 30 minutes. Allow more time for the rest of your first change.

**1. Set up the folder.** You use this same repo for your own project, so you do not need a second one. Pick one way:

- **With GitHub:** click **Use this template**, then clone your new repo and `cd` into it. It already has a first commit, so skip `git init` and the commit below.
- **Without GitHub:** download this repo as a zip (**Code**, then **Download ZIP**) and unpack it into a new folder. Then run:

```
cd <your-folder>
git init -b main
git add .
git commit -m "Harness: start from the template"
```

If you copied the folder with `git clone`, delete its `.git` folder first, or you will carry this repo's history into your project.

You also need Claude Code installed and signed in. The [quickstart](https://code.claude.com/docs/en/quickstart) has the install command for your system. Run `claude` inside your folder to start it, and it asks you to sign in the first time. If you use a different coding agent, open it in the folder and check that it reads `AGENTS.md`. The prompts below work the same, but commands such as `/clear` may have another name.

This first commit also saves some files for Level 2 (hooks, checks and CI). They do nothing until you turn them on, so ignore them for now. When your app creates data files (for example `tasks.json`), add their names to `.gitignore` so they stay out of Git.

**2. Fill in the top of [`AGENTS.md`](AGENTS.md).** Give your project a name and one sentence. This is the rules file the agent reads every session. Leave the other `<angle brackets>` for later.

**3. Start your first change.** Every change gets its own branch, and a folder with the same name. Pick a short name, for example `first-change`:

```
git checkout -b first-change
cp -r docs/changes/_template docs/changes/first-change
```

Open `docs/changes/first-change/intent.md`. Delete everything in it and write two or three lines of your own: what is wrong today, and what you wish happened instead. Pick one change to start with, such as a chore you do by hand. The loop is the same for a new script, a large app or a team's codebase, so the size of your project does not matter. Rough is fine.

**4. Turn it into an intent.** Open your coding agent in the folder (`claude`). Do not ask for code yet. Paste:

```
Read docs/changes/first-change/intent.md and interview me about anything unclear or missing:
scope, who uses it, constraints and what success looks like. Ask at most three questions at
a time. Then rewrite that file with the headings Problem, Proposed outcome, Constraints, Not in
this change and Success criteria. Keep it short, and leave out anything that does not apply.
```

Read it. Fix anything wrong. Then commit:

```
git add . && git commit -m "Plan: intent.md agreed"
```

**5. Write the spec.** Paste:

```
Read docs/changes/first-change/intent.md. Update docs/spec.md so it describes the project as
it should be when this change is built: what it does, the terms it uses, and a few numbered
rules I can test. Keep it short, and delete the template headings that do not apply. Tell me
anything in the intent that seems unclear or risky.
```

The spec describes the product as it will be once this change is done, so a few lines are enough. Put the detail on what this change adds. [`guide/examples/spec-excerpt.md`](guide/examples/spec-excerpt.md) shows a short one, and you can ignore the [`docs/specs/`](docs/specs/) folder until your spec grows. Read the changes. This is the design, so this is the moment to catch a wrong idea. If something looks wrong, ask whether the intent needs to change. Then commit:

```
git add . && git commit -m "Design: the spec"
```

**6. Choose your tools.** Paste:

```
Read the intent, docs/TECH_STACK.md and guide/presets/tech-stack-menu.md. Propose a language and tools for this project, the
command that runs it, and the command that runs all the tests. Give a one-line reason for
each. I will decide. Then fill in docs/TECH_STACK.md with my choices.
```

Pick tools you can read and run. Then run the test command once, before you have any tests, to check that it starts on your machine. With no tests yet, a runner may report zero tests, and a non-zero exit code is normal for some of them. That is fine. What you are checking is that the command starts. An error such as "command not found" or "no such file" means the command is wrong, so fix it now (for Node, `node --test` is a common choice). Then commit:

```
git add . && git commit -m "Design: tech stack"
```

**7. Write the plan.** Paste:

```
Read docs/changes/first-change/intent.md, docs/spec.md and docs/TECH_STACK.md and write
docs/changes/first-change/plan.md with the headings Files that change, Order of work, Risks and
Proof. Proof lists the tests. Do not write any code.
```

Question it: what could this break, and which step is riskiest? Then commit:

```
git add . && git commit -m "Build: plan.md"
```

**8. Build from the plan in a fresh session.** Start a new session (`/clear`), so the build follows the plan and not the chat. Paste:

```
Implement docs/changes/first-change/plan.md in the order it gives. Write the tests in its Proof
section and run them as you go. Leave the commits to me.
```

**9. Check it.** Run your test command. Read the changes (`git diff`). Use it yourself. Then commit:

```
git add . && git commit -m "Build: first version"
```

**10. Get a review, then merge.** Start another fresh session and paste:

```
Review the changes on this branch against docs/REVIEW.md. List problems by how serious they
are. Do not change any files.
```

Fix what matters. [`docs/IMPROVE.md`](docs/IMPROVE.md) is for turning a repeated mistake into a rule, so skip it on your first change unless a mistake happened twice. Then ask the agent to add three lines to [`docs/STATUS.md`](docs/STATUS.md): what is done, what the review found, and what comes next. Commit and merge the branch into `main`:

```
git add . && git commit -m "Deploy: review fixes and status"
git checkout main
git merge first-change
```

For your next change, make a new branch and a new folder with a new name.

**11. Note what you learned.** After you have used it for a while, add anything that went wrong, or a follow-up idea, to [`docs/STATUS.md`](docs/STATUS.md) under Ideas for later. A problem you found becomes your next intent.

Read every file the agent writes before you move on. That is the one rule that matters.

**12. Clean up when you are ready.** The [`guide/`](guide/) folder and this file explain the method and are not part of your project. When you no longer need them, delete them. The [`README.md`](README.md) also links to the guide and shows its images, so replace it with a few lines about your own project in the same step:

```
rm -r guide START-HERE.md
printf '# <your project name>\n\n<one sentence on what it does and how to run it>\n' > README.md
git add . && git commit -m "Harness: remove the guide"
git grep -n "guide/"
```

The last command lists the notes in your own files that still point to the guide. They are comments in [`AGENTS.md`](AGENTS.md), [`docs/STANDARDS.md`](docs/STANDARDS.md), [`docs/TECH_STACK.md`](docs/TECH_STACK.md), `.claude/skills/brand/SKILL.md`, [`checks.config.json`](checks.config.json) and [`scripts/agent-guard-locked-tests.mjs`](scripts/agent-guard-locked-tests.mjs). Delete those lines or leave them. They do nothing. Your project's own files are [`AGENTS.md`](AGENTS.md), [`docs/`](docs/), `.claude/` and the Level 2 files, and they stay.

## It is a loop

Planning and designing will change your mind, and that is normal. When the plan shows a problem or the spec shows a gap, go back and fix the **intent** first. Then update the spec and the plan so all three agree. The intent wins when files disagree.

```mermaid
flowchart LR
    I["Intent"] --> S["Spec"]
    S --> P["Plan"]
    P --> B["Build"]
    P -. "the plan shows a problem" .-> I
    S -. "the design shows a gap" .-> I
```

## Every tool here is an example

Claude Code, gitleaks, lefthook, GitHub Actions and the plugins are examples. Your project can use different tools, a different language and a different stack. [`guide/SWAP-YOUR-TOOLS.md`](guide/SWAP-YOUR-TOOLS.md) lists the parts you can replace. The method is the part to keep.

## When you are ready for more

Take two or three changes through this loop first, one at a time. Then add the safety nets, which are worth having even when you work alone.

| You want | Read |
|---|---|
| To know what every file means | [`guide/FILES.md`](guide/FILES.md) |
| The prompts, and when to use them or skip them | [`guide/HOW-IT-WORKS.md`](guide/HOW-IT-WORKS.md) |
| Git and session commands | [`guide/COMMANDS.md`](guide/COMMANDS.md) |
| Hooks, checks and CI | [`guide/LEVELS.md`](guide/LEVELS.md) |
| To limit what the agent can reach | [`guide/SANDBOXING.md`](guide/SANDBOXING.md) |
| Subagents, parallel sessions and agent teams | [`guide/WHEN-TO-USE-WHAT.md`](guide/WHEN-TO-USE-WHAT.md) |
| How this relates to other lifecycles | [`guide/OTHER-LIFECYCLES.md`](guide/OTHER-LIFECYCLES.md) |
| A real project built this way | [`guide/EXAMPLE-P2I-JOB-TRACKER.md`](guide/EXAMPLE-P2I-JOB-TRACKER.md) |
| A word you do not know | [`guide/GLOSSARY.md`](guide/GLOSSARY.md) |
| The ideas explained step by step | The [AI-Native Engineering series](https://pipeline2insights.substack.com/p/ai-native-software-development-lifecycle) |
