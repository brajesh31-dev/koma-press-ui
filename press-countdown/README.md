# Press Countdown

Choose 1–3600 whole seconds and run a real deadline based on performance.now(). Remaining time is computed from the deadline, not decremented by animation frames. Pause freezes remaining time; Resume continues it, and terminal completion occurs exactly at zero (one end event). Reset restores the configured duration and unlocks the field. Reduced motion disables decorative hourglass movement. `durationSeconds(value)` validates duration; `createCountdown(now)` exposes state/configure/start/pause/reset. `mountPressCountdown(root)` exposes state/destroy and emits `koma-press-countdown`.

Serve `index.html` with independent module, stylesheet and original WebP. Planned install: `npm i @brajesh31-dev/koma-press-countdown` (not staged or published). Verify via `node verify.cjs` with Playwright/Chromium and `npm pack ./press-countdown`.
