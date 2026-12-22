# Ledger Widths

Resize fixed-content table columns by dragging their header rules or using keyboard and native numeric controls. Every width is applied to the actual column in CSS pixels. Columns are independent, so the total width changes and overflows horizontally inside a labeled stage rather than changing page width.

## Integration

Use the authored table shown in index.html as a template. Give each col a unique data-column key, and positive integer data-width, data-min and data-max values. Match the key on the header's focusable data-handle separator and its labeled numeric input's data-width. Add data-undo and data-reset buttons and a status live region. Import ledger-widths.js and load ledger-widths.css. The custom element auto-mounts; use `mountLedgerWidths(root)` on alternative matching markup.

Dragging adjusts the actual width immediately. Release commits one history entry for the entire drag. Escape, pointer cancellation and lost pointer capture restore the starting widths without a commit. Use Arrow Left/Right to adjust by 8 px, Shift + Arrow by 24 px, and Home/End for limits. Numeric values outside bounds are rejected. Undo restores the last width transaction; Reset restores the original widths and clears history.

Read the fresh `.widths` mapping from the custom element or mounted API. Committed changes emit `koma-ledger-widths-change` with an action and widths. Table cells never duplicate or regenerate, and resize feedback has no timed motion.

## Original artwork

The dedicated original `ledger-ruling-table.webp` is included. Run normal validation before release.

Artwork brief: wide horizontal 2.4:1 manga proof-room illustration with one ink-stained print worker moving an L square sideways across open unlettered ledger paper. Three parallel red-black ruled columns visibly vary in width, each with blank cream interiors; pen, wooden tabletop, stacks of loose cloth-bound forms implied at the edges. Dramatic dry-brush black, uncoated aged cream, one short vermilion ruling stroke. Central horizontal hand-and-rule composition for narrow cropping. No numbers, letters, typography, famous characters or logos. Do not reuse the page map or print tray illustrations.

Package name: @brajesh31-dev/koma-ledger-widths. No npm publication.
