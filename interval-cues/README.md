# Interval Cues

Configure 1–3600 whole seconds of work/rest and 1–12 rounds. Each work phase except the final is followed by rest; final work ends the sequence. The deadline clock catches up over missed frames and preserves remaining time during pause. Skip moves to the next phase boundary, preserving paused/running state. Reset restores first work phase. `validIntervals(work,rest,rounds)` checks bounds; `createIntervals(now)` exposes state/configure/start/pause/skip/reset. `mountIntervalCues(root)` exposes state/destroy and emits `koma-interval-cues` for real phase/end and controls. No automatic audio or external calls.

Serve `index.html` with independent module, stylesheet and original WebP. Planned install: `npm i @brajesh31-dev/koma-interval-cues` (not staged or published). Verify via `node verify.cjs` with Playwright/Chromium and `npm pack ./interval-cues`.
