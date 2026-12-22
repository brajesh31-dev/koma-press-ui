# Proof Row Select

Filter a semantic proof table and assemble a multi-row working set. The master checkbox applies only to visible eligible records. Hidden choices remain checked, appear in the selection count, and are still submitted through normal `FormData` when used inside a consumer form. The demo itself does not send the form anywhere.

- The un-named master is checked only when all visible eligible rows are selected. One or more but not all visible selections produce a native indeterminate state; no visible eligible rows disables it.
- Put stable record keys on enabled, named `proof` checkboxes. Hold records use the real disabled attribute, never count and are excluded from `FormData`.
- Filtering matches all entered, case-insensitive title/plate/status terms. Reset restores the initial checkboxes and filter. Native checkbox/keyboard behavior is preserved.
- `element.selection` returns the selected enabled keys in table order. User selection changes emit `koma-proof-selection` with `{selected}`. Filtering does not emit a selection change.

The original `proof-stack.webp` is included. Run `node verify.cjs --pack` for normal artwork, browser and clean offline package verification. No public registry availability is implied.

## Original artwork brief
A 1536×1024 landscape manga imposition bench, top-down view: stacked staggered galley proof strips with four abstract framed ink drawings, pencil crop marks, a translucent red registration guide and an ink-smudged binder clip. Keep the focal shapes on the central horizontal line for the banner crop. Real hand-brushed black ink, warm fibrous cream and one vermilion accent, no readable labels, copied franchise panels or IP.
