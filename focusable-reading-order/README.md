# Focusable Reading Order

Reverse the visible layout without moving the underlying controls, compare actual visual and DOM order, then synchronize DOM order to repair the keyboard sequence.

Named sample controls, actual visual and DOM order readouts, keyboard focus feedback, nontrapping Tab. Actual CSS order and DOM order change directly; no visual-only transition.

Serve `index.html` with independent script, CSS and dedicated original WebP assets. Planned install: `npm i @brajesh31-dev/koma-focusable-reading-order` (not staged or published). Verify with `node verify.cjs` and local `npm pack ./focusable-reading-order`.

`visualSequence(rectangles)` uses actual measured positions to derive the visible order. `mountReadingOrder(root)` compares CSS visual order against DOM focus order, reverses using CSS, repairs by moving the same actual DOM buttons and records observed scoped Tab focus steps without trapping navigation. Exposes state/destroy and `koma-reading-order` events. This is an accessibility repair control, not a generic item reorder or static skipped-field inspector.
