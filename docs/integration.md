# Integrate an existing component

Choose the component by function and find its actual source in the [180-item index](../README.md#components). The standalone HTML shows the exact markup used by the source. Styles and JavaScript are component-specific; many rely on native HTML input or disclosure, others expose custom element tags, events or property helpers. Do not assume an identical interface for every component.

## Source-first example

Use an authorized checkout and a local static server.

```bash
git clone https://github.com/brajesh31-dev/koma-press-ui.git
cd koma-press-ui
python -m http.server 8000 --bind 127.0.0.1
```

Open http://127.0.0.1:8000/panel-cut/index.html. For [Panel Cut](../panel-cut/README.md), load panel-cut.js as a module and its CSS in the correct folder; use its existing documented tablist inside koma-panel-tabs and actual corresponding panels. Each aria-controls references a unique panel ID. The documented value property reads selected key; select(key) changes it without user event, while actual user changes emit bubbling koma-change with value/index/previousIndex.

Do not copy only the script while omitting required markup or asset paths; a blank image or inactive control is not a package problem until actual source references and server paths have been checked. Avoid file:// for module imports. For a native DOM enhancement, load markup first according to that component's documented initialization. Check two instances and ID uniqueness; use isolated demo documents where globals or inputs conflict.

## Local source archives, not publication

```bash
npm pack ./panel-cut --offline --ignore-scripts
```

A local source-review archive contains the files selected by the existing manifest, including illustration assets. Inspect it and install only into an authorized disposable consumer with --offline --ignore-scripts. The source package is not a public code-only release. The planned original-code-only distribution will require separate manifest and payload checks excluding artwork/media. Existing package names listed in [npm guide](npm.md) are not proof of publication.

## Consumer acceptance

- Establish exact initial value and committed/draft state; check actual change event or documented property.
- Preserve native labels, names, roles, validation, and reset/cancel/undo semantics. Do not wire fictional transaction controls to real operations.
- Test pointer, keyboard, touch and responsive constraints, independent instances, visible focus and reduced motion.
- Use safe literal text and fictional local data. Local file/storage/clipboard permission must remain explicit and truthful.
- Verify source notices and assets before reuse; keep original illustration separate from public code-only distribution. Do not restore or generate protected music/sound recordings.

Consult [accessibility](accessibility.md), [motion](motion.md), [privacy](privacy.md), and [testing](testing.md).
