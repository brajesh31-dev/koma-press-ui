# Waveform Cut

Select first inclusive and last exclusive sample indices of a four-second locally synthesized 16 kHz mono PCM16 recording. Native range inputs step by 1000 samples; exported WAV contains exactly the selected indices. Invalid bounds disable preview and download. Canvas draws the real original waveform extrema. Preview uses actual media decoding; object URLs are revoked on edits/disposal. `originalWaveform()`, `cutSamples(source,first,last)` and `pcmToWav(samples,rate)` support exact local transformations. `mountWaveformCut(root)` exposes state/destroy and emits `koma-waveform-cut`.

Serve `index.html` with independent module, stylesheet and original WebP. Planned install: `npm i @brajesh31-dev/koma-waveform-cut` (not staged or published). Verify using `node verify.cjs` with Playwright/Chromium and local `npm pack ./waveform-cut`.
