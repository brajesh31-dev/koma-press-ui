# Receipt Currency

Preview how one fixed sample amount prints across combinations of locale and currency label. The receipt reprints on actual selection changes.

- The sample is 12,345,678 exact cents (123456.78). There is no exchange rate, network request, or conversion. All labels show exactly two decimal places for this demo, even where a currency normally uses zero.
- The named locale and currency selectors are native controls. Reset restores their initial choices. The formatted output preserves grouping, decimals, spaces, and bidirectional marks from `Intl.NumberFormat`.
- Read `element.formatted` or import `formatReceipt(locale, currency)`. User select changes emit `koma-receipt-format` with `{locale, currency, cents, formatted}`.
- Copy sends the exact displayed string to the clipboard on supported secure origins. If access fails, the component selects the value when possible and gives truthful manual-copy instructions. Reduced motion disables the reprint motion.

Serve the directory over HTTP and open its demo. `npm pack ./receipt-currency` from the repo root creates a local archive; registry publication is not implied.
