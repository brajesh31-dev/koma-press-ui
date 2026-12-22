# Print Time Estimate

Serve this package directory over HTTP and open `index.html`. Enter positive whole numbers for pages per copy and copies, followed by a positive press rate in pages per minute. The estimate is pages × copies ÷ press rate. Reset restores the demo values and clears the estimate.

`estimateMinutes(pages, copies, rate)` accepts safe integer page and copy counts and a decimal rate string. It returns exact minutes as a string, using a reduced fraction for a nonterminating decimal. Invalid arguments return `null`.

The demo mounts automatically from `[data-print-estimate]`. The module also exports `mountPrintEstimate(form)` for manual mounting. Run `npm test` for formula, validation, and reset checks.

The result assumes uninterrupted printing at the entered rate; it is not a quote or a production forecast. All calculation runs locally. No signup, booking, or purchase is made. The planned package name `@brajesh31-dev/koma-print-time-estimate` is not published; use `npm pack ./print-time-estimate` for a local archive.

The browser verification additionally tests keyboard and touch at desktop and narrow widths. Run `npm test` with `PLAYWRIGHT_MODULE` pointed to an installed Playwright module (and `CHROMIUM_DIR` if using a local Chromium executable) to include the end-to-end checks.

The exported estimator accepts positive decimal or scientific-notation rates of at most 128 characters, with an exponent magnitude no greater than 512. A bounded single-pass parser rejects malformed or excessive input before performing exact integer arithmetic. Valid supported rates still produce exact decimals or reduced fractions.
