# Section Index

**Koma Press UI · component 47 · `[data-section-index]`**

Section Index is a sticky scroll-aware navigation for a long chapter. Ordinary fragment links still function without scripting. Deliberate activation focuses the selected section while scrolling alone updates only aria-current location, never address or focus.

[Standalone demonstration](index.html) · [Runtime module](section-index.js) · [Component stylesheet](section-index.css) · [Development manifest](package.json) · [Collection gallery](../index.html) · [Browser verification program](verify.cjs)

## Contents

- [Integration and markup](#integration-and-markup)
- [Public API and ownership](#public-api-and-ownership)
- [State and visual choreography](#state-and-visual-choreography)
- [Keyboard, accessibility and interaction](#keyboard-accessibility-and-interaction)
- [Verification and troubleshooting](#verification-and-troubleshooting)
- [Original artwork and distribution](#original-artwork-and-distribution)

## Integration and markup

This is an independently consumable browser-native component. Serve the existing folder over HTTP rather than relying on a browser opening a module from a `file:` URL. Include the original module and stylesheet; their paths are relative to this component folder. Deferred script scans nav[data-section-index] and fragment href anchors, resolves unique actual document targets and ignores duplicate/broken IDs. Preserve authored reading order. Destination sections need CSS scroll-margin-top using --si-offset and actual heading/section IDs.

```html
<link rel="stylesheet" href="./section-index.css">
<script defer src="./section-index.js"></script>
```

The following host is copied from the standalone source, not invented as a replacement interface. Keep unique IDs when adapting repeated markup within a shared document. The surrounding sample shell and any integration scripts remain available in the full demonstration.

```html
<nav class="map" data-section-index aria-label="On this page"><ul>
  <li><a href="#lens">Lens</a></li>
  <li><a href="#charts">Charts</a></li>
  <li><a href="#harbor">Harbor</a></li>
</ul></nav>
```

The source measures the nav height and uses a reading line below its bottom. No IntersectionObserver dependency is required: passive scroll/resize/hash/pageshow scheduling and optional observers maintain the actual current marker.

## Public API and ownership

| Surface | Exact current contract |
| --- | --- |
| data-section-index | Existing nav root scanned once; valid unique fragment links promoted. |
| --si-offset | Measured nav height rounded up plus 12px, assigned to each target. |
| aria-current | One managed active anchor receives location; scrolling does not write URL. |
| Public custom APIs/events | None; consume actual native links/hash navigation separately. |

Consumer example (after the delivered script has initialized the component):

```js
const index=document.querySelector('[data-section-index]');
console.log(index.querySelector('[aria-current=location]')?.hash);
```

## State and visual choreography

For each valid distinct target, script preserves actual href and gives section tabindex=-1 if absent. Explicit unmodified primary activation marks corresponding anchor, focuses section with preventScroll and schedules update; browser retains link history and modifier-click behavior.

On scroll, scheduled measurement chooses last authored section whose top crossed nav-bottom+18 reading line. The bottom-of-document special case selects final section. Resize remeasures offset, and optional IntersectionObserver/ResizeObserver complement actual scroll and hash notifications.

## Keyboard, accessibility and interaction

- Use semantic nav label, real fragment links and readable destination heading.

- Scroll only changes marker, never focuses section or rewrites URL; deliberate navigation focuses target.

- Modified clicks, download and target links retain normal browser behavior.

- Reduced motion suppresses color transitions without changing active location.

Do not remove native labels, keyboard targets, state attributes or live status elements merely to simplify the design. Artwork is visual context rather than a replacement for the named control and textual state.

## Verification and troubleshooting

The retained [verify.cjs](verify.cjs) is the component-specific browser test program. It is a specification of local test cases, not a claim that this documentation batch reran the browser or deployed a new revision.

- Retained verification checks actual link navigation/focus, scroll-based current marker, address stability, responsive sticky offsets, duplicate/broken targets and motion preference.

### Common integration failures

- If a link never marks, verify unique valid target and fragment-only href.
- If sticky nav overlaps content, check destination scroll-margin uses generated --si-offset.
- If scrolling marks an unexpected location, inspect actual section order and measured crossing line.

The documentation batch changes no JavaScript, CSS, artwork or package metadata. Source inspection and JavaScript syntax checks establish the guide’s contract; they do not substitute for hosted browser, accessibility, security or deployment evidence.

## Original artwork and distribution

Artwork already present: [`observatory.webp`](observatory.webp). These are retained original repository assets; keep their relative filenames and aspect ratios where the component depends on them. No artwork or audio is added by this guide.

The existing development package identity is `@brajesh31-dev/koma-section-index`, version `0.1.0`. Review [LICENSE](LICENSE) and [NOTICE.md](NOTICE.md) for the separate code and illustration boundaries. Source and live demos can be used from the repository; this guide makes no public npm or GitHub Packages publication claim. A future code-only release must independently audit the packed file list, ensure runtime-relative dependencies remain functional, and exclude any separately licensed media as required. The fact that the source preview contains an illustration does not make that illustration MIT-licensed.

For a local development preview, the existing package can be packed from the collection root with `npm pack ./section-index --offline --ignore-scripts`. This creates a local tarball only; it neither publishes anything nor certifies the code-only release contents. Inspect the archive and its manifest before installing it into an isolated local project.
