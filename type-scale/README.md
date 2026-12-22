# Type Scale

Open `index.html` with any local static server. The demo and its WebP asset run offline. Browser modules need a static server, including when opened from an npm installation.

The native range selects 80–160% in 5-point steps. Only the proof’s text changes size, so the controls stay stable while the proof reflows. Reset restores 100%. The change is immediate with any motion preference.

The package exports the JavaScript entry point, `style.css`, and `demo`. Run `node verify.cjs` for the browser checks with Playwright and Chromium installed. Set `CHROMIUM_PATH` to use a specific browser executable.
