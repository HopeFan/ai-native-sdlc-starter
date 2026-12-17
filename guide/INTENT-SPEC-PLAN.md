# Intent, spec and plan, and why you go back

Learn these three before you add anything else. Most of the value of this method is in them, and nothing later (hooks, CI, subagents, cloud agents) works well without them.

Anthropic's [AI-native SDLC playbook](https://claude.com/resources/articles/the-ai-native-sdlc-playbook) is where the Plan, Design and Build stages come from. This page is my own explanation of them, with examples from a real project.

## In plain words

Think of building a house, or a meal for guests.

- **Intent is the reason.** "We are hosting six people on Saturday and one is vegetarian." It says what you want and why, and it says what you are not doing ("no dessert").
- **Spec is the finished picture.** "A starter, a vegetarian main, and a main with chicken, all served at 7." It describes what exists when you are done, so anyone can check the result.
- **Plan is the order of work.** "Shop Thursday, prepare sauce Friday, cook mains Saturday at 5." It says what to do first, what could go wrong and how you will know it worked.

You write them in that order, because each one depends on the one before.

### Where does intent come from?

From a real problem or wish you already have. You do not invent it from nothing. Common sources:

- Something annoying you do by hand every week.
- A bug you found while using the product.
- A request from a user, a customer or your manager.
- An idea from your notes for later ([`docs/STATUS.md`](../docs/STATUS.md) keeps a list).
- A problem that came up in the last change. This is how the Maintain stage feeds the next Plan.

### How to write an intent in ten minutes

You do not have to write it alone. Jot rough notes, then let the agent interview you.

1. Write two or three lines: what is wrong today, and what you wish happened instead. Rough is fine.
2. Ask the agent to read it and ask you up to three questions about anything unclear.
3. Answer, and let it fill in these five headings:
   - **Problem:** what is wrong today?
   - **Proposed outcome:** what should be true when it is done?
   - **Constraints:** what must stay the same, or must not break?
   - **Not in this change:** what are you leaving out on purpose?
   - **Success criteria:** a numbered list of checks. How will you know it is done?
4. Read it, fix anything wrong, and commit it.

If you cannot write the success criteria, the intent is not ready. Keep talking until you can.

### Where does the spec come from?

From the intent. Ask the agent to describe the product as it will be once the change is done: what it does, the words you use, and the rules it follows. Number the rules (`D1`, `D2`) so a test can point at each one. You read the diff of the spec. It is the design, so this is the moment to catch a wrong idea cheaply.

### Where does the plan come from?

From the intent and the spec. Ask the agent to write the files it will change, the order, the risks and the proof (the tests). Then question it: what could this break, and what is the riskiest step? Question it before any code exists, because that is when a fix costs almost nothing.

### See a full example

[`guide/examples/`](examples/) holds an invented example, one change from start to finish: [`intent.md`](examples/intent.md), [`spec-excerpt.md`](examples/spec-excerpt.md) and [`plan.md`](examples/plan.md). Copy the shape, not the content.

## What each one is

| | Intent | Spec | Plan |
|---|---|---|---|
| **Question it answers** | What do I want, and why? | What does the product do when this is done? | How will we build it, and prove it works? |
| **Written in** | `docs/changes/<name>/intent.md` | [`docs/spec.md`](../docs/spec.md) and [`docs/specs/`](../docs/specs/) | `docs/changes/<name>/plan.md` |
| **Contains** | Problem, outcome, constraints, what is not in this change, success criteria | The whole product as it will be after the change: terms, rules, behaviour | Files that change, order of work, risks, proof (the tests) |
| **You** | Write it, with the agent asking questions | Read the diff. It is the design | Question it, then approve |
| **Wins when files disagree** | First | Second | Third |

The intent is the authority. If the spec or the plan disagrees with it, one of them is wrong, or the intent has to change.

## Going back to the intent is normal

You will not get the intent right the first time. Design and planning are how you find out what you want. When the spec shows a gap or the plan shows a risk, stop, go back, and change the intent. Then update the spec and the plan to match.

Do not patch around it in the plan. A plan that quietly disagrees with the intent is how a product ends up built wrong.

### Real examples from P2I Job Tracker

P2I Job Tracker was built from start to finish with this method. Its notes ([`docs/STATUS.md`](../docs/STATUS.md) in that project) record each time the intent moved.

- **During planning (the first version).** Questioning the plan showed that its riskiest step was keeping a readable folder of files and the database in step as folders were renamed. The real need was to see exactly which CV and cover letter went with a job, next to the ad. So the intent changed: each file is kept once, under a fixed id that never changes, and the readable layout by company exists only in the export. The alternative, a file store plus a readable copy, was dropped because it stored every file twice.
- **During design (multi-user accounts).** The intent changed twice, by the owner's choice. The database moved to a hosted one in the same change, so the per-user security rules could be built then. Sign-in used the host's service, with the session held by the backend. File storage and the deploy stayed for the next change.
- **During design (one-click capture).** The intent changed in two places to fix what the change would build. A capture could not be tied to the job site's page, so the wording became "from the capture button or the app's own pages". A saved draft was removed when a job was saved or after an hour, not "after one use", because a page reload would otherwise lose it.
- **During the build (hosting).** The spec was wrong or silent in five places. It was fixed in the same change, so the spec still described the product.

None of these were failures. Each one was the method working: the files made the problem visible before it was expensive.

## How to do the loop

1. Write the intent. Let the agent ask you up to three questions. Commit it.
2. Update the spec so it describes the product as it will be after the change. Read the diff. If something looks wrong, ask whether the intent is the problem. Commit.
3. Write the plan, then question it: what could this break, which step is riskiest, what did you decide against?
4. If the answer changes what you want, edit the intent first. Then redo the spec and plan so all three agree, and commit again.
5. Start a new session and build from the plan.

If the build shows the spec is wrong, fix the spec in the same change and note it in [`docs/STATUS.md`](../docs/STATUS.md).

## Start with one change

Pick one real change in your project, whatever its size. Take it through intent, spec, plan and build, reading every file. Do that two or three times. Only then add checks, hooks, CI, subagents, parallel sessions or cloud agents. Each of those speeds up a loop that already works. Fix a muddled intent before you add any of them.
