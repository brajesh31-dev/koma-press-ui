# Pick List Transfer

**Koma Press UI · component 45 · `<koma-pick-list-transfer>`**

Pick List Transfer is native two-tray selection editor. Checked row only pending selection; actual submitted choice changes on explicit transfer. Available catalogue and chosen values are real local data.

[Standalone demonstration](index.html) · [Runtime module](pick-list-transfer.js) · [Component stylesheet](pick-list-transfer.css) · [Development manifest](package.json) · [Collection gallery](../index.html) · [Browser verification program](verify.cjs)

## Contents

- [Integration and markup](#integration-and-markup)
- [Public API and ownership](#public-api-and-ownership)
- [State and visual choreography](#state-and-visual-choreography)
- [Keyboard, accessibility and interaction](#keyboard-accessibility-and-interaction)
- [Verification and troubleshooting](#verification-and-troubleshooting)
- [Original artwork and distribution](#original-artwork-and-distribution)

## Integration and markup

This is an independently consumable browser-native component. Serve the existing folder over HTTP rather than relying on a browser opening a module from a `file:` URL. Include the original module and stylesheet; their paths are relative to this component folder. Host builds two fieldsets, checkboxes, transfer/return buttons, status and hidden native inputs. Mount inside form; configure catalogue/defaults and name.

```html
<link rel="stylesheet" href="./pick-list-transfer.css">
<script type="module" src="./pick-list-transfer.js"></script>
```

The following host is copied from the standalone source, not invented as a replacement interface. Keep unique IDs when adapting repeated markup within a shared document. The surrounding sample shell and any integration scripts remain available in the full demonstration.

```html
<koma-pick-list-transfer name="proof"></koma-pick-list-transfer>
```

Configuration requires unique nonempty string value and nonblank string label, optional description normalized string. Defaults deduplicated to known values. Stable identity preserves original catalogue return position.

## Public API and ownership

| Surface | Exact current contract |
| --- | --- |
| .configure(options,defaults=[]) | Requires arrays; validates value/label and replaces catalogue/default chosen state, clears pending checks. |
| .selectedValues | Copied actual chosen values in display order. |
| .clear(focus=false) | Clears chosen membership, returns success and emits changed clear intent; optional focus. |
| name | Observed attribute for repeated hidden native values. |
| koma-pick-change | Bubbling {action,moved,values}; action choose/return/clear; native reset silent. |

Consumer example (after the delivered script has initialized the component):

```js
const pick=document.querySelector('koma-pick-list-transfer');
pick.configure([{value:'a',label:'Proof A'},{value:'b',label:'Proof B'}],['a']);
pick.addEventListener('koma-pick-change',({detail})=>console.log(detail.values));
```

## State and visual choreography

Pending check sets are independent across panes. Transfer appends moved options in catalogue order rather than click order; returned values restore original available catalogue positions. Counts and action enablement derive from actual checked/chosen sets.

Committed mutation updates hidden native entry list, announces amount moved and follows first moved row focus when applicable. Configure/reset clear transient checkbox state and restore chosen membership; reset emits no fake transfer.

## Keyboard, accessibility and interaction

- Native fieldsets label Available/Chosen; checkbox Space/touch.

- Transfer/return disabled until applicable; pending and committed differ.

- Focus follows actual move and live status announces count.

- Reduced motion removes slip entrance but form values remain exact.

Do not remove native labels, keyboard targets, state attributes or live status elements merely to simplify the design. Artwork is visual context rather than a replacement for the named control and textual state.

## Verification and troubleshooting

The retained [verify.cjs](verify.cjs) is the component-specific browser test program. It is a specification of local test cases, not a claim that this documentation batch reran the browser or deployed a new revision.

- Retained test verifies ordering, configure/defaults, pending versus committed form state, transfer/return/clear/reset, focus and payload.

### Common integration failures

- If configure throws, validate unique nonempty strings and labels.
- If FormData unchanged after checking, commit transfer.
- Catalogue ordering not click order is intentional.
- Use getAll(name) for repeated values.

The documentation batch changes no JavaScript, CSS, artwork or package metadata. Source inspection and JavaScript syntax checks establish the guide’s contract; they do not substitute for hosted browser, accessibility, security or deployment evidence.

## Original artwork and distribution

Artwork already present: [`slip-trays.webp`](slip-trays.webp). These are retained original repository assets; keep their relative filenames and aspect ratios where the component depends on them. No artwork or audio is added by this guide.

The existing development package identity is `@brajesh31-dev/koma-pick-list-transfer`, version `0.1.0`. Review [LICENSE](LICENSE) and [NOTICE.md](NOTICE.md) for the separate code and illustration boundaries. Source and live demos can be used from the repository; this guide makes no public npm or GitHub Packages publication claim. A future code-only release must independently audit the packed file list, ensure runtime-relative dependencies remain functional, and exclude any separately licensed media as required. The fact that the source preview contains an illustration does not make that illustration MIT-licensed.

For a local development preview, the existing package can be packed from the collection root with `npm pack ./pick-list-transfer --offline --ignore-scripts`. This creates a local tarball only; it neither publishes anything nor certifies the code-only release contents. Inspect the archive and its manifest before installing it into an isolated local project.
