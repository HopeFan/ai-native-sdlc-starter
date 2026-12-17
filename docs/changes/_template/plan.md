# Plan: <short name>

<!--
Ask: "Read the intent for this branch, in docs/changes/, with docs/spec.md, and write plan.md
beside the intent with four sections: Files that change, Order of work, Risks and Proof.
Proof lists the unit and end-to-end tests. The plan ends with the build, since ui-check, the
review and docs/IMPROVE.md come later. Don't write any code yet."
Then QUESTION it: What could this break? Which step is riskiest? What did you decide against?
Keep revising until another engineer could build from this file alone.
-->

Ids such as T5 are the spec's requirements. The intent wins over the spec, and the spec wins over this plan. If the build shows the spec is wrong, fix the spec in the same change and say so in `docs/STATUS.md`.

## Files that change

Group the files by part, so each part could be built by a different agent without two of them editing the same file.

### What the parts agree on
<The contract between parts: API shapes, event names, settings, ports. Written here once so parallel agents don't each invent their own.>

### Backend
| File | Change |
|---|---|

### Frontend
| File | Change |
|---|---|

### Tests that state something this change alters
<Search ALL tests for counts, lists and names this change touches (for example, the number of links in the top bar) and list every file here.>

### Docs
| File | Change |
|---|---|
| `docs/spec.md`, `docs/specs/*.md` | <already updated on this branch, or what to add> |
| `docs/specs/architecture.md` | file tree gets the new files |
| `docs/specs/testing.md` | new tests listed |

## Order of work

Phases, each ending in a state where `./check quick` passes.

1. **Phase 1: <name>.** <what, which files, what test goes green>
2. **Phase 2: <name>.**

## Risks

- <What could go wrong, and what we do about it. Include migrations, data already on disk, speed, security, and anything that merges cleanly but could still fail.>

## Proof

| Test | File | Proves |
|---|---|---|
| unit | | |
| end to end | | |

Before a test names a tool, a message or an id, grep the code for the exact string.
