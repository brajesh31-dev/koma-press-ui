# Receipt Reveal

**Koma Press UI · component 25 · `<koma-receipt-reveal>`**

Receipt Reveal is an expandable itemized local summary with exact safe-integer arithmetic and a dedicated print presentation. Native details/summary controls real disclosure. The displayed total comes from supplied rows plus explicit discount/tax, not a payment or tax-calculation service.

[Standalone demonstration](index.html) · [Runtime module](receipt-reveal.js) · [Component stylesheet](receipt-reveal.css) · [Development manifest](package.json) · [Collection gallery](../index.html) · [Browser verification program](verify.cjs)

## Contents

- [Integration and markup](#integration-and-markup)
- [Public API and ownership](#public-api-and-ownership)
- [State and visual choreography](#state-and-visual-choreography)
- [Keyboard, accessibility and interaction](#keyboard-accessibility-and-interaction)
- [Verification and troubleshooting](#verification-and-troubleshooting)
- [Original artwork and distribution](#original-artwork-and-distribution)

## Integration and markup

This is an independently consumable browser-native component. Serve the existing folder over HTTP rather than relying on a browser opening a module from a `file:` URL. Include the original module and stylesheet; their paths are relative to this component folder. The component constructs its own table, details, print copy and print button. Supply order data after importing its module; optional open attribute initializes native disclosure state. Item and order labels are rendered as literal text.

```html
<link rel="stylesheet" href="./receipt-reveal.css">
<script type="module" src="./receipt-reveal.js"></script>
```

The following host is copied from the standalone source, not invented as a replacement interface. Keep unique IDs when adapting repeated markup within a shared document. The surrounding sample shell and any integration scripts remain available in the full demonstration.

```html
<koma-receipt-reveal>
    <noscript>Enable JavaScript to see the demo receipt.</noscript>
  </koma-receipt-reveal>
```

Use positive safe integer quantity and nonnegative safe integer unitCents, discountCents and taxCents. Every intermediate and total must also be a safe integer. USD amounts are formatted with BigInt quotient/remainder to avoid floating-point display rounding.

## Public API and ownership

| Surface | Exact current contract |
| --- | --- |
| `.order = {...}` | Setter requires items array of {label,quantity,unitCents}, optional number/label/discountCents/taxCents. Invalid assignment throws before replacing prior valid data. |
| `.totals` | Fresh {subtotalCents,discountCents,taxCents,totalCents} derived from exact normalized order. |
| `open` / `.expanded` | Initial open attribute; property reads native details.open or preconnection attribute, setter applies current native details state. |
| Print receipt | Native button calls window.print; print copy contains same item table/totals even when collapsed. |
| Custom events | No custom payment/order/receipt event in current code. |

Consumer example (after the delivered script has initialized the component):

```js
const receipt = document.querySelector('koma-receipt-reveal');
receipt.order={number:'LOCAL-04',label:'Proof',items:[{label:'Print',quantity:2,unitCents:1250}],discountCents:100,taxCents:50};
receipt.expanded=true;
console.log(receipt.totals);
```

## State and visual choreography

Normalization multiplies quantity by unit cents, accumulates subtotal safely, rejects discount exceeding subtotal, and checks the resulting total before storing. No tax rate or discount percentage is inferred. Empty items array renders a No items row with zero subtotal and applicable valid adjustments.

The visible summary always shows the real total. Expanding reveals itemized native table/totals; closing reverses the paper reveal. The print copy is constructed from the same normalized numbers and cloned table, separate from decorative artwork and controls, so it can render even while details are closed.

## Keyboard, accessibility and interaction

- Native summary supports keyboard and pointer disclosure.

- Table column/row scopes, quantity and money labels remain readable without paper animation.

- Print uses actual browser print, but this guide performs no print action; reduced motion disables transition.

- Consumer owns actual payment and tax validity outside this local integer display.

Do not remove native labels, keyboard targets, state attributes or live status elements merely to simplify the design. Artwork is visual context rather than a replacement for the named control and textual state.

## Verification and troubleshooting

The retained [verify.cjs](verify.cjs) is the component-specific browser test program. It is a specification of local test cases, not a claim that this documentation batch reran the browser or deployed a new revision.

- Inspect retained tests for exact arithmetic, invalid assignment atomicity, native expanded state, print single-copy content, unusually large safe integer formatting and reduced motion.

### Common integration failures

- If order assignment throws, check positive integer quantities, nonnegative safe cents and subtotal/discount bounds; previous valid data remains.
- If amount differs by pennies, pass integer cents and compare .totals rather than currency strings.
- If print layout includes host chrome, add appropriate host print stylesheet; receipt print copy already has its own itemization.

The documentation batch changes no JavaScript, CSS, artwork or package metadata. Source inspection and JavaScript syntax checks establish the guide’s contract; they do not substitute for hosted browser, accessibility, security or deployment evidence.

## Original artwork and distribution

Artwork already present: [`ticket-printer.webp`](ticket-printer.webp). These are retained original repository assets; keep their relative filenames and aspect ratios where the component depends on them. No artwork or audio is added by this guide.

The existing development package identity is `@brajesh31-dev/koma-receipt-reveal`, version `0.1.0`. Review [LICENSE](LICENSE) and [NOTICE.md](NOTICE.md) for the separate code and illustration boundaries. Source and live demos can be used from the repository; this guide makes no public npm or GitHub Packages publication claim. A future code-only release must independently audit the packed file list, ensure runtime-relative dependencies remain functional, and exclude any separately licensed media as required. The fact that the source preview contains an illustration does not make that illustration MIT-licensed.

For a local development preview, the existing package can be packed from the collection root with `npm pack ./receipt-reveal --offline --ignore-scripts`. This creates a local tarball only; it neither publishes anything nor certifies the code-only release contents. Inspect the archive and its manifest before installing it into an isolated local project.
