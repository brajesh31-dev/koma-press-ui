# Schedule Overlap

Enter two same-day start/end times. Both ends must be strictly after starts (no overnight ranges). Compute true minute overlap, exact intersection start/end and no-conflict when adjacent or separated. Display actual bar positions across a 24-hour axis and named local FormData. No real calendar or bookings changed. `timeMinutes(value)` parses validated HH:mm; `intersectSessions(aStart,aEnd,bStart,bEnd)` returns both ranges and overlap or null for invalid. `mountScheduleOverlap(root)` exposes state/destroy and emits `koma-schedule-overlap`.

Serve `index.html` with independent module, stylesheet and original WebP. Planned install: `npm i @brajesh31-dev/koma-schedule-overlap` (not staged or published). Verify with `node verify.cjs` and local `npm pack ./schedule-overlap`.
