<!-- This file is yours. It records what is done and what comes next. -->

<!--
STATUS.md is the project's logbook, newest work first after the summary. The agent updates it when
it finishes a piece of work. It is NOT the spec: it says what happened and what's open; the spec
says how the product is. A note here never replaces updating the spec files.
Keep old entries; they're the story future agents and you read to see why something is the way it is.
-->

<One paragraph: where the project stands today. What works, what's merged, which checks pass, where the spec and the stack live. Rewrite it at the end of every change.>

## How to run it

- Local copy: `<command>` (sample data, made-up users, no internet needed)
- Full check: `./check full` (quick: `./check quick`)
- Shared app: `<command or URL>`
- Reset the local database: `<npm run seed | npm run empty>`

## Ideas for later

One line each, added at Maintain after using the app.

- <idea>

## Known gaps

Things reviews or testing found that are deliberately not fixed yet, each with why and where it's described.

- <gap>

## Harness changes

What `docs/IMPROVE.md` runs changed in AGENTS.md, REVIEW.md, hooks and checks, newest first.

- <date, change: what changed and which mistake it came from>

---

## Entry template (copy one per stage that taught you something; name it `<Change>: <stage>`)

### <Change>: design
- **Spec files changed:** <list>. **Concerns raised and how they were resolved:** <...>

### <Change>: build
- **Done:** <what now works, by plan phase>
- **Decided while building:** <anything that differs from the plan, and the spec edits made for it>
- **Checks:** `./check full` <passed / what failed and was fixed>. Tests added: <n>. Coverage: <%>

### <Change>: UI check
- **Broken / off-brand found:** <list, each fixed or open>. **Screenshots:** `.playwright-mcp/<files>`

### <Change>: review
- **Reviewer:** <Important: n found, n fixed. Nits: ...>. **Not read:** <none | files>
- **Important findings:** 1. <title: what, where, how fixed>
- **Nits:** <list or skipped and why>

### <Change>: harness improved (IMPROVE.md)
- **Became rules:** <...>. **Seen once:** <...>. **Removed as out of date:** <...>. **Branches not merged yet that touch the harness:** <what the merge must keep>

### <Change>: independent review
- **Reviewer (other model):** <name>. **Important:** <n, each fixed or open>. **Reproduced:** <how>

### <Change>: merged
- **Merged into main on <date> as <commit>.** **Needed after merge:** <migration, new env var added in the host, reseed>

### Rules for this file
- A finding is marked open, fixed or skipped (with why). Never leave one "open" after it was fixed. IMPROVE removes stale ones.
- Name tests and files, not "added tests".
- Facts only: what was run and what it said.
