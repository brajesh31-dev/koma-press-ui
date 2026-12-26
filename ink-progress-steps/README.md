# Ink Progress Steps

**Koma Press UI · component 58 · `<koma-ink-progress-steps>`**

Ink Progress Steps is a read-only ordered workflow status view; its host supplies actual steps. The component never advances, skips or completes work by itself. The illustration and ink marker communicate the passed state rather than simulated background progress.

[Standalone demonstration](index.html) · [Runtime module](ink-progress-steps.js) · [Component stylesheet](ink-progress-steps.css) · [Development manifest](package.json) · [Collection gallery](../index.html) · [Browser verification program](verify.cjs)

## Contents

- [Integration and markup](#integration-and-markup)
- [Public API and ownership](#public-api-and-ownership)
- [State and visual choreography](#state-and-visual-choreography)
- [Keyboard, accessibility and interaction](#keyboard-accessibility-and-interaction)
- [Verification and troubleshooting](#verification-and-troubleshooting)
- [Original artwork and distribution](#original-artwork-and-distribution)

## Integration and markup

This is an independently consumable browser-native component. Serve the existing folder over HTTP rather than relying on a browser opening a module from a `file:` URL. Include the original module and stylesheet; their paths are relative to this component folder. The custom element builds summary and ordered list. Supply label attribute for accessible list name and steps array. Standalone workflow-demo.js separately wires native advance/skip/undo controls to actual local state; those operations are not part of the view API.

```html
<link rel="stylesheet" href="./ink-progress-steps.css">
<script type="module" src="./ink-progress-steps.js"></script>
```

The following host is copied from the standalone source, not invented as a replacement interface. Keep unique IDs when adapting repeated markup within a shared document. The surrounding sample shell and any integration scripts remain available in the full demonstration.

```html
<koma-ink-progress-steps label="Print run steps"><noscript>Enable JavaScript to view the demo steps.</noscript></koma-ink-progress-steps>
```

Use unique nonempty string IDs, optional label/description, valid status complete/current/upcoming/skipped, and optional true only for skippable entries. At most one current allowed; required steps cannot be skipped. Invalid assignment is atomic and leaves prior steps intact.

## Public API and ownership

| Surface | Exact current contract |
| --- | --- |
| label | Initial accessible ordered-list label; fallback Workflow steps. |
| .steps | Copied ordered normalized records {id,label,description,optional,status}; setter validates array, statuses, unique IDs, at most one current and skipped only optional. |
| data-motion | Optional host-supplied forward/reverse visual marker before updating steps; not a state transition command. |
| Custom events | None in read-only view; the host owns actual workflow actions. |

Consumer example (after the delivered script has initialized the component):

```js
const steps=document.querySelector('koma-ink-progress-steps');
steps.steps=[{id:'draft',label:'Draft',status:'complete'},{id:'proof',label:'Proof',status:'current'},{id:'archive',label:'Archive',status:'upcoming'}];
console.log(steps.steps);
```

## State and visual choreography

Validation constructs complete normalized copy before replacement, guaranteeing invalid values do not partially update view. Render derives counts of complete/skipped and any current step; empty says No steps, all complete/skipped says Finished, otherwise current or No current step.

List rows retain order, status/optional marker, literal labels/descriptions, and aria-current=step only for actual current item. Numbers are decorative. The separate demo controls modify its own local model and assign .steps; any motion marker follows that externally supplied transition.

## Keyboard, accessibility and interaction

- Read-only native ordered list and polite atomic summary expose actual status.

- Text differentiates Complete, Current, Upcoming, Skipped and Optional independent of color.

- Only current list item gets aria-current=step.

- Reduced motion suppresses ink-impression effect without changing supplied status.

Do not remove native labels, keyboard targets, state attributes or live status elements merely to simplify the design. Artwork is visual context rather than a replacement for the named control and textual state.

## Verification and troubleshooting

The retained [verify.cjs](verify.cjs) is the component-specific browser test program. It is a specification of local test cases, not a claim that this documentation batch reran the browser or deployed a new revision.

- Retained test checks invalid state preservation, actual complete/skipped/current counts, demo advance/skip/undo, aria-current and reduced motion.

### Common integration failures

- If setter throws, check duplicate IDs, unknown status, multiple current or nonoptional skipped.
- If view does not advance from click, that is intentional: host must supply updated steps.
- A Finished summary follows all supplied entries complete/skipped, not external task proof.

The documentation batch changes no JavaScript, CSS, artwork or package metadata. Source inspection and JavaScript syntax checks establish the guide’s contract; they do not substitute for hosted browser, accessibility, security or deployment evidence.

## Original artwork and distribution

Artwork already present: [`cat-storyboard.webp`](cat-storyboard.webp). These are retained original repository assets; keep their relative filenames and aspect ratios where the component depends on them. No artwork or audio is added by this guide.

The existing development package identity is `@brajesh31-dev/koma-ink-progress-steps`, version `0.1.0`. Review [LICENSE](LICENSE) and [NOTICE.md](NOTICE.md) for the separate code and illustration boundaries. Source and live demos can be used from the repository; this guide makes no public npm or GitHub Packages publication claim. A future code-only release must independently audit the packed file list, ensure runtime-relative dependencies remain functional, and exclude any separately licensed media as required. The fact that the source preview contains an illustration does not make that illustration MIT-licensed.

For a local development preview, the existing package can be packed from the collection root with `npm pack ./ink-progress-steps --offline --ignore-scripts`. This creates a local tarball only; it neither publishes anything nor certifies the code-only release contents. Inspect the archive and its manifest before installing it into an isolated local project.
