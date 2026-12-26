# Offset Grid

**Koma Press UI · component 60 · `<koma-offset-grid>`**

Offset Grid is responsive native column-count selection for a real ordered illustration gallery. Requested preference and actual fitting column count are intentionally separate; narrow container may constrain actual selection without discarding preference.

[Standalone demonstration](index.html) · [Runtime module](offset-grid.js) · [Component stylesheet](offset-grid.css) · [Development manifest](package.json) · [Collection gallery](../index.html) · [Browser verification program](verify.cjs)

## Contents

- [Integration and markup](#integration-and-markup)
- [Public API and ownership](#public-api-and-ownership)
- [State and visual choreography](#state-and-visual-choreography)
- [Keyboard, accessibility and interaction](#keyboard-accessibility-and-interaction)
- [Verification and troubleshooting](#verification-and-troubleshooting)
- [Original artwork and distribution](#original-artwork-and-distribution)

## Integration and markup

This is an independently consumable browser-native component. Serve the existing folder over HTTP rather than relying on a browser opening a module from a `file:` URL. Include the original module and stylesheet; their paths are relative to this component folder. Keep custom host with .offset-grid container, form, native radio group named columns with values 1–4, role=status and ordered gallery panels. CSS consumes --offset-columns; do not remove panels when column count changes.

```html
<link rel="stylesheet" href="./offset-grid.css">
<script type="module" src="./offset-grid.js"></script>
```

The following host is copied from the standalone source, not invented as a replacement interface. Keep unique IDs when adapting repeated markup within a shared document. The surrounding sample shell and any integration scripts remain available in the full demonstration.

```html
<koma-offset-grid>
  <form>
    <div class="offset-toolbar">
      <fieldset aria-describedby="offset-status">
        <legend>Panels per row</legend>
        <div class="offset-options">
          <label><input type="radio" name="columns" value="1"><span aria-hidden="true" class="offset-glyph" data-n="1"></span><span>1<span class="offset-sr"> column</span></span></label>
          <label><input type="radio" name="columns" value="2"><span aria-hidden="true" class="offset-glyph" data-n="2"></span><span>2<span class="offset-sr"> columns</span></span></label>
          <label><input type="radio" name="columns" value="3" checked><span aria-hidden="true" class="offset-glyph" data-n="3"></span><span>3<span class="offset-sr"> columns</span></span></label>
          <label><input type="radio" name="columns" value="4"><span aria-hidden="true" class="offset-glyph" data-n="4"></span><span>4<span class="offset-sr"> columns</span></span></label>
        </div>
      </fieldset>
      <button type="reset">Reset layout</button>
      <p id="offset-status" role="status">Calculating available columns…</p>
    </div>
    <ol class="offset-grid" aria-label="Platform in Rain artwork panels">
      <li><figure><img src="./bridge.webp" alt="A traveler’s shadow and rolled drawing fall across a long covered footbridge." width="768" height="512"><figcaption><span>01</span> Footbridge</figcaption></figure></li>
      <li><figure><img src="./leaf.webp" alt="A ginkgo leaf rests on an open notebook next to a red ink stamp." width="768" height="512"><figcaption><span>02</span> The leaf</figcaption></figure></li>
      <li><figure><img src="./bookshop.webp" alt="A bicycle is parked beside a bookshop on wet stone steps." width="768" height="512"><figcaption><span>03</span> Bookshop</figcaption></figure></li>
      <li><figure><img src="./last-train.webp" alt="A train crosses an elevated track against a hillside of houses." width="768" height="512"><figcaption><span>04</span> Last train</figcaption></figure></li>
    </ol>
  </form>
</koma-offset-grid>
```

The source measures actual grid.clientWidth, not only global viewport. Minimum 150px panel width plus 8px gaps determines fitting 1–4 columns. Preferred count initializes from defaultChecked radio and is restored automatically when width allows.

## Public API and ownership

| Surface | Exact current contract |
| --- | --- |
| .columns | Read-only effective rendered count. |
| .availableColumns | Read-only current measured maximum 1–4. |
| Native columns form field | Effective checked radio value rather than out-of-fit requested preference. |
| koma-grid | Bubbling {columns,maxColumns,requested,reason}; reason selection/resize/reset; selection emits even if effective unchanged, resize/reset only when actual columns changed. |
| CSS --offset-columns | Effective integer count, actual layout geometry. |

Consumer example (after the delivered script has initialized the component):

```js
const grid=document.querySelector('koma-offset-grid');
grid.addEventListener('koma-grid',({detail})=>console.log(detail.columns,detail.requested));
console.log(grid.columns,grid.availableColumns);
```

## State and visual choreography

Width capacity is floor((width+8)/(150+8)), clamped 1–4. Effective count is min(maximum,requested). Render writes grid variable, disables values above max and checks effective native radio. A focused radio becoming disabled transfers focus to current available choice.

Native selection records a new requested preference. When narrowed, effective count drops while preference stays retained; expanding restores it when capacity permits. Status explains effective and fitting count and deferred restoration. ResizeObserver monitors actual grid where available, window resize fallback otherwise. Native reset restores authored requested preference constrained by width.

## Keyboard, accessibility and interaction

- Native labelled radios and actual disabled states support keyboard/touch.

- Effective form value always reflects a choice that fits, not invisible requested preference.

- Status explains both effective count and retained choice; focus moves if old radio becomes disabled.

- Reduced motion removes print-impression reflow, keeping panel order and actual column count.

Do not remove native labels, keyboard targets, state attributes or live status elements merely to simplify the design. Artwork is visual context rather than a replacement for the named control and textual state.

## Verification and troubleshooting

The retained [verify.cjs](verify.cjs) is the component-specific browser test program. It is a specification of local test cases, not a claim that this documentation batch reran the browser or deployed a new revision.

- Retained test covers actual container capacity, enabled choices, responsive narrowing/restoration, focus transfer, FormData, reset, changed events and reduced motion.

### Common integration failures

- If requested count is lowered, inspect actual grid width and 150/8 rule; preference retained until expansion.
- If no radio matches effective count, preserve complete authored 1–4 set.
- Do not interpret resize event as deliberate selection; inspect reason/requested.

The documentation batch changes no JavaScript, CSS, artwork or package metadata. Source inspection and JavaScript syntax checks establish the guide’s contract; they do not substitute for hosted browser, accessibility, security or deployment evidence.

## Original artwork and distribution

Artwork already present: [`bookshop.webp`](bookshop.webp), [`bridge.webp`](bridge.webp), [`last-train.webp`](last-train.webp), [`leaf.webp`](leaf.webp). These are retained original repository assets; keep their relative filenames and aspect ratios where the component depends on them. No artwork or audio is added by this guide.

The existing development package identity is `@brajesh31-dev/koma-offset-grid`, version `0.1.0`. Review [LICENSE](LICENSE) and [NOTICE.md](NOTICE.md) for the separate code and illustration boundaries. Source and live demos can be used from the repository; this guide makes no public npm or GitHub Packages publication claim. A future code-only release must independently audit the packed file list, ensure runtime-relative dependencies remain functional, and exclude any separately licensed media as required. The fact that the source preview contains an illustration does not make that illustration MIT-licensed.

For a local development preview, the existing package can be packed from the collection root with `npm pack ./offset-grid --offline --ignore-scripts`. This creates a local tarball only; it neither publishes anything nor certifies the code-only release contents. Inspect the archive and its manifest before installing it into an isolated local project.
