# Tape Loop Region

Generate an original four-second local mono rhythm and play a real AudioBufferSourceNode loop with applied loopStart/loopEnd. Choose quarter-second boundaries with at least 0.25 seconds between. Invalid bounds preserve prior valid playback. Apply while playing restarts the newly bounded loop, Stop stops sound, Reset restores 1–3 seconds. `validLoop(start,end)` checks bounds; `createLoopBuffer(context)` generates PCM; `makeLoopSource(context,buffer,start,end)` starts actual repeating source. `mountTapeLoop(root)` exposes state/destroy and emits `koma-tape-loop`. No autoplay or uploads.

Serve `index.html` with independent module, stylesheet and original WebP. Planned install: `npm i @brajesh31-dev/koma-tape-loop-region` (not staged or published). Verify with `node verify.cjs` (Playwright/Chromium) and local `npm pack ./tape-loop-region`.
