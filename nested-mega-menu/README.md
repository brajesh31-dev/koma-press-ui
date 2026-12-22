# Nested Mega Menu

Open a top category, expand a real nested group, and select an actual local destination. The detail panel changes and focus moves to its heading; Escape unwinds the disclosure levels.

Native disclosure buttons with aria-expanded/controls, nested group focus and destination heading focus. Disclosure panel reveals briefly; reduced motion removes animation.

Serve `index.html` with independent script, CSS and dedicated original WebP. Planned install: `npm i @brajesh31-dev/koma-nested-mega-menu` (not staged or published). Verify with `node verify.cjs` and local `npm pack ./nested-mega-menu`.

`findDestination(id)` resolves actual nested catalog records. `mountMegaMenu(root)` manages category/group disclosure, Escape unwinding, outside dismissal and selection with detail-heading focus. State and `koma-mega-menu` events expose category/group/selection; no network navigation.
