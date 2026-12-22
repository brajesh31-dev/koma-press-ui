# Indentation Proof

Edit a paragraph and change its actual CSS first-line indent, from a hanging indent to a positive inset. Inspect the computed indent and measured first glyph offset.

Labeled text editor and native slider, actual computed and measured offsets. Indentation updates directly without animation.

Serve `index.html` with independent script, CSS and dedicated original WebP. Planned install: `npm i @brajesh31-dev/koma-indentation-proof` (not staged or published). Verify with `node verify.cjs` and local `npm pack ./indentation-proof`.

`indentValue(n)` validates the four-pixel step. `mountIndentation(root)` sets actual CSS text-indent and measures the first non-whitespace glyph against the paragraph bounds using Range, exposing copied measurements/destroy and `koma-indentation` events.
