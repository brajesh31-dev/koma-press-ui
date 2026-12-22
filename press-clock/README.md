# Press Clock

An exact local wall-clock input for scheduling a printing task or pickup. Change hours or minutes on the dial by moving clockwise or anticlockwise. AM/PM, native time entry, the visible hands and the submitted HH:MM value stay synchronized. A cancelled pointer gesture returns to the previous time. It never sends or schedules anything.

## Integration

Import `press-clock.js` and load `press-clock.css`. Use `<koma-press-clock name="pressTime" value="09:30"></koma-press-clock>` inside a form. Native input supplies a single `HH:MM` FormData entry. The clock also provides separately named buttons and the native keyboard time control. Setting `.value` validates canonical 24-hour time. Reset restores the initial time; user commits emit `koma-clock-change` with `{value, source}` only for a changed value.

## Artwork gate

The included original `clockmaker.webp` (1080 × 720) depicts a fictional clockmaker’s printing workshop with a blank clock housing. The actual dial is a functional CSS control, not baked into the art. Run `node verify.cjs` with Playwright and Chromium to verify the actual dial and artwork.
