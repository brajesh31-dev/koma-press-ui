# Shortcut Recorder

Record a real modifier-plus-letter chord locally. Reject conflicting or common reserved shortcuts, apply a valid chord, then trigger a test action only in the focused test area.

Native controls, focusable capture and test regions, Escape/Tab cancel without trapping or global binding. Recorder state updates immediately; no decorative motion.

Serve `index.html` with independent script, CSS and dedicated original WebP. Planned install: `npm i @brajesh31-dev/koma-shortcut-recorder` (not staged or published). Verify with `node verify.cjs` and local `npm pack ./shortcut-recorder`.

`normalizeChord(event)` canonicalizes a modifier-plus-letter key; `chordConflict` checks documented local demo bindings and common browser shortcuts. `mountShortcutRecorder(root)` listens only within capture/test areas, validates before apply, triggers a real local action counter, and never registers system-wide shortcuts. Exposes copied state/destroy and `koma-shortcut-recorder` events.
