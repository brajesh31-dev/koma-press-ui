# Reading Session Log

Start a named session and stop to record actual elapsed time from performance.now(). Up to 20 completed entries stored locally if browser storage is available; no account/network. Unfinished sessions are discarded on navigation. Each completed entry has actual UTC start timestamp and measured milliseconds; total is computed from existing history. Remove individual entries or explicitly Clear log. `cleanTitle(value)`, `validEntries(value)`, `createSessionClock(now)` validate and measure true elapsed sessions. `mountReadingLog(root)` exposes state/destroy and emits `koma-reading-log`. Storage errors remain in memory and are reported.

Serve `index.html` with independent module, stylesheet and original WebP. Planned install: `npm i @brajesh31-dev/koma-reading-session-log` (not staged or published). Verify with `node verify.cjs` and local `npm pack ./reading-session-log`.
