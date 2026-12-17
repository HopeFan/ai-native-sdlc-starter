# Subagents, parallel sessions and agent teams: which one, and when

**Last checked:** 17 December 2026, against the sources at the bottom. The docs the check read go up to the week of 7 to 11 September 2026 and Claude Code release 2.1.333. Anything newer is not covered.

Anthropic keeps changing these features. Do not adopt all of them. Pick one approach, use it on real work, and read the current docs and release notes before you change it.

## The short answer

Start with one session. Add the next option only when you hit the problem it solves.

| Option | What it is | Use it when | Cost and limits |
|---|---|---|---|
| **One session** | You and one agent, one task at a time | You are starting out, or the work is sequential or touches the same files | The cheapest. Start here |
| **Subagent** | A helper inside your session, with its own context window and its own list of allowed tools. It returns a summary | A side job would fill your main chat with search results, logs or file contents, or the same job comes up again and again (a reviewer, a verifier, a researcher) | Lower. The helper's work is summarised back. It still counts toward your usage limits |
| **Parallel sessions in worktrees** | Several full sessions, each in its own checkout (worktree) on its own branch. They know nothing about each other, and you steer them | You have independent tasks that touch different files, and you can review each result properly | You review every stream. Two or three sessions is a sensible start. The limit is how many streams you can review well |
| **Agent team** | One lead session plus teammates that share a task list and message each other | Research and review from several angles, new modules owned by separate teammates, or debugging with competing theories | Higher. Each teammate is a separate session. Experimental, off by default, with known limits around resuming sessions and shutting down |
| **Cloud agents** (not included here) | Agents on a cloud computer that pick up issues | You already trust your checks and reviews and want work to run without your laptop | Last, and with care. Untrusted issue text and write access to your repository are a dangerous mix. See [`guide/PLAYBOOK.md`](PLAYBOOK.md) phase F |

People often call parallel sessions and agent teams a "swarm". The Claude Code docs use the terms above, so use those when you search.

## Other ways to run work

These are not extra levels. They are ways to run the options above. Each was checked against the official docs on 17 December 2026.

| Feature | What it does | Notes |
|---|---|---|
| **Background sessions** | A subagent that Claude starts from your main conversation runs in the background by default (since Claude Code 2.1.198). `/fork` copies the conversation into a new background session | You keep working while it runs. Turn it off with `CLAUDE_CODE_FORK_SUBAGENT=0` if you want Claude to wait |
| **Agent view** (`claude agents`) | One screen that lists all your background sessions | Use it when you have more than one running |
| **Cloud scheduled tasks** (`/schedule`, formerly called routines) | A cloud agent that starts on a schedule, a GitHub event or an API call | In research preview. See Cloud agents in the table above before you use it |
| **Remote Control** (`claude remote-control`) | Steer a session on your own machine from your phone or the web | The docs carry no preview label. They do not say it left preview |
| **Ultra code review** (`/code-review ultra`) | A multi-agent review that runs in the cloud. `/ultrareview` is an alias | In research preview. You start it yourself, and it uses credits after the free runs |
| **Mods** | A plugin that changes how Claude Code looks and behaves | Not sandboxed. Read the Mods section in `guide/SANDBOXING.md` before you install one |

`/ultraplan` was removed. Use plan mode instead.

## How to choose

1. **Use one session** until your rules file, test command and review steps work.
2. **Add a subagent** the first time you notice the same helper job twice. This repo ships two: `.claude/agents/reviewer.md` and `.claude/agents/ui-check.md`. Copy one to make your own.
3. **Add parallel sessions** when you have a second task that does not touch the first one's files. Use the plan from the Build stage to see where the work is independent. Tasks that share files stay in one session, one after another. [`guide/PLAYBOOK.md`](PLAYBOOK.md) phase E has the steps.
4. **Try an agent team** only for research and review, or when teammates need to challenge each other. For sequential work or edits to the same file, a single session or subagents work better.

### Two kinds of shared agent (teams, Level 3)

| | Shared agent definition | Shared cloud agent |
|---|---|---|
| What it is | A file in the repo, such as `.claude/agents/reviewer.md` | One agent running in the cloud for the whole team |
| Who runs it | Each developer, in their own coding agent, when they choose | A team event or a message starts each task |
| Who owns it | The whole team | One named person |
| Identity | Works as whoever runs it | Works under its own name |
| Examples | The reviewer subagent in this kit | An agent that takes requests in a chat tool, or reviews every pull request |

Start with shared definitions. A cloud agent needs an owner, its own access limits and a record of what it did. See [`guide/SANDBOXING.md`](SANDBOXING.md) before you run one.

More agents do not replace review. Whoever steers the sessions is still the one who reads the diffs, so add a stream only while your review keeps up.

## Keep your setup current

- Read the [Claude Code release notes](https://code.claude.com/docs/en/changelog) before you update, and again when something stops working.
- Check the [subagents](https://code.claude.com/docs/en/sub-agents), [worktrees](https://code.claude.com/docs/en/worktrees) and [agent teams](https://code.claude.com/docs/en/agent-teams) pages for changes. Agent teams are the most likely to change, because they are experimental.
- When something changes, change one thing at a time and run your checks before you trust it.
- If this page is more than a few months old, treat it as a starting point and check the sources.

## Sources (read 17 December 2026)

- Anthropic, "The AI-native SDLC playbook", 21 August 2026, the section on parallel sessions and subagents: https://claude.com/resources/articles/the-ai-native-sdlc-playbook
- Claude Code docs, "Create custom subagents": https://code.claude.com/docs/en/sub-agents
- Claude Code docs, agent view, scheduled tasks (routines), remote control, commands, changelog and "What's new": https://code.claude.com/docs/en/agent-view, https://code.claude.com/docs/en/routines, https://code.claude.com/docs/en/remote-control, https://code.claude.com/docs/en/commands, https://code.claude.com/docs/en/changelog and https://code.claude.com/docs/en/whats-new
- Claude Code docs, "Orchestrate teams of Claude Code sessions", including "Compare with subagents": https://code.claude.com/docs/en/agent-teams
- Claude Code docs, "Run parallel sessions with worktrees" (common workflows) and "Worktrees": https://code.claude.com/docs/en/common-workflows and https://code.claude.com/docs/en/worktrees
