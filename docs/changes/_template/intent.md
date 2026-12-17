# Intent: <short name>

<!--
Copy this folder to docs/changes/<branch name>/. Write rough notes, then ask the agent:
"Create docs/changes/<branch>/intent.md from my notes, with five sections: Problem, Proposed
outcome, Constraints, Not in this change and Success criteria. Then read it with docs/spec.md
and ask me about anything unclear, at most three questions. Update the intent with my answers."
The intent is the authority. If the spec or plan disagree, the intent wins.
-->

## Problem

<Who is stuck, on what, today. No solution words.>

## Proposed outcome

<What a person can do after this change, in plain words, with a concrete example.>

## Constraints

- <Rules the work must follow: data rules, security rules, what must never happen.>
- <For a web app, examples are: sample data, a screen design, light and dark mode.>
- No new dependencies unless the plan makes the case for one.

## Not in this change

- <What a reader might assume is included but isn't.>

## Success criteria

1. The test command passes (`./check full` if you have turned on Level 2).
2. <A statement a person can check by using the app.>
3. <A statement a test with fixed inputs can prove.>
4. <What happens when something goes wrong.>

<!-- An unattended run adds, at the end: ## Decisions (what the agent decided where it could not ask, one line each, max five) -->
