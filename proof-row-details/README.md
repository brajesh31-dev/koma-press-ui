# Proof Row Details

Expand independent inspection rows without turning the result table into disconnected panels. Each proof reports exact passed/review counts from its supplied checks; unreported checks remain visibly distinct, not counted as passed. Individual or all details expand and collapse. Replacing input preserves expanded IDs that still exist and removes obsolete ones.

Load the component's JS and CSS and create `<koma-proof-row-details></koma-proof-row-details>`. Assign `.jobs` an array of objects such as `{id:'KP-01',title:'Cover',checks:[{label:'Bleed',status:'review',note:'Check trim'}]}`. IDs must be unique; supported statuses are `pass`, `review`, `unknown`. `.expanded` returns a fresh ordered array of expanded job IDs. User changes emit `koma-proof-details-change` with `{expanded,source}`. Programmatic replacement is silent. The table uses real row headings and buttons with aria-expanded/controls. No information is sent.

## Artwork gate

Original `proof-magnifier.webp` depicts editorial manga close-up proofreader's gloved hand over ink-dense freshly printed sheet, large round magnifier and one vermilion pencil, cream stock, realistic halftone and ink strokes. No readable text or borrowed IP. The actual table is data-backed and the artwork merely sets context. Full verification requires the original WebP.
