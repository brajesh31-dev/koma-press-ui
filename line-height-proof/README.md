# Line Height Proof

Edit a multiline proof and change its actual line-height ratio. Observe the computed pixel line height and the real rendered block height, including wrapping.

Native labeled textarea and range slider, actual computed and measured height in text. Text line height updates directly without animation.

Serve `index.html` with independent script, CSS and dedicated original WebP. Planned install: `npm i @brajesh31-dev/koma-line-height-proof` (not staged or published). Verify with `node verify.cjs` and local `npm pack ./line-height-proof`.

`leadingValue(n)` validates the bounded ratio. `mountLineHeight(root)` reads the actual computed pixel line height and rendered block rectangle (including wrapping) and updates on ResizeObserver; exposes copied measures/destroy and `koma-line-height` events.
