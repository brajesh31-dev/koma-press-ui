# Sound Level

Play generates a quiet 220 Hz sine tone locally through the Web Audio API. The native range sets the gain multiplier, while the mute toggle preserves the stored level. Zero is silent. Stop disconnects the tone.

Serve the folder with a local static server and open `index.html`. No remote assets or dependencies are needed in the browser. Run `node verify.cjs` with Playwright and Chromium installed. Set `CHROMIUM_DIR` to use a specific Chromium executable.
