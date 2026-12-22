# Sealed Password

A reusable native password field with a reversible wax-seal toggle. The transition is decorative; the actual field changes between `password` and `text` immediately, keeps its value and selection, and never emits, stores or logs the contents. Masking changes visual presentation only; it is not access control or a strength estimate.

Serve `index.html` from a static server for the demo. To try the local package, run `npm pack ./sealed-password` and install its tarball. The planned npm name is `@brajesh31-dev/koma-sealed-password`; it is not published.

Import the package and `/style.css`. Place a named native password input in `<koma-sealed-password minimum="12">`, associate its label normally, and add a type=button with `data-seal-toggle`, a stable accessible name, and optional `data-seal-action` label. Hint elements marked `data-seal-rule` / `data-seal-count` are optional. The minimum is configurable from 1 to 256; characters are counted as grapheme clusters when supported, otherwise as Unicode code points. Call `validate()` before using values assigned directly without an input event. Use required if empty values must fail validation.

- `visible`: current state. `setVisible(boolean)`: set it without moving focus.
- `validate()`: updates native validity and the inline state, returns whether valid.
- Native FormData key and value are unchanged in either display mode.
- Form reset reseals and clears the previous validation attempt.
- Demo check only evaluates length. It has no submission destination or account behavior.
