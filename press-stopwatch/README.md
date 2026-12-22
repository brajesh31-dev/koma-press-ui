# Press Stopwatch

Run a real elapsed-time stopwatch using performance.now(). Start/pause/resume preserves active elapsed time, independent of render frame pacing. Record up to 20 laps with segment and total time; reset clears state. Live timer is not announced on every frame. Reduced motion freezes the decorative clock hand without affecting timing.

`createStopwatch(now)` exposes state/start/pause/lap/reset and optional injectable clock for deterministic unit tests. `formatElapsed(ms)` returns minute:second.centisecond text. `mountPressStopwatch(root)` exposes state/destroy and emits `koma-press-stopwatch` on explicit actions.

Serve `index.html` with the separate stylesheet, module and original WebP. Planned install: `npm i @brajesh31-dev/koma-press-stopwatch` (not staged or published). Local verification: `npm pack ./press-stopwatch`; `node verify.cjs` with Playwright/Chromium.
