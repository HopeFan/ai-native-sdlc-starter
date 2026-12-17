<!-- Keep this file short (under about 200 lines) and point to other files by path. Do not @import them: an import loads with this file and saves nothing. See guide/HARNESS.md. Replace the name and one sentence first. The other <angle brackets> can wait until you set up your tools. -->

# <Project name>

<One sentence: what this project is and who it is for.>

## Where to find things

Read `docs/spec.md` first. It summarises the whole project as it stands today and lists the area files in `docs/specs/`, which hold the detail. Then read only the area files the current change touches.

- `docs/STANDARDS.md`: how work is done here. Follow it in every change
- `docs/TECH_STACK.md`: the tools, how to run the project and how to test it
- `docs/STATUS.md`: what is done so far
- `docs/REVIEW.md`: what a review checks
- `docs/IMPROVE.md`: how to improve these rules. Follow it at Deploy, after the review fixes and before the merge
- `docs/INDEPENDENT_REVIEW.md`: how to get a second opinion from a different model

Each change has a folder, `docs/changes/<branch name>/`, holding its `intent.md` and `plan.md`. Read only the folder for the current branch. The others are records of past changes.

## How to work

- Intent beats spec, spec beats plan, plan beats code comments. If the build shows the spec is wrong, fix the spec in the same change and say so in `docs/STATUS.md`.
- Update `docs/STATUS.md` when you finish a piece of work. If the work changes behaviour, update every spec file it affects in the same change.
- The owner makes the commits. Do not commit unless asked, and do not put commits in a plan.
- Never edit `.env` or put a secret in a file that git tracks.

## Working on this computer

The working folder holds the owner's uncommitted work. Git cannot give it back, so leave it as you found it.

- To prove a test fails, break the code in your own copy of the file and put your copy back after. Never use `git checkout --` or `git restore` to undo it.
- Stop every server and background command you start before you end your turn.
- <Add shell notes for your machine, for example which shell you use.>

## Checks and tests

Run the test command in `docs/TECH_STACK.md` before you call any work finished, and fix failures until it passes. Fix the code, not the rules: do not add disable comments or ignores, and do not loosen a check. If a rule does not suit this project, ask first.

If the project has the Level 2 setup (`guide/LEVELS.md`), `./check quick` runs every check, and a hook runs it when you end a turn.

## Rules learned the hard way

Add a rule here when a mistake has happened twice. `docs/IMPROVE.md` says how.

- (none yet)
