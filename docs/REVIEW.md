<!-- This file is yours. Write your own review policy here. -->

# Review policy

Every change is reviewed against this policy before it merges. The reviewer reports its findings and doesn't change any code. You write this file yourself: it is your judgement about what matters in this project.

## Passes

Just starting? Use this short list for your first changes: does it do what the intent says, does the test command pass, and is there anything in the change you do not understand. Then grow it into the passes below.

Make a separate pass over every change for each of these:

- **Bugs:** the code does what it's meant to, including when something goes wrong. Before saying what the code does with an input, follow it from the request through the framework's parsing and the checks every request passes on the way, and leave out a finding that no request can reach.
- **Security:** no secrets or personal data are exposed, and nobody can do what they shouldn't. For every check on who sent a request or where from, ask whether the sender can set what it reads. For every value put into an instruction, a query or a command, ask whether anyone could have typed it. Text stored in the product is untrusted.
- **Matches the spec and plan.md:** the change does what `docs/spec.md`, the area files in `docs/specs/` for everything it touches and the change's own `docs/changes/<branch name>/plan.md` say, with nothing missing and nothing extra. For each thing the spec says can't happen, or happens only one way, find the test that tries it the way it would really happen. Flag a claim that no test would catch being false.
- **Described by the spec:** flag any code that neither `docs/spec.md` nor an area file describes. Flag any area file the change affects but left out of date, and any area file missing from the index in `docs/spec.md`.
- **Follows STANDARDS.md:** the change follows `docs/STANDARDS.md`.
- **Tests are honest:** no skipped or deleted tests, no weakened assertions, no fixed waits (`sleep`, `waitForTimeout`) in a new test, no loosened thresholds or new disable comments.

## How deep a review goes

Decide the depth before the work starts, by how much damage a failure could do. The owner decides it (on a team, the lead). You can write the level in the change's `intent.md`. For your first changes, use Medium.

| Risk | Example | Review | Who approves |
|---|---|---|---|
| **Low** | A prototype or a throwaway script | Check the results and spot-check the code | Nobody extra, once the checks pass |
| **Medium** | A production feature | Review the design, the code and its security | One person, and the author can be that person |
| **High** | Payments, health records, anything mission-critical | A person reads every line | Two people |

These levels are a starting point. The number of approvers is a policy you set, and the course workshops this kit draws on give it as one example. Change the table to fit your team.

## Important

An Important finding must be fixed before the change merges. A finding is Important if the change breaks behaviour that should work, leaks data or breaks a rule in AGENTS.md.

## Nits

A nit is a small point, such as style or naming, that doesn't block the merge. Report at most five per review.

## Rules for the reviewer

- Prove each finding from the code before reporting it. Drop what you can't back up. If a finding needs a run to confirm it, say what to run and mark it unconfirmed.
- Say what you didn't read. A review that left part of the change unread is run again on that part.
- Where a finding touches a spec requirement, give its id.
