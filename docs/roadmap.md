# Collection roadmap

The initial Koma Press goal is complete: **180 distinct interactive component packages**. The root manifest and gallery are authoritative for the implementation; the hosted gallery is updated only after the CI and Pages deployment gates succeed. npm registry publication is not implied.

## Completed collection

- Navigation and layout: interactive menus, breadcrumbs, nested disclosures, sticky actions, overflow toolbars, reading layouts and scroll-driven navigation.
- Forms and editing: native field validation, selection, date/time controls, calculations, actual local draft actions and undo/redo.
- Media: locally decoded images and audio, crop/resize/pixel tools, media controls and original-image gallery/lightbox.
- Data and typography: actual charts, ranking, data-quality inspection, CSV/JSON tools, measured CSS typography, source-text formatting and the generated package index.
- Accessibility: real keyboard controls, modal/popover focus behavior, scope-limited shortcut capture, Tab-order inspection and actual visual/DOM order repair.

See the [complete component list](../README.md#components) for the exact implemented titles, [interactive gallery](https://brajesh31-dev.github.io/koma-press-ui/) for deployed demos, and [manifest index export](../manifest-index-export/README.md) for a searchable downloadable source index. The [verification gates](testing.md) validate exact membership, original local artwork, runtime, interaction and independent package installs.

Any future additions must solve a distinct functional interface job, use dedicated original art and include meaningful interaction, accessibility, documentation and tests. Decorative-only variants and duplicate controls do not count toward expansion.
