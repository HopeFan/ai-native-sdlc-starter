# Plan: duplicate order check

*An invented example.*

## Files that change

- New: `check_duplicates.py`
- Change: `summary.py` (run the check first)
- New: `tests/test_duplicates.py`
- Change: `tests/test_summary.py`
- Change: [`docs/spec.md`](../../docs/spec.md) (already updated in the Design step)

## Order of work

1. Write the tests for rules D1 to D3 first. They fail.
2. Write `check_duplicates.py` until they pass.
3. Write the test for rule D4. It fails.
4. Change `summary.py` until it passes.
5. Run the full check command.

## Risks

- A large CSV could be slow. Read it with one pass and a counter, not a nested loop.
- The summary script is used by my manager's scheduled job. A bad change here stops the Monday email, so test it on a copy first.

## Proof

- Unit tests for D1 to D4.
- Run the command on last week's real CSV and confirm the duplicate I know about is reported.
