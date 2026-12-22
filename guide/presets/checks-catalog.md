# Checks catalogue (reuse in every product)

Pick the rows for your stack and put them in [`checks.config.json`](../../checks.config.json) (and the pre-commit hook in [`lefthook.yml`](../../lefthook.yml)). The quality bar is the same whatever the stack. **Fix the code, never the rule**: no disable comments, ignores, exclusions or loosened thresholds. If a rule doesn't suit, ask the owner first.

| Concern | JS/TS | Python | Runs in |
|---|---|---|---|
| Format | `prettier --check .` (fix: `npm run format`) | `ruff format --check` | quick |
| Lint | ESLint with `--max-warnings=0`: recommended TypeScript, React Hooks, jsx-a11y rules | `ruff check` | quick |
| Complexity | ESLint `complexity` rule, max **15** per function | ruff `C901`, max **15** | quick |
| Types | `tsc --noEmit` | `ty check` (or mypy/pyright) | quick |
| Secrets | `gitleaks` over the repo. Only the working-folder scan skips the git-ignored `.env` | same | quick, pre-commit, CI |
| Unit tests + coverage | Vitest/Jest, coverage floor **80%** | pytest + coverage, floor **80%** | quick |
| End-to-end | Playwright | Playwright | **full only** (slow) |
| Speed tests | each unit test under **1 second** (CI is slower than your laptop) | same | quick |
| Dependency audit | `npm audit --omit=dev` | `uv pip audit` / `pip-audit` | CI, optional |

Order for `check:quick`: format, lint, complexity, types, secrets, unit tests. `check` adds end-to-end.

## Prompt to build them (use at the harness phase)

```
Add npm run check, which runs all of these and fails if any of them fails:
- <formatter and linter for the frontend, using the recommended TypeScript, React Hooks and accessibility rules>
- <formatter and linter for the backend>
- A maximum cyclomatic complexity of 15 per function
- <type checkers for each language>
- gitleaks across the repo. The scan of the working folder may skip the git-ignored .env, but scans of commits must not, so a .env committed by mistake fails
- npm test, with unit test coverage of at least 80%
Add npm run check:quick, which runs the same checks without the end-to-end tests. Add npm run format to fix the formatting. Fix what the checks find, without weakening any rule. If a rule doesn't suit this project, ask me first. Add npm run check to AGENTS.md, run it and show me the output.
```

## Hooks to build (use right after)

```
Add three hooks:
- A lefthook pre-commit hook that formats the staged files, then runs lint, types and gitleaks. Skip the tests, so that it stays quick.
- A hook for this coding agent that runs npm run check:quick when you finish a turn and sends any failure back to you to fix. It should block once and then let you stop, so it can't loop forever.
- A hook for this coding agent that blocks any edit to .env.
Test each one and tell me how you tested it. If this coding agent doesn't support one of these hooks, tell me.
```

## Security drill: make it fail (do once per product)

```
git checkout -b make-it-fail
# add:  // const apiKey = "<32 random letters and digits you make up>";   to any source file
git add . && git commit -m "Fake key"                       # pre-commit hook must stop it
git commit --no-verify -m "Fake key" && git push <remote> make-it-fail   # CI must fail at the secret scan
git checkout <your-branch> && git branch -D make-it-fail && git push <remote> --delete make-it-fail
```

The secret scan keeps failing until the fake key is out of your files and out of the git history, so delete the branch as shown. Check your scanner's docs for exactly what it scans.
