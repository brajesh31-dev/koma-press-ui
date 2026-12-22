# Letter Spacing Proof

Edit a single-line proof and adjust the actual CSS letter spacing. Compare its measured rendered width against the same text at zero spacing.

Labeled editable text and native slider, real pixel measurements in readable text. Text spacing changes directly, avoiding nonessential motion.

Serve `index.html` with independent script, CSS and dedicated original WebP. Planned install: `npm i @brajesh31-dev/koma-letter-spacing-proof` (not staged or published). Verify with `node verify.cjs` and local `npm pack ./letter-spacing-proof`.

`trackingValue(n)` validates the bounded half-pixel spacing. `mountLetterSpacing(root)` measures actual CSS text width and zero-spacing reference with getBoundingClientRect and ResizeObserver; copied measurements and `koma-letter-spacing` events contain spacing, width, baseline and delta.
