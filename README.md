# Koma Press UI 📖

A manga-print UI library, with original character artwork, tactile ink choreography and reusable controls. The library covers navigation, input, selection, disclosure, commerce and media; no existing anime artwork or soundtrack is copied.

[Live gallery](https://brajesh31-dev.github.io/koma-press-ui/) · [Component documentation](./panel-cut/README.md)

## Components

28 implemented controls, expanding toward the 180-component collection.

| Component | Purpose | Demo | Source |
|---|---|---|---|
| Panel Cut | Accessible chapter tabs with reversible manga-panel expansion | [Open](./panel-cut/index.html) | [Folder](./panel-cut) |
| Speech Note | Grapheme-aware note input, editable proof and clear undo | [Open](./speech-note/index.html) | [Folder](./speech-note) |
| Station Nav | Responsive navbar with real anchor targets and reversible mobile menu | [Open](./station-nav/index.html) | [Folder](./station-nav) |
| Ink Search | Accent-insensitive search, keyboard selection, modal focus restoration | [Open](./ink-search/index.html) | [Folder](./ink-search) |
| Paper Bookmark | Reversible native bookmark toggle with optional local persistence | [Open](./paper-bookmark/index.html) | [Folder](./paper-bookmark) |
| Gutter Fold | Single-open accordion with interruptible paper folds and focus management | [Open](./gutter-fold/index.html) | [Folder](./gutter-fold) |
| Print Count | Bounded native quantity, exact subtotal, form reset and validation | [Open](./print-count/index.html) | [Folder](./print-count) |
| Ink Compare | Registered manga printing plates with reversible accessible comparison | [Open](./ink-compare/index.html) | [Folder](./ink-compare) |
| Ink Toast | Typed live notices with individual/all dismissal and timer pause | [Open](./ink-toast/index.html) | [Folder](./ink-toast) |
| Chapter Pagination | Real page slices, native links, browser history and page size | [Open](./chapter-pagination/index.html) | [Folder](./chapter-pagination) |
| Sealed Password | Native password toggle, exact form value, length validation | [Open](./sealed-password/index.html) | [Folder](./sealed-password) |
| Drop Proof | Local file intake with decode validation, preview, remove and re-add | [Open](./drop-proof/index.html) | [Folder](./drop-proof) |
| Edition Select | Illustrated print edition radio choice, disabled option and reset | [Open](./edition-select/index.html) | [Folder](./edition-select) |
| Reading Progress | Actual scroll-position progress and jump controls | [Open](./reading-progress/index.html) | [Folder](./reading-progress) |
| Trail Breadcrumb | Semantic breadcrumb, actual fragments and responsive middle-path disclosure | [Open](./trail-breadcrumb/index.html) | [Folder](./trail-breadcrumb) |
| Ledger Sort | Stable native table sorting by numeric and text columns | [Open](./ledger-sort/index.html) | [Folder](./ledger-sort) |
| Print Filter | Multi-select filter chips, real result sets and counts | [Open](./print-filter/index.html) | [Folder](./print-filter) |
| Cut Confirm | Native confirmation dialog with actual draft removal and exact Undo | [Open](./cut-confirm/index.html) | [Folder](./cut-confirm) |
| Calendar Ticket | Validated native date range and calculated inclusive day count | [Open](./calendar-ticket/index.html) | [Folder](./calendar-ticket) |
| Panel Order | Pointer or keyboard reorder with Undo and actual form value | [Open](./panel-order/index.html) | [Folder](./panel-order) |
| Print Rating | Native rating radio input with actual form value and reset | [Open](./print-rating/index.html) | [Folder](./print-rating) |
| Proof Wizard | Validating multi-step local form with exact preserved values and review | [Open](./proof-wizard/index.html) | [Folder](./proof-wizard) |
| Ink Tag Input | Normalized independent editable tags with limits and repeated FormData | [Open](./ink-tag-input/index.html) | [Folder](./ink-tag-input) |
| Ink Address | Native labeled numeric-text input with leading-zero preservation, paste, validation | [Open](./ink-address/index.html) | [Folder](./ink-address) |
| Receipt Reveal | Integer-cent receipt arithmetic, reversible native disclosure and print view | [Open](./receipt-reveal/index.html) | [Folder](./receipt-reveal) |
| Manga Timeline | Chronological date filtering and real anchor selection on a local timeline | [Open](./manga-timeline/index.html) | [Folder](./manga-timeline) |
| Contrast Proof | Accurate sRGB WCAG contrast with actual color preview and reversible swap | [Open](./contrast-proof/index.html) | [Folder](./contrast-proof) |
| Paper Layout | Native paper size and orientation with aspect-accurate sheet preview | [Open](./paper-layout/index.html) | [Folder](./paper-layout) |

## Install
The planned package names are listed per component; the full kit is `@brajesh31-dev/koma-press-ui`. They are not yet published on npm. To install the source now:

```sh
git clone https://github.com/brajesh31-dev/koma-press-ui.git
cd koma-press-ui
npm pack ./panel-cut
npm pack ./speech-note
npm pack ./station-nav
npm pack ./ink-search
npm pack ./paper-bookmark
npm pack ./gutter-fold
npm pack ./print-count
npm pack ./ink-compare
npm pack ./ink-toast
npm pack ./chapter-pagination
npm pack ./sealed-password
npm pack ./drop-proof
npm pack ./edition-select
npm pack ./reading-progress
npm pack ./trail-breadcrumb
npm pack ./ledger-sort
npm pack ./print-filter
npm pack ./cut-confirm
npm pack ./calendar-ticket
npm pack ./panel-order
npm pack ./print-rating
npm pack ./proof-wizard
npm pack ./ink-tag-input
npm pack ./ink-address
npm pack ./receipt-reveal
npm pack ./manga-timeline
npm pack ./contrast-proof
npm pack ./paper-layout
npm pack
```

Every component has HTML, JavaScript, CSS, its own WebP artwork, documentation and package metadata. No external runtime dependency.

## Design system
Cream paper, one vermilion spot ink, strong black gutters, hand-inked fictional manga composition. Animation responds to a real interaction, with a coherent reverse path and optional sound. Never rely on sound or artwork alone to convey state. See [motion](docs/motion.md) and [accessibility](docs/accessibility.md).

## Development
```sh
python -m http.server 8000
```
Open the gallery and use keyboard and pointer controls. CI tests the interaction at desktop and narrow widths, packs every package, and publishes the verified gallery from Actions.

## License
MIT for original code; see [NOTICE](NOTICE.md) for artwork and synthesized audio.
