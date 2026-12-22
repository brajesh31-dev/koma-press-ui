# Budget Breakdown

Edit a nonnegative budget and up to eight named expense rows, each 0–1,000,000 currency units with up to two decimal places. All calculations use integer cents, exact spent/remaining and over-budget status from current rows. Add/remove rows, reset sample and view actual FormData. No financial advice, account data or persistence. `parseAmount(value)` parses cents; `budgetTotals(budget,items)` computes exact sum and remaining or null if invalid. `mountBudgetBreakdown(root)` exposes state/destroy and emits `koma-budget-breakdown`.

Serve `index.html` with independent module, stylesheet and original WebP. Planned install: `npm i @brajesh31-dev/koma-budget-breakdown` (not staged or published). Verify with `node verify.cjs` and local `npm pack ./budget-breakdown`.
