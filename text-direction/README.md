# Text Direction

A native radio selector for authoring a bilingual preview. Left to right and Right to left set the paragraph’s actual HTML `dir`; Auto uses the browser’s first-strong-character resolution independently for each paragraph. Start alignment and the leading red registration rule follow the resolved direction. The selected value is available through native FormData. Reset returns to the authored default.

Serve `index.html` over HTTP. Import the module and `/style.css` to use it elsewhere; start from the demo’s `<koma-text-direction>` markup with `[data-direction-form]`, a native `direction` radio group, and marked `[data-direction-sample]` elements. The visible status marker is optional. Use the `direction` getter or `setDirection('ltr'|'rtl'|'auto')` for a silent programmatic change. User changes and reset emit `koma-direction`, with `{direction,previous}`, only when the direction changes. Nothing is sent or persisted.

The planned npm name is `@brajesh31-dev/koma-text-direction` and is not published. Run `npm test` for complete source and offline package validation; use `PLAYWRIGHT_MODULE` or `--browser` with an installed browser for rendering and controls. The `--functional-only` option deliberately skips artwork and package gates and is not sufficient for a release.
