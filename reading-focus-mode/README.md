# Reading Focus Mode

Switch between a normal annotated proof view and a text-focused reading layout. The same article remains in place, and the current paragraph and text selection are preserved.

Native pressed mode toggle, original text remains accessible, exact reading position preserved. Layout changes directly without scroll animation.

Serve `index.html` with independent script, CSS and dedicated original WebP. Planned install: `npm i @brajesh31-dev/koma-reading-focus-mode` (not staged or published). Verify with `node verify.cjs` and local `npm pack ./reading-focus-mode`.

`chooseReadingAnchor(paragraphs,top)` identifies the visible paragraph from measured bounds. `mountReadingFocus(root)` toggles actual layout, hides margin notes, restores paragraph offset and article selection, exposes state/destroy and `koma-reading-focus` events. No animation or text replacement.
