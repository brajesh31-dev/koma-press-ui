# Sound Level

**Koma Press UI · component 39 · `[data-sound]`**

Sound Level is an existing local sound-preview interface whose native range and mute state manage gain only for the source’s optional playback context. It is not an external stream or master volume setting. This documentation revision adds, generates, activates and plays no audio.

[Standalone demonstration](index.html) · [Runtime module](sound-level.js) · [Component stylesheet](sound-level.css) · [Development manifest](package.json) · [Collection gallery](../index.html) · [Browser verification program](verify.cjs)

## Contents

- [Integration and markup](#integration-and-markup)
- [Public API and ownership](#public-api-and-ownership)
- [State and visual choreography](#state-and-visual-choreography)
- [Keyboard, accessibility and interaction](#keyboard-accessibility-and-interaction)
- [Verification and troubleshooting](#verification-and-troubleshooting)
- [Original artwork and distribution](#original-artwork-and-distribution)

## Integration and markup

This is an independently consumable browser-native component. Serve the existing folder over HTTP rather than relying on a browser opening a module from a `file:` URL. Include the original module and stylesheet; their paths are relative to this component folder. Exported mountSoundLevel(panel) expects native range, data-play/data-mute buttons, output and role=status inside data-sound. Initially off; existing roots auto-mount. Preserve original implementation and markup.

```html
<link rel="stylesheet" href="./sound-level.css">
<script type="module" src="./sound-level.js"></script>
```

The following host is copied from the standalone source, not invented as a replacement interface. Keep unique IDs when adapting repeated markup within a shared document. The surrounding sample shell and any integration scripts remain available in the full demonstration.

```html
<div class="controls" data-sound>
<div class="row"><label for="level">Preview level</label><output for="level" aria-live="off">30%</output></div>
<input id="level" type="range" min="0" max="100" value="30" step="1" aria-valuetext="30 percent">
<div class="row bounds" aria-hidden="true"><span>0%</span><span>100%</span></div>
<div class="actions"><button type="button" data-play>Play preview</button><button type="button" data-mute aria-pressed="false">Mute preview</button></div>
<p role="status">Preview off.</p>
</div>
```

Inspect only source and silent initial state for this documentation. Existing preview requires explicit user activation and browser context availability. Do not activate Play in this silent QA session. Stored percent and mute Boolean are separate state.

## Public API and ownership

| Surface | Exact current contract |
| --- | --- |
| mountSoundLevel(panel) | Attaches native range/mute/play/status handlers and initial off render; no public controller returned. |
| Native level range | valueAsNumber reflected in visible percent and aria-valuetext. |
| Mute state | Local Boolean aria-pressed; numeric stored level unchanged. |
| Existing preview lifecycle | Off initially; opt-in activation may initialize browser context; Stop/pagehide disconnects preview nodes. No autoplay. |
| Custom events | None; native controls and status convey state. |

Consumer example (after the delivered script has initialized the component):

```js
const panel=document.querySelector('[data-sound]');
const level=panel.querySelector('input[type=range]');
console.log(level.valueAsNumber); // inspect existing silent state only
```

## State and visual choreography

Source keeps context, active-preview nodes and muted flag separate. Status derives from actual range and whether preview exists; silent-at-zero and muted are not identical to stopped. Numeric range remains available while off.

Existing activation path handles unavailable context with truthful status, Stop/pagehide disconnects nodes. Range while off updates display only. Muting preserves percent. No audio is created or exercised by guide and no new sound material is included.

## Keyboard, accessibility and interaction

- Native slider aria-valuetext and visible percent, mute aria-pressed.

- Status distinguishes off, muted, zero and actual source preview state without requiring hearing.

- Keep explicit user activation and Stop; never auto-start from docs.

- Silent or unavailable playback does not prevent reading controls.

Do not remove native labels, keyboard targets, state attributes or live status elements merely to simplify the design. Artwork is visual context rather than a replacement for the named control and textual state.

## Verification and troubleshooting

The retained [verify.cjs](verify.cjs) is the component-specific browser test program. It is a specification of local test cases, not a claim that this documentation batch reran the browser or deployed a new revision.

- Existing verify source may exercise built-in audio; this documentation pass explicitly does not run it.
- Static source checks and silent state inspection do not constitute live audio or browser verification.

### Common integration failures

- If preview unavailable, browser may deny setup; no playback should be claimed.
- Mute does not change stored numeric range.
- Mount complete panel once; initial data-sound roots auto-mount.

The documentation batch changes no JavaScript, CSS, artwork or package metadata. Source inspection and JavaScript syntax checks establish the guide’s contract; they do not substitute for hosted browser, accessibility, security or deployment evidence.

## Original artwork and distribution

Artwork already present: [`studio-speaker.webp`](studio-speaker.webp). These are retained original repository assets; keep their relative filenames and aspect ratios where the component depends on them. No artwork or audio is added by this guide.

The existing development package identity is `@brajesh31-dev/koma-sound-level`, version `0.1.0`. Review [LICENSE](LICENSE) and [NOTICE.md](NOTICE.md) for the separate code and illustration boundaries. Source and live demos can be used from the repository; this guide makes no public npm or GitHub Packages publication claim. A future code-only release must independently audit the packed file list, ensure runtime-relative dependencies remain functional, and exclude any separately licensed media as required. The fact that the source preview contains an illustration does not make that illustration MIT-licensed.

For a local development preview, the existing package can be packed from the collection root with `npm pack ./sound-level --offline --ignore-scripts`. This creates a local tarball only; it neither publishes anything nor certifies the code-only release contents. Inspect the archive and its manifest before installing it into an isolated local project.
