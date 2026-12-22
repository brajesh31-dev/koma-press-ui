# Gallery Density

Native spacing controls for a proof card list. Comfortable gives more space around and between cards; Compact genuinely reduces card padding, gaps and thumbnail height. Both modes preserve a one-column reading order and the same type size. Reset returns to the browser's default radio choice and leaves other form controls free to reset normally. The choice lives only on the current page.

To reuse the control, put a form with `data-density-controls` inside a `data-gallery-density` wrapper. Give it an `aria-controls` pointing to the card list's unique ID, and provide a native radio group named `density` with `comfortable` and `compact` values. The list's `data-density` attribute follows the value. The browser preserves native keyboard/touch selection and exact FormData.

## Verification

The original `last-train.webp` (768 × 512) depicts an empty elevated platform at night. The source-only verifier checks real layout, keyboard/touch inputs, reset and reduced motion at 930, 390 and 320 px, but is not a release gate:

```sh
node verify.cjs --source-only
```

Run `npm test` for source and offline package verification and `node verify.cjs --browser` for full browser verification. Set `PLAYWRIGHT_MODULE` or `CHROMIUM_DIR` for local test runners. Planned package `@brajesh31-dev/koma-gallery-density`; not staged or published.
