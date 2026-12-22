# Ink Compare

One manga frame, two printing plates: drag over the original line art to expose a registered screentone pass. Use this control for before/after image inspection without replacing the underlying view or changing the framing.

- Native range input works with mouse, touch, arrow keys and Home/End. The divider follows immediately in both directions, with no animation queue or reliance on motion.
- The screen-reader value describes both plate percentages; the alternative text describes the shared scene once.
- `element.value` reads the left plate's percentage. Setting a finite number clamps it to 0–100 without emitting a user event. `koma-compare` bubbles on the user's committed change or when the midpoint button changes the value, with `event.detail = { tone, line }`.
- Use the demo markup as a starter. The two images must have the same framing and aspect ratio; substitute appropriate image descriptions and plate labels when reusing it.

Serve the directory over HTTP to try `index.html`. From the repository use `npm pack ./ink-compare` to build a local archive. The package name is planned; this does not require or imply npm publication.
