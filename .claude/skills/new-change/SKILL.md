---
name: new-change
description: Start a new change on this project: branch, docs/changes folder, intent interview. Use when the user says they have a new feature, idea or fix to build.
---

# Start a new change

1. Ask for the change's short name. Branch name = folder name = kebab-case (`dark-mode`, `quote-to-invoice`).
2. Check `git status` is clean and you're on `main`. If not, stop and tell the user. Never undo their uncommitted work.
3. `git checkout -b <name>` (or, for parallel work, `git worktree add ../<project>-<name> -b <name>`, then tell the user to run the install command in it).
4. Copy `docs/changes/_template/` to `docs/changes/<name>/` (leave `plan.md` and `intent.md` as skeletons).
5. Ask the user for rough notes, then write `docs/changes/<name>/intent.md` with these five sections: Problem, Proposed outcome, Constraints, Not in this change, Success criteria. Keep the standing constraints from the template.
6. Read the intent with `docs/spec.md` and ask the user about anything unclear, **at most three questions**. Update the intent with the answers.
7. Stop. Tell the user the next stage is Design (spec update) and that the commit for this stage is `Plan: intent.md agreed`. Do not commit.
