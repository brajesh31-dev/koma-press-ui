# Ink Stereo Balance

Start a quiet Web Audio sine tone and vary true equal-power gain to the left and right channels. Endpoints isolate one channel and center applies equal gains. Explicit Start/Stop, no autoplay, no microphone or network. `panGains(pan)` computes the equal-power pair. `makeStereoTone(context,pan)` wires independent gains into a stereo merger and provides setPan/stop. `mountStereoBalance(root)` exposes state/destroy and emits `koma-stereo-balance`. Gain bars show actual configured values.

Serve `index.html` with independent module, stylesheet and original WebP. Planned install: `npm i @brajesh31-dev/koma-ink-stereo-balance` (not staged or published). Verify with `node verify.cjs` (Playwright/Chromium) and local `npm pack ./ink-stereo-balance`.
