# Spec (excerpt): duplicate order check

*An invented example. A real spec describes the whole product. This shows one area, written as it will be once the change is done.*

## What the product does today

- `summary.py` reads the weekly orders CSV and prints total sales, order count and top customers.
- `check_duplicates.py` reads the same CSV and reports any `order_id` that appears more than once.

## Terms

- **Order:** one row in the CSV. Its identity is `order_id`.
- **Duplicate:** two or more rows with the same `order_id`.

## Rules

- **D1.** `check_duplicates.py` exits with code 0 and prints "No duplicates" when every `order_id` is unique.
- **D2.** It exits with code 1 and prints each repeated `order_id` with its count when any are repeated.
- **D3.** It exits with code 2 and prints a clear error when the `order_id` column is missing.
- **D4.** `summary.py` runs the check first and stops with the check's message if it fails.

## Where the tests are

| Rule | Test |
|---|---|
| D1 | `tests/test_duplicates.py::test_unique_passes` |
| D2 | `tests/test_duplicates.py::test_repeats_fail` |
| D3 | `tests/test_duplicates.py::test_missing_column` |
| D4 | `tests/test_summary.py::test_stops_on_duplicates` |
