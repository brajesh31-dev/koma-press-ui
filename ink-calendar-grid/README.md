# Ink Calendar Grid

A single-date, Monday-start calendar. The demo selects a print date locally and demonstrates monthly navigation, unavailable days, and a reset to the original date.

Serve `index.html`, or run `npm pack ./ink-calendar-grid` and install the resulting tarball. The planned npm name `@brajesh31-dev/koma-ink-calendar-grid` is not published.

Import the module and the exported `/style.css`. Wrap the supplied grid pattern in `<koma-ink-calendar>`; mark its heading and tbody with `data-calendar-month` and `data-calendar-days`. The sample shows the optional previous, next, reset, announcement and hidden form field. Use ISO local-calendar dates in `value`, `min`, `max`, and a whitespace-separated `unavailable` attribute. Calculations use UTC day boundaries for calendar arithmetic, not time-of-day data. Without a valid initial date, the calendar starts near the current UTC date and has no selected value. Read `value` (ISO date, or an empty string), or use `setValue(date)` to change it silently. Invalid or unavailable dates are rejected. The bubbling `koma-calendar` event reports `{value}` only after a committed user change.

Arrow keys move by day or week, Home/End move to the edge of the Monday-start week, and Page Up/Down change month (add Shift to change year). Enter and Space select available days. Unavailable dates can still be inspected with keyboard navigation but cannot be selected. The selected date remains intact during navigation. It serializes through the optional native hidden field. Reset restores the original date; no request, storage, or booking is made by the demo.
