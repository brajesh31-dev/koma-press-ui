# Sticky Action Header

Scroll a real proof-review workspace while its action header stays visible. The active station updates from actual scroll position, and marking a station updates its real review state.

Labeled scroll region, native previous/next and review controls, active station/status in text. Station scrolling is smooth only when reduced motion is not requested.

Serve `index.html` with independent script, CSS and dedicated original WebP. Planned install: `npm i @brajesh31-dev/koma-sticky-action-header` (not staged or published). Verify with `node verify.cjs` and local `npm pack ./sticky-action-header`.

`activeStation(tops,threshold)` resolves actual station position. `mountStickyHeader(root)` manages scroll-driven selection, reviewed set, native next/previous and reduced-motion-aware scrolling, exposes copied state/destroy and `koma-sticky-header` events. Header uses CSS sticky positioning within the real scroll region.
