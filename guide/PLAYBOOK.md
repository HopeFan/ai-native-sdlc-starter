# PLAYBOOK: every step, every prompt

How to take a product from an idea to a deployed, reviewed, team-ready codebase with a coding agent. Every prompt is copy-paste. Replace `<angle brackets>`.

> **Any kind of project.** The prompts and examples lean towards a web app, because that is what this method was first used for. If you are building a script, a data pipeline, a service or an agent, skip the steps about screens (mockups, UI checks, the brand skill) and use your own tools wherever a tool is named. The method does not change.

**Legend**
- **NEW SESSION**: run `/clear` (or `/exit` then start the agent again). The next prompt must start with a clean context.
- **YOU write this by hand**: judgement the agent must not decide (standards, review policy, `.env`, final merge).
- **YOU read the diff** in Source Control. That diff is the design.
- `git commit -m "..."` lines are what *you* run. Agents never commit unless you ask.

---

## 0. The method in one picture

```
 idea ──► Plan ──► Design ──► Build ──► Test ──► Deploy ──► Maintain
          intent    spec +     plan.md   check +   review +    use it,
          .md       mockups    + code    ui-check  improve +   write ideas
                                                   merge       in STATUS.md
```

Rules that run through everything:
1. **The repo is the memory.** Agents read docs, not chat history. Anything decided goes in a file.
2. **Intent beats spec, spec beats plan, plan beats code comments.**
3. **Spec first, then plan, then code.** The spec always describes the product as it will be after the merge.
4. **Don't let the same context write and judge.** Fresh session or a different agent/model reviews.
5. **Checks are the quality bar.** Fix the code, never the rule.
6. **Mistakes become harness**: twice → rule or check ([`docs/IMPROVE.md`](../docs/IMPROVE.md)).
7. **You make the commits.** One per stage, with the message below.

### Commit messages (one per stage)

| Stage | Message |
|---|---|
| Setup of the harness | `Harness: <what>` |
| Intent agreed | `Plan: intent.md agreed` |
| Spec updated | `Design: the spec` (or `Design: spec.md`) |
| Mockup chosen | `Design: chosen mockup` |
| plan.md written | `Build: plan.md` |
| Code built | `Build: <feature>` |
| Checks pass (add "and ui-check" for a web app) | `Test: checks pass` |
| Review fixes | `Deploy: review fixes` |
| Harness improved | `Deploy: harness improved` |
| STATUS.md updated (once per change, before the merge) | `Deploy: status updated` |
| Independent review fixes | `Deploy: independent review` |
| CI fix | `Deploy: CI fix` |
| Ideas | `Maintain: ideas for later` |
| Shared prep for a team | `Prepare: <what>` |
| Merge fix | `Merge: fix after merging main` |
| Integration | `Integrate: <what>` |
| Refactor | `Refactor: <what>` |

### When to start a new session ()

| Moment | Why |
|---|---|
| Before **Build** (after plan.md is committed) | The plan carries the decisions. A clean context builds from the plan, not from the chat's drift |
| Before **Review** | The reviewer must not share the author's blind spots |
| Before **IMPROVE**? No: stay in the same session as the review fixes | It needs to see what went wrong |
| Before each **new change** | Context from the last change misleads the next one |
| Before **conflict resolution** after `git merge main` | Clean head for a mechanical, high-stakes job |
| Before a **root-cause debugging** session | Don't carry guesses |
| After creating **subagents** | They load at session start: `/exit`, then start again |
| When `/context` shows the window is mostly full, or the agent starts repeating itself | `/compact` to keep going, `/clear` to start over |
| Hit a usage limit mid-build | Don't clear. Wait for reset and carry on in the **same** session |

---

## 1. One-time machine setup

At Level 1 you only need git and a coding agent. For Level 2 and up, install: git, Node (LTS), your language toolchain (for example uv for Python), gitleaks (`brew install gitleaks`), VS Code, a coding agent, optionally a second agent from another company for independent review.

In the agent (Claude Code):
- Start it in the project folder and **trust the folder** (it ignores project settings until you do). If you add an MCP server (for example the optional web-app one in [`guide/levels/mcp.web-app.json`](levels/mcp.web-app.json)), approve it the first time.
- Auto memory is turned off for this project in `.claude/settings.json`, so the repo (not hidden notes) holds what the agent knows.
- Permissions live in `.claude/settings.json`: ask before `git push`, deny reading `.env`. When you reach Level 2, copy [`guide/levels/settings.level2.json`](levels/settings.level2.json) over it to add the hooks and allow `Bash(./check quick)` and `Bash(./check full)`. See [`guide/LEVELS.md`](LEVELS.md).
- Plugins, MCP servers and skills worth having, and the rules for adding them: [`guide/presets/plugins-and-mcp.md`](presets/plugins-and-mcp.md). None are required. For a web app you may want the Playwright MCP ([`guide/levels/mcp.web-app.json`](levels/mcp.web-app.json)) and a design plugin.
- Useful commands: `/model` (model + effort), `/usage`, `/context` (what fills the window), `/compact`, `/skills`, `/mcp`, `/plugin`.

---

## 2. Phase A: the idea (branch: none yet, or `main`)

Create the repo from this template (`Use this template` on GitHub, or copy the folder, `git init`, first commit). Then:

**A1. Write your rough idea.** Make the folder for your first change (here it is called `mvp`) and write the intent there, using the template as the shape:
```
cp -r docs/changes/_template docs/changes/mvp
```
Then write in `docs/changes/mvp/intent.md`: a paragraph of problem, a paragraph of outcome, bullet constraints. Rough is fine.

**A2. Interview**
```
Read docs/changes/mvp/intent.md and interview me about anything unclear or missing: scope, users, constraints and what success looks like. Ask multiple-choice questions where you can. Then update intent.md with my answers.
```
(Or `/agent-skills:interview-me`, `/agent-skills:idea-refine`.) Read the diff, fix what the agent got wrong.
```
git add . && git commit -m "Plan: intent.md agreed"
```

---

## 3. Phase B: the harness (branch `harness`) ← do this BEFORE any feature

> **New to this?** Do B1 (stack) and B2 (standards) first, then take one change through intent, spec, plan and build (phase D) to learn the loop. Come back and add B3 to B10 (checks, hooks, CI, subagents) once that feels easy. Solo developers should add them too. They catch mistakes you would otherwise miss.

```
git checkout -b harness
```

**B1. Choose the stack** (see [`guide/presets/tech-stack-menu.md`](presets/tech-stack-menu.md))
```
Read docs/changes/mvp/intent.md, docs/TECH_STACK.md and guide/presets/tech-stack-menu.md. docs/TECH_STACK.md is a blank template. Propose an answer for each heading that fits this project, which may be a web app, a script, a data pipeline, a service or an agent. For each choice give the one-line reason and the main alternative you rejected. I will decide. Don't write code.
```
Edit it yourself. The stack is your decision. (For a very different product, for example mobile or data-heavy, ask for a fresh proposal instead and keep only the commands, testing and safety sections.)

**B2. Write your standards** [`docs/STANDARDS.md`](../docs/STANDARDS.md): what you like, what you won't accept, what good looks like. Short, in your own words (a starter is in the template).
```
Point to docs/STANDARDS.md from AGENTS.md, and add a line to docs/REVIEW.md to check changes against it. Don't change docs/STANDARDS.md.
```
```
git add . && git commit -m "Harness: coding standards"
```

**B3. Scaffold the skeleton** (the smallest runnable version of your project, with one test, runnable with one command)
```
Read docs/TECH_STACK.md. Scaffold the smallest runnable skeleton for this project: the minimum code that runs, one test, and one command to run it. For a web app that means a front end and a back end. Fill in the commands in TECH_STACK.md and the shell notes in AGENTS.md. Don't build any feature.
```

**B4. The checks** (details: [`guide/presets/checks-catalog.md`](presets/checks-catalog.md))  
Optional (Claude Code): start with "Use a dynamic workflow to" for speed at higher usage cost.
```
Edit checks.config.json so that ./check full runs all of these and fails if any of them fails (./check already exists and runs whatever that file lists). Use my stack's own tools:
- <formatter and linter for each language in the project>
- A maximum cyclomatic complexity of 15 per function
- <type checkers for each language>
- gitleaks across the repo. The scan of the working folder may skip the git-ignored .env, but scans of commits must not, so a .env committed by mistake fails
- the test command from docs/TECH_STACK.md, with unit test coverage of at least 80%
Make ./check quick run the same checks without the slow end-to-end tests. Add one command that fixes the formatting. Fix what the checks find, without weakening any rule. If a rule doesn't suit this project, ask me first. Add ./check full to AGENTS.md, run it and show me the output.
```
```
git add . && git commit -m "Harness: ./check full"
```

**B5. The hooks** (Level 2. The working ones are in [`guide/levels/settings.level2.json`](levels/settings.level2.json); copy it over `.claude/settings.json`. This prompt rebuilds and tests them for your agent)
```
Add three hooks:
- A lefthook pre-commit hook that formats the staged files, then runs lint, types and gitleaks. Skip the tests, so that it stays quick.
- A hook for this coding agent that runs ./check quick when you finish a turn and sends any failure back to you to fix. It should block once and then let you stop, so it can't loop forever.
- A hook for this coding agent that blocks any edit to .env.
Test each one and tell me how you tested it. If this coding agent doesn't support one of these hooks, tell me.
```
```
git add . && git commit -m "Harness: hooks"
```

**B6. CI**: on GitHub, open Actions, enable workflows.
```
Add .github/workflows/ci.yml with one job named check that runs on every push to any branch. It installs gitleaks and runs it across the repo first, so a leaked secret fails the run straight away. Then it installs the runtimes and runs ./check quick. Add no secrets. Actions that publish no major-version tags (like astral-sh/setup-uv) need their exact full version number.
```
```
git add . && git commit -m "Harness: CI" && git push <remote> harness
```
Watch the Actions tab until green. If it fails: [CI-fix prompt, §10].

**B7. Security drill**: do the "make it fail" steps in [`guide/presets/checks-catalog.md`](presets/checks-catalog.md) once.

**B8. Subagents** (the template includes `reviewer` and `ui-check`; re-create for your agent if needed)
```
Create two project subagents for this coding agent:
- reviewer: reviews the changes on a branch with docs/REVIEW.md and reports its findings by severity. It reads files and runs commands that only read, such as git diff, git log, git show and grep, and it never changes anything. It runs on <a different model from my session's>.
- ui-check: checks the running app in the browser with the Playwright MCP server. It opens each page, takes a screenshot, checks it against the brand skill and docs/spec.md, and reports anything off-brand or broken. It saves its screenshots in .playwright-mcp/, which git ignores, and it doesn't change any code. It runs on Sonnet.
Leave the commits to me.
```
Current Claude Code versions pick up a new subagent file within a few seconds. If it does not show up, restart the agent (`/exit`, then start it again). Then try them:
```
Start the app, ask ui-check to look at the dashboard, and ask reviewer to review the last commit. Then stop the app.
```
```
git add . && git commit -m "Subagents: reviewer and ui-check"
```

**B9. Review policy** [`docs/REVIEW.md`](../docs/REVIEW.md) is yours: edit the template to your judgement.

**B10. The improvement step** is [`docs/IMPROVE.md`](../docs/IMPROVE.md) (included). Make sure AGENTS.md says to follow it at Deploy, after review fixes, before the merge.
```
git add . && git commit -m "Harness: improve"
git checkout main && git merge harness && git branch -d harness
```

---

## 4. Phase C: the MVP (branch `mvp`)

```
git checkout -b mvp
```
Use `/new-change` or do it by hand. The MVP's intent was agreed in Phase A and already lives in `docs/changes/mvp/intent.md`.

### C1. Design: the spec
```
Read docs/changes/mvp/intent.md and write docs/spec.md with the requirements and the design for the MVP: problem, what it is, who uses it, terms, quality rules with ids, and an index of area files. Put detail in one file per area in docs/specs/. List any concerns at the top of your reply.
```
Answer the concerns, have it update the spec. Read the diff. Check it against the problem and open questions in the intent.
```
git add . && git commit -m "Design: spec.md"
```

### C2. Design: choose the look
```
Make three different mockups of the MVP's main screens as HTML files in docs/mockups/, following spec.md. Take a screenshot of each with Playwright and save it beside the HTML.
```
Open the screenshots, pick one.
```
Record my choice (<which>) and my reasons in docs/spec.md.
```
```
Read docs/mockups/<chosen>.html and write .claude/skills/brand/SKILL.md from it, with Fonts, Colours (with the text colour on each), Surfaces for light and dark mode, Tone, and Avoid. Give every colour a hex value. Check the contrast of every text and background pair against WCAG AA and fix any that fail.
```
```
git add . && git commit -m "Design: chosen mockup"
```

### C3. Build: the plan
```
Read docs/changes/mvp/intent.md and docs/spec.md and write docs/changes/mvp/plan.md with four sections: Files that change, Order of work, Risks and Proof. Order the work in phases. Proof lists the unit and end-to-end tests. Don't write any code yet.
```
**Question the plan** (this is where you earn your keep): What could this break? Which step is riskiest? What did you decide against? Does it match the intent exactly? Keep revising until another engineer could build from the plan alone.
```
git add . && git commit -m "Build: plan.md"
```

### C4. Build: the code
**NEW SESSION.** Check `git branch` shows `* mvp`.
```
Implement docs/changes/mvp/plan.md, following its order of work. Write the tests in its Proof section and run them as you go. Leave the commits to me.
```
Longest step. If a usage limit stops it, wait for the reset and carry on in the **same** session.
```
git add . && git commit -m "Build: the MVP"
```

### C5. Test
```
Run ./check full and fix failures until it passes. Then start the app, use Playwright to compare it with the chosen mockup, and fix what differs. Then use the ui-check subagent to check every page, signed in, and show me its report and the screenshots.
```
If ui-check found problems this change caused:
```
Fix the problems ui-check found that this change caused, then run ./check full.
```
Run `./check full` yourself. Start the app, use it like a user, go through the intent's Success criteria one by one.
```
git add . && git commit -m "Test: checks and ui-check"
```
(If git says nothing to commit, the agent already did it. Carry on.)

### C6. Deploy
**NEW SESSION.**
```
Use the reviewer subagent to review this branch against main. Report only, skip style.
```
If the report says it left files unread, run it again on those files first.
```
Fix the Important findings from the review. Run ./check full when you're done. Leave the commits to me.
```
Spot-check the fixes.
```
git add . && git commit -m "Deploy: review fixes"
```
Same session:
```
Follow docs/IMPROVE.md for this change. Leave the commits to me.
```
```
git add . && git commit -m "Deploy: harness improved"
```
**Independent review** for risky changes: follow [`docs/INDEPENDENT_REVIEW.md`](../docs/INDEPENDENT_REVIEW.md). Commit `Deploy: independent review`.

**Update the status.** Before you push, the status file gets one update for this change: what is done, the review notes, how to run it, and any follow-ups.
```
Update docs/STATUS.md for this change: what is done, the review findings and how they were fixed, and anything left for later. Leave the commits to me.
```
```
git add . && git commit -m "Deploy: status updated"
git push <remote> mvp
```
Wait for CI. If it fails: [CI-fix prompt, §10]. Then run `./check full` once more yourself and:
```
git checkout main && git merge mvp && git branch -d mvp
```

### C7. Maintain
Use the app like a real user, then:
```
Here's what I noticed using the app: [your notes]. Add these to docs/STATUS.md under Ideas for later, one line each.
```
```
git add . && git commit -m "Maintain: ideas for later"
```

---

## 5. Phase D: every later feature (the same loop, one branch each)

Start from `main` with a clean working tree. **NEW SESSION**, then `/new-change`. It asks for a short name, creates the branch and the folder `docs/changes/<name>/`, and starts the interview. Or do it by hand:

```
git checkout -b <name>
```


**D1. Plan**
```
Create docs/changes/<name>/intent.md from my notes below, with five sections: Problem, Proposed outcome, Constraints, Not in this change and Success criteria. Then read it with docs/spec.md and ask me about anything unclear, at most three questions. Update the intent with my answers.

My notes: <...>
```
```
git add . && git commit -m "Plan: intent.md agreed"
```

**D2. Design**
```
Read the intent for this branch, in docs/changes/, and update docs/spec.md and the area files in docs/specs/ so they describe the product with this change, as it will be once it's merged. Add an area file if the change needs one. Use the brand skill. List any concerns at the top of your reply.
```
Resolve concerns. Read the spec diff: it is the design.
```
git add . && git commit -m "Design: the spec"
```

**D3. Build: plan**
```
Read the intent for this branch, in docs/changes/, with docs/spec.md, and write plan.md beside the intent with four sections: Files that change, Order of work, Risks and Proof. Proof lists the unit and end-to-end tests. The plan ends with the build, since ui-check, the review and docs/IMPROVE.md come later. Don't write any code yet.
```
Question it. Commit `Build: plan.md`.

**D4. Build: code**  **NEW SESSION**
```
Implement the plan.md for this branch, in docs/changes/, following its order of work. Write the tests in its Proof section and run them as you go. Leave the commits to me.
```
Commit `Build: <feature>`.

**D5. Test**
```
Run ./check full and fix failures until it passes. Then use the ui-check subagent to check the pages this change adds or changes, signed in, and show me its report and the screenshots.
```
```
Fix the problems ui-check found that this change caused, then run ./check full.
```
Run it yourself, go through the success criteria. Commit `Test: checks and ui-check`.

**D6. Deploy**  **NEW SESSION**: reviewer → fix → commit → IMPROVE → commit → (independent review) → push → CI → merge. Exactly the prompts in §4 C6.

**D7. Maintain**: same as C7.

### When the spec grows past ~800 lines
```
Split docs/spec.md by product area. Keep docs/spec.md at the same path as a short summary of the whole product with an index, and move the detail into one file per area in docs/specs/, such as docs/specs/deals.md. Don't change what the spec says, only where it lives. Update AGENTS.md: read docs/spec.md first, then only the area files the current change touches, and keep the files that a change affects up to date in the same change. Update docs/REVIEW.md so its spec checks cover the area files. Don't change any code.
```
Commit `Design: split the spec`.

### When an intent needs a hosted database / auth / third-party account
Set it up by hand (you create the accounts and write `.env`; the agent's file tools can't read it, and the Level 2 hook stops shell commands that name it). Verify with a small script that tests each setting without printing the secrets. Connect database MCP servers **read-only and to one project**. After the first real run, have the agent check the live database: list tables, confirm row-level security on every table, run the host's security advisors, report only.

---

## 6. Phase E: a team of agents at once (worktrees)

Use when features are independent. Several features at once on one computer, each agent in its own folder and branch. Three phases: **Prepare, Build in parallel, Merge**.

### E1. Prepare main (the lead, on branch `prepare`, BEFORE any worktree)
When two agents each need the same shared code, each invents its own way and the merge fills with conflicts and duplicates. Find the overlap once, first.
**NEW SESSION**
```
Today <n> developers will build <features> at the same time, each in its own worktree. Their intents are in <where>. Read them with docs/spec.md and the code, and list what two or more of them would each have to build or change in code they share, so I can make those changes once, first. For each, say which features need it and what you'd change, keeping what the app does the same. Don't change anything yet.
```
Read the list. Some overlap stays with the features on purpose (decide which). Put your decisions first in the next message:
```
Make those changes on this branch, except <the parts that stay with the features>. Don't change what the app does. Update the spec and the layout tests to match, and run ./check full. Leave the commits to me.
```
`git commit -m "Prepare: shared code for <features>"`.

**NEW SESSION**: make tests safe to run side by side:
```
Each agent runs ./check full when it finishes a piece of work, and the end-to-end tests use the same ports in every worktree, so two worktrees running it at the same time fail each other. Change the test setup so that each worktree's tests use ports no other worktree is using, with nothing to set by hand. They share the computer's cores and memory, so keep the speed tests reliable. Prove it by running ./check full in two worktrees at once. Leave the commits to me.
```
`Prepare: tests that run side by side`. For three or more agents:
```
<n> agents will work on this computer at once, each in its own worktree, and each runs ./check full or ./check quick when it finishes a piece of work. More than two test runs at once overload the computer, and tests time out. Make test runs take turns, so that no more than two run at once and the rest wait, saying they're waiting. Keep the speed tests reliable. Prove it by running ./check full in three worktrees at once. Leave the commits to me.
```
`Prepare: test runs take turns`. Then `git checkout main && git merge --no-ff prepare && git branch -d prepare`.

### E2. Worktrees
```
git worktree add ../<project>-<a> -b <a>
git worktree add ../<project>-<b> -b <b>
```
A worktree has every tracked file and nothing ignored: in each, run your install commands (`npm install`, `uv sync`). `.env` stays in the main folder; worktrees use the local database. Open each in its own window, start the agent in each. A branch can be checked out in only one worktree. `npm run dev` ports are fixed: set the env vars that move them. Close a worktree's window before removing it.

In each window run the full Phase D loop (D1 to D6) **at the same time**, with the same prompts. For parallel files, the plan's "Files that change" is grouped by part so no two agents edit one file.

### E3. Merge (you are the integration lead)
Before the first merge, mark where main is, so you can review all features together later:
```
git tag before-<release> main
```
Merge in the order they finish. For each branch:

1. In the main folder: `git merge --no-ff <first>`.
2. For every other branch, in its window: `git merge main`. If git stops with conflicts, **NEW SESSION**:
```
Merging main into this branch stopped with conflicts. Resolve each one so that both changes keep working, keeping what each side added. Leave the commits to me.
```
```
git add . && git commit --no-edit && ./check quick
```
If it fails (code that merges cleanly can still break: two migrations with the same number, a count test, a renamed label, a lint rule):
```
./check quick failed after merging main with this error: [paste the error]. Find the root cause, fix it and run ./check full. Leave the commits to me.
```
`git commit -m "Merge: fix after merging main"`. Then `./check full`, then in the main folder `git merge --no-ff <branch>`.

When an agent resolves conflicts, it can keep one side and silently drop the other change. After every merge, read the diff yourself and check that each branch's change is still there. Run `./check full` on the merged code before you trust it. Hidden conflicts to look for beyond the ones above: a shared helper that one branch changed while the other branch still calls it the old way, and a new lint rule that rejects an import the other branch uses.

Expect conflicts in: lists where each feature registers itself (routes, menus, sample data), [`docs/STATUS.md`](../docs/STATUS.md), [`docs/spec.md`](../docs/spec.md), area files, migration numbers.

### E4. After the merge: integrate (these can run side by side too)
- **Review the features together** (NEW SESSION, in a worktree `review`):
```
Use the reviewer subagent to review what <features> changed, together, from the tag before-<release> to this branch. Look most for code that does the same job twice and for bugs where the features meet. Report only, skip style.
```
```
Fix the Important findings from the review that aren't about code doing the same job twice. Run ./check full when you're done. Leave the commits to me.
```
`Integrate: review fixes`
- **Refactor duplicates**: characterisation-tests prompt first, then the refactor prompt ([`guide/presets/test-conventions.md`](presets/test-conventions.md)). Agree with the owner which tests will change before the refactor starts.
- **One story in the sample data**:
```
The sample data for <A> and <B> was written separately. Make it tell one story: <the rule that ties them>, and the dashboard's figures agree with each other. Run ./check full when you're done. Leave the commits to me.
```
- **One merged UI section** where two features each added their own:
```
<A> and <B> each added to the <section>, on their own. Make it one section designed as a whole, in the brand's style. Update the spec to match. Run ./check full when you're done. Leave the commits to me.
```
- **Finish**: on a branch `finish`:
```
Use the ui-check subagent to check every page on a fresh copy of the app with the sample data, signed in, in light and dark mode, and show me its report and the screenshots.
```
Fix what it finds, merge.

### E5. Clean up
Close the worktree windows, then `git worktree remove ../<project>-<x>` for each, `git branch -d <branches>`, `git tag -d before-<release>`, `./check full` once more on `main`.

---

## 7. Phase F: running agents in the cloud (not included yet)

Some people run agents on a cloud computer that pick up well-written issues and open pull requests. This repo does not include a ready-made version of that, because it is easy to set up unsafely. Do this last, only after Levels 1 and 2 work well for you.

If you build one, these rules matter most:

- **Treat issue and pull request text as untrusted.** Anyone who can edit an issue could be giving the agent instructions. Do not give an agent that reads such text write access to your repository or your tokens.
- **Give each step only the access it needs.** Keep secrets out of any step that runs code from a branch.
- **Never let the agent mark its own work as passing.** Let CI run on every change, and let a person merge.
- **Check the current docs.** This area changes quickly.

## 8. Phase G: deploy (hosted app)

Host-specific details are in your docs; the course used Render + Supabase. Carry these over to any host:
1. Deploy `main` only after CI passes on it.
2. Secrets are typed into the host's settings by you, never committed. A secret added later is added by hand before the merge that needs it ("Save only", then the next deploy picks it up).
3. Set the region next to the database, the time zone, and the runtime version explicitly. A region can't change later.
4. Don't pin a `branch:` in the deploy file unless you mean it.
5. Free plans sleep: the first visit after idle is slow.
6. Migrations run at start and change whatever database the app starts on. Never start two branches against one shared database.
7. A deploy that says "can't locate revision" means the database was upgraded by a different build: ask before deleting any data. A fresh project is the cleanest fix.
8. Before pushing a forced update of `main`, save your work to its own branch and confirm with the owner.

---

## 9. Which tool for which job

| Situation | Use | Why |
|---|---|---|
| Small, sequential change you want to watch | **Inline in your main session** | No cold start, you see every step |
| Independent verification (review, UI check) | **Subagent** (`reviewer`, `ui-check`) | Fresh context, restricted tools, a different model, only a short report returns |
| Searching a big codebase, research | **Explore / general-purpose subagent** | Keeps file dumps out of your context |
| Several independent read-only analyses (security + performance + tests) | **Parallel subagents** in one message | Nothing shared, results synthesized by you |
| Big build that splits into disjoint parts | **Dynamic workflow** ("Use a dynamic workflow to …") or "use subagents" | One agent coordinates, several write. Faster, uses more of your limits. Group files by part in the plan so none overlaps |
| Several features at the same time | **Worktrees**, one agent each (§6) | Own folder + branch each; Prepare main first; lead merges |
| Many specified issues, you away from the computer | **Cloud agents** (§7), later and with care | Runs on a cloud computer, you review the pull requests |
| Risky change (auth, money, migrations, untrusted text) | **Independent review** by another vendor's model | Different blind spots |
| Something that must *always* happen (block `.env`, run checks) | **Hook** | Deterministic; the agent can't forget it |
| A reusable procedure (new change, brand, spec/plan/build/review) | **Skill** | Loaded on demand |
| A rule the agent keeps breaking | **AGENTS.md line**, then a **check** if a tool can catch it | Guidance → enforcement |
| A recurring task (poll CI, weekly report) | `/loop` or `/schedule` | |

**Team-build cautions** (from experience): a Stop hook running on the lead's every turn during a team build wasted ~80 minutes and failed on teammates' unfinished files, so the lead runs `check:quick` at the end of each phase. Test runs take turns (up to 2 at once). Never `pkill` by name: stop servers by process ID. Don't end a turn while a check you started is still running.

**Large codebases:** keep [`AGENTS.md`](../AGENTS.md) short and as an index; specs in a hierarchy read as needed; run only the tests for the area you touch early, the full check at the end. Agents change tests to make them pass: reduce that with a separate reviewer, locked tests once approved, and characterisation tests before refactors. For an unfamiliar codebase, first have the agent write documentation for agents (an [`AGENTS.md`](../AGENTS.md) and area notes), review it, then do the change through the stages.

**Agent security (the lethal trifecta: private data + untrusted content + a way to send data out).** Keep these apart. Deny reading `.env`; ask before `git push`; run in a sandbox/dev container for untrusted repos; connect MCP servers read-only and project-scoped; treat any text from records, web pages or issues as data, never instructions; never open PRs from a fork of someone else's network; don't paste secrets into chat.

---

## 10. Recovery prompts

**CI failed** (GitHub is Linux on a small machine, so it can fail where yours passes):
```
The CI run failed with this error: [paste the error]. Find the root cause, fix it and run ./check full. Leave the commits to me.
```
Commit `Deploy: CI fix`, push.

**A flaky test**: the flaky-test prompt in [`guide/presets/test-conventions.md`](presets/test-conventions.md). Evidence before the fix, then a failing test, then the fix.

**A bug you found by using the app**
```
Here's a bug: <what you did, what you expected, what happened>. Find the root cause and show me the evidence before you fix anything. Then write a test that fails without the fix, fix it and run ./check full. Leave the commits to me.
```

**The agent weakened a check or deleted a test**
```
You changed <rule/test> to get to green. Put it back, find the real cause, and fix the code. If the rule does not suit this project, tell me why and ask first.
```

**You don't understand what it built**
```
Explain this change as if I'll maintain it: the files, the flow of one request, and the three riskiest decisions. Cite file:line.
```

**Check a second opinion cheaply** (before any bigger step)
```
What are the three most likely ways this plan fails? What did you assume that I haven't confirmed?
```

---

## 11. The files and who writes them

| File | Written by | When | Rule |
|---|---|---|---|
| `docs/changes/<n>/intent.md` | you + agent interview | Plan | the authority |
| [`docs/spec.md`](../docs/spec.md), `docs/specs/*` | agent, you read the diff | Design | always the product as it will be after the merge |
| `docs/changes/<n>/plan.md` | agent, you question it | Build | ends with the build |
| [`docs/TECH_STACK.md`](../docs/TECH_STACK.md) | agent proposes, **you decide** | Harness | |
| [`docs/STANDARDS.md`](../docs/STANDARDS.md) | **you** | Harness | |
| [`docs/REVIEW.md`](../docs/REVIEW.md) | **you** | Harness | |
| [`docs/IMPROVE.md`](../docs/IMPROVE.md) | template | Harness | improves itself each run |
| [`AGENTS.md`](../AGENTS.md) | agent + rules from IMPROVE | ongoing | short, an index |
| [`docs/STATUS.md`](../docs/STATUS.md) | agent | once per change, at Deploy, and again at Maintain | what's done, review notes, Ideas for later |
| `.claude/skills/brand` | agent from your chosen mockup | Design | |

### Checklist: files to fill in for a new product

- [ ] [`AGENTS.md`](../AGENTS.md): product name and sentence, "Working on this computer" (scratch database command, shell notes)
- [ ] `docs/changes/mvp/intent.md`: the agreed intent
- [ ] [`docs/spec.md`](../docs/spec.md): Problem, What it is, Terms, Quality ids, area index
- [ ] [`docs/TECH_STACK.md`](../docs/TECH_STACK.md): fill the `<placeholders>` for your own stack
- [ ] [`docs/STANDARDS.md`](../docs/STANDARDS.md): your own words
- [ ] [`docs/REVIEW.md`](../docs/REVIEW.md): your own judgement
- [ ] [`docs/IMPROVE.md`](../docs/IMPROVE.md): leave as is; it improves itself. Run it at every Deploy (`node scripts/session-log-report.mjs <branch>` feeds step 1)
- [ ] [`docs/STATUS.md`](../docs/STATUS.md): summary, how to run, Ideas for later
- [ ] [`checks.config.json`](../checks.config.json), [`lefthook.yml`](../lefthook.yml), `.github/workflows/ci.yml`: your stack's commands
- [ ] `.claude/skills/brand/SKILL.md`: after you choose a mockup
- [ ] `.claude/agents/reviewer.md`: set a model different from your session's
- [ ] Your local secrets file (written by you, git-ignored) and an example file with names only
| `.env` | **you** | when needed | agent's file tools can't read or edit it; Level 2 hook stops shell commands that name it |
