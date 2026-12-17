# Commands, and when to use them

Short lists of the terminal and agent commands you will use, with the moment to use each.

Agent commands change between Claude Code versions. If one does not work, check the [commands page](https://code.claude.com/docs/en/commands) and the [release notes](https://code.claude.com/docs/en/changelog). Last checked 17 December 2026.

## Git, in the terminal

| Command | Use it to |
|---|---|
| `git checkout -b <name>` | Start a branch for a new change |
| `git status` | See what changed |
| `git diff` | Read the agent's changes. This is how you check its work |
| `git add . && git commit -m "Build: plan.md"` | Save one stage. You make the commit, not the agent |
| `git log --oneline` | See the history. With stage names, it is your audit trail |
| `git merge main` | Bring the latest main into your branch before you merge |
| `git worktree add ../<project>-<name> -b <name>` | Make a second copy of the project on its own branch, for a parallel session |
| `git worktree remove ../<project>-<name>` | Clean up when the branch is merged |

## Naming your branch

The branch name matters. It is also the name of the change folder, and the agent uses it to find the right files.

- **Branch name = folder name = short kebab-case**, for example `dark-mode` or `quote-to-invoice`. The folder is `docs/changes/dark-mode/`.
- **Name it for the change, not the person or the date.** `hosting` or `one-click-capture` is easy to read in a year. `fix-stuff` or `erfan-branch` is not.
- **One change per branch.** If a second idea comes up mid-change, give it its own branch and folder (or a worktree), so each can be reviewed, merged or thrown away alone.
- **No spaces or capitals**, so the name works as a folder, a git branch and a worktree path.
- **Commit messages carry the stage**, for example `Plan: intent.md agreed`, `Design: the spec`, `Build: plan.md`, `Test: checks pass`. The branch name says what the change is, and the commit messages say how far it has got.

The `new-change` skill asks for the short name and sets all of this up in one go. Job Tracker's branches are named this way: `hosting`, `multi-user-accounts`, `one-click-capture`, `web-store-button`.

## Inside the agent session

| Command | Use it when |
|---|---|
| `/clear` | You start a new task. It keeps project memory and empties the conversation |
| `/compact` | The conversation is long but you want to keep going |
| `/context` | You want to see what is filling the window |
| `/usage` (also `/cost`) | You want to see what the session has used |
| `/plan` | Before a large change, so the agent writes a plan first |
| `/model` | You want a different model or reasoning level |
| `/resume` | You want to return to an earlier conversation |
| `/rewind` | Something went wrong and you want to roll back to a checkpoint |
| `/goal <condition>` | You want the agent to keep working until something is true, for example `/goal all tests in test/auth pass and the lint step is clean`. A model checks the condition after each turn, and that check is billed on top of your normal use. `/goal clear` stops it. Write a condition you can check, and still read the result |
| `/doctor` | Something is not working. It checks your installation, settings, extensions and rules file and suggests fixes |
| `/agents` | You want a reminder on how to create or manage subagents. In current versions it prints a reminder and you ask Claude to do the work. Older versions opened a menu |

If a hook, plugin or mod breaks your session, start with `claude --safe-mode`. It starts with your customizations switched off, so you can tell whether the problem is in your setup or in the project.

## When to start a new session

Start fresh with `/clear` (or `/exit` and open the agent again) at these moments:

| Moment | Why |
|---|---|
| Before Build, after the plan is committed | The plan carries the decisions. The build then follows the plan, not the chat |
| Before a review | The reviewer must not share the author's blind spots |
| Before each new change | Context from the last change misleads the next one |
| Before resolving a merge conflict | A clean head for a mechanical, high-stakes job |
| Before debugging a root cause | You should not carry earlier guesses |
| After creating subagents, in the setup I tested | They loaded at session start. Newer versions may not need this, so check the docs |
| When `/context` shows the window is mostly full, or the agent repeats itself | `/compact` to keep going, `/clear` to start over |

Do not clear when you hit a usage limit mid-build. Wait for the reset and carry on in the same session.

## Subagents, parallel sessions, teams and swarms

[`guide/WHEN-TO-USE-WHAT.md`](WHEN-TO-USE-WHAT.md) explains each option and when to choose it. Short version:

- **Subagent:** a helper inside your session for one job. Add a file in `.claude/agents/`, or ask Claude to create one.
- **Parallel sessions:** one worktree per task. `claude --worktree <name>` starts one, but it names the branch `worktree-<name>` and puts the folder under `.claude/worktrees/`. To keep branch name = folder name, use `git worktree add` as shown above.
- **Agent team (often called a swarm):** one lead and teammates who message each other. Experimental and off by default. Check the docs before you turn it on.

## Costs and trade-offs

- More agents mean more cost and more to review. A subagent summarises its work back to you, so it costs less than a team, where every teammate is a separate session.
- Unexpectedly high spend usually comes from long sessions that were never cleared, or from leaving the most expensive model as the default. Clear between unrelated tasks, and check `/usage` and `/context`. (Claude Code docs, "Manage costs effectively".)
- The limit is how much you can review. Add a parallel session only while you can still read every diff properly.
- Prompts can be long. Shorter rules files and spec indexes cost less on every session.

## Keep one approach

Anthropic keeps changing these tools. Pick one way of working, use it on real work, and read the docs and release notes before you change it.
