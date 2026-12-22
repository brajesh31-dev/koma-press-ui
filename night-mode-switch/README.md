# Night Mode Switch

A native checkbox switch that replaces the color palette inside its reading region, with a short reversible paper-light effect around original moonlit manga artwork. Use the switch to override the device, or **Follow device** to clear the override.

- Include the demo markup, CSS and module, or call `mountNightModeSwitch(root)` on a region that contains a native checkbox with `data-night-mode-control`. The opt-in `data-night-mode-switch` attribute auto-mounts existing markup.
- Set a unique `data-storage-key` to make manual choices localStorage-persistent; without it, or if storage is blocked, only this visit changes. The default follows the browser's live `prefers-color-scheme`.
- The optional `[data-night-mode-reset]` button removes the manual override. Optional `[data-night-mode-status]` shows the source.
- Mount returns a controller with `theme`, `followDevice()` and `destroy()`. A manual or actual device change emits bubbling `koma-theme-change` with `{theme,source,persistent}`.
- Native Space/touch input, visible focus and reduced-motion support. App-wide use can set tokens from the emitted event; the standalone does not modify unrelated page content.
- Planned package: `@brajesh31-dev/koma-night-mode-switch`. Not staged or published; `npm pack` creates a local archive.
