# Press Slot Grid

A real availability matrix. Open positions carry a positive available count; full, closed and unknown are separate non-selectable states. Missing data is never displayed as available or as zero capacity. Selection sends a single local form value, not a reservation.

Import the module and CSS. Use `<koma-press-slot-grid name="slot"></koma-press-slot-grid>` inside a form. Set `.schedule` to `{days: ['2027-01-19'], times: ['09:00'], slots: [{date:'2027-01-19', time:'09:00', status:'open', capacity:2}]}`. Dates and times are validated and sorted; supply 1–7 days and 1–12 times. `.value` is empty or a canonical local `YYYY-MM-DDTHH:MM` open slot. Selecting a different open slot emits one bubbling `koma-slot-change`; programmatic assignment, changed availability and form reset do not emit events. If selected availability disappears, the selection clears instead of silently moving. Native buttons work with keyboard and touch; arrow keys move through other open slots in a row/column. The table can scroll on narrow screens.

## Original artwork

`press-schedule.webp` (1080 × 720) depicts layered steel print beds and paper jobs. The availability matrix is rendered from actual local data, never embedded in art. Normal verification checks the original WebP and functional grid.
