# Ink Swatches

**Koma Press UI · component 40 · `[data-swatches]`**

Ink Swatches is a native radio choice of supplied hex values. Actual checked enabled choice paints sample and contributes exact FormData entry. No automatic contrast certification.

[Standalone demonstration](index.html) · [Runtime module](ink-swatches.js) · [Component stylesheet](ink-swatches.css) · [Development manifest](package.json) · [Collection gallery](../index.html) · [Browser verification program](verify.cjs)

## Contents

- [Integration and markup](#integration-and-markup)
- [Public API and ownership](#public-api-and-ownership)
- [State and visual choreography](#state-and-visual-choreography)
- [Keyboard, accessibility and interaction](#keyboard-accessibility-and-interaction)
- [Verification and troubleshooting](#verification-and-troubleshooting)
- [Original artwork and distribution](#original-artwork-and-distribution)

## Integration and markup

This is an independently consumable browser-native component. Serve the existing folder over HTTP rather than relying on a browser opening a module from a `file:` URL. Include the original module and stylesheet; their paths are relative to this component folder. Exported mountInkSwatches(form) expects data-sample, role=status, data-clear native button and named radios with exact value/data-name. Existing data-swatches roots auto-mount.

```html
<link rel="stylesheet" href="./ink-swatches.css">
<script type="module" src="./ink-swatches.js"></script>
```

The following host is copied from the standalone source, not invented as a replacement interface. Keep unique IDs when adapting repeated markup within a shared document. The surrounding sample shell and any integration scripts remain available in the full demonstration.

```html
<form data-swatches>
<fieldset>
<legend>Choose a preset ink</legend>
<label><input type="radio" name="ink" value="#24201D" data-name="Carbon" checked><span class="chip carbon" aria-hidden="true"></span>Carbon</label>
<label><input type="radio" name="ink" value="#B43224" data-name="Vermilion"><span class="chip vermilion" aria-hidden="true"></span>Vermilion</label>
<label><input type="radio" name="ink" value="#243B5E" data-name="Night Indigo"><span class="chip indigo" aria-hidden="true"></span>Night Indigo</label>
<label><input type="radio" name="ink" value="#B77C28" data-name="Ochre"><span class="chip ochre" aria-hidden="true"></span>Ochre</label>
<label><input type="radio" name="ink" value="#69704B" data-name="Moss" disabled><span class="chip moss" aria-hidden="true"></span>Moss <small>Unavailable</small></label>
</fieldset>
<div class="sample" data-sample aria-hidden="true"></div>
<p role="status">Carbon · #24201D</p>
<div class="actions"><button type="button" data-clear>Clear selection</button><button type="reset">Reset palette</button></div>
</form>
```

Preserve authored palette labels, values and native disabled state. Sample disables Moss and checks Carbon initially. Native reset follows actual default.

## Public API and ownership

| Surface | Exact current contract |
| --- | --- |
| mountInkSwatches(form) | Attaches native change, clear and deferred reset render. |
| Native ink values | Checked enabled input supplies exact hex/name; no choice omits form entry. |
| Clear/reset | Clear unchecks current selected; reset restores defaultChecked. |
| --swatch / data-filled | Derived from checked enabled input; none removes visual color variable. |
| Custom events | None; native change/actual form values. |

Consumer example (after the delivered script has initialized the component):

```js
const swatches=document.querySelector('[data-swatches]');
console.log(new FormData(swatches).get('ink'));
```

## State and visual choreography

Render finds checked:not(:disabled), sets CSS variable/data-filled and status name plus hex. No enabled choice removes color and reports No ink selected. Browser owns native radio exclusivity.

Clear unchecks selected input and refreshes presentation without synthetic change event. Reset waits for native defaults. No selection is sent or persisted.

## Keyboard, accessibility and interaction

- Native radio labels support keyboard/pointer/touch.

- Disabled choice stays visible but unavailable.

- Name and hex status communicate choice beyond color.

- Clear and native reset are distinct actual state operations.

Do not remove native labels, keyboard targets, state attributes or live status elements merely to simplify the design. Artwork is visual context rather than a replacement for the named control and textual state.

## Verification and troubleshooting

The retained [verify.cjs](verify.cjs) is the component-specific browser test program. It is a specification of local test cases, not a claim that this documentation batch reran the browser or deployed a new revision.

- Retained test checks exact hex, disabled choice, actual CSS sample/status, clear/no form value, reset and native device input.

### Common integration failures

- If no selection reported, check checked input disabled.
- If reset chooses color, inspect authored defaultChecked.
- If FormData differs, preserve actual named group and checked enabled input.

The documentation batch changes no JavaScript, CSS, artwork or package metadata. Source inspection and JavaScript syntax checks establish the guide’s contract; they do not substitute for hosted browser, accessibility, security or deployment evidence.

## Original artwork and distribution

Artwork already present: [`ink-tray.webp`](ink-tray.webp). These are retained original repository assets; keep their relative filenames and aspect ratios where the component depends on them. No artwork or audio is added by this guide.

The existing development package identity is `@brajesh31-dev/koma-ink-swatches`, version `0.1.0`. Review [LICENSE](LICENSE) and [NOTICE.md](NOTICE.md) for the separate code and illustration boundaries. Source and live demos can be used from the repository; this guide makes no public npm or GitHub Packages publication claim. A future code-only release must independently audit the packed file list, ensure runtime-relative dependencies remain functional, and exclude any separately licensed media as required. The fact that the source preview contains an illustration does not make that illustration MIT-licensed.

For a local development preview, the existing package can be packed from the collection root with `npm pack ./ink-swatches --offline --ignore-scripts`. This creates a local tarball only; it neither publishes anything nor certifies the code-only release contents. Inspect the archive and its manifest before installing it into an isolated local project.
