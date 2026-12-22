# Batch Digest Queue

Hash up to eight local files in order (8 MB per file), using native Web Crypto SHA-256. Progress increments only on completed files. Cancel stops subsequent work, dropping any result completed after cancellation. Download actual completed filenames, byte counts and hashes as JSON. Three sample files provided. Secure context required (localhost/HTTPS). No uploads. `digestQueue(files,{signal,onResult,digest})` exposes real queue with cancellation; `toHex(buffer)` converts digest bytes. `mountDigestQueue(root)` exposes state/destroy and emits `koma-batch-digest`.

Serve `index.html` with independent module, stylesheet and original WebP. Planned install: `npm i @brajesh31-dev/koma-batch-digest-queue` (not staged or published). Verify via `node verify.cjs` with Playwright/Chromium and local `npm pack ./batch-digest-queue`.
