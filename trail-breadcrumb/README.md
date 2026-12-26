# Trail Breadcrumb

**Koma Press UI · component 15 · `<koma-trail-breadcrumb>`**

Trail Breadcrumb is semantic breadcrumb navigation with an adaptive folded hierarchy. It moves the existing anchors into a disclosure when space is constrained rather than cloning links or switching to a pretend router. The active current path, visible ancestors and real hrefs remain authoritative.

[Standalone demonstration](index.html) · [Runtime module](trail-breadcrumb.js) · [Component stylesheet](trail-breadcrumb.css) · [Development manifest](package.json) · [Collection gallery](../index.html) · [Browser verification program](verify.cjs)

## Contents

- [Integration and markup](#integration-and-markup)
- [Public API and ownership](#public-api-and-ownership)
- [State and visual choreography](#state-and-visual-choreography)
- [Keyboard, accessibility and interaction](#keyboard-accessibility-and-interaction)
- [Verification and troubleshooting](#verification-and-troubleshooting)
- [Original artwork and distribution](#original-artwork-and-distribution)

## Integration and markup

This is an independently consumable browser-native component. Serve the existing folder over HTTP rather than relying on a browser opening a module from a `file:` URL. Include the original module and stylesheet; their paths are relative to this component folder. Wrap a nav breadcrumb labelled Breadcrumb and a direct ordered list of list items each containing a direct href anchor. The current location can use aria-current page or location; if absent, the runtime treats the last link as the current index.

```html
<link rel="stylesheet" href="./trail-breadcrumb.css">
<script type="module" src="./trail-breadcrumb.js"></script>
```

The following host is copied from the standalone source, not invented as a replacement interface. Keep unique IDs when adapting repeated markup within a shared document. The surrounding sample shell and any integration scripts remain available in the full demonstration.

```html
<koma-trail-breadcrumb>
    <nav aria-label="Print house breadcrumb">
      <ol>
        <li><a href="#entrance">Entrance</a></li>
        <li><a href="#print-hall">Print Hall</a></li>
        <li><a href="#archive">Archive</a></li>
        <li><a href="#issue-four">Issue 04</a></li>
        <li><a href="#margin-notes" aria-current="location">Margin Notes</a></li>
      </ol>
    </nav>
  </koma-trail-breadcrumb>
```

Keep the authored ordered hierarchy and use setCurrent after a real client-side route or fragment change. It changes breadcrumb current state only, never the URL; the host router or native anchors own navigation.

## Public API and ownership

| Surface | Exact current contract |
| --- | --- |
| `.setCurrent(href, convention="page")` | Only page/location allowed (otherwise TypeError), exact authored href required (false if unknown), updates current state and returns true. |
| Responsive folding | Measured host width ≤620px and current zero-based index ≥3; preserves first and last two visible active path locations, moves intermediates into ordered list. |
| Native href | Anchors retain real links; descendants beyond the current index are hidden and may reappear later. |
| Custom events | No custom navigation event in this implementation; observe actual link/route behavior. |

Consumer example (after the element connects and the module has registered its definition):

```js
const trail = document.querySelector('koma-trail-breadcrumb');
const href = trail.querySelector('nav a[href]').getAttribute('href');
trail.setCurrent(href,'location');
```

## State and visual choreography

A ResizeObserver measures the host itself rather than global viewport. For a short or wide path, existing anchor items stay in the direct list. At narrow/deep state the original intermediate nodes move into a generated fold list, so anchors are never duplicated. The fold button’s aria-controls, expanded state and label follow actual visibility.

Changing the current link hides descendants beyond it and rebuilds the displayed active path. The runtime preserves applicable focus: a focused intermediate link moving into the fold sends focus to its toggle, collapsing back may restore existing anchor or current link. Outside pointerdown, focusout, Escape and choosing an intermediate link close the disclosure.

## Keyboard, accessibility and interaction

- Tab to the native overflow button; Enter/Space opens it, ArrowDown opens and focuses the first intermediate anchor.

- Escape closes and returns focus to the trigger; outside focus or choosing a link also closes it.

- aria-current marks exactly the configured page/location convention on matching active link.

- Reduced-motion styling removes the fold animation without changing hierarchy or navigation.

Do not remove native labels, keyboard targets, state attributes or live status elements merely to simplify the design. Artwork is visual context rather than a replacement for the named control and textual state.

## Verification and troubleshooting

The retained [verify.cjs](verify.cjs) is the component-specific browser test program. It is a specification of local test cases, not a claim that this documentation batch reran the browser or deployed a new revision.

- Retained browser test checks active link uniqueness, actual fragment view, decoded art, exact full/folded link counts, narrow/wide layouts, Escape/outside/focus, and current depth changes.

### Common integration failures

- If folding does not appear, inspect host.clientWidth and current path depth, not only window width.
- If setCurrent returns false, pass the exact href attribute, including its original fragment/path spelling.
- If it changes the breadcrumb but not the page, that is intentional; call the real host router/navigation separately.

The documentation batch changes no JavaScript, CSS, artwork or package metadata. Source inspection and JavaScript syntax checks establish the guide’s contract; they do not substitute for hosted browser, accessibility, security or deployment evidence.

## Original artwork and distribution

Artwork already present: [`floor-trail.webp`](floor-trail.webp). These are retained original repository assets; keep their relative filenames and aspect ratios where the component depends on them. No artwork or audio is added by this guide.

The existing development package identity is `@brajesh31-dev/koma-trail-breadcrumb`, version `0.1.0`. Review [LICENSE](LICENSE) and [NOTICE.md](NOTICE.md) for the separate code and illustration boundaries. Source and live demos can be used from the repository; this guide makes no public npm or GitHub Packages publication claim. A future code-only release must independently audit the packed file list, ensure runtime-relative dependencies remain functional, and exclude any separately licensed media as required. The fact that the source preview contains an illustration does not make that illustration MIT-licensed.

For a local development preview, the existing package can be packed from the collection root with `npm pack ./trail-breadcrumb --offline --ignore-scripts`. This creates a local tarball only; it neither publishes anything nor certifies the code-only release contents. Inspect the archive and its manifest before installing it into an isolated local project.
