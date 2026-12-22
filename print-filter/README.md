# Print Filter

Multi-select filter chips for a small archive, gallery, or catalog. The pressed stamp reflects a real filter; the result list, count, and empty message update together.

Use a static server to open `index.html`. For the local npm package, run `npm pack ./print-filter` and install the tarball. The planned name `@brajesh31-dev/koma-print-filter` is not published.

Import the component module and `/style.css`. Inside `<koma-print-filter>`, give native toggle buttons a `data-filter="group:value"` token and records a whitespace-delimited `data-print` token list. Tokens are lowercase, hyphen-friendly, and unique per control. Group related buttons in labeled fieldsets. The optional clear button uses `data-filter-clear`; optional result count and empty region use `data-filter-count` and `data-filter-empty`. If starting with preselected filters, add `aria-pressed="true"` to those buttons. All records remain readable when JavaScript is absent.

- OR within one group; AND between different groups. No selection shows all records.
- `filters` returns a copy of selected tokens in control order; `count` gives the visible record count.
- `setFilters(tags)` applies valid tokens silently and returns false for unknown tokens.
- `koma-filter` bubbles on a genuine user change with `{filters,count}`; it never fires for a no-op.
- The original records stay in document order. Hidden records are removed from focus and assistive technology; focus returns to a filter control when a focused record disappears during a programmatic change.
- No runtime dependencies, requests, or storage. Reduced motion removes stamp transitions.
