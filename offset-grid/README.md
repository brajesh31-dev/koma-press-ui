# Offset Grid

Lay out an actual group of illustrated panels with the number of columns chosen through a native radio group. All four panels stay in reading order when the grid gets narrower.

- The control measures its actual grid container. A 150 px minimum panel width plus 8 px gutters enables up to four choices. Unavailable radios stay visible and disabled.
- On narrowing, the effective column count drops to the maximum that fits. Expanding restores the requested count when it fits again. A new enabled choice becomes the new preference.
- `element.columns` reads the effective CSS column count; `element.availableColumns` reads the number of enabled values. The named radio provides the effective value in `FormData`. Native reset restores the authored preference, still constrained to the width.
- `koma-grid` reports actual changes as `{columns, maxColumns, requested, reason}`, where reason is selection, resize or reset. Reduced motion disables the print-impression effect.
- Reuse the markup with 1–4 native radios named `columns`, a status area, and your own ordered gallery panels.

Serve the directory over HTTP and open its demo. `npm pack ./offset-grid` makes an offline archive; registry publication is not implied.
