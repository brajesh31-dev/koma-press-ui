# Recurrence Preview

Generate 1–12 weekly/monthly occurrence dates from the provided Gregorian start date, every 1–12 weeks/months. The start date is the first occurrence. Monthly recurrence preserves the original day-of-month anchor and clamps each shorter month independently (Jan 31 → Feb 28/29 → Mar 31). UTC calendar arithmetic avoids DST shifts; no events are created. Invalid fields disable named occurrence FormData/export. CSV contains occurrence index and actual ISO date. `parseDate(value)` validates dates in 1900–2100; `recurrenceDates(start,frequency,interval,count)` returns exact ISO strings or null. `mountRecurrencePreview(root)` exposes state/destroy and emits `koma-recurrence-preview`.

Serve `index.html` with independent module, stylesheet and original WebP. Planned install: `npm i @brajesh31-dev/koma-recurrence-preview` (not staged or published). Verify with `node verify.cjs` and local `npm pack ./recurrence-preview`.
