# Dismissible Banner

Dismiss a real informational banner. Its dismissal persists in this browser when storage is available; restore it explicitly whenever needed.

Labeled notice, distinct dismiss/restore controls, focus management and status for storage availability. Restored banner unfolds with a brief reveal; reduced motion disables animation.

Serve `index.html` with independent script, CSS and dedicated original WebP. Planned install: `npm i @brajesh31-dev/koma-dismissible-banner` (not staged or published). Verify with `node verify.cjs` and local `npm pack ./dismissible-banner`.

`readDismissal`/`writeDismissal` handle the named local storage key safely and report availability. `mountDismissibleBanner(root)` exposes copied state/destroy and `koma-banner-dismissal` events; blocked storage falls back to memory, restore removes the preference and focus follows the visible action.
