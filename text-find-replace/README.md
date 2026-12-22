# Text Find/Replace

Search an editable proof for literal matches. Choose case sensitivity or whole words, step through matches, replace one or all, and undo the last replacement.

Native labels and controls, match count, actual text selection, undo and live status. Selection highlights actual match; no decorative motion.

Serve `index.html` with independent script, CSS and dedicated original WebP. Planned install: `npm i @brajesh31-dev/koma-text-find-replace` (not staged or published). Verify with `node verify.cjs` and local `npm pack ./text-find-replace`.

`findMatches(text,query,options)` returns literal nonoverlapping UTF-16 ranges, with optional Unicode-aware whole-word boundaries and case matching. `replaceMatches(text,matches,replacement)` inserts literal replacement text, rejects invalid ranges and enforces the proof limit. `mountFindReplace(root)` exposes match state/destroy and `koma-find-replace` events without draft contents. One-level replacement undo resets on manual edit.
