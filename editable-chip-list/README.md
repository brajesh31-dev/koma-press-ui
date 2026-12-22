# Editable Chip List

Edit and remove labels from an existing local list. Activate Edit to open the field and select its current label; press Enter/Save to confirm or Escape/Cancel to restore the original. Blank, duplicate case-insensitive, and over-40-Unicode-code-point labels are rejected without changing the underlying list. Opening another editor discards the unsaved prior draft. Undo rolls back one rename or removal, retaining exact item order, and restores focus to that item's Edit button.

Adapt the scaffold in `index.html`. Each row has a stable `data-chip-id`, visible label, and a named hidden field. Native FormData contains only committed values in DOM order. `labels` exposes a fresh list, and `koma-chips-change` bubbles once for each rename, removal, or undo, carrying `{action, id, labels}`. Unsaved edits and invalid submissions do not emit events. Nothing is stored or sent.

The original press-block WebP `label-press-blocks.webp` is included (1440 × 480). Behavior-only verification: `node verify.cjs --behavior-only`. Run `node verify.cjs --pack` with Node Playwright to verify behavior, artwork and clean installation. Planned package: `@brajesh31-dev/koma-editable-chip-list`.
