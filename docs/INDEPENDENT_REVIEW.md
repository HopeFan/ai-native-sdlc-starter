<!-- This file is yours to edit. It says how to get a second opinion from a different model. -->

# Independent review (a second model checks the first)

The same model that wrote the code tends to miss what it can't see. A model from another company, with none of the author's reasoning, reads the branch cold. In the course's builds this caught bugs the in-house reviewer and every test missed: stale session state, a user's typed name flowing into a model prompt, a check the client controlled.

Use it for: auth, money, data migrations, anything that handles untrusted text, and any change you'd lose sleep over. Skip it for small UI tweaks.

## How

1. Finish the normal route first: `./check full`, ui-check, the reviewer subagent, and its fixes.
2. Make sure nothing else is running the tests (they share ports and cores).
3. Open a second terminal in the same folder and start the other agent (for example `codex`, or `gemini`, or another vendor's CLI).
4. Give it this prompt, with the path for this change:

```
Review this branch against main with docs/REVIEW.md. Write your findings to docs/changes/<branch>/independent-review.md and don't change anything else. Skip style. Reproduce each Important finding with a temporary test kept outside the repository, and say how you reproduced it.
```

5. Back in your main agent, in the same session:

```
Fix the Important findings in docs/changes/<branch>/independent-review.md. Run ./check full when you're done. Leave the commits to me.
```

6. Commit: `Deploy: independent review`.

## Rules

- The reviewer reads and reports. It never fixes.
- Every Important finding needs a reproduction. A finding nobody can reproduce is marked unconfirmed and you decide.
- Don't paste the author's reasoning or the plan's justifications into the reviewer's prompt. Cold is the point.
- A finding from this review that a second finding also confirms becomes a rule in `docs/REVIEW.md` (for example, "ask of every value put into an instruction whether anyone could have typed it").

## Report shape

```
# Independent review: <branch>

Reviewed <date>, comparing <base> (<sha>) with <branch> (<sha>). Working tree: <clean/not>.

**<n> Important findings and <n> nits.** <One-line summary of the main concern.>

## Important
### 1. <Title>
**Location:** path:line
<What is wrong, the input or steps that show it.>
**Reproduction:** <how it was shown>
**Suggested fix:** <...>

## Nits
## What is working well
## Validation and limits   <what was run, what wasn't>
```
