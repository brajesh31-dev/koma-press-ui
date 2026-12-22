# Deadline Difference

Compare two actual UTC date-times. See whether the second is earlier, later or equal, with a signed difference in minutes and days, hours and minutes.

Native labeled date-time fields, explicit timezone, live text summary and keyboard-accessible swap/reset. The signed direction indicator gently moves between early, equal and late; reduced motion removes transition.

Serve `index.html` with independent script, CSS and dedicated original WebP. Planned install: `npm i @brajesh31-dev/koma-deadline-difference` (not staged or published). Verify with `node verify.cjs` and local `npm pack ./deadline-difference`.

API: `parseUTC(value)` rejects noncanonical or invalid date-time values; `deadlineDifference(planned, actual)` returns signed minutes, direction and absolute duration. `mountDeadlineDifference(root)` exposes `state()` and `destroy()` and dispatches `koma-deadline-difference`.
