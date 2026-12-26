# Code-only package distribution

## Scope: full source gallery versus reviewed registry packages

Koma Press has 180 existing interactive controls, 195 original generated WebP illustrations and independently working standalone demos. The repository is currently public and its original code is MIT. Original artwork and any separate media are explicitly excluded from newly generated public registry archives. The existing local manifests, original notice files, demos and visual choreography stay unchanged. This preserves the original collection while publishing a smaller, honest code-only runtime distribution.

The exact roster includes 175 controls with an independently reviewed JavaScript/CSS runtime and no hardcoded original-artwork dependency; all are hashed individually. The full source gallery remains 180. The five fixed-artwork controls below remain source-gallery-only until a separately authorized solution is available. No placeholder or broken package is published for them. Existing audio control source remains exact; no new audio, music or recordings are created or added to the archive. Existing integration tests cover original behavior; the new package browser smoke specifically avoids invoking audio generation/playback.

| Source-only control | Reason |
|---|---|
| [ink-search](../ink-search/README.md) | Runtime resolves railway-index.webp using import.meta.url |
| [ink-toast](../ink-toast/README.md) | Runtime resolves stamp-shop.webp using import.meta.url |
| [animation-timeline](../animation-timeline/README.md) | Runtime resolves platform-gate-reveal.webp using import.meta.url |
| [margin-annotation](../margin-annotation/README.md) | Runtime injects required margin-annotation-desk.webp into its markup |
| [image-lightbox](../image-lightbox/README.md) | Runtime exports fixed image inventory requiring two artworks |

## Package families

| Channel | Account scope | Archive count |
|---|---|---:|
| GitHub Packages (176 public code-only previews verified) | @brajesh31-dev | 176 |
| npm personal (stage-ready only) | @brajesh31 | 176 |
| npm organization (stage-ready only) | @brajesh31-dev | 176 |
| GitHub named umbrella and component prereleases (verified) | repository | 176 |

Version 0.1.0 is a preview release. The umbrella package covers exactly the 175 eligible controls; its individual subpath exports expose each original JS entry plus the component CSS. Individual versions use the same exact runtime and CSS. No runtime dependencies are added. The manifest-index-export component also includes its original generated catalog utility as a code-only export; that data describes the source catalog of 180, not the code-only registry roster. No demo HTML, standalone WebP files, audio tracks, fonts or third-party material are packed.

The source has functional but heterogeneous component architectures: some custom elements and some explicit or automatic DOM mounts. An import by itself does not create the expected DOM. Follow the individual guide and actual document markup. Preserve the data hooks, accessible labels, native controls, state contracts, and local cleanup. Provide your own legally usable imagery if the consumer markup calls for illustration. CSS styles are not generally isolated; use a separate demonstration or namespace appropriately. For browser-native imports, use an import map or a bundler that resolves npm module specifiers and CSS; the browser cannot directly resolve bare npm specifiers.

## Install coordinates (when actually available)

| Existing control | Umbrella subpath | Individual GitHub registry command |
|---|---|---|
| [Panel Cut](../panel-cut/README.md) | `./panel-cut` | `npm install @brajesh31-dev/koma-panel-cut@0.1.0 --registry=https://npm.pkg.github.com` |
| [Speech Note](../speech-note/README.md) | `./speech-note` | `npm install @brajesh31-dev/koma-speech-note@0.1.0 --registry=https://npm.pkg.github.com` |
| [Station Nav](../station-nav/README.md) | `./station-nav` | `npm install @brajesh31-dev/koma-station-nav@0.1.0 --registry=https://npm.pkg.github.com` |
| [Paper Bookmark](../paper-bookmark/README.md) | `./paper-bookmark` | `npm install @brajesh31-dev/koma-paper-bookmark@0.1.0 --registry=https://npm.pkg.github.com` |
| [Gutter Fold](../gutter-fold/README.md) | `./gutter-fold` | `npm install @brajesh31-dev/koma-gutter-fold@0.1.0 --registry=https://npm.pkg.github.com` |
| [Print Count](../print-count/README.md) | `./print-count` | `npm install @brajesh31-dev/koma-print-count@0.1.0 --registry=https://npm.pkg.github.com` |
| [Ink Compare](../ink-compare/README.md) | `./ink-compare` | `npm install @brajesh31-dev/koma-ink-compare@0.1.0 --registry=https://npm.pkg.github.com` |
| [Chapter Pagination](../chapter-pagination/README.md) | `./chapter-pagination` | `npm install @brajesh31-dev/koma-chapter-pagination@0.1.0 --registry=https://npm.pkg.github.com` |
| [Sealed Password](../sealed-password/README.md) | `./sealed-password` | `npm install @brajesh31-dev/koma-sealed-password@0.1.0 --registry=https://npm.pkg.github.com` |
| [Drop Proof](../drop-proof/README.md) | `./drop-proof` | `npm install @brajesh31-dev/koma-drop-proof@0.1.0 --registry=https://npm.pkg.github.com` |
| [Edition Select](../edition-select/README.md) | `./edition-select` | `npm install @brajesh31-dev/koma-edition-select@0.1.0 --registry=https://npm.pkg.github.com` |
| [Reading Progress](../reading-progress/README.md) | `./reading-progress` | `npm install @brajesh31-dev/koma-reading-progress@0.1.0 --registry=https://npm.pkg.github.com` |
| [Trail Breadcrumb](../trail-breadcrumb/README.md) | `./trail-breadcrumb` | `npm install @brajesh31-dev/koma-trail-breadcrumb@0.1.0 --registry=https://npm.pkg.github.com` |
| [Ledger Sort](../ledger-sort/README.md) | `./ledger-sort` | `npm install @brajesh31-dev/koma-ledger-sort@0.1.0 --registry=https://npm.pkg.github.com` |
| [Print Filter](../print-filter/README.md) | `./print-filter` | `npm install @brajesh31-dev/koma-print-filter@0.1.0 --registry=https://npm.pkg.github.com` |
| [Cut Confirm](../cut-confirm/README.md) | `./cut-confirm` | `npm install @brajesh31-dev/koma-cut-confirm@0.1.0 --registry=https://npm.pkg.github.com` |
| [Calendar Ticket](../calendar-ticket/README.md) | `./calendar-ticket` | `npm install @brajesh31-dev/koma-calendar-ticket@0.1.0 --registry=https://npm.pkg.github.com` |
| [Panel Order](../panel-order/README.md) | `./panel-order` | `npm install @brajesh31-dev/koma-panel-order@0.1.0 --registry=https://npm.pkg.github.com` |
| [Print Rating](../print-rating/README.md) | `./print-rating` | `npm install @brajesh31-dev/koma-print-rating@0.1.0 --registry=https://npm.pkg.github.com` |
| [Proof Wizard](../proof-wizard/README.md) | `./proof-wizard` | `npm install @brajesh31-dev/koma-proof-wizard@0.1.0 --registry=https://npm.pkg.github.com` |
| [Ink Tag Input](../ink-tag-input/README.md) | `./ink-tag-input` | `npm install @brajesh31-dev/koma-ink-tag-input@0.1.0 --registry=https://npm.pkg.github.com` |
| [Ink Address](../ink-address/README.md) | `./ink-address` | `npm install @brajesh31-dev/koma-ink-address@0.1.0 --registry=https://npm.pkg.github.com` |
| [Receipt Reveal](../receipt-reveal/README.md) | `./receipt-reveal` | `npm install @brajesh31-dev/koma-receipt-reveal@0.1.0 --registry=https://npm.pkg.github.com` |
| [Manga Timeline](../manga-timeline/README.md) | `./manga-timeline` | `npm install @brajesh31-dev/koma-manga-timeline@0.1.0 --registry=https://npm.pkg.github.com` |
| [Contrast Proof](../contrast-proof/README.md) | `./contrast-proof` | `npm install @brajesh31-dev/koma-contrast-proof@0.1.0 --registry=https://npm.pkg.github.com` |
| [Paper Layout](../paper-layout/README.md) | `./paper-layout` | `npm install @brajesh31-dev/koma-paper-layout@0.1.0 --registry=https://npm.pkg.github.com` |
| [Frame Carousel](../frame-carousel/README.md) | `./frame-carousel` | `npm install @brajesh31-dev/koma-frame-carousel@0.1.0 --registry=https://npm.pkg.github.com` |
| [Margin Tooltip](../margin-tooltip/README.md) | `./margin-tooltip` | `npm install @brajesh31-dev/koma-margin-tooltip@0.1.0 --registry=https://npm.pkg.github.com` |
| [Reference Copy](../reference-copy/README.md) | `./reference-copy` | `npm install @brajesh31-dev/koma-reference-copy@0.1.0 --registry=https://npm.pkg.github.com` |
| [Night Mode Switch](../night-mode-switch/README.md) | `./night-mode-switch` | `npm install @brajesh31-dev/koma-night-mode-switch@0.1.0 --registry=https://npm.pkg.github.com` |
| [Ink Text Limit](../ink-text-limit/README.md) | `./ink-text-limit` | `npm install @brajesh31-dev/koma-ink-text-limit@0.1.0 --registry=https://npm.pkg.github.com` |
| [Type Scale](../type-scale/README.md) | `./type-scale` | `npm install @brajesh31-dev/koma-type-scale@0.1.0 --registry=https://npm.pkg.github.com` |
| [Panel Zoom](../panel-zoom/README.md) | `./panel-zoom` | `npm install @brajesh31-dev/koma-panel-zoom@0.1.0 --registry=https://npm.pkg.github.com` |
| [Press Split](../press-split/README.md) | `./press-split` | `npm install @brajesh31-dev/koma-press-split@0.1.0 --registry=https://npm.pkg.github.com` |
| [Speech Bubble Alignment](../speech-bubble-alignment/README.md) | `./speech-bubble-alignment` | `npm install @brajesh31-dev/koma-speech-bubble-alignment@0.1.0 --registry=https://npm.pkg.github.com` |
| [Margin Meter](../margin-meter/README.md) | `./margin-meter` | `npm install @brajesh31-dev/koma-margin-meter@0.1.0 --registry=https://npm.pkg.github.com` |
| [Sound Level](../sound-level/README.md) | `./sound-level` | `npm install @brajesh31-dev/koma-sound-level@0.1.0 --registry=https://npm.pkg.github.com` |
| [Ink Swatches](../ink-swatches/README.md) | `./ink-swatches` | `npm install @brajesh31-dev/koma-ink-swatches@0.1.0 --registry=https://npm.pkg.github.com` |
| [Ledger Columns](../ledger-columns/README.md) | `./ledger-columns` | `npm install @brajesh31-dev/koma-ledger-columns@0.1.0 --registry=https://npm.pkg.github.com` |
| [Inline Edit](../inline-edit/README.md) | `./inline-edit` | `npm install @brajesh31-dev/koma-inline-edit@0.1.0 --registry=https://npm.pkg.github.com` |
| [Issue Actions](../issue-actions/README.md) | `./issue-actions` | `npm install @brajesh31-dev/koma-issue-actions@0.1.0 --registry=https://npm.pkg.github.com` |
| [Draft History](../draft-history/README.md) | `./draft-history` | `npm install @brajesh31-dev/koma-draft-history@0.1.0 --registry=https://npm.pkg.github.com` |
| [Pick List Transfer](../pick-list-transfer/README.md) | `./pick-list-transfer` | `npm install @brajesh31-dev/koma-pick-list-transfer@0.1.0 --registry=https://npm.pkg.github.com` |
| [Manga Back-to-Top](../manga-back-to-top/README.md) | `./manga-back-to-top` | `npm install @brajesh31-dev/koma-manga-back-to-top@0.1.0 --registry=https://npm.pkg.github.com` |
| [Section Index](../section-index/README.md) | `./section-index` | `npm install @brajesh31-dev/koma-section-index@0.1.0 --registry=https://npm.pkg.github.com` |
| [Manga Character Counter](../manga-character-counter/README.md) | `./manga-character-counter` | `npm install @brajesh31-dev/koma-manga-character-counter@0.1.0 --registry=https://npm.pkg.github.com` |
| [Print Time Estimate](../print-time-estimate/README.md) | `./print-time-estimate` | `npm install @brajesh31-dev/koma-print-time-estimate@0.1.0 --registry=https://npm.pkg.github.com` |
| [Inline Validation Summary](../inline-validation-summary/README.md) | `./inline-validation-summary` | `npm install @brajesh31-dev/koma-inline-validation-summary@0.1.0 --registry=https://npm.pkg.github.com` |
| [Display Empty State](../display-empty-state/README.md) | `./display-empty-state` | `npm install @brajesh31-dev/koma-display-empty-state@0.1.0 --registry=https://npm.pkg.github.com` |
| [Receipt Currency](../receipt-currency/README.md) | `./receipt-currency` | `npm install @brajesh31-dev/koma-receipt-currency@0.1.0 --registry=https://npm.pkg.github.com` |
| [Local File Digest](../local-file-digest/README.md) | `./local-file-digest` | `npm install @brajesh31-dev/koma-local-file-digest@0.1.0 --registry=https://npm.pkg.github.com` |
| [Channel Preferences](../channel-preferences/README.md) | `./channel-preferences` | `npm install @brajesh31-dev/koma-channel-preferences@0.1.0 --registry=https://npm.pkg.github.com` |
| [Reference URL](../reference-url/README.md) | `./reference-url` | `npm install @brajesh31-dev/koma-reference-url@0.1.0 --registry=https://npm.pkg.github.com` |
| [Export Split Button](../export-split-button/README.md) | `./export-split-button` | `npm install @brajesh31-dev/koma-export-split-button@0.1.0 --registry=https://npm.pkg.github.com` |
| [Manga Glossary](../manga-glossary/README.md) | `./manga-glossary` | `npm install @brajesh31-dev/koma-manga-glossary@0.1.0 --registry=https://npm.pkg.github.com` |
| [Ink Progress Steps](../ink-progress-steps/README.md) | `./ink-progress-steps` | `npm install @brajesh31-dev/koma-ink-progress-steps@0.1.0 --registry=https://npm.pkg.github.com` |
| [Proof Checklist](../proof-checklist/README.md) | `./proof-checklist` | `npm install @brajesh31-dev/koma-proof-checklist@0.1.0 --registry=https://npm.pkg.github.com` |
| [Offset Grid](../offset-grid/README.md) | `./offset-grid` | `npm install @brajesh31-dev/koma-offset-grid@0.1.0 --registry=https://npm.pkg.github.com` |
| [Ink Calendar Grid](../ink-calendar-grid/README.md) | `./ink-calendar-grid` | `npm install @brajesh31-dev/koma-ink-calendar-grid@0.1.0 --registry=https://npm.pkg.github.com` |
| [Form Draft Save](../form-draft-save/README.md) | `./form-draft-save` | `npm install @brajesh31-dev/koma-form-draft-save@0.1.0 --registry=https://npm.pkg.github.com` |
| [Input Mask](../input-mask/README.md) | `./input-mask` | `npm install @brajesh31-dev/koma-input-mask@0.1.0 --registry=https://npm.pkg.github.com` |
| [Ink Color Input](../ink-color-input/README.md) | `./ink-color-input` | `npm install @brajesh31-dev/koma-ink-color-input@0.1.0 --registry=https://npm.pkg.github.com` |
| [Viewport Proof](../viewport-proof/README.md) | `./viewport-proof` | `npm install @brajesh31-dev/koma-viewport-proof@0.1.0 --registry=https://npm.pkg.github.com` |
| [Language Selector](../language-selector/README.md) | `./language-selector` | `npm install @brajesh31-dev/koma-language-selector@0.1.0 --registry=https://npm.pkg.github.com` |
| [Jump to Page](../jump-to-page/README.md) | `./jump-to-page` | `npm install @brajesh31-dev/koma-jump-to-page@0.1.0 --registry=https://npm.pkg.github.com` |
| [Horizontal Tab Overflow](../horizontal-tab-overflow/README.md) | `./horizontal-tab-overflow` | `npm install @brajesh31-dev/koma-horizontal-tab-overflow@0.1.0 --registry=https://npm.pkg.github.com` |
| [Text Direction](../text-direction/README.md) | `./text-direction` | `npm install @brajesh31-dev/koma-text-direction@0.1.0 --registry=https://npm.pkg.github.com` |
| [Gallery Density](../gallery-density/README.md) | `./gallery-density` | `npm install @brajesh31-dev/koma-gallery-density@0.1.0 --registry=https://npm.pkg.github.com` |
| [Cascading Select](../cascading-select/README.md) | `./cascading-select` | `npm install @brajesh31-dev/koma-cascading-select@0.1.0 --registry=https://npm.pkg.github.com` |
| [Editable Chip List](../editable-chip-list/README.md) | `./editable-chip-list` | `npm install @brajesh31-dev/koma-editable-chip-list@0.1.0 --registry=https://npm.pkg.github.com` |
| [Subtitle Cue Sheet](../subtitle-cue-sheet/README.md) | `./subtitle-cue-sheet` | `npm install @brajesh31-dev/koma-subtitle-cue-sheet@0.1.0 --registry=https://npm.pkg.github.com` |
| [Press Clock](../press-clock/README.md) | `./press-clock` | `npm install @brajesh31-dev/koma-press-clock@0.1.0 --registry=https://npm.pkg.github.com` |
| [Press Duration](../press-duration/README.md) | `./press-duration` | `npm install @brajesh31-dev/koma-press-duration@0.1.0 --registry=https://npm.pkg.github.com` |
| [Dispatch Time Zone](../dispatch-time-zone/README.md) | `./dispatch-time-zone` | `npm install @brajesh31-dev/koma-dispatch-time-zone@0.1.0 --registry=https://npm.pkg.github.com` |
| [Press Weekdays](../press-weekdays/README.md) | `./press-weekdays` | `npm install @brajesh31-dev/koma-press-weekdays@0.1.0 --registry=https://npm.pkg.github.com` |
| [Imprint Month](../imprint-month/README.md) | `./imprint-month` | `npm install @brajesh31-dev/koma-imprint-month@0.1.0 --registry=https://npm.pkg.github.com` |
| [Edition Week](../edition-week/README.md) | `./edition-week` | `npm install @brajesh31-dev/koma-edition-week@0.1.0 --registry=https://npm.pkg.github.com` |
| [Press Slot Grid](../press-slot-grid/README.md) | `./press-slot-grid` | `npm install @brajesh31-dev/koma-press-slot-grid@0.1.0 --registry=https://npm.pkg.github.com` |
| [Image Inspector](../image-inspector/README.md) | `./image-inspector` | `npm install @brajesh31-dev/koma-image-inspector@0.1.0 --registry=https://npm.pkg.github.com` |
| [Crop Window](../crop-window/README.md) | `./crop-window` | `npm install @brajesh31-dev/koma-crop-window@0.1.0 --registry=https://npm.pkg.github.com` |
| [Turn Negative](../turn-negative/README.md) | `./turn-negative` | `npm install @brajesh31-dev/koma-turn-negative@0.1.0 --registry=https://npm.pkg.github.com` |
| [Press Compression](../press-compression/README.md) | `./press-compression` | `npm install @brajesh31-dev/koma-press-compression@0.1.0 --registry=https://npm.pkg.github.com` |
| [Export Filename](../export-filename/README.md) | `./export-filename` | `npm install @brajesh31-dev/koma-export-filename@0.1.0 --registry=https://npm.pkg.github.com` |
| [Attachment Sequence](../attachment-sequence/README.md) | `./attachment-sequence` | `npm install @brajesh31-dev/koma-attachment-sequence@0.1.0 --registry=https://npm.pkg.github.com` |
| [Notation Pairs](../notation-pairs/README.md) | `./notation-pairs` | `npm install @brajesh31-dev/koma-notation-pairs@0.1.0 --registry=https://npm.pkg.github.com` |
| [Proof Lanes](../proof-lanes/README.md) | `./proof-lanes` | `npm install @brajesh31-dev/koma-proof-lanes@0.1.0 --registry=https://npm.pkg.github.com` |
| [Proof Row Select](../proof-row-select/README.md) | `./proof-row-select` | `npm install @brajesh31-dev/koma-proof-row-select@0.1.0 --registry=https://npm.pkg.github.com` |
| [Proof Cell Edit](../proof-cell-edit/README.md) | `./proof-cell-edit` | `npm install @brajesh31-dev/koma-proof-cell-edit@0.1.0 --registry=https://npm.pkg.github.com` |
| [Ledger Widths](../ledger-widths/README.md) | `./ledger-widths` | `npm install @brajesh31-dev/koma-ledger-widths@0.1.0 --registry=https://npm.pkg.github.com` |
| [Proof Row Details](../proof-row-details/README.md) | `./proof-row-details` | `npm install @brajesh31-dev/koma-proof-row-details@0.1.0 --registry=https://npm.pkg.github.com` |
| [Proof Tree](../proof-tree/README.md) | `./proof-tree` | `npm install @brajesh31-dev/koma-proof-tree@0.1.0 --registry=https://npm.pkg.github.com` |
| [Binding Checklist](../binding-checklist/README.md) | `./binding-checklist` | `npm install @brajesh31-dev/koma-binding-checklist@0.1.0 --registry=https://npm.pkg.github.com` |
| [Press File Intake](../press-file-intake/README.md) | `./press-file-intake` | `npm install @brajesh31-dev/koma-press-file-intake@0.1.0 --registry=https://npm.pkg.github.com` |
| [Chapter Snap](../chapter-snap/README.md) | `./chapter-snap` | `npm install @brajesh31-dev/koma-chapter-snap@0.1.0 --registry=https://npm.pkg.github.com` |
| [Press Stopwatch](../press-stopwatch/README.md) | `./press-stopwatch` | `npm install @brajesh31-dev/koma-press-stopwatch@0.1.0 --registry=https://npm.pkg.github.com` |
| [Signature Allocation](../signature-allocation/README.md) | `./signature-allocation` | `npm install @brajesh31-dev/koma-signature-allocation@0.1.0 --registry=https://npm.pkg.github.com` |
| [Press Audio Transport](../press-audio-transport/README.md) | `./press-audio-transport` | `npm install @brajesh31-dev/koma-press-audio-transport@0.1.0 --registry=https://npm.pkg.github.com` |
| [Paper Measure](../paper-measure/README.md) | `./paper-measure` | `npm install @brajesh31-dev/koma-paper-measure@0.1.0 --registry=https://npm.pkg.github.com` |
| [Press Countdown](../press-countdown/README.md) | `./press-countdown` | `npm install @brajesh31-dev/koma-press-countdown@0.1.0 --registry=https://npm.pkg.github.com` |
| [Interval Cues](../interval-cues/README.md) | `./interval-cues` | `npm install @brajesh31-dev/koma-interval-cues@0.1.0 --registry=https://npm.pkg.github.com` |
| [Ink Stereo Balance](../ink-stereo-balance/README.md) | `./ink-stereo-balance` | `npm install @brajesh31-dev/koma-ink-stereo-balance@0.1.0 --registry=https://npm.pkg.github.com` |
| [Tape Loop Region](../tape-loop-region/README.md) | `./tape-loop-region` | `npm install @brajesh31-dev/koma-tape-loop-region@0.1.0 --registry=https://npm.pkg.github.com` |
| [Press Playback Rate](../press-playback-rate/README.md) | `./press-playback-rate` | `npm install @brajesh31-dev/koma-press-playback-rate@0.1.0 --registry=https://npm.pkg.github.com` |
| [Waveform Cut](../waveform-cut/README.md) | `./waveform-cut` | `npm install @brajesh31-dev/koma-waveform-cut@0.1.0 --registry=https://npm.pkg.github.com` |
| [Fade Envelope](../fade-envelope/README.md) | `./fade-envelope` | `npm install @brajesh31-dev/koma-fade-envelope@0.1.0 --registry=https://npm.pkg.github.com` |
| [Press Metronome](../press-metronome/README.md) | `./press-metronome` | `npm install @brajesh31-dev/koma-press-metronome@0.1.0 --registry=https://npm.pkg.github.com` |
| [Contact Sheet Builder](../contact-sheet-builder/README.md) | `./contact-sheet-builder` | `npm install @brajesh31-dev/koma-contact-sheet-builder@0.1.0 --registry=https://npm.pkg.github.com` |
| [Metadata-Clean Copy](../metadata-clean-copy/README.md) | `./metadata-clean-copy` | `npm install @brajesh31-dev/koma-metadata-clean-copy@0.1.0 --registry=https://npm.pkg.github.com` |
| [Batch Digest Queue](../batch-digest-queue/README.md) | `./batch-digest-queue` | `npm install @brajesh31-dev/koma-batch-digest-queue@0.1.0 --registry=https://npm.pkg.github.com` |
| [Image Matte](../image-matte/README.md) | `./image-matte` | `npm install @brajesh31-dev/koma-image-matte@0.1.0 --registry=https://npm.pkg.github.com` |
| [Pixel Sampler](../pixel-sampler/README.md) | `./pixel-sampler` | `npm install @brajesh31-dev/koma-pixel-sampler@0.1.0 --registry=https://npm.pkg.github.com` |
| [Palette Extractor](../palette-extractor/README.md) | `./palette-extractor` | `npm install @brajesh31-dev/koma-palette-extractor@0.1.0 --registry=https://npm.pkg.github.com` |
| [Image Resize](../image-resize/README.md) | `./image-resize` | `npm install @brajesh31-dev/koma-image-resize@0.1.0 --registry=https://npm.pkg.github.com` |
| [Channel Inspector](../channel-inspector/README.md) | `./channel-inspector` | `npm install @brajesh31-dev/koma-channel-inspector@0.1.0 --registry=https://npm.pkg.github.com` |
| [Image Overlay](../image-overlay/README.md) | `./image-overlay` | `npm install @brajesh31-dev/koma-image-overlay@0.1.0 --registry=https://npm.pkg.github.com` |
| [Image Histogram](../image-histogram/README.md) | `./image-histogram` | `npm install @brajesh31-dev/koma-image-histogram@0.1.0 --registry=https://npm.pkg.github.com` |
| [Recurrence Preview](../recurrence-preview/README.md) | `./recurrence-preview` | `npm install @brajesh31-dev/koma-recurrence-preview@0.1.0 --registry=https://npm.pkg.github.com` |
| [Business Day Counter](../business-day-counter/README.md) | `./business-day-counter` | `npm install @brajesh31-dev/koma-business-day-counter@0.1.0 --registry=https://npm.pkg.github.com` |
| [Date Range Picker](../date-range-picker/README.md) | `./date-range-picker` | `npm install @brajesh31-dev/koma-date-range-picker@0.1.0 --registry=https://npm.pkg.github.com` |
| [Schedule Overlap](../schedule-overlap/README.md) | `./schedule-overlap` | `npm install @brajesh31-dev/koma-schedule-overlap@0.1.0 --registry=https://npm.pkg.github.com` |
| [Reading Session Log](../reading-session-log/README.md) | `./reading-session-log` | `npm install @brajesh31-dev/koma-reading-session-log@0.1.0 --registry=https://npm.pkg.github.com` |
| [Percentage Calculator](../percentage-calculator/README.md) | `./percentage-calculator` | `npm install @brajesh31-dev/koma-percentage-calculator@0.1.0 --registry=https://npm.pkg.github.com` |
| [Aspect Ratio Calculator](../aspect-ratio-calculator/README.md) | `./aspect-ratio-calculator` | `npm install @brajesh31-dev/koma-aspect-ratio-calculator@0.1.0 --registry=https://npm.pkg.github.com` |
| [Print Shipping Weight](../print-shipping-weight/README.md) | `./print-shipping-weight` | `npm install @brajesh31-dev/koma-print-shipping-weight@0.1.0 --registry=https://npm.pkg.github.com` |
| [Discount and Tax](../discount-tax-calculator/README.md) | `./discount-tax-calculator` | `npm install @brajesh31-dev/koma-discount-tax-calculator@0.1.0 --registry=https://npm.pkg.github.com` |
| [Budget Breakdown](../budget-breakdown/README.md) | `./budget-breakdown` | `npm install @brajesh31-dev/koma-budget-breakdown@0.1.0 --registry=https://npm.pkg.github.com` |
| [Dual Numeric Range](../dual-numeric-range/README.md) | `./dual-numeric-range` | `npm install @brajesh31-dev/koma-dual-numeric-range@0.1.0 --registry=https://npm.pkg.github.com` |
| [Password Confirmation](../password-confirmation/README.md) | `./password-confirmation` | `npm install @brajesh31-dev/koma-password-confirmation@0.1.0 --registry=https://npm.pkg.github.com` |
| [Consent Summary](../consent-summary/README.md) | `./consent-summary` | `npm install @brajesh31-dev/koma-consent-summary@0.1.0 --registry=https://npm.pkg.github.com` |
| [FormData Review](../formdata-review/README.md) | `./formdata-review` | `npm install @brajesh31-dev/koma-formdata-review@0.1.0 --registry=https://npm.pkg.github.com` |
| [Dirty State Guard](../dirty-state-guard/README.md) | `./dirty-state-guard` | `npm install @brajesh31-dev/koma-dirty-state-guard@0.1.0 --registry=https://npm.pkg.github.com` |
| [Proof Selection Limit](../proof-selection-limit/README.md) | `./proof-selection-limit` | `npm install @brajesh31-dev/koma-proof-selection-limit@0.1.0 --registry=https://npm.pkg.github.com` |
| [Dependent Numeric Bounds](../dependent-numeric-bounds/README.md) | `./dependent-numeric-bounds` | `npm install @brajesh31-dev/koma-dependent-numeric-bounds@0.1.0 --registry=https://npm.pkg.github.com` |
| [Deadline Difference](../deadline-difference/README.md) | `./deadline-difference` | `npm install @brajesh31-dev/koma-deadline-difference@0.1.0 --registry=https://npm.pkg.github.com` |
| [Dataset Diff Table](../dataset-diff-table/README.md) | `./dataset-diff-table` | `npm install @brajesh31-dev/koma-dataset-diff-table@0.1.0 --registry=https://npm.pkg.github.com` |
| [Sparkline](../sparkline/README.md) | `./sparkline` | `npm install @brajesh31-dev/koma-sparkline@0.1.0 --registry=https://npm.pkg.github.com` |
| [Bar Chart](../bar-chart/README.md) | `./bar-chart` | `npm install @brajesh31-dev/koma-bar-chart@0.1.0 --registry=https://npm.pkg.github.com` |
| [Stacked Bars](../stacked-bars/README.md) | `./stacked-bars` | `npm install @brajesh31-dev/koma-stacked-bars@0.1.0 --registry=https://npm.pkg.github.com` |
| [Donut Allocation Chart](../donut-allocation-chart/README.md) | `./donut-allocation-chart` | `npm install @brajesh31-dev/koma-donut-allocation-chart@0.1.0 --registry=https://npm.pkg.github.com` |
| [Heatmap](../heatmap/README.md) | `./heatmap` | `npm install @brajesh31-dev/koma-heatmap@0.1.0 --registry=https://npm.pkg.github.com` |
| [Rank with Ties](../rank-with-ties/README.md) | `./rank-with-ties` | `npm install @brajesh31-dev/koma-rank-with-ties@0.1.0 --registry=https://npm.pkg.github.com` |
| [Missing Data Inspector](../missing-data-inspector/README.md) | `./missing-data-inspector` | `npm install @brajesh31-dev/koma-missing-data-inspector@0.1.0 --registry=https://npm.pkg.github.com` |
| [CSV Import Preview](../csv-import-preview/README.md) | `./csv-import-preview` | `npm install @brajesh31-dev/koma-csv-import-preview@0.1.0 --registry=https://npm.pkg.github.com` |
| [CSV Export](../csv-export/README.md) | `./csv-export` | `npm install @brajesh31-dev/koma-csv-export@0.1.0 --registry=https://npm.pkg.github.com` |
| [JSON Validator](../json-validator/README.md) | `./json-validator` | `npm install @brajesh31-dev/koma-json-validator@0.1.0 --registry=https://npm.pkg.github.com` |
| [Delimiter Sniffer](../delimiter-sniffer/README.md) | `./delimiter-sniffer` | `npm install @brajesh31-dev/koma-delimiter-sniffer@0.1.0 --registry=https://npm.pkg.github.com` |
| [Text Find/Replace](../text-find-replace/README.md) | `./text-find-replace` | `npm install @brajesh31-dev/koma-text-find-replace@0.1.0 --registry=https://npm.pkg.github.com` |
| [Multi-step Undo/Redo](../multi-step-undo-redo/README.md) | `./multi-step-undo-redo` | `npm install @brajesh31-dev/koma-multi-step-undo-redo@0.1.0 --registry=https://npm.pkg.github.com` |
| [Duplicate List Checker](../duplicate-list-checker/README.md) | `./duplicate-list-checker` | `npm install @brajesh31-dev/koma-duplicate-list-checker@0.1.0 --registry=https://npm.pkg.github.com` |
| [Character Category Inspector](../character-category-inspector/README.md) | `./character-category-inspector` | `npm install @brajesh31-dev/koma-character-category-inspector@0.1.0 --registry=https://npm.pkg.github.com` |
| [Tag Cloud Filter](../tag-cloud-filter/README.md) | `./tag-cloud-filter` | `npm install @brajesh31-dev/koma-tag-cloud-filter@0.1.0 --registry=https://npm.pkg.github.com` |
| [Favorite Collection Manager](../favorite-collection-manager/README.md) | `./favorite-collection-manager` | `npm install @brajesh31-dev/koma-favorite-collection-manager@0.1.0 --registry=https://npm.pkg.github.com` |
| [Recent Item History](../recent-item-history/README.md) | `./recent-item-history` | `npm install @brajesh31-dev/koma-recent-item-history@0.1.0 --registry=https://npm.pkg.github.com` |
| [Pinned Quick Actions](../pinned-quick-actions/README.md) | `./pinned-quick-actions` | `npm install @brajesh31-dev/koma-pinned-quick-actions@0.1.0 --registry=https://npm.pkg.github.com` |
| [List Grouping](../list-grouping/README.md) | `./list-grouping` | `npm install @brajesh31-dev/koma-list-grouping@0.1.0 --registry=https://npm.pkg.github.com` |
| [Overflow Action Toolbar](../overflow-action-toolbar/README.md) | `./overflow-action-toolbar` | `npm install @brajesh31-dev/koma-overflow-action-toolbar@0.1.0 --registry=https://npm.pkg.github.com` |
| [Side Sheet](../side-sheet/README.md) | `./side-sheet` | `npm install @brajesh31-dev/koma-side-sheet@0.1.0 --registry=https://npm.pkg.github.com` |
| [Native Popover Action](../native-popover-action/README.md) | `./native-popover-action` | `npm install @brajesh31-dev/koma-native-popover-action@0.1.0 --registry=https://npm.pkg.github.com` |
| [Dismissible Banner](../dismissible-banner/README.md) | `./dismissible-banner` | `npm install @brajesh31-dev/koma-dismissible-banner@0.1.0 --registry=https://npm.pkg.github.com` |
| [Keyboard Focus Order Inspector](../keyboard-focus-order-inspector/README.md) | `./keyboard-focus-order-inspector` | `npm install @brajesh31-dev/koma-keyboard-focus-order-inspector@0.1.0 --registry=https://npm.pkg.github.com` |
| [Sticky Action Header](../sticky-action-header/README.md) | `./sticky-action-header` | `npm install @brajesh31-dev/koma-sticky-action-header@0.1.0 --registry=https://npm.pkg.github.com` |
| [Nested Mega Menu](../nested-mega-menu/README.md) | `./nested-mega-menu` | `npm install @brajesh31-dev/koma-nested-mega-menu@0.1.0 --registry=https://npm.pkg.github.com` |
| [Collapsible Aside](../collapsible-aside/README.md) | `./collapsible-aside` | `npm install @brajesh31-dev/koma-collapsible-aside@0.1.0 --registry=https://npm.pkg.github.com` |
| [Reading Focus Mode](../reading-focus-mode/README.md) | `./reading-focus-mode` | `npm install @brajesh31-dev/koma-reading-focus-mode@0.1.0 --registry=https://npm.pkg.github.com` |
| [Letter Spacing Proof](../letter-spacing-proof/README.md) | `./letter-spacing-proof` | `npm install @brajesh31-dev/koma-letter-spacing-proof@0.1.0 --registry=https://npm.pkg.github.com` |
| [Line Height Proof](../line-height-proof/README.md) | `./line-height-proof` | `npm install @brajesh31-dev/koma-line-height-proof@0.1.0 --registry=https://npm.pkg.github.com` |
| [Indentation Proof](../indentation-proof/README.md) | `./indentation-proof` | `npm install @brajesh31-dev/koma-indentation-proof@0.1.0 --registry=https://npm.pkg.github.com` |
| [Hyphenation Proof](../hyphenation-proof/README.md) | `./hyphenation-proof` | `npm install @brajesh31-dev/koma-hyphenation-proof@0.1.0 --registry=https://npm.pkg.github.com` |
| [Font Family Proof](../font-family-proof/README.md) | `./font-family-proof` | `npm install @brajesh31-dev/koma-font-family-proof@0.1.0 --registry=https://npm.pkg.github.com` |
| [Text Emphasis Editor](../text-emphasis-editor/README.md) | `./text-emphasis-editor` | `npm install @brajesh31-dev/koma-text-emphasis-editor@0.1.0 --registry=https://npm.pkg.github.com` |
| [Code Wrap Preview](../code-wrap-preview/README.md) | `./code-wrap-preview` | `npm install @brajesh31-dev/koma-code-wrap-preview@0.1.0 --registry=https://npm.pkg.github.com` |
| [Manifest Index Export](../manifest-index-export/README.md) | `./manifest-index-export` | `npm install @brajesh31-dev/koma-manifest-index-export@0.1.0 --registry=https://npm.pkg.github.com` |
| [Keyboard Shortcut Finder](../keyboard-shortcut-finder/README.md) | `./keyboard-shortcut-finder` | `npm install @brajesh31-dev/koma-keyboard-shortcut-finder@0.1.0 --registry=https://npm.pkg.github.com` |
| [Shortcut Recorder](../shortcut-recorder/README.md) | `./shortcut-recorder` | `npm install @brajesh31-dev/koma-shortcut-recorder@0.1.0 --registry=https://npm.pkg.github.com` |
| [Focusable Reading Order](../focusable-reading-order/README.md) | `./focusable-reading-order` | `npm install @brajesh31-dev/koma-focusable-reading-order@0.1.0 --registry=https://npm.pkg.github.com` |

Install only after verification of the package/version in the selected registry. The GitHub registry and public npm registry are distinct, even when using the same scope. The corresponding personal npm package uses @brajesh31; organization uses @brajesh31-dev. Those npm versions must not be described as published or staged until actually confirmed. Use a registry-specific configuration without checking secrets into source. The local full-source install guide remains [docs/npm.md](npm.md).

```js
import "@brajesh31-dev/koma-press-ui/panel-order";
// If your bundler supports CSS imports:
import "@brajesh31-dev/koma-press-ui/panel-order/style.css";
```

The above assumes the original markup described in [Panel Order](../panel-order/README.md). For single-component packages replace the import with @brajesh31-dev/koma-panel-order and its /style.css export. Neither path includes visual artwork or HTML.

## Reproducible preparation and verification

Use the exact verified source SHA (40 hexadecimal characters), Node 24.24.0 and npm 11.21.3. Prepare a new output path outside the checkout, and compare durable SHA-256/SHA-1/integrity evidence before using archives. Three scopes/channels intentionally produce distinct publishConfig and names. No network or registry publish is used in the archive builder.

```sh
node tools/prepare-code-only.mjs . /tmp/koma-personal brajesh31 npm EXACT_SHA
node tools/prepare-code-only.mjs . /tmp/koma-org brajesh31-dev npm EXACT_SHA
node tools/prepare-code-only.mjs . /tmp/koma-github brajesh31-dev github EXACT_SHA
```

The builder checks exact allowlisted source and notice hashes, all 180 catalog entries versus 175 eligible plus 5 held, runtime package identities, scoped MIT notices, absence of artwork/runtime external asset imports, tar contents, installed file bytes and npm digest integrity. For all packages, it installs the exact 176 archives offline and checks both umbrella and individual source paths. The hosted archive workflow stores exact-source evidence and archives as CI artifacts. The new package browser smoke loads existing user-owned source markup as a local test fixture while substituting the actual installed JavaScript and CSS from the umbrella and individual packages; it excludes nine audio-related controls to avoid any new audio generation/playback and verifies their source files offline. The existing full-gallery suite remains the interaction test for all controls.

## GitHub publication and future npm staging

The release at exact commit `8475c7e12df1a08b4c177da27a168844a43f81ef` completed. Verified 176 named public GitHub Packages, 176 named prereleases, 528 exact release attachment checksums and all 177 publishing jobs successful. [Release workflow](https://github.com/brajesh31-dev/koma-press-ui/actions/runs/51961492716) · [Releases](https://github.com/brajesh31-dev/koma-press-ui/releases) · [Durable npm-ready inventory](STAGING-INVENTORY.md). The GitHub-backed jsDelivr test returned HTTP 403 and remains unverified. Use the verified GitHub Pages gallery and package/release sources; public npm-backed CDN availability depends on a later official npm publication.

The manual GitHub-only publication workflow requires the exact source main SHA and successful gallery, archive, and documentation workflow runs. It publishes the code archive to GitHub Packages with public access and preview tag. Each named prerelease attaches the exact tarball, evidence JSON, and SHA-256 checksum. Do not dispatch again if a subset succeeds; reconcile every published version and release tag first.

Public npm actual staging is explicitly deferred. The archive preparation workflows do not call npm stage or publish to the public npm registry, do not change account preferences, and do not bypass package reservation limits. Use the official [npm staged publishing process](https://docs.npmjs.com/staged-publishing/) only on explicit later instruction, with scope-paired verified archived identities and available reservation capacity, and the owner personally completes required approval/2FA. Rebuild a temporary archive from the exact original commit if hosted artifacts expire and compare with the durable digest inventory before submitting.

## License, privacy and security

Original software is MIT under [LICENSE](../LICENSE). [NOTICE](../NOTICE.md) and each original source-specific notice describe the artwork and audio scope. The code-only archive does not assert new rights over reference works, generation tools, gallery media, or other third-party material. Do not redistribute separately excluded assets as part of package archives. Read the [security policy](../SECURITY.md) and [privacy guide](privacy.md) for local inputs, storage, browser APIs, and responsible reporting. For an issue with a published package, report the exact name/version, package channel, expected behavior, host markup and source commit; do not provide secrets or personal data.
