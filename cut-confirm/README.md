# Cut Confirm

A native modal confirmation for removing local drafts from a list, with a stack of exact-position undo operations. The demo has no persistence, network request, or external deletion.

Copy the scaffold from `index.html` and load `cut-confirm.js` and `cut-confirm.css`. Supply one uniquely identified `[data-draft]` list row, title, and type=button trigger per draft. Ensure the visible button and its accessible label describe the same action, and that dialog ARIA labels reference the correct IDs if using multiple instances.

- Opening focuses Cancel. Native `showModal()` makes the background inert and handles keyboard traversal and Escape. Cancel or Escape restores the opener with no state change.
- The explicit Remove draft button detaches the actual row and focuses the next/previous row, or Undo when empty. Undo restores the original DOM node at its original index and focuses its action. Successive cuts can be undone in last-in, first-out order.
- `draftIds` returns the current row IDs. The bubbling `koma-draft-change` event has `{action, id, index, draftIds}`. Cancel emits no event. The sample is designed for a self-contained list without outside mutations during an undo sequence.
- The modal's vermilion cut line and restore motion honor reduced-motion preferences.

Build a local archive with `npm pack ./cut-confirm`; planned npm name `@brajesh31-dev/koma-cut-confirm` is not yet published.
