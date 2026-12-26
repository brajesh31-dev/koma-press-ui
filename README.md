# Koma Press UI

**A source-first manga-print UI library by Brajesh Kumar, with original fictional illustration, tactile ink choreography and 180 reusable, functional browser controls.** Navigation, selection, forms, data inspection, editing, charts, typography and local media studies share the visual language of a printed editorial workshop. The components are not generic screenshots; their actual native controls or reusable elements change state in response to interaction.

[Live gallery](https://brajesh31-dev.github.io/koma-press-ui/) · [Component documentation](./panel-cut/README.md)

<p align="center">
  <img src="panel-cut/arrival.webp" width="30%" alt="Original illustrated manga chapter panel">
  <img src="station-nav/bookshop.webp" width="30%" alt="Original rainbound bookshop scene">
  <img src="ink-compare/rooftop-tone.webp" width="30%" alt="Original inked manga printing plate">
</p>

<p align="center">
  <a href="https://brajesh31-dev.github.io/koma-press-ui/">Explore the live gallery</a> ·
  <a href="docs/integration.md">Integration guide</a> ·
  <a href="docs/motion.md">Motion design</a> ·
  <a href="docs/accessibility.md">Accessibility</a>
</p>

## Table of contents

- [Source status](#source-status)
- [Project structure](#project-structure)
- [Choose a control by task](#choose-a-control-by-task)
- [Components — complete 180-item index](#components)
- [Install and local review](#install)
- [Design system](#design-system)
- [Integration and accessibility](#integration-and-accessibility)
- [Development and verification](#development)
- [Privacy, governance and support](#privacy-governance-and-support)
- [License and artwork](#license)

## Source status

| Scope | Audited baseline |
|---|---:|
| Independent standalone control directories | 180 |
| Root umbrella source manifest | 1 |
| Existing component count change in this maintenance | 0 |
| Public npm release asserted | 0 |

The source baseline for this maintenance is commit `6b00951`; all 180 source directories and the umbrella manifest were enumerated. The gallery deployment and package distribution are separately verified outcomes, not inferred from local files or planned package names. Existing source, design, art, controls and their semantics are retained; this documentation maintenance adds no new component. The intended original-code distribution must exclude illustration assets and media and pass a separate archive audit.

## Project structure

The root gallery displays the actual standalone demos and filters by category, not pre-rendered screenshots. Each component ships its own HTML, CSS, JavaScript, original WebP assets, package manifest and usage documentation. Runtime dependencies are not required.

```text
koma-press-ui/
├── index.html          Interactive component gallery
├── gallery.js          Search and category filtering
├── <component>/        Independent source, artwork, package and README
├── docs/               Architecture, accessibility, integration and choreography
├── tools/              Catalog, browser and clean-package verification
└── .github/workflows/  Required GitHub Actions verification and Pages deployment
```

See the [architecture](docs/architecture.md), [test gates](docs/testing.md), and [completed collection roadmap](docs/roadmap.md). Planned component names are not release claims.

## Choose a control by task

Start from the functional job before selecting visual metaphor. The gallery supports accent-insensitive search and category filtering, with plain-language aliases for common tasks such as “resize sidebar,” “show hide password,” “accordion,” or “delete draft.”

| Need | Existing starting point | Actual behavior |
|---|---|---|
| Navigate chapters | [Panel Cut](panel-cut/README.md) | Tab selection, associated panels and reversible transitions |
| Search a catalog | [Ink Search](ink-search/README.md) | Query filtering, keyboard active option and modal focus return |
| Edit a draft safely | [Inline Edit](inline-edit/README.md) / [Cut Confirm](cut-confirm/README.md) | Commit/cancel/Undo local state |
| Compare paper proofs | [Ink Compare](ink-compare/README.md) | Accessible aligned image comparison range |
| Resize a workspace | [Press Split](press-split/README.md) | Actual sidebar sizing and reset |
| Validate a form | [Inline Validation Summary](inline-validation-summary/README.md) | Native validity, visible errors and focus links |
| Inspect data | [Dataset Diff Table](dataset-diff-table/README.md) / [CSV Import Preview](csv-import-preview/README.md) | Actual local data and result preview |
| Audit accessibility | [Keyboard Focus Order Inspector](keyboard-focus-order-inspector/README.md) | Actual focus traversal recording within the demo |
| Find an installed source path | [Manifest Index Export](manifest-index-export/README.md) | Searchable generated package index |

These examples are starting points: each own README describes what is actually implemented. No generic API is implied by a shared visual theme.

## Components

180 implemented controls in the completed collection. The gallery source includes category and text filtering; each component retains its full-width interactive preview. The [manifest index exporter](./manifest-index-export/index.html) lists and downloads the exact package catalog.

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
| Frame Carousel | Horizontal media carousel with native navigation, swipe and keyboard | [Open](./frame-carousel/index.html) | [Folder](./frame-carousel) |
| Margin Tooltip | Delayed native contextual help for manga proofing | [Open](./margin-tooltip/index.html) | [Folder](./margin-tooltip) |
| Reference Copy | Exact clipboard copy and truthful permission-denied manual selection | [Open](./reference-copy/index.html) | [Folder](./reference-copy) |
| Night Mode Switch | Scoped actual dark/light reading theme and optional device preference | [Open](./night-mode-switch/index.html) | [Folder](./night-mode-switch) |
| Print Rating | Native rating radio input with actual form value and reset | [Open](./print-rating/index.html) | [Folder](./print-rating) |
| Proof Wizard | Validating multi-step local form with exact preserved values and review | [Open](./proof-wizard/index.html) | [Folder](./proof-wizard) |
| Ink Tag Input | Normalized independent editable tags with limits and repeated FormData | [Open](./ink-tag-input/index.html) | [Folder](./ink-tag-input) |
| Ink Address | Native labeled numeric-text input with leading-zero preservation, paste, validation | [Open](./ink-address/index.html) | [Folder](./ink-address) |
| Receipt Reveal | Integer-cent receipt arithmetic, reversible native disclosure and print view | [Open](./receipt-reveal/index.html) | [Folder](./receipt-reveal) |
| Manga Timeline | Chronological date filtering and real anchor selection on a local timeline | [Open](./manga-timeline/index.html) | [Folder](./manga-timeline) |
| Contrast Proof | Accurate sRGB WCAG contrast with actual color preview and reversible swap | [Open](./contrast-proof/index.html) | [Folder](./contrast-proof) |
| Paper Layout | Native paper size and orientation with aspect-accurate sheet preview | [Open](./paper-layout/index.html) | [Folder](./paper-layout) |
| Ink Text Limit | Native byte-limited label validation and exact accepted form value | [Open](./ink-text-limit/index.html) | [Folder](./ink-text-limit) |
| Type Scale | Adjustable type scale from 80–160% with live preview and reset | [Open](./type-scale/index.html) | [Folder](./type-scale) |
| Panel Zoom | Bounded real zoom and pan with native range/buttons and centered reset | [Open](./panel-zoom/index.html) | [Folder](./panel-zoom) |
| Press Split | Actual sidebar sizing with accessible separator and reset | [Open](./press-split/index.html) | [Folder](./press-split) |
| Speech Bubble Alignment | Real left/center/right alignment choice applied to preview paragraphs | [Open](./speech-bubble-alignment/index.html) | [Folder](./speech-bubble-alignment) |
| Margin Meter | Native margin slider applying exact CSS variable values | [Open](./margin-meter/index.html) | [Folder](./margin-meter) |
| Sound Level | Opt-in synthesized sound with native range gain and mute | [Open](./sound-level/index.html) | [Folder](./sound-level) |
| Ink Swatches | Named native palette choices and actual rendered color sample | [Open](./ink-swatches/index.html) | [Folder](./ink-swatches) |
| Ledger Columns | Actual native table column visibility controls | [Open](./ledger-columns/index.html) | [Folder](./ledger-columns) |
| Inline Edit | Real inline edit with validation, save/cancel and Undo | [Open](./inline-edit/index.html) | [Folder](./inline-edit) |
| Issue Actions | Actual flag, duplicate and move-to-top actions in a keyboard-accessible menu | [Open](./issue-actions/index.html) | [Folder](./issue-actions) |
| Draft History | Labeled real local draft snapshots and exact restore/Undo | [Open](./draft-history/index.html) | [Folder](./draft-history) |
| Pick List Transfer | Ordered available/chosen transfer with native checkboxes and form values | [Open](./pick-list-transfer/index.html) | [Folder](./pick-list-transfer) |
| Manga Back-to-Top | Real scroll threshold and keyboard-accessible return to top | [Open](./manga-back-to-top/index.html) | [Folder](./manga-back-to-top) |
| Section Index | Real section links and current-location tracking | [Open](./section-index/index.html) | [Folder](./section-index) |
| Manga Character Counter | Actual grapheme, word and sentence counts with transparent fallback | [Open](./manga-character-counter/index.html) | [Folder](./manga-character-counter) |
| Print Time Estimate | Real pages, copies and press-rate calculation with native validation | [Open](./print-time-estimate/index.html) | [Folder](./print-time-estimate) |
| Inline Validation Summary | Native required input errors with summary links focusing offending fields | [Open](./inline-validation-summary/index.html) | [Folder](./inline-validation-summary) |
| Display Empty State | Distinguishes real empty shelf, empty view and no search matches | [Open](./display-empty-state/index.html) | [Folder](./display-empty-state) |
| Receipt Currency | Formats a fixed amount with actual Intl locale/currency values, no FX | [Open](./receipt-currency/index.html) | [Folder](./receipt-currency) |
| Local File Digest | Computes genuine SHA-256 and exact byte count locally | [Open](./local-file-digest/index.html) | [Folder](./local-file-digest) |
| Channel Preferences | Independent native channel checkboxes and actual form values | [Open](./channel-preferences/index.html) | [Folder](./channel-preferences) |
| Reference URL | Native HTTP/HTTPS-only URL validation and exact local preview | [Open](./reference-url/index.html) | [Folder](./reference-url) |
| Export Split Button | Actual local text or JSON download with accurate object URL lifecycle | [Open](./export-split-button/index.html) | [Folder](./export-split-button) |
| Manga Glossary | Semantic searchable glossary with actual terms and alphabetical jump links | [Open](./manga-glossary/index.html) | [Folder](./manga-glossary) |
| Ink Progress Steps | Real controlled step statuses, optional skipping and exact advance/Undo | [Open](./ink-progress-steps/index.html) | [Folder](./ink-progress-steps) |
| Proof Checklist | Native checklist with indeterminate master and disabled item handling | [Open](./proof-checklist/index.html) | [Folder](./proof-checklist) |
| Offset Grid | Real responsive column preference with bounded available choices | [Open](./offset-grid/index.html) | [Folder](./offset-grid) |
| Ink Calendar Grid | Actual date grid with month/year navigation and unavailable dates | [Open](./ink-calendar-grid/index.html) | [Folder](./ink-calendar-grid) |
| Form Draft Save | Consent-based real browser draft save, restore and clear | [Open](./form-draft-save/index.html) | [Folder](./form-draft-save) |
| Input Mask | Actual leading-zero fictional reference formatting and unmasked form value | [Open](./input-mask/index.html) | [Folder](./input-mask) |
| Ink Color Input | Native color input synchronized with validated editable hex and proof preview | [Open](./ink-color-input/index.html) | [Folder](./ink-color-input) |
| Viewport Proof | Resize a real preview container without changing the browser viewport | [Open](./viewport-proof/index.html) | [Folder](./viewport-proof) |
| Language Selector | Switch a locally translated dispatch between English, Japanese and Arabic | [Open](./language-selector/index.html) | [Folder](./language-selector) |
| Jump to Page | Open an exact valid numbered folio | [Open](./jump-to-page/index.html) | [Folder](./jump-to-page) |
| Horizontal Tab Overflow | Scroll a long tab strip without changing selection | [Open](./horizontal-tab-overflow/index.html) | [Folder](./horizontal-tab-overflow) |
| Text Direction | Preview genuine LTR, RTL and auto direction | [Open](./text-direction/index.html) | [Folder](./text-direction) |
| Gallery Density | Choose actual comfortable or compact card geometry | [Open](./gallery-density/index.html) | [Folder](./gallery-density) |
| Cascading Select | Enable a series only for its selected imprint | [Open](./cascading-select/index.html) | [Folder](./cascading-select) |
| Editable Chip List | Rename, remove or undo ordered local labels | [Open](./editable-chip-list/index.html) | [Folder](./editable-chip-list) |
| Subtitle Cue Sheet | Edit non-overlapping timed text and export WebVTT | [Open](./subtitle-cue-sheet/index.html) | [Folder](./subtitle-cue-sheet) |
| Press Clock | Choose a local time with an actual reversible dial | [Open](./press-clock/index.html) | [Folder](./press-clock) |
| Press Duration | Edit bounded whole-minute durations | [Open](./press-duration/index.html) | [Folder](./press-duration) |
| Dispatch Time Zone | Convert local clock values across IANA time zones | [Open](./dispatch-time-zone/index.html) | [Folder](./dispatch-time-zone) |
| Press Weekdays | Preview actual selected weekday dates in a bounded interval | [Open](./press-weekdays/index.html) | [Folder](./press-weekdays) |
| Imprint Month | Select a bounded archive month and year | [Open](./imprint-month/index.html) | [Folder](./imprint-month) |
| Edition Week | Select an ISO week and display its true seven dates | [Open](./edition-week/index.html) | [Folder](./edition-week) |
| Press Slot Grid | Select an open slot in an actual availability matrix | [Open](./press-slot-grid/index.html) | [Folder](./press-slot-grid) |
| Image Inspector | Read actual decoded local image dimensions, bytes and orientation | [Open](./image-inspector/index.html) | [Folder](./image-inspector) |
| Crop Window | Crop a real local image and download exact pixels | [Open](./crop-window/index.html) | [Folder](./crop-window) |
| Turn Negative | Rotate or flip local pixels and download transformed PNG | [Open](./turn-negative/index.html) | [Folder](./turn-negative) |
| Press Compression | Measure actual JPEG or WebP compression and download it | [Open](./press-compression/index.html) | [Folder](./press-compression) |
| Export Filename | Validate a portable filename and download exact content | [Open](./export-filename/index.html) | [Folder](./export-filename) |
| Attachment Sequence | Reorder actual local file objects in form submission order | [Open](./attachment-sequence/index.html) | [Folder](./attachment-sequence) |
| Notation Pairs | Edit coupled term and definition pairs with real validation | [Open](./notation-pairs/index.html) | [Folder](./notation-pairs) |
| Proof Lanes | Move actual proof jobs across bounded status lanes | [Open](./proof-lanes/index.html) | [Folder](./proof-lanes) |
| Proof Row Select | Select visible filtered rows without losing hidden choices | [Open](./proof-row-select/index.html) | [Folder](./proof-row-select) |
| Proof Cell Edit | Edit quantities and calculate exact integer-cent row totals | [Open](./proof-cell-edit/index.html) | [Folder](./proof-cell-edit) |
| Ledger Widths | Resize real bounded table columns without losing content | [Open](./ledger-widths/index.html) | [Folder](./ledger-widths) |
| Proof Row Details | Expand independent inspection rows and preserve matching job IDs | [Open](./proof-row-details/index.html) | [Folder](./proof-row-details) |
| Proof Tree | Expand nested nodes and select a real path | [Open](./proof-tree/index.html) | [Folder](./proof-tree) |
| Binding Checklist | Scoped bulk selection and mixed parent states | [Open](./binding-checklist/index.html) | [Folder](./binding-checklist) |
| Press File Intake | Accept or reject files with explicit reasons and exact deduplication | [Open](./press-file-intake/index.html) | [Folder](./press-file-intake) |
| Chapter Snap | Native multi-visible chapter strip with settled active chapter | [Open](./chapter-snap/index.html) | [Folder](./chapter-snap) |
| Animation Timeline | Control an authored three-track panel animation at its real elapsed position | [Open](./animation-timeline/index.html) | [Folder](./animation-timeline) |
| Margin Annotation | Attach editable local notes to exact passage IDs | [Open](./margin-annotation/index.html) | [Folder](./margin-annotation) |
| Press Stopwatch | Time actual elapsed runs, capture laps and split times with pause, resume and reset | [Open](./press-stopwatch/index.html) | [Folder](./press-stopwatch) |
| Signature Allocation | Transfer whole paper signatures across three piles while conserving the total | [Open](./signature-allocation/index.html) | [Folder](./signature-allocation) |
| Press Audio Transport | Play, pause, seek and skip a locally generated audio recording | [Open](./press-audio-transport/index.html) | [Folder](./press-audio-transport) |
| Paper Measure | Convert real print length across mm, cm, inches and points | [Open](./paper-measure/index.html) | [Folder](./paper-measure) |
| Press Countdown | Count down from a configured duration using a monotonic deadline | [Open](./press-countdown/index.html) | [Folder](./press-countdown) |
| Interval Cues | Run a genuine timed sequence of work and rest phases with skip and rounds | [Open](./interval-cues/index.html) | [Folder](./interval-cues) |
| Ink Stereo Balance | Adjust real equal-power stereo output between left and right audio channels | [Open](./ink-stereo-balance/index.html) | [Folder](./ink-stereo-balance) |
| Tape Loop Region | Set valid start and end bounds for real repeating local PCM playback | [Open](./tape-loop-region/index.html) | [Folder](./tape-loop-region) |
| Press Playback Rate | Change actual local audio playback speed and compare listening time with recording position | [Open](./press-playback-rate/index.html) | [Folder](./press-playback-rate) |
| Waveform Cut | Select, audition and download exact sample bounds as a WAV | [Open](./waveform-cut/index.html) | [Folder](./waveform-cut) |
| Fade Envelope | Apply genuine fade-in and fade-out, compare amplitude, audition and export processed audio | [Open](./fade-envelope/index.html) | [Folder](./fade-envelope) |
| Press Metronome | Schedule audible local accented clicks at selectable BPM and beats per measure | [Open](./press-metronome/index.html) | [Folder](./press-metronome) |
| Contact Sheet Builder | Arrange real local image pixels in a selected grid and export composited PNG | [Open](./contact-sheet-builder/index.html) | [Folder](./contact-sheet-builder) |
| Metadata-Clean Copy | Re-encode decoded image pixels into a fresh PNG and measure known PNG text/Exif chunks | [Open](./metadata-clean-copy/index.html) | [Folder](./metadata-clean-copy) |
| Batch Digest Queue | Hash real local files sequentially, cancel and export digests | [Open](./batch-digest-queue/index.html) | [Folder](./batch-digest-queue) |
| Image Matte | Composite transparent pixels over a selected opaque matte and export JPEG | [Open](./image-matte/index.html) | [Folder](./image-matte) |
| Pixel Sampler | Read actual decoded pixel RGBA values using pointer, coordinates or keyboard | [Open](./pixel-sampler/index.html) | [Folder](./pixel-sampler) |
| Palette Extractor | Extract measured dominant sampled color groups with counts, hex and JSON export | [Open](./palette-extractor/index.html) | [Folder](./palette-extractor) |
| Image Resize | Resize local image to actual selected dimensions, preserve fit or stretch and export PNG | [Open](./image-resize/index.html) | [Folder](./image-resize) |
| Channel Inspector | Extract true red, green, blue or alpha byte values as opaque grayscale PNG | [Open](./channel-inspector/index.html) | [Folder](./channel-inspector) |
| Image Overlay | Blend a second local image over actual base pixels with selected opacity and PNG export | [Open](./image-overlay/index.html) | [Folder](./image-overlay) |
| Image Histogram | Count actual image brightness bins, inspect exact pixel counts and export JSON | [Open](./image-histogram/index.html) | [Folder](./image-histogram) |
| Recurrence Preview | Preview true weekly/monthly recurrence with month-end clamping and CSV export | [Open](./recurrence-preview/index.html) | [Folder](./recurrence-preview) |
| Business Day Counter | Count real Gregorian weekdays and weekends with explicit end-date inclusion | [Open](./business-day-counter/index.html) | [Folder](./business-day-counter) |
| Date Range Picker | Choose a valid arrival/departure range with dynamic bounds and real night presets | [Open](./date-range-picker/index.html) | [Folder](./date-range-picker) |
| Schedule Overlap | Measure actual overlap of two same-day time sessions in minutes | [Open](./schedule-overlap/index.html) | [Folder](./schedule-overlap) |
| Reading Session Log | Record actual elapsed reading sessions, persist completed history, remove and total entries | [Open](./reading-session-log/index.html) | [Folder](./reading-session-log) |
| Percentage Calculator | Compute percentage of, part as percent and signed relative change with exact local result | [Open](./percentage-calculator/index.html) | [Folder](./percentage-calculator) |
| Aspect Ratio Calculator | Compute exact rounded proportional dimensions with one dimension locked | [Open](./aspect-ratio-calculator/index.html) | [Folder](./aspect-ratio-calculator) |
| Print Shipping Weight | Estimate paper and packing mass from entered dimensions, GSM, count and tare | [Open](./print-shipping-weight/index.html) | [Folder](./print-shipping-weight) |
| Discount and Tax | Calculate unit subtotal, discount, after-discount tax and total with exact cent rounding | [Open](./discount-tax-calculator/index.html) | [Folder](./discount-tax-calculator) |
| Budget Breakdown | Edit bounded named expenses and calculate actual spent/remaining integer cents | [Open](./budget-breakdown/index.html) | [Folder](./budget-breakdown) |
| Dual Numeric Range | Set actual lower/upper integer values with a minimum gap and exact FormData | [Open](./dual-numeric-range/index.html) | [Folder](./dual-numeric-range) |
| Password Confirmation | Compare two masked demo password entries for exact match and length without secret serialization | [Open](./password-confirmation/index.html) | [Folder](./password-confirmation) |
| Consent Summary | Review real named required and optional demo choices before local confirmation | [Open](./consent-summary/index.html) | [Folder](./consent-summary) |
| FormData Review | Review native serialized fields and repeated values, validate then export actual JSON | [Open](./formdata-review/index.html) | [Folder](./formdata-review) |
| Dirty State Guard | Compare local draft against saved snapshot and guard dirty navigation with save/discard/keep | [Open](./dirty-state-guard/index.html) | [Folder](./dirty-state-guard) |
| Proof Selection Limit | Enforce a real maximum of three selected native proof checkboxes | [Open](./proof-selection-limit/index.html) | [Folder](./proof-selection-limit) |
| Dependent Numeric Bounds | Stock-specific minimum, maximum and increment validation with named valid form data | [Open](./dependent-numeric-bounds/index.html) | [Folder](./dependent-numeric-bounds) |
| Deadline Difference | Signed actual UTC deadline difference with swap and reset | [Open](./deadline-difference/index.html) | [Folder](./deadline-difference) |
| Dataset Diff Table | Compare keyed record sets and filter actual added, removed, changed and unchanged rows | [Open](./dataset-diff-table/index.html) | [Folder](./dataset-diff-table) |
| Sparkline | Actual numeric series sparkline with selectable sample and accessible values | [Open](./sparkline/index.html) | [Folder](./sparkline) |
| Bar Chart | Editable signed bar values with real shared zero baseline and exact selected category | [Open](./bar-chart/index.html) | [Folder](./bar-chart) |
| Stacked Bars | Actual group category quantities and visible subtotals with keyboard legend filtering | [Open](./stacked-bars/index.html) | [Folder](./stacked-bars) |
| Donut Allocation Chart | Actual proportional allocation ring, numeric table and category selection | [Open](./donut-allocation-chart/index.html) | [Folder](./donut-allocation-chart) |
| Heatmap | Editable numeric heatmap with keyboard cell selection, fixed scale and exact values | [Open](./heatmap/index.html) | [Folder](./heatmap) |
| Rank with Ties | Actual competition or dense rank computation for tied scores and direction | [Open](./rank-with-ties/index.html) | [Folder](./rank-with-ties) |
| Missing Data Inspector | Actual absent/null/blank versus zero/false/present classifications with filters | [Open](./missing-data-inspector/index.html) | [Folder](./missing-data-inspector) |
| CSV Import Preview | Local CSV file or text parser with quoted cells, column checks and accessible preview | [Open](./csv-import-preview/index.html) | [Folder](./csv-import-preview) |
| CSV Export | Editable local records with RFC-style quoted CSV, optional formula protection and actual download | [Open](./csv-export/index.html) | [Folder](./csv-export) |
| JSON Validator | Native JSON syntax validation with actual structure statistics and parser diagnostics | [Open](./json-validator/index.html) | [Folder](./json-validator) |
| Delimiter Sniffer | Quote-aware delimiter evidence and conservative ambiguous or inconsistent detection | [Open](./delimiter-sniffer/index.html) | [Folder](./delimiter-sniffer) |
| Text Find/Replace | Literal find and replace with match stepping, Unicode whole word options and undo | [Open](./text-find-replace/index.html) | [Folder](./text-find-replace) |
| Multi-step Undo/Redo | Bounded automatic edit history with actual multi-step undo, redo and branching | [Open](./multi-step-undo-redo/index.html) | [Folder](./multi-step-undo-redo) |
| Duplicate List Checker | Actual duplicate grouping with optional normalization and original row references | [Open](./duplicate-list-checker/index.html) | [Folder](./duplicate-list-checker) |
| Character Category Inspector | Grapheme segmentation with Unicode category analysis and exact selected cluster code points | [Open](./character-category-inspector/index.html) | [Folder](./character-category-inspector) |
| Tag Cloud Filter | Multi-tag AND/OR filters with real facet counts and result membership | [Open](./tag-cloud-filter/index.html) | [Folder](./tag-cloud-filter) |
| Favorite Collection Manager | Multi-item favorites collection independent of a single bookmark toggle | [Open](./favorite-collection-manager/index.html) | [Folder](./favorite-collection-manager) |
| Recent Item History | Actual local detail navigation with bounded recent-item history and reopen actions | [Open](./recent-item-history/index.html) | [Folder](./recent-item-history) |
| Pinned Quick Actions | Custom pinned action toolbar with real document transformations and ordering | [Open](./pinned-quick-actions/index.html) | [Folder](./pinned-quick-actions) |
| List Grouping | Actual record grouping by chosen key with group counts and expansion controls | [Open](./list-grouping/index.html) | [Folder](./list-grouping) |
| Overflow Action Toolbar | Responsive measured toolbar moves real action buttons into an accessible disclosure | [Open](./overflow-action-toolbar/index.html) | [Folder](./overflow-action-toolbar) |
| Side Sheet | Native modal side drawer editing actual local record with commit/cancel | [Open](./side-sheet/index.html) | [Folder](./side-sheet) |
| Native Popover Action | Native auto popover with real proof status selection and light dismissal | [Open](./native-popover-action/index.html) | [Folder](./native-popover-action) |
| Dismissible Banner | Dismissible notice with local persistence and explicit restoration | [Open](./dismissible-banner/index.html) | [Folder](./dismissible-banner) |
| Keyboard Focus Order Inspector | Actual bounded keyboard Tab focus audit recording control names and missing items | [Open](./keyboard-focus-order-inspector/index.html) | [Folder](./keyboard-focus-order-inspector) |
| Sticky Action Header | Real sticky actions and scroll-driven active station with per-station review state | [Open](./sticky-action-header/index.html) | [Folder](./sticky-action-header) |
| Nested Mega Menu | Nested category disclosure navigation with actual selected details and hierarchical Escape | [Open](./nested-mega-menu/index.html) | [Folder](./nested-mega-menu) |
| Collapsible Aside | Actual responsive nonmodal collapsible aside and reference action state | [Open](./collapsible-aside/index.html) | [Folder](./collapsible-aside) |
| Reading Focus Mode | Actual focus reading layout preserves paragraph position and selected article text | [Open](./reading-focus-mode/index.html) | [Folder](./reading-focus-mode) |
| Letter Spacing Proof | Actual CSS tracking and measured rendered single-line width versus baseline | [Open](./letter-spacing-proof/index.html) | [Folder](./letter-spacing-proof) |
| Line Height Proof | Actual CSS line-height and measured wrapped text-block height | [Open](./line-height-proof/index.html) | [Folder](./line-height-proof) |
| Indentation Proof | Actual CSS first-line indentation and rendered glyph offset | [Open](./indentation-proof/index.html) | [Folder](./indentation-proof) |
| Hyphenation Proof | Native CSS hyphenation controls with language and measurable wrapping effects | [Open](./hyphenation-proof/index.html) | [Folder](./hyphenation-proof) |
| Font Family Proof | Native generic font family selector and measured text metrics | [Open](./font-family-proof/index.html) | [Folder](./font-family-proof) |
| Text Emphasis Editor | Real selected-text emphasis ranges with overlapping marks and safe literal preview | [Open](./text-emphasis-editor/index.html) | [Folder](./text-emphasis-editor) |
| Code Wrap Preview | Actual preformatted code wrapping and measured horizontal overflow | [Open](./code-wrap-preview/index.html) | [Folder](./code-wrap-preview) |
| Manifest Index Export | Actual generated component package index with search and exact JSON download | [Open](./manifest-index-export/index.html) | [Folder](./manifest-index-export) |
| Keyboard Shortcut Finder | Searchable reference of actual implemented Koma Press keyboard operations | [Open](./keyboard-shortcut-finder/index.html) | [Folder](./keyboard-shortcut-finder) |
| Shortcut Recorder | Actual scoped keyboard chord recording, local conflict checks and test action | [Open](./shortcut-recorder/index.html) | [Folder](./shortcut-recorder) |
| Focusable Reading Order | Actual visual versus DOM focus order comparison and repair | [Open](./focusable-reading-order/index.html) | [Folder](./focusable-reading-order) |
| Image Lightbox | Native full-image modal gallery with actual image navigation, dimensions and focus restoration | [Open](./image-lightbox/index.html) | [Folder](./image-lightbox) |

## Install
The planned package names are listed per component; the full kit is `@brajesh31-dev/koma-press-ui`. They are not yet published on npm. To install the source now:

```sh
git clone https://github.com/brajesh31-dev/koma-press-ui.git
cd koma-press-ui
npm pack --offline --ignore-scripts ./panel-cut
npm pack --offline --ignore-scripts ./speech-note
npm pack --offline --ignore-scripts ./station-nav
npm pack --offline --ignore-scripts ./ink-search
npm pack --offline --ignore-scripts ./paper-bookmark
npm pack --offline --ignore-scripts ./gutter-fold
npm pack --offline --ignore-scripts ./print-count
npm pack --offline --ignore-scripts ./ink-compare
npm pack --offline --ignore-scripts ./ink-toast
npm pack --offline --ignore-scripts ./chapter-pagination
npm pack --offline --ignore-scripts ./sealed-password
npm pack --offline --ignore-scripts ./drop-proof
npm pack --offline --ignore-scripts ./edition-select
npm pack --offline --ignore-scripts ./reading-progress
npm pack --offline --ignore-scripts ./trail-breadcrumb
npm pack --offline --ignore-scripts ./ledger-sort
npm pack --offline --ignore-scripts ./print-filter
npm pack --offline --ignore-scripts ./cut-confirm
npm pack --offline --ignore-scripts ./calendar-ticket
npm pack --offline --ignore-scripts ./panel-order
npm pack --offline --ignore-scripts ./print-rating
npm pack --offline --ignore-scripts ./proof-wizard
npm pack --offline --ignore-scripts ./ink-tag-input
npm pack --offline --ignore-scripts ./ink-address
npm pack --offline --ignore-scripts ./receipt-reveal
npm pack --offline --ignore-scripts ./manga-timeline
npm pack --offline --ignore-scripts ./contrast-proof
npm pack --offline --ignore-scripts ./paper-layout
npm pack --offline --ignore-scripts ./frame-carousel
npm pack --offline --ignore-scripts ./margin-tooltip
npm pack --offline --ignore-scripts ./reference-copy
npm pack --offline --ignore-scripts ./night-mode-switch
npm pack --offline --ignore-scripts ./ink-text-limit
npm pack --offline --ignore-scripts ./type-scale
npm pack --offline --ignore-scripts ./panel-zoom
npm pack --offline --ignore-scripts ./press-split
npm pack --offline --ignore-scripts ./speech-bubble-alignment
npm pack --offline --ignore-scripts ./margin-meter
npm pack --offline --ignore-scripts ./sound-level
npm pack --offline --ignore-scripts ./ink-swatches
npm pack --offline --ignore-scripts ./ledger-columns
npm pack --offline --ignore-scripts ./inline-edit
npm pack --offline --ignore-scripts ./issue-actions
npm pack --offline --ignore-scripts ./draft-history
npm pack --offline --ignore-scripts ./pick-list-transfer
npm pack --offline --ignore-scripts ./manga-back-to-top
npm pack --offline --ignore-scripts ./section-index
npm pack --offline --ignore-scripts ./manga-character-counter
npm pack --offline --ignore-scripts ./print-time-estimate
npm pack --offline --ignore-scripts ./inline-validation-summary
npm pack --offline --ignore-scripts ./display-empty-state
npm pack --offline --ignore-scripts ./receipt-currency
npm pack --offline --ignore-scripts ./local-file-digest
npm pack --offline --ignore-scripts ./channel-preferences
npm pack --offline --ignore-scripts ./reference-url
npm pack --offline --ignore-scripts ./export-split-button
npm pack --offline --ignore-scripts ./manga-glossary
npm pack --offline --ignore-scripts ./ink-progress-steps
npm pack --offline --ignore-scripts ./proof-checklist
npm pack --offline --ignore-scripts ./offset-grid
npm pack --offline --ignore-scripts ./ink-calendar-grid
npm pack --offline --ignore-scripts ./form-draft-save
npm pack --offline --ignore-scripts ./input-mask
npm pack --offline --ignore-scripts ./ink-color-input
npm pack --offline --ignore-scripts ./viewport-proof
npm pack --offline --ignore-scripts ./language-selector
npm pack --offline --ignore-scripts ./jump-to-page
npm pack --offline --ignore-scripts ./horizontal-tab-overflow
npm pack --offline --ignore-scripts ./text-direction
npm pack --offline --ignore-scripts ./gallery-density
npm pack --offline --ignore-scripts ./cascading-select
npm pack --offline --ignore-scripts ./editable-chip-list
npm pack --offline --ignore-scripts ./subtitle-cue-sheet
npm pack --offline --ignore-scripts ./press-clock
npm pack --offline --ignore-scripts ./press-duration
npm pack --offline --ignore-scripts ./dispatch-time-zone
npm pack --offline --ignore-scripts ./press-weekdays
npm pack --offline --ignore-scripts ./imprint-month
npm pack --offline --ignore-scripts ./edition-week
npm pack --offline --ignore-scripts ./press-slot-grid
npm pack --offline --ignore-scripts ./image-inspector
npm pack --offline --ignore-scripts ./crop-window
npm pack --offline --ignore-scripts ./turn-negative
npm pack --offline --ignore-scripts ./press-compression
npm pack --offline --ignore-scripts ./export-filename
npm pack --offline --ignore-scripts ./attachment-sequence
npm pack --offline --ignore-scripts ./notation-pairs
npm pack --offline --ignore-scripts ./proof-lanes
npm pack --offline --ignore-scripts ./proof-row-select
npm pack --offline --ignore-scripts ./proof-cell-edit
npm pack --offline --ignore-scripts ./ledger-widths
npm pack --offline --ignore-scripts ./proof-row-details
npm pack --offline --ignore-scripts ./proof-tree
npm pack --offline --ignore-scripts ./binding-checklist
npm pack --offline --ignore-scripts ./press-file-intake
npm pack --offline --ignore-scripts ./chapter-snap
npm pack --offline --ignore-scripts ./animation-timeline
npm pack --offline --ignore-scripts ./margin-annotation
npm pack --offline --ignore-scripts ./press-stopwatch
npm pack --offline --ignore-scripts ./signature-allocation
npm pack --offline --ignore-scripts ./press-audio-transport
npm pack --offline --ignore-scripts ./paper-measure
npm pack --offline --ignore-scripts ./press-countdown
npm pack --offline --ignore-scripts ./interval-cues
npm pack --offline --ignore-scripts ./ink-stereo-balance
npm pack --offline --ignore-scripts ./tape-loop-region
npm pack --offline --ignore-scripts ./press-playback-rate
npm pack --offline --ignore-scripts ./waveform-cut
npm pack --offline --ignore-scripts ./fade-envelope
npm pack --offline --ignore-scripts ./press-metronome
npm pack --offline --ignore-scripts ./contact-sheet-builder
npm pack --offline --ignore-scripts ./metadata-clean-copy
npm pack --offline --ignore-scripts ./batch-digest-queue
npm pack --offline --ignore-scripts ./image-matte
npm pack --offline --ignore-scripts ./pixel-sampler
npm pack --offline --ignore-scripts ./palette-extractor
npm pack --offline --ignore-scripts ./image-resize
npm pack --offline --ignore-scripts ./channel-inspector
npm pack --offline --ignore-scripts ./image-overlay
npm pack --offline --ignore-scripts ./image-histogram
npm pack --offline --ignore-scripts ./recurrence-preview
npm pack --offline --ignore-scripts ./business-day-counter
npm pack --offline --ignore-scripts ./date-range-picker
npm pack --offline --ignore-scripts ./schedule-overlap
npm pack --offline --ignore-scripts ./reading-session-log
npm pack --offline --ignore-scripts ./percentage-calculator
npm pack --offline --ignore-scripts ./aspect-ratio-calculator
npm pack --offline --ignore-scripts ./print-shipping-weight
npm pack --offline --ignore-scripts ./discount-tax-calculator
npm pack --offline --ignore-scripts ./budget-breakdown
npm pack --offline --ignore-scripts ./dual-numeric-range
npm pack --offline --ignore-scripts ./password-confirmation
npm pack --offline --ignore-scripts ./consent-summary
npm pack --offline --ignore-scripts ./formdata-review
npm pack --offline --ignore-scripts ./dirty-state-guard
npm pack --offline --ignore-scripts ./proof-selection-limit
npm pack --offline --ignore-scripts ./dependent-numeric-bounds
npm pack --offline --ignore-scripts ./deadline-difference
npm pack --offline --ignore-scripts ./dataset-diff-table
npm pack --offline --ignore-scripts ./sparkline
npm pack --offline --ignore-scripts ./bar-chart
npm pack --offline --ignore-scripts ./stacked-bars
npm pack --offline --ignore-scripts ./donut-allocation-chart
npm pack --offline --ignore-scripts ./heatmap
npm pack --offline --ignore-scripts ./rank-with-ties
npm pack --offline --ignore-scripts ./missing-data-inspector
npm pack --offline --ignore-scripts ./csv-import-preview
npm pack --offline --ignore-scripts ./csv-export
npm pack --offline --ignore-scripts ./json-validator
npm pack --offline --ignore-scripts ./delimiter-sniffer
npm pack --offline --ignore-scripts ./text-find-replace
npm pack --offline --ignore-scripts ./multi-step-undo-redo
npm pack --offline --ignore-scripts ./duplicate-list-checker
npm pack --offline --ignore-scripts ./character-category-inspector
npm pack --offline --ignore-scripts ./tag-cloud-filter
npm pack --offline --ignore-scripts ./favorite-collection-manager
npm pack --offline --ignore-scripts ./recent-item-history
npm pack --offline --ignore-scripts ./pinned-quick-actions
npm pack --offline --ignore-scripts ./list-grouping
npm pack --offline --ignore-scripts ./overflow-action-toolbar
npm pack --offline --ignore-scripts ./side-sheet
npm pack --offline --ignore-scripts ./native-popover-action
npm pack --offline --ignore-scripts ./dismissible-banner
npm pack --offline --ignore-scripts ./keyboard-focus-order-inspector
npm pack --offline --ignore-scripts ./sticky-action-header
npm pack --offline --ignore-scripts ./nested-mega-menu
npm pack --offline --ignore-scripts ./collapsible-aside
npm pack --offline --ignore-scripts ./reading-focus-mode
npm pack --offline --ignore-scripts ./letter-spacing-proof
npm pack --offline --ignore-scripts ./line-height-proof
npm pack --offline --ignore-scripts ./indentation-proof
npm pack --offline --ignore-scripts ./hyphenation-proof
npm pack --offline --ignore-scripts ./font-family-proof
npm pack --offline --ignore-scripts ./text-emphasis-editor
npm pack --offline --ignore-scripts ./code-wrap-preview
npm pack --offline --ignore-scripts ./manifest-index-export
npm pack --offline --ignore-scripts ./keyboard-shortcut-finder
npm pack --offline --ignore-scripts ./shortcut-recorder
npm pack --offline --ignore-scripts ./focusable-reading-order
npm pack --offline --ignore-scripts ./image-lightbox
npm pack --offline --ignore-scripts
```

Every component has HTML, JavaScript, CSS, its own WebP artwork, documentation and package metadata. No external runtime dependency. The commands above generate local source-review archives from the existing manifests; these include illustration assets and **are not the proposed original-code-only distribution**. Keep local artwork-bearing archive inspection separate from publication. No public npm package is asserted. Do not upload these source archives to a registry or release merely because packing worked. See the actual [npm guide](docs/npm.md) for existing planned names and [integration](docs/integration.md) for source-first usage.

## Design system
Cream paper, one vermilion spot ink, strong black gutters, and hand-inked fictional manga composition. Select a metaphor that expresses the actual action: gutters expand for chapters, paper slips enter for notices, a printed cover receives a bookmark and a proof plate reveals the comparison. A layout or value must not be decorative only. Most components are self-contained; many use native semantic controls with small JS. Ownership of state, visual presentation, event payload, and accessibility are separate contracts.

![Original chapter panel](panel-cut/arrival.webp)

Choreography should follow committed state rather than a queued animation. Mid-transition reversals, disabled/invalid/empty states, keyboard focus and reduced motion matter as much as resting appearance. Existing sound-related source is a separate local demo feature, not a requirement for interaction; this maintenance adds or plays no audio. No artwork or audio is included in the proposed code-only distribution. See [motion](docs/motion.md) and [accessibility](docs/accessibility.md).

## Integration and accessibility

Serve a standalone component folder over HTTP and consult its README. Include its documented markup, corresponding CSS and exact module; several controls enhance real DOM, while others use native custom elements. For example, [Panel Cut](panel-cut/README.md) uses a `koma-panel-tabs` element with tablist buttons referencing unique panel IDs via aria-controls. It exposes value/select(key) and a user-initiated koma-change detail; do not assume those are available on every component.

Use the exact native value, validation, reset and cancellation behavior in a consumer. Test two independent instances and unique document IDs; some implementations require page markup and cannot simply be loaded as a tag. Check focus outlines, keyboard and touch, narrow widths, normal/reduced-motion settings, and the reverse path. A successful package install or structural test does not establish keyboard, visual or assistive technology conformance. [Integration](docs/integration.md) and [accessibility](docs/accessibility.md) include detailed implementation and review notes.

## Development

See [the npm install guide](docs/npm.md), [support](SUPPORT.md), [contribution guide](CONTRIBUTING.md), and [security reporting](SECURITY.md).
```sh
python -m http.server 8000 --bind 127.0.0.1
```
Open the gallery at http://127.0.0.1:8000/ and use keyboard and pointer controls. The command binds to localhost for isolated review. The existing [CI workflow](.github/workflows/gallery.yml) verifies catalog structure, integrated browser interactions, four deterministic standalone shards and offline clean package installs, then stages and deploys Pages only after successful gates. Consult [testing](docs/testing.md) for exact commands, dependencies, evidence and gaps. No current hosted result is implied by these instructions, and npm staging/submission is deferred.

## Privacy, governance and support

- [Developer documentation map](docs/README.md) — architecture, integration, testing, motion and boundaries.
- [Privacy](docs/privacy.md) — local files, storage, clipboard, forms and simulated actions.
- [Governance](docs/governance.md) — preserve 180 controls, review one actual path per commit and require meaningful evidence.
- [Security](SECURITY.md) — private reporting and safe local testing.
- [Contribution](CONTRIBUTING.md), [support](SUPPORT.md), [community conduct](CODE_OF_CONDUCT.md), [changelog](CHANGELOG.md) — maintain truthful scope and independent authorship.

## License
MIT for original code; see the existing [license](LICENSE) and [NOTICE](NOTICE.md) for artwork and historical synthesized audio implementation. No underlying artwork, font, external media or third-party rights are granted by this documentation. Proposed public distribution is verified original code only, without artwork/media, and npm publication is not asserted.

## Original code-only release boundary

Koma Press retains all 180 existing interactive illustrated source demos. The separately reviewed code-only registry roster covers 175 controls plus one umbrella, omitting all separate gallery artwork, HTML demos and recorded media. Five fixed-artwork-dependent controls remain gallery/source-only. Their original source and notices stay unchanged. All 176 public GitHub Packages and named v0.1.0 prereleases are verified (175 component packages plus umbrella), with 528 exact release attachment checksum matches and successful hosted gallery, documentation, browser, archive and security checks. The 352 npm-scope archives are prepared and verified offline but have not been submitted; the owner will explicitly resume official staging later. GitHub-backed jsDelivr verification returned HTTP 403 and is not claimed live. [Release workflow](https://github.com/brajesh31-dev/koma-press-ui/actions/runs/51961492716) · [Releases](https://github.com/brajesh31-dev/koma-press-ui/releases) · [Durable npm-ready inventory](docs/STAGING-INVENTORY.md). [Distribution and exact install coordinates](docs/DISTRIBUTION.md).
