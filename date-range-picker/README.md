# Date Range Picker

Choose a local example arrival/departure range between 1 January and 31 December 2027, 1–30 nights. Departure min/max update from real arrival; quick 1/3/7-night presets only enabled when within the date window. Invalid dates clear the named FormData; valid range includes actual arrival, departure and nights. Gregorian UTC calendar arithmetic avoids DST shifts. No availability claim or real booking. `parseDate(value)`, `addDays(value,n)`, `allowedRange(start,end)` provide actual validation/counts; `mountDateRange(root)` exposes state/destroy and emits `koma-date-range`.

Serve `index.html` with independent module, stylesheet and original WebP. Planned install: `npm i @brajesh31-dev/koma-date-range-picker` (not staged or published). Verify with `node verify.cjs` and local `npm pack ./date-range-picker`.
