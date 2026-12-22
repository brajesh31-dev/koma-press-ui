# Paper Measure

Calculate actual linear unit conversion, 1 inch = 25.4 mm, 1 point = 1/72 inch. A nonnegative value up to 1000 mm is accepted. Reverse swaps source/target units using the unrounded conversion result; invalid values clear the named physical-length FormData. The rule strip reflects the actual physical length. `convertLength(value,from,to)` returns physical mm and converted value or null. `mountPaperMeasure(root)` exposes state/destroy and emits `koma-paper-measure`.

Serve `index.html` with the independent module, stylesheet and original WebP. Planned install: `npm i @brajesh31-dev/koma-paper-measure` (not staged or published). Verify with `node verify.cjs` (Playwright/Chromium) and local `npm pack ./paper-measure`.
