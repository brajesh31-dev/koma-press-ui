# Ink Toast

**Koma Press UI · component 09 · `<koma-ink-toast>`**

Ink Toast is an independent notification tray where paper slips correspond to real queue records. It supports persistent and timed notices with per-item lifecycle and removal reasons. Its stamp animation decorates a local queue transition and is not proof that any external operation finished.

[Standalone demonstration](index.html) · [Runtime module](ink-toast.js) · [Component stylesheet](ink-toast.css) · [Development manifest](package.json) · [Collection gallery](../index.html) · [Browser verification program](verify.cjs)

## Contents

- [Integration and markup](#integration-and-markup)
- [Public API and ownership](#public-api-and-ownership)
- [State and visual choreography](#state-and-visual-choreography)
- [Keyboard, accessibility and interaction](#keyboard-accessibility-and-interaction)
- [Verification and troubleshooting](#verification-and-troubleshooting)
- [Original artwork and distribution](#original-artwork-and-distribution)

## Integration and markup

This is an independently consumable browser-native component. Serve the existing folder over HTTP rather than relying on a browser opening a module from a `file:` URL. Include the original module and stylesheet; their paths are relative to this component folder. The component builds its own tray; add the demo attribute only to expose sample controls. Connect before notify. Notice content is assembled as literal text, with no HTML interpolation of supplied titles/messages.

```html
<link rel="stylesheet" href="./ink-toast.css">
<script type="module" src="./ink-toast.js"></script>
```

The following host is copied from the standalone source, not invented as a replacement interface. Keep unique IDs when adapting repeated markup within a shared document. The surrounding sample shell and any integration scripts remain available in the full demonstration.

```html
<koma-ink-toast demo></koma-ink-toast>
```

Use a persistent notice (duration 0) for consequential information or when users need enough reading time. Keep notification state true to actual application outcomes; caller chooses each notice kind rather than the component inferring success.

## Public API and ownership

| Surface | Exact current contract |
| --- | --- |
| `demo` | Presence exposes example notice controls. |
| `.size` | Current queue size. |
| `.notify({kind,title,message,duration})` | Returns unique increasing id; kinds info/success/warning, nonblank title, message string, finite duration 0–2147483647 ms; defaults info, empty message, persistent 0. |
| `.dismiss(id)` | Removes the matching notice with dismissed reason; returns removal success. |
| `.clear()` | Removes all current records with cleared reason; returns count. |
| `koma-toast-added` | Bubbling detail `{id,kind,title,message,duration}`. |
| `koma-toast-removed` | Bubbling detail `{id,kind,reason}`, reason dismissed/cleared/timeout. |

Consumer example (after the element connects and the module has registered its definition):

```js
const tray = document.querySelector('koma-ink-toast');
const id = tray.notify({kind:'info',title:'New local proof',message:'Review before export',duration:8000});
tray.addEventListener('koma-toast-removed', ({detail}) => console.log(detail.reason));
tray.dismiss(id);
```

## State and visual choreography

Each notice owns its id, remaining duration, timer, row and a set of independent pause reasons. Hover (excluding touch), focus, document visibility and detachment can suspend timed removal; time is deducted only from the running interval. Resumption requires all reasons to clear. Persistent records never start a timeout.

Adding a record appends an actual queue row and updates the summary and polite notice announcement. Manual removal finds a neighboring button or heading for focus restoration; timeout avoids taking focus. The decorative stamp and severity label are attached to the same record, so clearing or dismissing removes the actual slip, not just its animation.

## Keyboard, accessibility and interaction

- Every notice has a named native Dismiss button and textual kind.

- Separate polite status announces added notices and manual dismissal rather than reading the whole queue repeatedly.

- Hover/focus protections prevent timed messages disappearing while a user interacts; reduced motion removes decorative entrance choreography.

- A timed notice does not steal focus; manual removal restores it to the relevant remaining control or tray heading.

Do not remove native labels, keyboard targets, state attributes or live status elements merely to simplify the design. Artwork is visual context rather than a replacement for the named control and textual state.

## Verification and troubleshooting

The retained [verify.cjs](verify.cjs) is the component-specific browser test program. It is a specification of local test cases, not a claim that this documentation batch reran the browser or deployed a new revision.

- Test independent timed/persistent queue records, duplicate titles with distinct ids, removal reasons, pause/resume and clear count.
- Review the retained test for focus restoration, viewport and reduced-motion behavior.

### Common integration failures

- If notify throws, ensure the tray is connected, kind valid, title nonblank/message string and duration within bounds.
- A notice that does not time out may be persistent or paused by focus, hover, visibility or detachment; inspect the requested duration and interaction context.
- Do not assume id remains active after timeout. A dismissed unknown id cannot be a success.

The documentation batch changes no JavaScript, CSS, artwork or package metadata. Source inspection and JavaScript syntax checks establish the guide’s contract; they do not substitute for hosted browser, accessibility, security or deployment evidence.

## Original artwork and distribution

Artwork already present: [`stamp-shop.webp`](stamp-shop.webp). These are retained original repository assets; keep their relative filenames and aspect ratios where the component depends on them. No artwork or audio is added by this guide.

The existing development package identity is `@brajesh31-dev/koma-ink-toast`, version `0.1.0`. Review [LICENSE](LICENSE) and [NOTICE.md](NOTICE.md) for the separate code and illustration boundaries. Source and live demos can be used from the repository; this guide makes no public npm or GitHub Packages publication claim. A future code-only release must independently audit the packed file list, ensure runtime-relative dependencies remain functional, and exclude any separately licensed media as required. The fact that the source preview contains an illustration does not make that illustration MIT-licensed.

For a local development preview, the existing package can be packed from the collection root with `npm pack ./ink-toast --offline --ignore-scripts`. This creates a local tarball only; it neither publishes anything nor certifies the code-only release contents. Inspect the archive and its manifest before installing it into an isolated local project.
