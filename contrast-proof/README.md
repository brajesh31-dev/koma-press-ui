# Contrast Proof

**Koma Press UI · component 27 · `<koma-contrast-proof>`**

Contrast Proof is a real opaque sRGB foreground/background contrast calculator with a type specimen. Its exact numeric ratio and threshold labels derive from the actual color pair, not visual guesswork. It is a narrowly scoped text-contrast helper implementing the stated normal/large AA thresholds, not a page-wide accessibility certification.

[Standalone demonstration](index.html) · [Runtime module](contrast-proof.js) · [Component stylesheet](contrast-proof.css) · [Development manifest](package.json) · [Collection gallery](../index.html) · [Browser verification program](verify.cjs)

## Contents

- [Integration and markup](#integration-and-markup)
- [Public API and ownership](#public-api-and-ownership)
- [State and visual choreography](#state-and-visual-choreography)
- [Keyboard, accessibility and interaction](#keyboard-accessibility-and-interaction)
- [Verification and troubleshooting](#verification-and-troubleshooting)
- [Original artwork and distribution](#original-artwork-and-distribution)

## Integration and markup

This is an independently consumable browser-native component. Serve the existing folder over HTTP rather than relying on a browser opening a module from a `file:` URL. Include the original module and stylesheet; their paths are relative to this component folder. Use native input[type=color] with data-proof-ink and data-proof-paper plus data-proof-sample. Optional output nodes use data-proof-ink-hex/paper-hex/ratio/normal/large/announcement, swap and reset buttons. Each instance scopes required nodes to its closest host.

```html
<link rel="stylesheet" href="./contrast-proof.css">
<script type="module" src="./contrast-proof.js"></script>
```

The following host is copied from the standalone source, not invented as a replacement interface. Keep unique IDs when adapting repeated markup within a shared document. The surrounding sample shell and any integration scripts remain available in the full demonstration.

```html
<koma-contrast-proof>
<div class="proof-sample" data-proof-sample style="color:#262019;background-color:#fbefdc">
<span class="proof-mini">TEXT SPECIMEN / 02</span><p class="proof-large">Read the ink.</p><p class="proof-normal">This line shows what ordinary body text looks like in the selected color pair.</p>
</div>
<div class="proof-inspector">
<div class="proof-pickers">
<label for="proof-ink">Ink <span>Foreground</span></label><input id="proof-ink" type="color" value="#262019" data-proof-ink disabled><code data-proof-ink-hex>#262019</code>
<label for="proof-paper">Paper <span>Background</span></label><input id="proof-paper" type="color" value="#fbefdc" data-proof-paper disabled><code data-proof-paper-hex>#FBEFDC</code>
</div>
<div class="proof-actions"><button type="button" data-proof-swap disabled><span aria-hidden="true">⇄</span> Swap colors</button><button type="button" data-proof-reset disabled>Reset</button></div>
<div class="proof-findings">
<div class="proof-ratio"><small>CONTRAST RATIO</small><strong data-proof-ratio>—</strong></div>
<div class="proof-grades"><p><span>AA normal text <small>≥ 4.5:1</small></span><b data-proof-normal>—</b></p><p><span>AA large text <small>≥ 3:1</small></span><b data-proof-large>—</b></p></div>
</div>
<p class="proof-announcement" data-proof-announcement role="status"></p>
</div>
</koma-contrast-proof>
```

The functions accept only six-digit opaque hex colors. Do not pass gradients, alpha values, images or shorthand color forms. The ratio is mathematical contrast between solid color values; real text styling and context remain separate testing responsibilities.

## Public API and ownership

| Surface | Exact current contract |
| --- | --- |
| `relativeLuminance(hex)` export | sRGB channel linearization and weighted luminance; TypeError for invalid opaque hex. |
| `contrastRatio(ink,paper)` export | (lighter+0.05)/(darker+0.05), exact number; swapping inputs is symmetric. |
| `.ratio` | Current unrounded ratio after render. |
| `.setColors(ink,paper)` | Returns false for invalid inputs or no initialized color controls; silent valid update. |
| Swap/reset/native colors | Native change announces exact ratio/threshold result; reset restores first connected colors. |
| Custom events | No custom color-change event, only native controls and status output. |

Consumer example (after the delivered script has initialized the component):

```js
const proof = document.querySelector('koma-contrast-proof');
proof.setColors('#1a1a1a','#ffffff');
console.log(proof.ratio);
```

## State and visual choreography

The source linearizes sRGB channels using threshold 0.04045, then weights red/green/blue with 0.2126, 0.7152 and 0.0722. It compares the exact ratio against 4.5 and 3 for normal and large text. The display floors to two decimal places so a below-boundary value cannot display an incorrectly rounded passing-looking ratio.

The specimen receives the actual CSS foreground/background values. Native input redraws without verbose announcement; change/swap/reset announces the result. The output pass marker and status derive directly from exact ratio, and swap reverses the specimen colors without changing the ratio.

## Keyboard, accessibility and interaction

- Native color inputs and buttons supply standard keyboard/mobile behavior.

- Hex readouts, numerical ratio and textual Pass/Below AA support understanding beyond color.

- The result announcement is used on committed color changes rather than every continuous adjustment.

- Do not use this limited pair test to assert full page accessibility or legibility.

Do not remove native labels, keyboard targets, state attributes or live status elements merely to simplify the design. Artwork is visual context rather than a replacement for the named control and textual state.

## Verification and troubleshooting

The retained [verify.cjs](verify.cjs) is the component-specific browser test program. It is a specification of local test cases, not a claim that this documentation batch reran the browser or deployed a new revision.

- Test known black/white or equal pairs, swap symmetry, invalid values, below-threshold truncation, exact ratio, native controls and textual status with retained source test.

### Common integration failures

- If setColors returns false, provide valid opaque #RRGGBB strings and connect first.
- If displayed ratio seems truncated, compare .ratio rather than rounding the label; threshold tests use exact number.
- For transparent/gradient/image backgrounds or actual font legibility, use separate evaluation appropriate to the real rendering.

The documentation batch changes no JavaScript, CSS, artwork or package metadata. Source inspection and JavaScript syntax checks establish the guide’s contract; they do not substitute for hosted browser, accessibility, security or deployment evidence.

## Original artwork and distribution

Artwork already present: [`press-loupe.webp`](press-loupe.webp). These are retained original repository assets; keep their relative filenames and aspect ratios where the component depends on them. No artwork or audio is added by this guide.

The existing development package identity is `@brajesh31-dev/koma-contrast-proof`, version `0.1.0`. Review [LICENSE](LICENSE) and [NOTICE.md](NOTICE.md) for the separate code and illustration boundaries. Source and live demos can be used from the repository; this guide makes no public npm or GitHub Packages publication claim. A future code-only release must independently audit the packed file list, ensure runtime-relative dependencies remain functional, and exclude any separately licensed media as required. The fact that the source preview contains an illustration does not make that illustration MIT-licensed.

For a local development preview, the existing package can be packed from the collection root with `npm pack ./contrast-proof --offline --ignore-scripts`. This creates a local tarball only; it neither publishes anything nor certifies the code-only release contents. Inspect the archive and its manifest before installing it into an isolated local project.
