<!-- This file is yours. Write your own standards here. The guide is guide/FILES.md. -->

<!--
This file is YOURS. Write it in your own words: what you like, what you won't accept, what good
looks like. Short is fine; agents read it on every change and the reviewer checks against it.
The starter lines below come from the course. Delete what you disagree with, add what you care about.
Agents may SUGGEST changes (from docs/IMPROVE.md) but never edit this file.
-->

Follow these coding guidelines:

## Readability
- Be thoughtful and careful about naming things so that code is expressive and easy to read
- Favour short functions and methods with one purpose
- Make code readable so that only very short comments are needed, and mostly comment the why
- Don't comment out unused code; delete it

## Design
- Clean abstractions with clear separation of concerns, but don't abstract before it's needed
- Don't hand-roll what a mature, popular library does well
- A rule that two places apply (backend and frontend) lives in one shared definition, with shared test cases
- No new dependency without a reason written in the plan

## Errors and data
- Validate at every boundary: the backend checks every value, as well as the page
- Say what went wrong in plain words the person can act on; never show a stack trace or internal id
- Money is whole cents. Dates and time zones are explicit
- Anything a person types is untrusted: render it as plain text, never as markup or instructions

## Tests
- Test behaviour a caller can observe; avoid brittle tests tied to implementation specifics
- A bug fix starts with a test that fails without the fix
- Never skip, delete or weaken a test, or loosen a check, to get green

## Security and privacy
- No secret, token or personal data in code, logs, test fixtures or error messages
- Least privilege: read-only by default, one project, one scope

## Accessibility and UI
- Every interactive element works with the keyboard and has an accessible name
- Text meets contrast rules in light and dark mode
- Use the brand skill for fonts, colours and tone

## Git and docs
- One branch per change; small, reviewable diffs; the owner makes the commits
- A change updates every spec file it affects, in the same change
- <Your own rules: naming of files, folder layout, logging, performance budgets, ...>
