# Station Nav

**Koma Press UI · component 03 · `<koma-station-nav>`**

Station Nav is a responsive disclosure around real fragment links. The desktop railway-bookshop navigation and mobile folding menu are two presentations of the same authored anchors; the current-location underline follows actual hash navigation, not an invented route model.

[Standalone demonstration](index.html) · [Runtime module](station-nav.js) · [Component stylesheet](station-nav.css) · [Development manifest](package.json) · [Collection gallery](../index.html) · [Browser verification program](verify.cjs)

## Contents

- [Integration and markup](#integration-and-markup)
- [Public API and ownership](#public-api-and-ownership)
- [State and visual choreography](#state-and-visual-choreography)
- [Keyboard, accessibility and interaction](#keyboard-accessibility-and-interaction)
- [Verification and troubleshooting](#verification-and-troubleshooting)
- [Original artwork and distribution](#original-artwork-and-distribution)

## Integration and markup

This is an independently consumable browser-native component. Serve the existing folder over HTTP rather than relying on a browser opening a module from a `file:` URL. Include the original module and stylesheet; their paths are relative to this component folder. The host expects a `.nav-toggle` button containing `.toggle-label`, a `.links` container, and anchors with href values starting with #. Link targets must exist in the surrounding document; retain labels and the native hrefs.

```html
<link rel="stylesheet" href="./station-nav.css">
<script type="module" src="./station-nav.js"></script>
```

The following host is copied from the standalone source, not invented as a replacement interface. Keep unique IDs when adapting repeated markup within a shared document. The surrounding sample shell and any integration scripts remain available in the full demonstration.

```html
<koma-station-nav><nav aria-label="Bookshop"><a class="brand" href="#front" aria-label="Rainbound bookshop front"><span class="stamp" aria-hidden="true">雨</span><span>RAINBOUND<small>BOOKS &amp; PRINTS</small></span></a><button class="nav-toggle" aria-controls="nav-links" aria-expanded="false"><span class="bars" aria-hidden="true"><i></i><i></i><i></i></span> <span class="toggle-label">Menu</span></button><div class="links" id="nav-links"><div><a href="#front" aria-current="location">Front</a><a href="#shelf">The shelf</a><a href="#hours">Hours</a><a href="#visit">Visit</a></div></div></nav></koma-station-nav>
```

Place the complete menu near unique section targets. The media query is fixed to max-width 650px in the current runtime. Opening on desktop is deliberately ignored; all links are visible there without the mobile disclosure state.

## Public API and ownership

| Surface | Exact current contract |
| --- | --- |
| `.setOpen(open)` | Sets expanded state only while viewport matches max-width:650px; synchronizes label, inert and aria-hidden. |
| `.mark(hash)` | Sets aria-current=location on the matching authored anchor; unknown hash leaves current state unchanged. |
| Native hash links | Browser fragment navigation, with component highlighting and mobile disclosure close. |
| Custom events | None defined by this runtime. Consume ordinary link/hash navigation in the application. |

Consumer example (after the element connects and the module has registered its definition):

```js
const nav = document.querySelector('koma-station-nav');
nav.mark(nav.querySelector('.links a').hash);
nav.setOpen(true); // only expands in mobile layout
```

## State and visual choreography

The disclosure button updates aria-expanded and changes its printed label between Menu and Close, while the link region becomes inert immediately when closed on narrow screens. Desktop leaves the link region interactive without needing an expanded state.

Selecting a fragment marks the precise anchor. When the chosen mobile link lies in the menu, the menu closes and the linked section is made focusable and focused with preventScroll, leaving the browser to perform normal fragment navigation. Hash changes from elsewhere update the active mark through a window listener.

On a breakpoint crossing the component closes the disclosure, and focuses the toggle if a menu link would otherwise become inaccessible. Removing the element aborts registered listeners.

## Keyboard, accessibility and interaction

- Native link clicks and keyboard activation retain actual navigation.

- Escape closes only the expanded mobile menu and restores focus to the trigger.

- The closed mobile links are inert and aria-hidden; desktop links remain reachable.

- The existing browser test checks reduced-motion transition duration and no horizontal overflow.

Do not remove native labels, keyboard targets, state attributes or live status elements merely to simplify the design. Artwork is visual context rather than a replacement for the named control and textual state.

## Verification and troubleshooting

The retained [verify.cjs](verify.cjs) is the component-specific browser test program. It is a specification of local test cases, not a claim that this documentation batch reran the browser or deployed a new revision.

- The browser test covers desktop and mobile activation, inert restoration, Escape and focus return, target focus after a link click, exactly one current anchor, reduced motion and horizontal fit.

### Common integration failures

- If desktop setOpen(true) appears ineffective, that is intentional: opening is mobile-only.
- If activation marks no target or does not focus a section, use matching literal unique fragment IDs.
- If the wrong location stays marked, verify the hash matches one of the collected anchors exactly. Late structural links require reconnecting the fully authored host.

The documentation batch changes no JavaScript, CSS, artwork or package metadata. Source inspection and JavaScript syntax checks establish the guide’s contract; they do not substitute for hosted browser, accessibility, security or deployment evidence.

## Original artwork and distribution

Artwork already present: [`bookshop.webp`](bookshop.webp). These are retained original repository assets; keep their relative filenames and aspect ratios where the component depends on them. No artwork or audio is added by this guide.

The existing development package identity is `@brajesh31-dev/koma-station-nav`, version `0.1.0`. Review [LICENSE](LICENSE) and [NOTICE.md](NOTICE.md) for the separate code and illustration boundaries. Source and live demos can be used from the repository; this guide makes no public npm or GitHub Packages publication claim. A future code-only release must independently audit the packed file list, ensure runtime-relative dependencies remain functional, and exclude any separately licensed media as required. The fact that the source preview contains an illustration does not make that illustration MIT-licensed.

For a local development preview, the existing package can be packed from the collection root with `npm pack ./station-nav --offline --ignore-scripts`. This creates a local tarball only; it neither publishes anything nor certifies the code-only release contents. Inspect the archive and its manifest before installing it into an isolated local project.
