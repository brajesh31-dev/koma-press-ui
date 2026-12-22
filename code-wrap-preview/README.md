# Code Wrap Preview

Paste or type code-like text and toggle preformatted wrapping. Change the actual column width and measure real horizontal overflow; the text is never executed.

Labeled native text, wrap checkbox and width slider, measured horizontal overflow and preserved literal text. Text reflows directly without nonessential motion.

Serve `index.html` with independent script, CSS and dedicated original WebP. Planned install: `npm i @brajesh31-dev/koma-code-wrap-preview` (not staged or published). Verify with `node verify.cjs` and local `npm pack ./code-wrap-preview`.

`validWidth` checks the requested bounded width. `mountCodeWrap(root)` applies actual pre/pre-wrap CSS, displays literal text and measures true client/scroll widths and height, exposing copied metrics/destroy and `koma-code-wrap` events. No text is executed.
