# Press Playback Rate

Change native media playbackRate among six supported ratios (0.5–2×). The local twelve-second original recording changes speed without resetting position. Active listening time measures performance.now while actual audio is playing. Gears follow selected speed and actual playback state; reduced motion disables rotation. `makeRateRecording()` returns PCM16 WAV bytes; `mountPlaybackRate(root)` exposes state/destroy and emits `koma-playback-rate`. No autoplay or uploads.

Serve `index.html` with independent module, stylesheet and original WebP. Planned install: `npm i @brajesh31-dev/koma-press-playback-rate` (not staged or published). Verify using `node verify.cjs` with Playwright/Chromium and local `npm pack ./press-playback-rate`.
