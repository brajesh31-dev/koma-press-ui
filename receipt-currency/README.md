# Receipt Currency

**Koma Press UI · component 52 · `<koma-receipt-currency>`**

Receipt Currency is a fixed-amount locale/currency formatting comparison. It reproduces the supplied locale’s grouping, separators, spacing and directional marks, but never converts money or estimates exchange rates. The same exact integral sample amount is displayed under each chosen currency label.

[Standalone demonstration](index.html) · [Runtime module](receipt-currency.js) · [Component stylesheet](receipt-currency.css) · [Development manifest](package.json) · [Collection gallery](../index.html) · [Browser verification program](verify.cjs)

## Contents

- [Integration and markup](#integration-and-markup)
- [Public API and ownership](#public-api-and-ownership)
- [State and visual choreography](#state-and-visual-choreography)
- [Keyboard, accessibility and interaction](#keyboard-accessibility-and-interaction)
- [Verification and troubleshooting](#verification-and-troubleshooting)
- [Original artwork and distribution](#original-artwork-and-distribution)

## Integration and markup

This is an independently consumable browser-native component. Serve the existing folder over HTTP rather than relying on a browser opening a module from a `file:` URL. Include the original module and stylesheet; their paths are relative to this component folder. Host expects native form with select[name=locale] and select[name=currency], data-value display and data-status, optional data-code/data-copy. Keep valid locale/currency option values for Intl.NumberFormat.

```html
<link rel="stylesheet" href="./receipt-currency.css">
<script type="module" src="./receipt-currency.js"></script>
```

The following host is copied from the standalone source, not invented as a replacement interface. Keep unique IDs when adapting repeated markup within a shared document. The surrounding sample shell and any integration scripts remain available in the full demonstration.

```html
<koma-receipt-currency>
  <form>
    <div class="currency-desk">
      <figure class="currency-art"><img src="./exchange-counter.webp" alt="" width="1024" height="1536"><figcaption>01 / STATION EXCHANGE COUNTER</figcaption></figure>
      <div class="currency-controls">
        <label for="currency-locale">Locale</label>
        <select id="currency-locale" name="locale"><option value="en-US">English · United States</option><option value="de-DE">German · Germany</option><option value="ja-JP">Japanese · Japan</option><option value="en-IN">English · India</option><option value="ar-EG">Arabic · Egypt</option></select>
        <label for="currency-code">Currency label</label>
        <select id="currency-code" name="currency"><option value="USD">USD · US dollar</option><option value="EUR">EUR · Euro</option><option value="JPY">JPY · Japanese yen</option><option value="INR">INR · Indian rupee</option><option value="EGP">EGP · Egyptian pound</option></select>
        <p class="currency-hint">Fixed sample: 123456.78. Always two decimal places. No exchange rate or conversion is applied.</p>
        <div class="currency-receipt">
          <span>AMOUNT / <span data-code>USD</span></span>
          <output for="currency-locale currency-code" aria-label="Formatted receipt amount"><bdi data-value>$123,456.78</bdi></output>
        </div>
        <div class="currency-actions">
          <button type="reset">Reset</button>
          <button type="button" data-copy>Copy amount</button>
        </div>
        <p class="currency-status" data-status role="status"></p>
      </div>
    </div>
  </form>
</koma-receipt-currency>
```

The sample is 12,345,678 cents, formatted as 123456.78 with exactly two decimal digits regardless of currency usual conventions. formatReceipt returns platform-specific string; do not strip meaningful spaces or bidi marks before copying.

## Public API and ownership

| Surface | Exact current contract |
| --- | --- |
| AMOUNT_CENTS / formatReceipt(locale,currency) | Fixed integer 12345678, exported formatter using Intl currency style with exactly 2 decimals; invalid Intl arguments may throw. |
| .formatted | Read-only exact visible textContent or empty before setup. |
| koma-receipt-format | Bubbling {locale,currency,cents,formatted} for actual user select change; reset silent. |
| Copy | Optional button writes exact formatted string; success only if clipboard resolves for current revision; manual selection fallback on failure. |

Consumer example (after the delivered script has initialized the component):

```js
import {formatReceipt,AMOUNT_CENTS} from './receipt-currency.js';
console.log(AMOUNT_CENTS,formatReceipt('en-US','USD'));
```

## State and visual choreography

Each locale/currency native selection formats the same decimal string through Intl, updates lang attribute, textContent, optional currency code and clears former status. User change restarts visual currency-fresh class; initialization/reset renders without reprint animation.

Copy captures exact display and a revision number before asynchronous clipboard write. A later render/disconnect increments revision, preventing stale success/failure message. On current failure, try DOM Range selection of displayed amount and report exact manual-copy fallback.

## Keyboard, accessibility and interaction

- Native selects preserve keyboard/touch, language annotation reflects locale.

- Visible string includes exact locale marks; separate status reports genuine copy outcome.

- Reset restores original native choices; reduced motion removes print impression only.

- No exchange conversion, external market data or actionable quote is implied.

Do not remove native labels, keyboard targets, state attributes or live status elements merely to simplify the design. Artwork is visual context rather than a replacement for the named control and textual state.

## Verification and troubleshooting

The retained [verify.cjs](verify.cjs) is the component-specific browser test program. It is a specification of local test cases, not a claim that this documentation batch reran the browser or deployed a new revision.

- Retained test checks exact locale/currency strings, fixed cents, event detail, reset, truthful copy success/fallback and reduced motion.

### Common integration failures

- If formatted separators/directional marks differ, preserve actual Intl output rather than normalize away whitespace.
- If clipboard unavailable, use manual selection; permission may be denied even on supported origin.
- If invalid locale/currency throws, provide valid native option values.

The documentation batch changes no JavaScript, CSS, artwork or package metadata. Source inspection and JavaScript syntax checks establish the guide’s contract; they do not substitute for hosted browser, accessibility, security or deployment evidence.

## Original artwork and distribution

Artwork already present: [`exchange-counter.webp`](exchange-counter.webp). These are retained original repository assets; keep their relative filenames and aspect ratios where the component depends on them. No artwork or audio is added by this guide.

The existing development package identity is `@brajesh31-dev/koma-receipt-currency`, version `0.1.0`. Review [LICENSE](LICENSE) and [NOTICE.md](NOTICE.md) for the separate code and illustration boundaries. Source and live demos can be used from the repository; this guide makes no public npm or GitHub Packages publication claim. A future code-only release must independently audit the packed file list, ensure runtime-relative dependencies remain functional, and exclude any separately licensed media as required. The fact that the source preview contains an illustration does not make that illustration MIT-licensed.

For a local development preview, the existing package can be packed from the collection root with `npm pack ./receipt-currency --offline --ignore-scripts`. This creates a local tarball only; it neither publishes anything nor certifies the code-only release contents. Inspect the archive and its manifest before installing it into an isolated local project.
