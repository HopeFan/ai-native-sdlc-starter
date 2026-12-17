# Test conventions (reuse in every product)

Copy the parts you want into [`docs/STANDARDS.md`](../../docs/STANDARDS.md), [`AGENTS.md`](../../AGENTS.md) and [`docs/specs/testing.md`](../../docs/specs/testing.md).

## What to test, and where

- **Unit:** pure rules (totals, rounding, dates, permissions, state transitions). Fast: each under a second. Prove fixed-date cases including boundary days.
- **API/integration:** each route's validation, auth (signed out is refused), and what it writes. The backend checks every value, as well as the page, and never trusts totals sent from the browser.
- **End to end:** a few real user journeys per feature, in a real browser, in light and dark mode where it matters.
- **Characterisation tests:** before any refactor, write tests that pin down what the code does today (amounts, numbering, output files), then refactor in small steps keeping them green. A test that must change gets agreed with the owner first, and each new expected value is checked by hand.
- **Bug fixes (prove-it):** write a test that fails without the fix, then fix, then see it pass.
- **Shared cases:** a rule both backend and frontend apply gets one JSON of cases that both sides' tests read.
- **Layout/count tests:** when a change alters something tests state (number of nav links, sections), search all tests for it and list each in the plan.

## Rules for writing tests

- Test behaviour a user or caller can observe, not implementation details (no brittle tests).
- Never call a real external service (a model, a payment provider, email). Point the app at a fake you control and script its replies.
- In an end-to-end test, wait for the exact thing the next step needs (the row, the reply to the save). Never `sleep`, `waitForTimeout`, "network idle" or "page loaded": they pass alone and fail under load. If a test needs a delay, make the fake hold a reply until the test releases it.
- Each test names its records after itself so two tests on one worker can't collide.
- Each parallel worktree/worker gets its own ports and its own temporary database. Nothing to set by hand. Runs take turns (no more than two at once) and say they are waiting.
- Tests use temporary databases and leave the owner's real data alone.
- Before a test names a tool, a message or an id, grep the code for the exact string.
- After editing an end-to-end spec, run just that file first, then the full check.
- A test that fails only sometimes is a bug. Don't re-run until green: find the step that failed (the report keeps each step's duration) and the root cause.
- Never delete, skip or weaken a test, or edit one the owner has locked, to get green. Change the code.

## The flaky-test prompt

```
After <what you did>, <command> failed one test that had passed before: "<test name>" in <file>, with "<error text>". Run on its own, it passed <n> times out of <n>, so it seems to fail only when the computer is busy. Find the root cause and show me the evidence before you fix anything. Then write a test that fails without the fix, fix it and run npm run check. Leave the commits to me.
```

## The characterisation-tests prompts

```
Before we refactor <area>, write characterisation tests for what it does today: <the amounts, numbering, outputs>. Change only test files. Run npm run check when you're done. Leave the commits to me.
```
```
<Describe the duplication.> Bring it together so both use the same code. Change nothing else: not the database, the API's routes or what the pages do. Work in small steps, and run the characterisation tests after each one, keeping every one passing without changing it. Update the spec to match. Run npm run check when you're done. Leave the commits to me.
```
