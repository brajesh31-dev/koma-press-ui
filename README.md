# Koma Press UI 📖

A manga-print UI library, with original character artwork, tactile ink choreography and reusable controls. The first release candidate focuses on navigation and text input; no existing anime artwork or soundtrack is copied.

[Live gallery](https://brajesh31-dev.github.io/koma-press-ui/) · [Component documentation](./panel-cut/README.md)

## Components
| Component | Purpose | Demo | Source |
|---|---|---|---|
| Panel Cut | Accessible chapter tabs with reversible manga-panel expansion | [Open](./panel-cut/index.html) | [Folder](./panel-cut) |
| Speech Note | Grapheme-aware note input, editable proof and clear undo | [Open](./speech-note/index.html) | [Folder](./speech-note) |

## Install
The planned package names are `@brajesh31-dev/koma-panel-cut` , `@brajesh31-dev/koma-speech-note` and `@brajesh31-dev/koma-press-ui`. They are not yet published on npm. To install the source now:

```sh
git clone https://github.com/brajesh31-dev/koma-press-ui.git
cd koma-press-ui
npm pack ./panel-cut
npm pack ./speech-note
npm pack
```

Every component has HTML, JavaScript, CSS, its own WebP artwork, documentation and package metadata. No external runtime dependency.

## Design system
Cream paper, one vermilion spot ink, strong black gutters, hand-inked fictional manga composition. Animation responds to a real interaction, with a coherent reverse path and optional sound. Never rely on sound or artwork alone to convey state. See [motion](docs/motion.md) and [accessibility](docs/accessibility.md).

## Development
```sh
python -m http.server 8000
```
Open the gallery and use keyboard and pointer controls. CI tests the interaction at desktop and narrow widths, packs both packages, and publishes the verified gallery from Actions.

## License
MIT for original code; see [NOTICE](NOTICE.md) for artwork and synthesized audio.
