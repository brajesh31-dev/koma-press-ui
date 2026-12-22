# Crop Window

Crop a local PNG, JPEG or WebP without uploading it. Choose an image (up to 12 MB, at most 4096 pixels per edge), drag to move the window, drag its lower-right grip to resize, or use the Left, Top, Width and Height number fields. Escape cancels an active drag. Undo restores the previous committed box.

Prepare PNG creates a real local PNG of precisely those source pixels and enables a Download PNG link. Coordinate inputs are source pixels, not page dimensions. Editing invalidates stale downloads. Clear releases the source and any prepared output and enables another selection. No editing or data persists after leaving the page. Serve the folder over HTTP for the ES module.

## Original artwork and verification

`crop-desk.webp` (1080 × 450) depicts a fictional editor’s contact sheet with cropping guides. It accompanies the control but is not uploaded as its working image. Run `node verify.cjs --pack` for the actual crop editor, original artwork and installed package. `--source-only` uses a transient synthetic fixture for behavior diagnostics only. Planned npm name `@brajesh31-dev/koma-crop-window`; not staged or published.

Security: PNG/JPEG/WebP signatures must match the declared media type. Decoded source pixels are drawn into a new PNG preview before display; original file bytes and markup cannot be attached to the visible DOM. Local preview URL is revoked when replaced or cleared.
