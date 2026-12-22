# Ink Search

An accessible local search palette styled as a railway archive catalogue. A native modal dialog opens with a paper-slip motion and the query focused. Search is case- and accent-insensitive and matches all query words across the catalogue. The demo searches its eight fictional records locally; it does not send requests or navigate anywhere.

## Use

Import `ink-search.js`, load `ink-search.css`, and place `<koma-ink-search></koma-ink-search>` on the page. Set `element.entries` to an array of records with unique `id`, nonempty `title`, and optional `type`, `description` and `keywords` strings. Data is rendered as literal text. Subscribe to the bubbling `koma-search-select` event for the selected record; use the result in your own routing or workflows. `open()` / `close()` return whether they changed dialog state. Open the demo over a local HTTP server so browser module imports resolve.

## Interaction and accessibility

- Activate **Find a card**, or press Ctrl/Cmd+K while focused in the widget.
- Type to filter, use **↑/↓** to move the active option, and **Enter** to select. Pointer and touch selection also work.
- Empty searches show the full index. A no-match query removes the active option and announces the empty result.
- **Escape**, the close button and the backdrop dismiss without choosing. The launcher or previous widget focus is restored.
- The decorative art is hidden from assistive technology. Search labels, result count, active option, selected record and keyboard guidance are readable without the image.
- Reduced-motion preferences remove the opening slip and button transitions.

The stand-alone package name is `@brajesh31-dev/koma-ink-search`. Local archive validation is not npm publication.
