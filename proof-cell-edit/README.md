# Proof Cell Edit

Edit individual order quantities in a genuine table. Each row has a stable ID, whole-number quantity in the range 1–99, and price in integer cents. Committed values update the row subtotal and full total exactly, without changing another row. Native FormData preserves committed quantity values and table order. Unsaved values never become hidden form fields.

Enter/Save commits, Escape/Cancel discards. Tab commits a valid edit and moves to the next quantity button (Shift+Tab to the previous one); an invalid value is discarded on Tab with an announcement, so users never get stuck inside the cell. At boundaries focus moves to the table heading, enabled Undo, or Preview. Undo restores the previous quantity for the exact row, in last-in-first-out order. The preview sends nothing.

Adapt the scaffold in `index.html` with unique `data-row` IDs, integer `data-unit-cents`, labelled row headers and named hidden quantities. `lines` returns a fresh array of `{id, quantity, subtotalCents}`; `totalCents` is their exact sum. The bubbling `koma-proof-lines` event provides `{action, id, lines, totalCents}` once for each changed save or undo.

The original `proof-invoice.webp` is included; see `ART-BRIEF.md`. Run `node verify.cjs --pack` to test appearance, behavior and matching offline install. Planned package: `@brajesh31-dev/koma-proof-cell-edit`.
