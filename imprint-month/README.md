# Imprint Month

A month/year selector for an edition archive. It accepts only a valid period within the inclusive native min and max and submits one canonical `YYYY-MM` string. The native `type=month` field is paired with month buttons for direct touch, keyboard, or pointer navigation. A simple `YYYY-MM` text fallback uses the same validation in browsers without a native month field.

Adapt the scaffold in `index.html`, passing a labelled named month input with optional four-digit year min and max values. In the calendar, Left/Right move one month, Up/Down four, Home/End to the year bounds, and Page Up/Down one year. Movement across December and January shows the adjacent year. Previous/next year buttons browse without changing the submitted period. Reset restores the default and redraws. `value` exposes the valid string or null, and `koma-imprint-change` emits `{value, source}` for valid committed changes. Motion honors reduced-motion settings. The demo is completely local.

The original `edition-spines.webp` artwork (1080 × 1440) depicts a fictional clerk selecting a stitched edition from an archive. See `ART-BRIEF.md` for the direction. Verify source behavior via `node verify.cjs --behavior-only`; full release gate `node verify.cjs --pack` additionally decodes artwork and checks the offline package. Planned package: `@brajesh31-dev/koma-imprint-month`.
