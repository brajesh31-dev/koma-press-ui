# Fade Envelope

Apply genuine linear fade-in/out sample gain to an original four-second mono PCM16 signal, 0–2 seconds at each end. RMS bars are computed from original and transformed samples. Audition either recording using native audio and download the processed WAV with unchanged duration/sample count. No autoplay or network audio. `generateSignal()`, `applyFade(source,inSamples,outSamples)`, `encodeWav(samples)` provide actual transformations; `mountFadeEnvelope(root)` exposes state/destroy and emits `koma-fade-envelope`. Replaced object URLs are revoked.

Serve `index.html` with independent module, stylesheet and original WebP. Planned install: `npm i @brajesh31-dev/koma-fade-envelope` (not staged or published). Verify with `node verify.cjs` and local `npm pack ./fade-envelope`.
