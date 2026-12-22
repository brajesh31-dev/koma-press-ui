# Keyboard Focus Order Inspector

Start a bounded keyboard test and press Tab through real sample fields. See observed focus progression and detect a deliberately skipped middle control without recording typed text.

Explicit start/end, native controls, no focus trap; reports actual steps and missing controls as text. Recorded focus list updates in place; no nonessential motion.

Serve `index.html` with independent script, CSS and dedicated original WebP. Planned install: `npm i @brajesh31-dev/koma-keyboard-focus-order-inspector` (not staged or published). Verify with `node verify.cjs` and local `npm pack ./keyboard-focus-order-inspector`.

`auditSequence(observed,expected)` reports actual missing steps and exact order. `mountFocusInspector(root)` records only focus transitions caused by local Tab in the test area, exposes copied state/destroy and `koma-focus-inspector` events. It does not capture typed content, global shortcuts, or trap focus. Optional checkbox deliberately skips the middle control for demonstration.
