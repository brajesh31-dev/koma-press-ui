# Channel Preferences

**Koma Press UI · component 54 · `[data-channels]`**

Channel Preferences is a native independent checkbox group for fictional newsletter channels. The actual checked state produces exact named form entries and readable selected-count; choosing channels does not subscribe anyone or contact a service.

[Standalone demonstration](index.html) · [Runtime module](channel-preferences.js) · [Component stylesheet](channel-preferences.css) · [Development manifest](package.json) · [Collection gallery](../index.html) · [Browser verification program](verify.cjs)

## Contents

- [Integration and markup](#integration-and-markup)
- [Public API and ownership](#public-api-and-ownership)
- [State and visual choreography](#state-and-visual-choreography)
- [Keyboard, accessibility and interaction](#keyboard-accessibility-and-interaction)
- [Verification and troubleshooting](#verification-and-troubleshooting)
- [Original artwork and distribution](#original-artwork-and-distribution)

## Integration and markup

This is an independently consumable browser-native component. Serve the existing folder over HTTP rather than relying on a browser opening a module from a `file:` URL. Include the original module and stylesheet; their paths are relative to this component folder. Exported mountChannelPreferences(form) expects input[type=checkbox][name] controls with independent stable names, and role=status. Existing form[data-channels] roots auto-mount. Keep native labels and actual authored values/defaults.

```html
<link rel="stylesheet" href="./channel-preferences.css">
<script type="module" src="./channel-preferences.js"></script>
```

The following host is copied from the standalone source, not invented as a replacement interface. Keep unique IDs when adapting repeated markup within a shared document. The surrounding sample shell and any integration scripts remain available in the full demonstration.

```html
<form data-channels>
<fieldset><legend>Newsletter channels</legend>
<label><input type="checkbox" name="morning-edition" value="daily" checked><span><strong>Morning Edition</strong><small>New pages every morning</small></span></label>
<label><input type="checkbox" name="workshop-notes" value="weekly"><span><strong>Workshop Notes</strong><small>Weekly production sketches</small></span></label>
<label><input type="checkbox" name="special-dispatch" value="occasional"><span><strong>Special Dispatch</strong><small>Occasional print announcements</small></span></label>
</fieldset>
<p role="status">1 of 3 channels selected.</p>
<div class="actions"><button type="reset">Reset preferences</button></div>
</form>
```

Choose distinct field names so FormData can distinguish independent channel choices. The sample checks Morning Edition by default. The count includes all captured named checked boxes; if adapting with disabled checked controls, note native FormData excludes disabled fields even though this count does not.

## Public API and ownership

| Surface | Exact current contract |
| --- | --- |
| mountChannelPreferences(form) | Captures named checkboxes and status, binds native change/deferred reset, renders count. |
| Native FormData | Each checked enabled field contributes its own name and value; unchecked fields omitted. |
| Status | X of Y channels selected from actual captured checkbox.checked state. |
| Custom events | None; ordinary native form controls and changes. |

Consumer example (after the delivered script has initialized the component):

```js
const form=document.querySelector('[data-channels]');
form.addEventListener('change',()=>console.log([...new FormData(form)]));
```

## State and visual choreography

The mount takes a snapshot of named checkboxes and reads checked state on change. It computes current selected count against number of captured controls and updates status. There is no hidden subscription state or fake sending.

Reset uses browser default checkbox states, then schedules status recomputation. The implementation counts checked entries whether disabled or not, whereas native successful form controls omit disabled entries; preserve sample enabled inputs or knowingly handle that distinction in an expanded host.

## Keyboard, accessibility and interaction

- Native checkbox labels provide keyboard/touch access.

- Every channel keeps its own stable name and meaningful label.

- Visible status states real number of selected controls.

- Native reset restores authored defaults; no application-level subscription occurs.

Do not remove native labels, keyboard targets, state attributes or live status elements merely to simplify the design. Artwork is visual context rather than a replacement for the named control and textual state.

## Verification and troubleshooting

The retained [verify.cjs](verify.cjs) is the component-specific browser test program. It is a specification of local test cases, not a claim that this documentation batch reran the browser or deployed a new revision.

- Retained test covers independent native selections, exact FormData names/values, count and default reset on desktop/mobile.

### Common integration failures

- If count ignores newly inserted boxes, remount a new root or adapt capture to dynamic membership; source snapshots controls on mount.
- If checked disabled box appears in count but not FormData, that is native successful-control distinction.
- Avoid duplicate mount; existing marked roots automatically initialize.

The documentation batch changes no JavaScript, CSS, artwork or package metadata. Source inspection and JavaScript syntax checks establish the guide’s contract; they do not substitute for hosted browser, accessibility, security or deployment evidence.

## Original artwork and distribution

Artwork already present: [`edition-letterboxes.webp`](edition-letterboxes.webp). These are retained original repository assets; keep their relative filenames and aspect ratios where the component depends on them. No artwork or audio is added by this guide.

The existing development package identity is `@brajesh31-dev/koma-channel-preferences`, version `0.1.0`. Review [LICENSE](LICENSE) and [NOTICE.md](NOTICE.md) for the separate code and illustration boundaries. Source and live demos can be used from the repository; this guide makes no public npm or GitHub Packages publication claim. A future code-only release must independently audit the packed file list, ensure runtime-relative dependencies remain functional, and exclude any separately licensed media as required. The fact that the source preview contains an illustration does not make that illustration MIT-licensed.

For a local development preview, the existing package can be packed from the collection root with `npm pack ./channel-preferences --offline --ignore-scripts`. This creates a local tarball only; it neither publishes anything nor certifies the code-only release contents. Inspect the archive and its manifest before installing it into an isolated local project.
