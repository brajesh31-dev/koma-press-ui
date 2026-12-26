# Print Count

**Koma Press UI · component 07 · `<koma-print-count>`**

Print Count is a bounded integer quantity with live exact-price feedback and a rising paper stack. It is suitable for quote previews or form quantities, but not a checkout, order submission or currency conversion service. Native validation and FormData remain authoritative.

[Standalone demonstration](index.html) · [Runtime module](print-count.js) · [Component stylesheet](print-count.css) · [Development manifest](package.json) · [Collection gallery](../index.html) · [Browser verification program](verify.cjs)

## Contents

- [Integration and markup](#integration-and-markup)
- [Public API and ownership](#public-api-and-ownership)
- [State and visual choreography](#state-and-visual-choreography)
- [Keyboard, accessibility and interaction](#keyboard-accessibility-and-interaction)
- [Verification and troubleshooting](#verification-and-troubleshooting)
- [Original artwork and distribution](#original-artwork-and-distribution)

## Integration and markup

This is an independently consumable browser-native component. Serve the existing folder over HTTP rather than relying on a browser opening a module from a `file:` URL. Include the original module and stylesheet; their paths are relative to this component folder. Use a native named number input with integer min/max, step=1 and required, plus native type=button controls with data-decrease and data-increase, and output[data-total]. The host needs integer data-unit-cents and optional valid data-currency; malformed configuration causes initialization to stop.

```html
<link rel="stylesheet" href="./print-count.css">
<script type="module" src="./print-count.js"></script>
```

The following host is copied from the standalone source, not invented as a replacement interface. Keep unique IDs when adapting repeated markup within a shared document. The surrounding sample shell and any integration scripts remain available in the full demonstration.

```html
<koma-print-count data-unit-cents="1250" data-currency="USD">
        <div class="press-stack" aria-hidden="true"><div class="press-paper"><span>AFTER THE<br>LAST TRAIN</span><b>07</b></div><div class="press-bed"></div></div>
        <label for="print-quantity">Copies</label>
        <div class="press-controls">
          <button type="button" data-decrease aria-label="Remove one copy">−</button>
          <input id="print-quantity" name="quantity" type="number" value="3" min="1" max="12" step="1" inputmode="numeric" required aria-describedby="print-range">
          <button type="button" data-increase aria-label="Add one copy">+</button>
        </div>
        <p id="print-range" class="press-range">1–12 copies · $12.50 each</p>
        <div class="press-price"><span>Print subtotal</span><output for="print-quantity" aria-label="Print subtotal" data-total>$37.50</output></div>
      </koma-print-count>
```

All price arithmetic uses safe integer hundredths until the formatted display. Its Intl formatter uses the host lang, then document lang, then en. The fixed two decimal display is deliberate; do not treat it as currency-specific minor-unit handling for every ISO currency.

## Public API and ownership

| Surface | Exact current contract |
| --- | --- |
| `data-unit-cents` | Required nonnegative safe integer in hundredths, supplied as a digit string. |
| `data-currency` | Optional currency code; defaults USD; formatter failure prevents setup. |
| `.value` | Current native valid safe-integer number or null. |
| `.subtotalCents` | Quantity × unit cents if safe and valid, else null. |
| `koma-quantity-change` | Bubbling `{quantity,subtotalCents}` when a valid committed count changes since the last commit; reset is silent. |

Consumer example (after the element connects and the module has registered its definition):

```js
const order = document.querySelector('koma-print-count');
order.addEventListener('koma-quantity-change', ({detail}) => console.log(detail.subtotalCents));
console.log(order.value, order.subtotalCents);
```

## State and visual choreography

Typing updates the quote immediately with native validity, while change commits only valid new counts. Invalid or unsafe quantities produce an em dash rather than pretending to have a subtotal. A product overflowing safe integer range is also unavailable.

The plus/minus buttons synthesize native bubbling input/change events on the real number input after an actual bounded change. From an invalid value, increasing recovers to the minimum and decreasing to the maximum. At a valid bound, aria-disabled communicates the inactive action but the buttons stay focused. The stack lift reflects the actual valid quantity capped visually at twelve layers, so large quantities still have an accurate number and price.

## Keyboard, accessibility and interaction

- Native number input supports direct keyboard editing and arrow increments.

- At the edges controls remain focusable with aria-disabled; further out-of-bound clicks are ignored.

- Invalid state is conveyed in the input aria-invalid plus unavailable output, not only a visual paper stack.

- Native form reset re-renders the original number silently; reduced motion removes the lift transition.

Do not remove native labels, keyboard targets, state attributes or live status elements merely to simplify the design. Artwork is visual context rather than a replacement for the named control and textual state.

## Verification and troubleshooting

The retained [verify.cjs](verify.cjs) is the component-specific browser test program. It is a specification of local test cases, not a claim that this documentation batch reran the browser or deployed a new revision.

- Exercise valid bounds, invalid native input and recovery, exact hundredths formatting, native form reset and event deduplication.
- Check paper lift follows value and reduced motion does not change arithmetic.

### Common integration failures

- If initialization fails, inspect all four required descendants, integer data-unit-cents and valid currency.
- If subtotal is null, check native number validity (including required, range and step) and safe-integer product.
- A focusable button at a bound is intentional; inspect aria-disabled and actual state rather than assuming CSS alone disables it.

The documentation batch changes no JavaScript, CSS, artwork or package metadata. Source inspection and JavaScript syntax checks establish the guide’s contract; they do not substitute for hosted browser, accessibility, security or deployment evidence.

## Original artwork and distribution

Artwork already present: [`platen-workshop.webp`](platen-workshop.webp). These are retained original repository assets; keep their relative filenames and aspect ratios where the component depends on them. No artwork or audio is added by this guide.

The existing development package identity is `@brajesh31-dev/koma-print-count`, version `0.1.0`. Review [LICENSE](LICENSE) and [NOTICE.md](NOTICE.md) for the separate code and illustration boundaries. Source and live demos can be used from the repository; this guide makes no public npm or GitHub Packages publication claim. A future code-only release must independently audit the packed file list, ensure runtime-relative dependencies remain functional, and exclude any separately licensed media as required. The fact that the source preview contains an illustration does not make that illustration MIT-licensed.

For a local development preview, the existing package can be packed from the collection root with `npm pack ./print-count --offline --ignore-scripts`. This creates a local tarball only; it neither publishes anything nor certifies the code-only release contents. Inspect the archive and its manifest before installing it into an isolated local project.
