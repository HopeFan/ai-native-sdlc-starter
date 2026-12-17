<!-- This file is yours. It describes your project as it stands today. -->

# Spec: <Product name>

This file is the short version of the spec: the problem, what the product is, the terms and quality rules every area shares, and an index of the [area files](#area-files) in `docs/specs/`, which hold the detail. Together they describe the product **as it is today**. A change edits the files it affects on its own branch, so once it merges, the spec describes the product with that change in it. Each change's own intent and plan are in `docs/changes/<branch name>/`.

If your project has screens or visible output, add `docs/specs/visual-design.md` when you choose a style. The stack is in `docs/TECH_STACK.md`.

## Problem

<Who has what problem today, in plain words. No solution yet.>

## What <Product> is

<What it is now, in one paragraph. Grow this paragraph as features merge. Describe what exists, or what the current change will build. Never describe plans for later changes.>

**Who uses it:** <the people, how they get in, what data they work on.>

## Terms

| Term | Meaning |
|---|---|
| <Term> | <One definition used everywhere in the spec and the code> |

## Quality

Rules every area shares. Give each an id so tests, plans and reviews can point to it.

- **Q1.** <For example: no secret or personal data in logs.>
- **Q2.** <For example: every error says what went wrong and what to do next.>
- **Q3.** <For example: the test command passes before any change is called done.>

## Area files

| Area | File | What it covers |
|---|---|---|
| Architecture | [architecture.md](specs/architecture.md) | File tree, layers, how parts talk |
| Testing | [testing.md](specs/testing.md) | Every test, what it proves |

Add one row per area as it appears. A new area gets its own file and a line here.

Requirement ids (such as `T5`) are permanent: a new requirement takes the next free id, and an id in use never changes or moves.
