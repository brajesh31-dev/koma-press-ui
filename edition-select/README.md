# Edition Select

**Koma Press UI · component 13 · `<koma-edition-select>`**

Edition Select enhances a normal native radio group into illustrated edition choices. The press stamp and selected ticket reveal the actual checked form value rather than creating a parallel selection model. It can be adapted to formats, variants or plans without adding an ordering service.

[Standalone demonstration](index.html) · [Runtime module](edition-select.js) · [Component stylesheet](edition-select.css) · [Development manifest](package.json) · [Collection gallery](../index.html) · [Browser verification program](verify.cjs)

## Contents

- [Integration and markup](#integration-and-markup)
- [Public API and ownership](#public-api-and-ownership)
- [State and visual choreography](#state-and-visual-choreography)
- [Keyboard, accessibility and interaction](#keyboard-accessibility-and-interaction)
- [Verification and troubleshooting](#verification-and-troubleshooting)
- [Original artwork and distribution](#original-artwork-and-distribution)

## Integration and markup

This is an independently consumable browser-native component. Serve the existing folder over HTTP rather than relying on a browser opening a module from a `file:` URL. Include the original module and stylesheet; their paths are relative to this component folder. Supply one named native radio group and associated labels inside the custom element, with edition-name text and output. All group radios must share the same name and form; use distinct names for independent groups in the same form.

```html
<link rel="stylesheet" href="./edition-select.css">
<script type="module" src="./edition-select.js"></script>
```

The following host is copied from the standalone source, not invented as a replacement interface. Keep unique IDs when adapting repeated markup within a shared document. The surrounding sample shell and any integration scripts remain available in the full demonstration.

```html
<koma-edition-select>
      <fieldset>
        <legend>Print edition</legend>
        <div class="edition-grid">
          <label class="edition-card">
            <input type="radio" name="edition" value="river" checked>
            <span class="edition-art"><img src="./river.webp" alt="" width="512" height="1024"><span class="edition-index">01</span><span class="edition-stamp" aria-hidden="true">SET</span></span>
            <span class="edition-meta"><strong class="edition-name">River</strong><span class="edition-desc">Ivory paperback · $18</span></span>
            <span class="edition-status" aria-hidden="true">STANDARD</span>
          </label>
          <label class="edition-card">
            <input type="radio" name="edition" value="glasshouse">
            <span class="edition-art"><img src="./glasshouse.webp" alt="" width="512" height="1024"><span class="edition-index">02</span><span class="edition-stamp" aria-hidden="true">SET</span></span>
            <span class="edition-meta"><strong class="edition-name">Glasshouse</strong><span class="edition-desc">Cloth hardcover · $28</span></span>
            <span class="edition-status" aria-hidden="true">HARDCOVER</span>
          </label>
          <label class="edition-card">
            <input type="radio" name="edition" value="archive" disabled>
            <span class="edition-art"><img src="./archive.webp" alt="" width="512" height="1024"><span class="edition-index">03</span><span class="edition-stamp" aria-hidden="true">SET</span></span>
            <span class="edition-meta"><strong class="edition-name">Archive</strong><span class="edition-desc">Numbered folio · Sold out</span></span>
            <span class="edition-status" aria-hidden="true">UNAVAILABLE</span>
          </label>
        </div>
      </fieldset>
      <div class="edition-docket"><p><span>PRESS TICKET</span><output>River</output></p><button type="reset">Reset choice</button></div>
    </koma-edition-select>
```

Keep unavailable choices visible and native disabled. For application-controlled selection use select(value), then read the native FormData. Build any actual checkout logic separately; selecting a card alone places no order.

## Public API and ownership

| Surface | Exact current contract |
| --- | --- |
| `.value` | Value of checked enabled radio in the captured name/form group, or empty string. |
| `.select(value)` | Selects a matching enabled radio, updates output, returns true; false for missing or unavailable choice. No user event. |
| `koma-edition` | Bubbling `{name,value}` on real group change; original native change is not suppressed. |
| Native form reset | Deferred render after browser resets the initial checked state; no custom event from reset. |

Consumer example (after the element connects and the module has registered its definition):

```js
const selector = document.querySelector('koma-edition-select');
selector.addEventListener('koma-edition', ({detail}) => console.log(detail.name, detail.value));
console.log(selector.value);
```

## State and visual choreography

The component captures the first named radio’s name and form on connection and restricts subsequent reads/change handling to that same group. A selected enabled radio determines the output from the closest label’s edition-name; otherwise the ticket reads No edition.

Visual stamp transitions follow native checked state. Programmatic select sets checked directly and redraws the ticket; native form reset restores original choice and schedules a render after reset. This preserves the browser’s same-name group exclusivity rather than maintaining separate state.

## Keyboard, accessibility and interaction

- Tab, Space and arrow keys use native radio group behavior.

- Actual labels, descriptive edition text and disabled states are retained.

- The selected edition ticket follows the checked enabled value without moving focus.

- Reduced-motion styling removes stamp motion while actual selection stays checked.

Do not remove native labels, keyboard targets, state attributes or live status elements merely to simplify the design. Artwork is visual context rather than a replacement for the named control and textual state.

## Verification and troubleshooting

The retained [verify.cjs](verify.cjs) is the component-specific browser test program. It is a specification of local test cases, not a claim that this documentation batch reran the browser or deployed a new revision.

- Retained test checks native device/keyboard choices, exact form name/value, single checked selection, unavailable/unknown rejection, silent programmatic select and reduced motion.

### Common integration failures

- If an item is never recognized, compare its name/form group and native disabled state (including disabled fieldset).
- If output says No edition with a checked radio, inspect disabled status and edition-name markup.
- select() does not emit user change. Use actual radio activation for events and verify native FormData.

The documentation batch changes no JavaScript, CSS, artwork or package metadata. Source inspection and JavaScript syntax checks establish the guide’s contract; they do not substitute for hosted browser, accessibility, security or deployment evidence.

## Original artwork and distribution

Artwork already present: [`archive.webp`](archive.webp), [`glasshouse.webp`](glasshouse.webp), [`river.webp`](river.webp). These are retained original repository assets; keep their relative filenames and aspect ratios where the component depends on them. No artwork or audio is added by this guide.

The existing development package identity is `@brajesh31-dev/koma-edition-select`, version `0.1.0`. Review [LICENSE](LICENSE) and [NOTICE.md](NOTICE.md) for the separate code and illustration boundaries. Source and live demos can be used from the repository; this guide makes no public npm or GitHub Packages publication claim. A future code-only release must independently audit the packed file list, ensure runtime-relative dependencies remain functional, and exclude any separately licensed media as required. The fact that the source preview contains an illustration does not make that illustration MIT-licensed.

For a local development preview, the existing package can be packed from the collection root with `npm pack ./edition-select --offline --ignore-scripts`. This creates a local tarball only; it neither publishes anything nor certifies the code-only release contents. Inspect the archive and its manifest before installing it into an isolated local project.
