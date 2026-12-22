# Hyphenation Proof

Change the native CSS hyphenation mode, proof language and column width. Inspect actual computed mode, rendered column width, wrapped line count and overflow; automatic breaks depend on browser dictionaries.

Native text input, labeled language/mode and width controls, real CSS support and measured layout feedback. Text reflows directly, without animation.

Serve `index.html` with independent script, CSS and dedicated original WebP. Planned install: `npm i @brajesh31-dev/koma-hyphenation-proof` (not staged or published). Verify with `node verify.cjs` and local `npm pack ./hyphenation-proof`.

`validOptions(mode,lang,width)` validates native mode, language and requested width. `mountHyphenation(root)` applies actual CSS hyphens, lang and column width, reports computed mode, measured width, line count, horizontal overflow and CSS support, and emits `koma-hyphenation`. It does not claim dictionary availability from CSS support; manual soft-hyphen wrapping is verified against none.
