# Press Metronome

Select 40–220 BPM and 2/3/4 beats per measure. A short Web Audio clock lookahead schedules actual buffer-source clicks, with a different first-beat sound. Visible beat lights and pendulum follow due audio timestamps; tempo or meter edits stop queued sounds and begin a fresh measure. Stop/Reset cancel scheduled sources; reduced motion freezes pendulum movement. `beatInterval(bpm)` and `makeClick(sampleRate,accent)` calculate real values. `mountPressMetronome(root)` exposes state/destroy and emits `koma-press-metronome` with scheduledAt/beat/accent. Sound starts only on user activation.

Serve `index.html` with independent module, stylesheet and original WebP. Planned install: `npm i @brajesh31-dev/koma-press-metronome` (not staged or published). Verify with `node verify.cjs` and local `npm pack ./press-metronome`.
