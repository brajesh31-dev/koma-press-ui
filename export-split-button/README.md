# Export Split Button

**Koma Press UI · component 56 · `main`**

Export Split Button offers local text and JSON versions of the actual displayed fictional notes. The primary native action downloads text; its adjacent disclosure exposes an alternate JSON format. It creates browser Blob URLs from the already-present notes, not remote payloads.

[Standalone demonstration](index.html) · [Runtime module](export-split-button.js) · [Component stylesheet](export-split-button.css) · [Development manifest](package.json) · [Collection gallery](../index.html) · [Browser verification program](verify.cjs)

## Contents

- [Integration and markup](#integration-and-markup)
- [Public API and ownership](#public-api-and-ownership)
- [State and visual choreography](#state-and-visual-choreography)
- [Keyboard, accessibility and interaction](#keyboard-accessibility-and-interaction)
- [Verification and troubleshooting](#verification-and-troubleshooting)
- [Original artwork and distribution](#original-artwork-and-distribution)

## Integration and markup

This is an independently consumable browser-native component. Serve the existing folder over HTTP rather than relying on a browser opening a module from a `file:` URL. Include the original module and stylesheet; their paths are relative to this component folder. Deferred script reads #title text and article li text at initialization, then targets #export/#download/#formats/#menu/#json/#status. Keep the single standalone structure and actual native buttons/menu. Existing source captures notes once rather than observing later edits.

```html
<link rel="stylesheet" href="./export-split-button.css">
<script defer src="./export-split-button.js"></script>
```

The following host is copied from the standalone source, not invented as a replacement interface. Keep unique IDs when adapting repeated markup within a shared document. The surrounding sample shell and any integration scripts remain available in the full demonstration.

```html
<main>
<header class="mast"><strong>KOMA PRESS</strong><span>READING ROOM</span></header>
<div class="intro"><h1>Export Split Button</h1><p>Take a copy of the reading notes.</p></div>
<article>
  <img class="banner" src="./loose-leaves.webp" alt="Loose reading-note sheets lift off a desk beside a stitched notebook">
  <section aria-labelledby="title">
    <div class="heading">
      <div><p class="eyebrow">READING NOTES</p><h2 id="title">The Lantern Errand</h2></div>
      <div id="export" class="split" role="group" aria-label="Export notes">
        <button type="button" id="download">Download text</button>
        <button type="button" id="formats" aria-label="More export formats" aria-haspopup="menu" aria-expanded="false" aria-controls="menu"><span aria-hidden="true">▾</span></button>
        <div id="menu" role="menu" aria-labelledby="formats" hidden>
          <button type="button" role="menuitem" id="json" tabindex="-1">Download JSON</button>
        </div>
      </div>
    </div>
    <p id="status" role="status"></p>
    <ol>
      <li>Follow the lantern through the rain before the bridge scene.</li>
      <li>Return to the quiet panel where the courier folds the map.</li>
    </ol>
  </section>
</article>
</main>
```

The supplied sample filename is lantern-errand-notes.txt or .json. Text export writes title, blank line, numbered notes and final newline; JSON includes title and notes with two-space indentation and final newline. Browser download restrictions may still apply.

## Public API and ownership

| Surface | Exact current contract |
| --- | --- |
| Primary Download text | Closes menu and requests browser download from text/plain;charset=utf-8 Blob. |
| More export formats | Toggles actual hidden menu and aria-expanded; ArrowUp/Down opens and focuses JSON. |
| JSON option | Requests JSON Blob download, closes and returns focus to trigger. |
| Blob lifecycle | Anchor appended/clicked, removed in finally; URL revoked after 1500ms. |
| Public APIs/events | None; exact local DOM/native controls own behavior. |

Consumer example (after the delivered script has initialized the component):

```js
const exportGroup=document.querySelector('#export');
console.log(exportGroup.querySelector('#formats').getAttribute('aria-expanded')); // inspect only; no download started
```

## State and visual choreography

Initialization snapshots authored title and note texts. Actual click constructs corresponding content, creates object URL, adds temporary anchor with download filename, calls click and marks Download started. The message does not prove file was saved successfully. Finally removes anchor and schedules URL cleanup.

Disclosure state updates menu.hidden and trigger aria-expanded; open moves focus to JSON. Escape/Tab close and restore trigger where appropriate, outside/focusout close without taking unrelated focus. Primary action closes before starting text download.

## Keyboard, accessibility and interaction

- Native text primary and format toggle support pointer/touch/Enter/Space.

- ArrowUp/Down opens alternate format; inside menu arrows/Home/End focus its available option.

- Escape restores trigger; outside/focusout closes; status describes download request rather than verified completion.

- Do not rely on artwork to communicate format.

Do not remove native labels, keyboard targets, state attributes or live status elements merely to simplify the design. Artwork is visual context rather than a replacement for the named control and textual state.

## Verification and troubleshooting

The retained [verify.cjs](verify.cjs) is the component-specific browser test program. It is a specification of local test cases, not a claim that this documentation batch reran the browser or deployed a new revision.

- Existing verify source checks text/JSON actual contents and names, menu keyboard/focus, outside closure, Blob flow and optional browser/package checks. This guide performs no actual download.

### Common integration failures

- If exported content does not reflect later DOM edits, note title/notes are captured once at initialization in this demo.
- If browser blocks a download, the component cannot verify disk completion; inspect browser download state separately.
- Keep unique fixed IDs and complete source notes before script runs.

The documentation batch changes no JavaScript, CSS, artwork or package metadata. Source inspection and JavaScript syntax checks establish the guide’s contract; they do not substitute for hosted browser, accessibility, security or deployment evidence.

## Original artwork and distribution

Artwork already present: [`loose-leaves.webp`](loose-leaves.webp). These are retained original repository assets; keep their relative filenames and aspect ratios where the component depends on them. No artwork or audio is added by this guide.

The existing development package identity is `@brajesh31-dev/koma-export-split-button`, version `0.1.0`. Review [LICENSE](LICENSE) and [NOTICE.md](NOTICE.md) for the separate code and illustration boundaries. Source and live demos can be used from the repository; this guide makes no public npm or GitHub Packages publication claim. A future code-only release must independently audit the packed file list, ensure runtime-relative dependencies remain functional, and exclude any separately licensed media as required. The fact that the source preview contains an illustration does not make that illustration MIT-licensed.

For a local development preview, the existing package can be packed from the collection root with `npm pack ./export-split-button --offline --ignore-scripts`. This creates a local tarball only; it neither publishes anything nor certifies the code-only release contents. Inspect the archive and its manifest before installing it into an isolated local project.
