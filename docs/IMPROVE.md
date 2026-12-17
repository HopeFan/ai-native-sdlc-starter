<!-- This file is yours to edit. It says how to turn repeated mistakes into rules. -->

# Improve the harness

Run this at Deploy, after the review fixes and before the merge. It changes only the harness: AGENTS.md, `docs/REVIEW.md`, hooks, checks, subagents and this file. If review findings are still open, or the review says it left part of the change unread, say so first and leave them to the review fixes.

**Why:** the agent makes the same mistake again next change unless the repo teaches it not to. This is how the harness gets better with every change.

1. **Look at what went wrong on this change.** The review's findings, what the person corrected and what the checks caught. Look in:
   - the review's report, including what it says it didn't read, and the review sections of `docs/STATUS.md`
   - the person's own messages in this change's session logs, for anything they had to correct or say more than once. Run `node scripts/session-log-report.mjs <branch>` (it lists their messages, failed tool calls and hook failures for the branch; add `--project <folder>` for a worktree). Leave out the session doing this run.
   - the hook results and failed checks in those logs, and anything the agent says it got wrong
   - the agents' shell commands in those logs, for what the person never saw: servers started in the background, anything run on the local database or the working tree
   - the reasons agents gave for a failed test, such as load or a reloaded page. Search earlier sessions for the reason as well as the test: a failure explained once and left is easy to miss when the same cause returns on another test
   - the harness changes on branches not merged yet: `git log main..<branch> -- AGENTS.md docs/IMPROVE.md docs/REVIEW.md scripts .claude .mcp.json` for each branch `git branch` lists, so this run doesn't make a fix another branch already has. Say in `docs/STATUS.md` what the merge will need to keep from both
2. **Promote repeats.** For a mistake that has happened twice, in this change or across changes, add the correction to AGENTS.md or `docs/REVIEW.md`, or suggest a change to `docs/STANDARDS.md` for the person to make. If a tool can catch it, add it to the checks instead. Check "Seen once" below for earlier times. Count two mistakes with the same cause as one seen twice. If the person keeps saying something AGENTS.md already says, check whether an agent broke the rule before adding anything. A mistake a hook or the agent itself already stops needs nothing more, unless it did harm before it was stopped.
3. **Record the rest.** Add each mistake that has happened only once to "Seen once", with the change it came from and the fix you'd make if it comes back. Take out any that became a rule.
4. **Remove anything out of date,** in the harness docs and in `docs/STATUS.md`, such as a finding still marked open after it was fixed.
5. **Say in `docs/STATUS.md` ("Harness changes") what this run changed.**
6. **Improve this file,** so that the next round makes a better change. Keep this as the last step.

## How to read the logs without fooling yourself

- Count a mistake from the **tool results and the person's messages**, not whole log entries: the searching session's own commands contain the words it looks for.
- A **person's own message** is an entry of type `user` with no `toolUseResult`, once the ones that start with a system reminder, a task notification or "Another Claude session" are left out.
- A **subagent's log** shows what it read. A report that says it checked something it never opened, or output saved to a file it never opened, is a gap in that report.
- Write the script that reads logs to a file with the Write tool and run the file. A shell command that names `.env` is stopped by the hook, and so is a pattern that spells it.

## Good rules vs. bad rules

- **Good:** specific, checkable, with the reason: "A new end-to-end test never uses `waitForTimeout`; wait for the reply to the save (flaky under load)."
- **Bad:** "Be careful with tests." If you can't tell whether the agent followed it, make it a check or a REVIEW.md pass instead.
- Prefer, in order: **a check or hook** (enforced) → **a REVIEW.md pass** (caught at review) → **an AGENTS.md line** (guidance). Keep AGENTS.md short; it is an index and a few hard rules, not a diary.

## Seen once

Format: **<change>, <short name>:** what happened (and what it cost). Fix if it comes back: <the rule, check or hook you'd add>.

- (none yet)
