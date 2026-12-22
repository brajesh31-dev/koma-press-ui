# Press Duration

A reusable form control for entering a duration explicitly, not estimating print time from a job. Hours and minutes remain editable native number inputs; the control exposes one canonical integer count of minutes. It does not convert an invalid value into a different valid duration.

Serve `index.html` over HTTP. Import the module and stylesheet for reuse, and wrap native number inputs `[data-duration-hours]` and `[data-duration-minutes]` in `<koma-press-duration min="15" max="720">`. Give the canonical hidden input a name and `data-duration-value`. Do not name the separate number inputs if only canonical minutes belong in the payload. The optional `[data-duration-output]` displays the result or error. Native number constraints enforce whole nonnegative hours and minutes from 0 to 59; the component checks the configured inclusive total range. An invalid duration blocks native form submission and omits the hidden value, so a stale valid duration is never serialized.

`value` returns the selected total or `null`. `setMinutes(total)` rejects invalid values and changes valid values silently. User edits and native form reset emit `koma-duration` with `{minutes,previous}` only when the canonical value changes. Reset restores the two number fields’ original values. The demo makes no reservations, requests, or persistent writes.

The planned npm package name is `@brajesh31-dev/koma-press-duration`. The original fictional `shift-clock.webp` depicts a worker recording run duration on the press floor (1248 × 832). The normal verifier checks artwork and offline package installation. The browser harness accepts `--functional-only` to check behavior while skipping those gates.
