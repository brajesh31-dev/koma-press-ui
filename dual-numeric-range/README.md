# Dual Numeric Range

Choose lower/upper integer endpoints in 0–100 with at least five units between. Native sliders clamp one moving endpoint without shifting the other. Numeric fields reject invalid values and clear local FormData while showing the previous valid band. `validRange(low,high)` validates; `moveEndpoint(low,high,which,value)` calculates a bounded endpoint; `mountDualRange(root)` exposes state/destroy and emits `koma-dual-range`. Reduced-motion disables strip transitions.

Serve `index.html` with independent module, stylesheet and original WebP. Planned install: `npm i @brajesh31-dev/koma-dual-numeric-range` (not staged or published). Verify with `node verify.cjs` and local `npm pack ./dual-numeric-range`.
