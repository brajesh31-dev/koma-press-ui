# Margin Meter

**Koma Press UI · component 38 · `<koma-margin-meter>`**

Margin Meter is a live native range controlling both inline margins of writing preview. It exposes selected pixel integer and exact native form string; paper illustration is not independent animation.

[Standalone demonstration](index.html) · [Runtime module](margin-meter.js) · [Component stylesheet](margin-meter.css) · [Development manifest](package.json) · [Collection gallery](../index.html) · [Browser verification program](verify.cjs)

## Contents

- [Integration and markup](#integration-and-markup)
- [Public API and ownership](#public-api-and-ownership)
- [State and visual choreography](#state-and-visual-choreography)
- [Keyboard, accessibility and interaction](#keyboard-accessibility-and-interaction)
- [Verification and troubleshooting](#verification-and-troubleshooting)
- [Original artwork and distribution](#original-artwork-and-distribution)

## Integration and markup

This is an independently consumable browser-native component. Serve the existing folder over HTTP rather than relying on a browser opening a module from a `file:` URL. Include the original module and stylesheet; their paths are relative to this component folder. Keep input[type=range][name=margin], data-preview, output and enclosing form. Demo range 0–48px in 1px steps, default 24. CSS uses --writing-margin.

```html
<link rel="stylesheet" href="./margin-meter.css">
<script type="module" src="./margin-meter.js"></script>
```

The following host is copied from the standalone source, not invented as a replacement interface. Keep unique IDs when adapting repeated markup within a shared document. The surrounding sample shell and any integration scripts remain available in the full demonstration.

```html
<koma-margin-meter>
        <div class="meter-label">
          <label for="writing-margin">Side margins</label>
          <output for="writing-margin">24 px</output>
        </div>
        <input id="writing-margin" type="range" name="margin" min="0" max="48" step="1" value="24" aria-describedby="margin-limits">
        <div class="meter-limits" id="margin-limits"><span>0 px</span><span>48 px</span></div>
        <section class="meter-preview" data-preview aria-label="Writing space preview">
          <div class="meter-copy">
            <h2>Scene 04</h2>
            <p>The water catches the lights from the station. A ferry bell sounds twice.</p>
            <p>Wait until the last light goes out before you turn the page.</p>
          </div>
        </section>
        <button type="reset">Reset margins</button>
      </koma-margin-meter>
```

Use actual native range bounds; value is read-only. Programmatic edits to native input must dispatch input/change for synchronization rather than setting CSS alone.

## Public API and ownership

| Surface | Exact current contract |
| --- | --- |
| .value | Read-only native valueAsNumber or null if missing matching range. |
| Native margin form field | Exact selected string; bounds/step authored in markup. |
| --writing-margin | Derived px value on preview. |
| Custom events | None; observe native input/change. Reset redraw after native default. |

Consumer example (after the delivered script has initialized the component):

```js
const meter=document.querySelector('koma-margin-meter');
const range=meter.querySelector('input[name=margin]');
range.addEventListener('input',()=>console.log(meter.value));
```

## State and visual choreography

Host listens to native input and change; nonfinite is ignored, otherwise writes preview CSS variable and output px from same number. No parallel margin cache.

Reset waits for native form default and refreshes if listeners active. Native FormData remains exact range selection. Disconnect aborts registered listeners.

## Keyboard, accessibility and interaction

- Labelled native range works with keyboard/pointer/touch.

- Numeric px output gives exact state outside artwork.

- Use actual min/max/step and default for native bounds.

- Preview text reflows with available width.

Do not remove native labels, keyboard targets, state attributes or live status elements merely to simplify the design. Artwork is visual context rather than a replacement for the named control and textual state.

## Verification and troubleshooting

The retained [verify.cjs](verify.cjs) is the component-specific browser test program. It is a specification of local test cases, not a claim that this documentation batch reran the browser or deployed a new revision.

- Retained test covers computed inline margins, native range/FormData, reset and responsive behavior.

### Common integration failures

- If value null, confirm exact type/name.
- If numeric output changes but margin does not, retain data-preview and CSS variable consumer.
- Changing CSS alone does not alter actual form data.

The documentation batch changes no JavaScript, CSS, artwork or package metadata. Source inspection and JavaScript syntax checks establish the guide’s contract; they do not substitute for hosted browser, accessibility, security or deployment evidence.

## Original artwork and distribution

Artwork already present: [`manuscript-bench.webp`](manuscript-bench.webp). These are retained original repository assets; keep their relative filenames and aspect ratios where the component depends on them. No artwork or audio is added by this guide.

The existing development package identity is `@brajesh31-dev/koma-margin-meter`, version `0.1.0`. Review [LICENSE](LICENSE) and [NOTICE.md](NOTICE.md) for the separate code and illustration boundaries. Source and live demos can be used from the repository; this guide makes no public npm or GitHub Packages publication claim. A future code-only release must independently audit the packed file list, ensure runtime-relative dependencies remain functional, and exclude any separately licensed media as required. The fact that the source preview contains an illustration does not make that illustration MIT-licensed.

For a local development preview, the existing package can be packed from the collection root with `npm pack ./margin-meter --offline --ignore-scripts`. This creates a local tarball only; it neither publishes anything nor certifies the code-only release contents. Inspect the archive and its manifest before installing it into an isolated local project.
