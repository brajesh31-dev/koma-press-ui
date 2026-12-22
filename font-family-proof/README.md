# Font Family Proof

Edit a single-line specimen, choose a browser-native generic font family and font size, and measure its real rendered width and height. No external font downloads are used.

Labeled text, select and range; measured width, height and computed family available in text. Typeface and size update directly without animation.

Serve `index.html` with independent script, CSS and dedicated original WebP. Planned install: `npm i @brajesh31-dev/koma-font-family-proof` (not staged or published). Verify with `node verify.cjs` and local `npm pack ./font-family-proof`.

`validSpecimen(family,size)` constrains generic native families and font size. `mountFontFamily(root)` measures actual browser-rendered width/height and reports computed CSS family/size using ResizeObserver. Exposes copied metrics/destroy and `koma-font-family` events; no external font requests.
