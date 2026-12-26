# Panel Order

**Koma Press UI · component 20 · `<koma-panel-order>`**

Panel Order edits the actual sequence of an authored ordered list. Grip dragging and keyboard moves commit a real DOM reordering, the hidden form field reflects stable keys in the new order, and Undo restores the previous committed sequence. The panel FLIP motion follows the changed geometry instead of faking movement.

[Standalone demonstration](index.html) · [Runtime module](panel-order.js) · [Component stylesheet](panel-order.css) · [Development manifest](package.json) · [Collection gallery](../index.html) · [Browser verification program](verify.cjs)

## Contents

- [Integration and markup](#integration-and-markup)
- [Public API and ownership](#public-api-and-ownership)
- [State and visual choreography](#state-and-visual-choreography)
- [Keyboard, accessibility and interaction](#keyboard-accessibility-and-interaction)
- [Verification and troubleshooting](#verification-and-troubleshooting)
- [Original artwork and distribution](#original-artwork-and-distribution)

## Integration and markup

This is an independently consumable browser-native component. Serve the existing folder over HTTP rather than relying on a browser opening a module from a `file:` URL. Include the original module and stylesheet; their paths are relative to this component folder. Keep an ordered list of direct li[data-key] cards, each containing data-grip and scene-num/caption span descendants, a native hidden input, data-status, and data-undo. Place within a form if reset/FormData are required. Supply unique keys without commas.

```html
<link rel="stylesheet" href="./panel-order.css">
<script type="module" src="./panel-order.js"></script>
```

The following host is copied from the standalone source, not invented as a replacement interface. Keep unique IDs when adapting repeated markup within a shared document. The surrounding sample shell and any integration scripts remain available in the full demonstration.

```html
<koma-panel-order><ol class="panels" aria-label="Scene order"><li data-key="ticket"><div class="card"><span class="scene-num">01</span><img src="ticket.webp" alt="Woman holding a ticket at a station"><div class="caption"><span>Station ticket</span><button type="button" data-grip aria-label="Move Station ticket" title="Drag or use left/right arrows">≡</button></div></div></li><li data-key="lantern"><div class="card"><span class="scene-num">02</span><img src="lantern.webp" alt="Lantern and autumn leaves at dusk"><div class="caption"><span>Lantern street</span><button type="button" data-grip aria-label="Move Lantern street" title="Drag or use left/right arrows">≡</button></div></div></li><li data-key="cat"><div class="card"><span class="scene-num">03</span><img src="cat.webp" alt="Sleeping black cat beside an open book"><div class="caption"><span>Window cat</span><button type="button" data-grip aria-label="Move Window cat" title="Drag or use left/right arrows">≡</button></div></div></li></ol><div class="orderbar"><div role="status" aria-live="polite" data-status>01 · 02 · 03</div><div class="actions"><button type="button" data-undo disabled>Undo</button><button type="reset">Reset order</button></div></div><input type="hidden" name="panelOrder" value="ticket,lantern,cat"></koma-panel-order>
```

Use the full current list permutation and stable identifiers; the lower-level apply method trusts the supplied sequence, so it is not a validation API for untrusted arrays. Use move(key,index) for bounded changes.

## Public API and ownership

| Surface | Exact current contract |
| --- | --- |
| `.cards` | Snapshot array of current direct list children; after connection. |
| `.order` | Array of current card data-key values in DOM order. |
| `.move(key,index)` | Returns false for unknown key/noninteger/no change; clamps index; stores previous sequence then commits as action move. |
| `.apply(next,action)` | Internal-style public method accepts complete valid permutation, updates real nodes; changed sequence emits action. |
| `.cancel()`, `.refresh()` | Cancel pending pointer gesture or refresh numbering/form/status; no independent synthetic order. |
| `koma-panel-order` | Bubbling detail {order,previous,action}; built-in actions move, undo, reset; no event for unchanged order. |

Consumer example (after the delivered script has initialized the component):

```js
const panels = document.querySelector('koma-panel-order');
panels.addEventListener('koma-panel-order', ({detail}) => console.log(detail.order));
panels.move(panels.order[0], panels.order.length-1);
```

## State and visual choreography

A primary pointerdown captures the grip/pointer and marks the original card. Moving tests the underlying document element for another valid card and marks the pending target; it does not mutate list order yet. A valid pointerup cancels pending state and commits one bounded move; cancellation clears target markers and releases capture.

Keyboard grip movement uses the same move path and returns focus to the same grip. Real DOM nodes append in the chosen order, with position labels and caption summary derived afterward. The form hidden value joins keys by comma; previous geometry is used for FLIP animation only. Undo restores one previous order and clears undo state; form reset restores initial authored sequence.

## Keyboard, accessibility and interaction

- ArrowLeft/Up move backward, ArrowRight/Down forward; Home/End jump; focus stays on grip.

- Pointer gestures can be abandoned by Escape, pointercancel or lost capture without committing order.

- The live status and scene numbers communicate the actual current sequence.

- Reduced motion suppresses FLIP transforms, leaving real node order and form data unchanged.

Do not remove native labels, keyboard targets, state attributes or live status elements merely to simplify the design. Artwork is visual context rather than a replacement for the named control and textual state.

## Verification and troubleshooting

The retained [verify.cjs](verify.cjs) is the component-specific browser test program. It is a specification of local test cases, not a claim that this documentation batch reran the browser or deployed a new revision.

- Exercise actual DOM keyboard/pointer order, cancellation, bounds/no-op, one previous undo and native reset; compare order and hidden form serialization.
- Inspect the existing verification source, if present, for responsive FLIP and event checks.

### Common integration failures

- If drag does not work, verify grip is inside a direct keyed li and target is another card in the same list.
- If hidden field data is ambiguous, use unique keys without commas.
- If apply receives unknown/missing keys, behavior is not a supported validation path; construct a full valid permutation or use move.

The documentation batch changes no JavaScript, CSS, artwork or package metadata. Source inspection and JavaScript syntax checks establish the guide’s contract; they do not substitute for hosted browser, accessibility, security or deployment evidence.

## Original artwork and distribution

Artwork already present: [`cat.webp`](cat.webp), [`lantern.webp`](lantern.webp), [`ticket.webp`](ticket.webp). These are retained original repository assets; keep their relative filenames and aspect ratios where the component depends on them. No artwork or audio is added by this guide.

The existing development package identity is `@brajesh31-dev/koma-panel-order`, version `0.1.0`. Review [LICENSE](LICENSE) and [NOTICE.md](NOTICE.md) for the separate code and illustration boundaries. Source and live demos can be used from the repository; this guide makes no public npm or GitHub Packages publication claim. A future code-only release must independently audit the packed file list, ensure runtime-relative dependencies remain functional, and exclude any separately licensed media as required. The fact that the source preview contains an illustration does not make that illustration MIT-licensed.

For a local development preview, the existing package can be packed from the collection root with `npm pack ./panel-order --offline --ignore-scripts`. This creates a local tarball only; it neither publishes anything nor certifies the code-only release contents. Inspect the archive and its manifest before installing it into an isolated local project.
