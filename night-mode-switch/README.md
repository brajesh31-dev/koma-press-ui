# Night Mode Switch

**Koma Press UI · component 32 · `[data-night-mode-switch]`**

Night Mode Switch changes the palette of one reading region using native checkbox, manual override and actual live device preference. The reversible paper-light effect represents chosen theme; it does not modify unrelated page CSS.

[Standalone demonstration](index.html) · [Runtime module](night-mode-switch.js) · [Component stylesheet](night-mode-switch.css) · [Development manifest](package.json) · [Collection gallery](../index.html) · [Browser verification program](verify.cjs)

## Contents

- [Integration and markup](#integration-and-markup)
- [Public API and ownership](#public-api-and-ownership)
- [State and visual choreography](#state-and-visual-choreography)
- [Keyboard, accessibility and interaction](#keyboard-accessibility-and-interaction)
- [Verification and troubleshooting](#verification-and-troubleshooting)
- [Original artwork and distribution](#original-artwork-and-distribution)

## Integration and markup

This is an independently consumable browser-native component. Serve the existing folder over HTTP rather than relying on a browser opening a module from a `file:` URL. Include the original module and stylesheet; their paths are relative to this component folder. Mount root with native input[data-night-mode-control][type=checkbox]. Optional data-night-mode-reset and data-night-mode-status support Follow device and source text. data-night-mode-switch auto-mounts existing markup.

```html
<link rel="stylesheet" href="./night-mode-switch.css">
<script type="module" src="./night-mode-switch.js"></script>
```

The following host is copied from the standalone source, not invented as a replacement interface. Keep unique IDs when adapting repeated markup within a shared document. The surrounding sample shell and any integration scripts remain available in the full demonstration.

```html
<main class="night-mode-switch" data-night-mode-switch data-storage-key="koma-press-reading-room-theme">
    <header><span>KOMA PRESS / READING ROOM</span><span>24 / NIGHT EDITION</span></header>
    <article class="reading-room" aria-labelledby="night-title">
      <div class="copy">
        <p class="plate">THE LAST TRAM</p>
        <h1 id="night-title">Night Mode<br>Switch<span>.</span></h1>
        <p>At the end of the line, the driver cut the cabin lights. Across the rooftops, the moon lit the rails.</p>
        <label hidden>
          <span>Night mode</span>
          <input type="checkbox" role="switch" data-night-mode-control>
          <span class="track" aria-hidden="true"></span>
        </label>
        <div class="nm-settings"><small data-night-mode-status role="status"></small><button type="button" data-night-mode-reset hidden>Follow device</button></div>
      </div>
      <figure><img src="./last-tram.webp" width="1050" height="700" alt="Ink illustration of moonlit rooftops beside a tram line"><figcaption>THE LAST TRAM · CHAPTER 01</figcaption></figure>
    </article>
  </main>
```

Use unique optional data-storage-key per intended preference. A stored day/night override wins initially; absent or denied storage defaults to device and later manual choice remains in memory when write fails.

## Public API and ownership

| Surface | Exact current contract |
| --- | --- |
| mountNightModeSwitch(root) | Returns cached controller for already-mounted root, null for missing checkbox/window. |
| controller.theme | Read-only day/night from override or current prefers-color-scheme. |
| controller.followDevice() | Clears manual override/storage best effort; no-op without override. |
| controller.destroy() | Removes media, checkbox/reset listeners and cached mount. |
| koma-theme-change | Bubbling composed {theme,source,persistent}, source manual/device; initial paint silent. |

Consumer example (after the delivered script has initialized the component):

```js
import {mountNightModeSwitch} from './night-mode-switch.js';
const root=document.querySelector('[data-night-mode-switch]');
const controller=mountNightModeSwitch(root);
root.addEventListener('koma-theme-change',({detail})=>console.log(detail.theme));
controller.followDevice();
```

## State and visual choreography

The active theme resolves override first, otherwise media query. Render updates root data-theme/data-theme-source, native checked state, status and reset availability. Device changes repaint/publish only while following device.

Checkbox change stores manual day/night best-effort and emits actual source/persistence. Follow device clears override/key, returns focus to checkbox when reset held it and publishes actual device result. Explicit Space down/up prevents duplicate activation while maintaining one checkbox click.

## Keyboard, accessibility and interaction

- Native checkbox label and focus remain visible; Space/touch activate one toggle.

- Status distinguishes device, saved manual and visit-only manual.

- Follow device disables without override and restores focus if needed.

- Reduced motion removes palette transition travel.

Do not remove native labels, keyboard targets, state attributes or live status elements merely to simplify the design. Artwork is visual context rather than a replacement for the named control and textual state.

## Verification and troubleshooting

The retained [verify.cjs](verify.cjs) is the component-specific browser test program. It is a specification of local test cases, not a claim that this documentation batch reran the browser or deployed a new revision.

- Retained test verifies device preference, manual persistence, Follow device, event detail, native Space/touch and motion preferences.

### Common integration failures

- If device setting has no effect, inspect override and use Follow device.
- If persistent false, storage may be denied or omitted; local theme still works.
- Implement global palette through event if needed; the component scopes changes.
- Call destroy when intentionally replacing mounted root.

The documentation batch changes no JavaScript, CSS, artwork or package metadata. Source inspection and JavaScript syntax checks establish the guide’s contract; they do not substitute for hosted browser, accessibility, security or deployment evidence.

## Original artwork and distribution

Artwork already present: [`last-tram.webp`](last-tram.webp). These are retained original repository assets; keep their relative filenames and aspect ratios where the component depends on them. No artwork or audio is added by this guide.

The existing development package identity is `@brajesh31-dev/koma-night-mode-switch`, version `0.1.0`. Review [LICENSE](LICENSE) and [NOTICE.md](NOTICE.md) for the separate code and illustration boundaries. Source and live demos can be used from the repository; this guide makes no public npm or GitHub Packages publication claim. A future code-only release must independently audit the packed file list, ensure runtime-relative dependencies remain functional, and exclude any separately licensed media as required. The fact that the source preview contains an illustration does not make that illustration MIT-licensed.

For a local development preview, the existing package can be packed from the collection root with `npm pack ./night-mode-switch --offline --ignore-scripts`. This creates a local tarball only; it neither publishes anything nor certifies the code-only release contents. Inspect the archive and its manifest before installing it into an isolated local project.
