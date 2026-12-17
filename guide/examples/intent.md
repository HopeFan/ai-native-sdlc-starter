# Intent: duplicate order check

*An invented example, to show the shape. Yours will be about your own project.*

## Problem

Every Monday I export last week's orders as a CSV file and send a summary to my manager. Some weeks the same order appears twice, so the total is wrong. I only notice when someone asks why the number looks high.

## Proposed outcome

A command that reads the CSV, finds orders that appear more than once, and prints them. If there are none, it says so. The summary script refuses to run while duplicates exist.

## Constraints

- Runs on my laptop with Python. No new services.
- The CSV format does not change. Columns include `order_id`, `customer`, `amount`, `date`.
- Takes under 10 seconds for 100,000 rows.

## Not in this change

- Fixing the duplicates automatically.
- Checking any other kind of data problem.
- Changing the weekly summary itself.

## Success criteria

1. A CSV with no repeated `order_id` passes, and the command says "No duplicates".
2. A CSV with a repeated `order_id` fails, and the command lists each repeated id and how many times it appears.
3. The summary script stops with a clear message when the check fails.
4. A CSV with a missing `order_id` column gives a clear error, not a crash.
