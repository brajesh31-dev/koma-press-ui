# Collection roadmap

The initial Koma Press goal is complete: **180 distinct interactive component packages**. The root manifest and gallery are authoritative for the implementation; the hosted gallery is updated only after the CI and Pages deployment gates succeed. npm registry publication is not implied.

## Completed collection

- Navigation and layout: interactive menus, breadcrumbs, nested disclosures, sticky actions, overflow toolbars, reading layouts and scroll-driven navigation.
- Forms and editing: native field validation, selection, date/time controls, calculations, actual local draft actions and undo/redo.
- Media: locally decoded images and audio, crop/resize/pixel tools, media controls and original-image gallery/lightbox.
- Data and typography: actual charts, ranking, data-quality inspection, CSV/JSON tools, measured CSS typography, source-text formatting and the generated package index.
- Accessibility: real keyboard controls, modal/popover focus behavior, scope-limited shortcut capture, Tab-order inspection and actual visual/DOM order repair.

See the [complete component list](../README.md#components) for the exact implemented titles, [interactive gallery](https://brajesh31-dev.github.io/koma-press-ui/) for deployed demos, and [manifest index export](../manifest-index-export/README.md) for a searchable downloadable source index. The [verification gates](testing.md) validate exact membership, original local artwork, runtime, interaction and independent package installs.

## Current maintenance scope

The component collection remains 180; do not create new controls, themed repos, or decorative variants in this task. Keep existing art and runtime behavior intact. Improve documentation, security/governance, integration, reliable verification and repository quality. Separate original-code-only distribution review (artwork/media excluded) from the current source gallery and local archives. No npm staging or submission is implied. The owner must explicitly change scope before any future expansion; existing functional distinctions and actual evidence remain the standard. See [governance](governance.md) and [testing](testing.md).
