# Draft History

A working text draft and an explicit, timestamped proof stack. Save text before revising it, restore any former version, and undo the latest restore before typing again. No autosave, browser storage, network or secret logging. A reload clears the user's draft and snapshots.

```html
<link rel="stylesheet" href="./draft-history.css">
<script type="module" src="./draft-history.js"></script>
<koma-draft-history></koma-draft-history>
```

- `draft` reads or replaces the current editor text, normalizing line endings to LF like a native textarea.
- `save(label?)` stores an exact snapshot with a label, id, and ISO timestamp. It returns a copy or `null` if the text is blank, exceeds 4,000 UTF-16 code units, matches the most recent snapshot, or the 12-entry stack is full.
- `snapshots` returns copies. `restore(id)` replaces the draft, saving the former value for one undo; `undo()` returns that value. Editing after a restore clears that undo state.
- UI actions emit bubbling `koma-draft-history` events with `{action,id,count}`; events do not contain draft text. Programmatic methods are silent.
- Keyboard, touch and reduced-motion behavior are built in. Original artwork: `editing-desk.webp`.
- Planned scope: `@brajesh31-dev/koma-draft-history`. Not staged or published. Use `npm pack` locally to try the package.
