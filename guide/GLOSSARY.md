# Plain-words glossary

You do not need to know these words to start. Come back when one comes up.

| Word | What it means |
|---|---|
| **Coding agent** | An AI that can read your files, run commands and change code. Claude Code is one. |
| **Git** | A tool that saves the history of your project, so you can go back to any earlier version. |
| **Commit** | One saved step in that history, with a short message. |
| **Branch** | A separate line of work. You try a change on a branch, and the main line stays clean until you are happy with it. |
| **Diff** | The list of what changed. Reading the diff is how you check the agent's work. |
| **GitHub** | A website that stores your Git project online and lets people review changes. You can start without it. |
| **Pull request (PR)** | A request on GitHub to merge a branch into the main line, with a place to review it first. |
| **Hook** | A small script that runs on its own at a set moment, for example before each commit or when the agent finishes. It is a safety net. Level 1 does not need any. |
| **CI** | A computer in the cloud that runs your checks every time you push. It is the last safety net before a merge. Level 2. |
| **Subagent** | A helper the agent starts for one job, with its own memory and a short list of allowed tools. It reports back. |
| **Worktree** | A second copy of your project folder on its own branch, so two agents can work at the same time without clashing. |
| **Rules file** | [`AGENTS.md`](../AGENTS.md). The agent reads it at the start of every session. |
| **Spec** | A written description of what the product does today. |
| **Intent** | A short note on what you want to change and why, before any design or code. |
| **Harness** | Everything around the agent that keeps its work on track: rules, checks, hooks, review. |
