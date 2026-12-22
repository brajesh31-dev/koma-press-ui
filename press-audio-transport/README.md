# Press Audio Transport

The original six-second mono PCM16 rhythm is generated locally. Native HTML audio decodes and plays after user activation; position, skip, seek, pause and replay manipulate real currentTime. Tape reels follow playback and reduced motion disables rotation. No autoplay, network, microphone or uploads. `createPressWave()` creates a local WAV ArrayBuffer; `mountAudioTransport(root)` exposes state/destroy and emits `koma-audio-transport` for explicit actions and natural end. Blob URL revoked on disposal.

Serve `index.html` with the independent module, stylesheet and original WebP. Planned install: `npm i @brajesh31-dev/koma-press-audio-transport` (not staged or published). Verify with `node verify.cjs` (Playwright/Chromium) and local `npm pack ./press-audio-transport`.
