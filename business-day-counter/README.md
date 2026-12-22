# Business Day Counter

Count Monday–Friday weekdays, weekend days and calendar days between ordered dates. Include end date by default; excluding it stops just before it, so an equal start/end with exclusion counts zero. No holiday exclusions are claimed; UTC day arithmetic avoids DST errors. Maximum 3660 counted calendar days, valid years 1900–2100. Invalid date selections clear the named weekday FormData. `parseCalendarDate(value)` and `countBusinessDays(start,end,inclusive)` return real calendar counts or null; `mountBusinessCounter(root)` exposes state/destroy and emits `koma-business-day-counter`.

Serve `index.html` with independent module, stylesheet and original WebP. Planned install: `npm i @brajesh31-dev/koma-business-day-counter` (not staged or published). Verify with `node verify.cjs` and local `npm pack ./business-day-counter`.
