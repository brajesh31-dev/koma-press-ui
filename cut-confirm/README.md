# Cut Confirm

**Koma Press UI · component 18 · `<koma-cut-confirm>`**

Cut Confirm is a native modal confirmation around a local reversible draft list. It separates opening/cancelling a decision from actual node removal. Undo restores the exact detached DOM node and original local index, rather than recreating its text or implying a remote deletion.

[Standalone demonstration](index.html) · [Runtime module](cut-confirm.js) · [Component stylesheet](cut-confirm.css) · [Development manifest](package.json) · [Collection gallery](../index.html) · [Browser verification program](verify.cjs)

## Contents

- [Integration and markup](#integration-and-markup)
- [Public API and ownership](#public-api-and-ownership)
- [State and visual choreography](#state-and-visual-choreography)
- [Keyboard, accessibility and interaction](#keyboard-accessibility-and-interaction)
- [Verification and troubleshooting](#verification-and-troubleshooting)
- [Original artwork and distribution](#original-artwork-and-distribution)

## Integration and markup

This is an independently consumable browser-native component. Serve the existing folder over HTTP rather than relying on a browser opening a module from a `file:` URL. Include the original module and stylesheet; their paths are relative to this component folder. Keep data-stack with direct uniquely keyed data-draft rows and native data-cut buttons, optional data-title on each row, dialog[data-confirm], data-accept/data-cancel, data-undo, data-confirm-title, data-status, data-count, data-empty and data-empty-focus. All required scaffold nodes must exist.

```html
<link rel="stylesheet" href="./cut-confirm.css">
<script type="module" src="./cut-confirm.js"></script>
```

The following host is copied from the standalone source, not invented as a replacement interface. Keep unique IDs when adapting repeated markup within a shared document. The surrounding sample shell and any integration scripts remain available in the full demonstration.

```html
<koma-cut-confirm>
  <figure class="cut-scene"><img src="trim-bench.webp" width="1280" height="853" alt=""><figcaption>FIG. 18 <span>ONE CUT AT A TIME.</span></figcaption></figure>
  <div class="cut-rack">
    <div class="cut-rack-head"><h2 data-empty-focus tabindex="-1">Draft stack</h2><span data-count>3 drafts</span></div>
    <p data-empty hidden>No drafts on the table. Undo to restore the last cut.</p>
    <ul data-stack aria-label="Local drafts">
      <li data-draft="01"><span class="cut-number">01</span><span class="cut-title" data-title>Maple bridge</span><button data-cut type="button" aria-label="Remove Maple bridge draft">Remove</button></li>
      <li data-draft="02"><span class="cut-number">02</span><span class="cut-title" data-title>First snowfall</span><button data-cut type="button" aria-label="Remove First snowfall draft">Remove</button></li>
      <li data-draft="03"><span class="cut-number">03</span><span class="cut-title" data-title>Lantern crossing</span><button data-cut type="button" aria-label="Remove Lantern crossing draft">Remove</button></li>
    </ul>
    <div class="cut-undo"><p role="status" data-status>Practice stack only. Nothing is sent or saved.</p><button type="button" data-undo hidden>Undo cut</button></div>
  </div>

  <dialog aria-labelledby="cut-dialog-title" aria-describedby="cut-dialog-detail" data-confirm>
    <div class="cut-dialog-paper">
      <p class="cut-dialog-flag" aria-hidden="true">BINDERY / LOCAL DRAFT</p>
      <img src="trim-bench.webp" width="1280" height="853" alt="">
      <div class="cut-line" aria-hidden="true"></div>
      <div class="cut-dialog-body">
        <h2 id="cut-dialog-title">Remove this draft?</h2>
        <p id="cut-dialog-detail">Remove <strong data-confirm-title></strong> from this practice stack? You can undo the cut.</p>
        <div class="cut-dialog-actions"><button type="button" data-cancel autofocus>Cancel</button><button type="button" data-accept>Remove draft</button></div>
      </div>
    </div>
  </dialog>
</koma-cut-confirm>
```

Use this only with a controlled local list whose order is not mutated externally during an undo sequence. The demo is deliberately self-contained. The caller can consume actual change events for a local model without equating them to irreversible server operations.

## Public API and ownership

| Surface | Exact current contract |
| --- | --- |
| `.draftIds` | Current direct draft row IDs in DOM order. |
| `koma-draft-change` | Bubbling detail {action,id,index,draftIds}; action remove or restore, index zero-based. |
| Native dialog | Cancellation/Escape close with no change event. Explicit accept removes target. Undo restores last removed entry. |
| Public methods | No public delete/undo API in current runtime; use the real authored controls. |

Consumer example (after the delivered script has initialized the component):

```js
const stack = document.querySelector('koma-cut-confirm');
stack.addEventListener('koma-draft-change', ({detail}) => console.log(detail.action, detail.draftIds));
console.log(stack.draftIds);
```

## State and visual choreography

Opening stores the precise row and trigger, puts its title into the dialog and focuses Cancel. The modal’s own open state guards duplicate requests. Cancellation clears pending target before closing, and stale queued close events cannot dismiss a newer open dialog.

Accept computes the row’s current index, stores the actual row node and index on a history stack, removes it and updates count/empty/undo. Focus advances to a neighboring remove button or Undo. Undo pops one entry and reinserts its same DOM node at the stored index, restores row focus, and optionally animates the visible return.

## Keyboard, accessibility and interaction

- Native modal showModal provides background inertness and native key traversal; Escape and Cancel do not delete.

- Open focus goes to Cancel to avoid accidental destructive activation.

- After remove, focus follows next/previous row or Undo; after restore focus returns to the row’s own action.

- Reduced motion removes restore choreography and does not alter history.

Do not remove native labels, keyboard targets, state attributes or live status elements merely to simplify the design. Artwork is visual context rather than a replacement for the named control and textual state.

## Verification and troubleshooting

The retained [verify.cjs](verify.cjs) is the component-specific browser test program. It is a specification of local test cases, not a claim that this documentation batch reran the browser or deployed a new revision.

- Retained test verifies cancel/Escape, actual removal and event payload/index, successive LIFO restores of original nodes, focus and reduced motion.

### Common integration failures

- If controls appear inactive, verify all mandatory data-* scaffolding and uniquely keyed direct stack children.
- If undo order seems wrong, check for external stack modifications between cut operations; current history stores local indices.
- Do not use a local remove event as evidence that external files/accounts were deleted.

The documentation batch changes no JavaScript, CSS, artwork or package metadata. Source inspection and JavaScript syntax checks establish the guide’s contract; they do not substitute for hosted browser, accessibility, security or deployment evidence.

## Original artwork and distribution

Artwork already present: [`trim-bench.webp`](trim-bench.webp). These are retained original repository assets; keep their relative filenames and aspect ratios where the component depends on them. No artwork or audio is added by this guide.

The existing development package identity is `@brajesh31-dev/koma-cut-confirm`, version `0.1.0`. Review [LICENSE](LICENSE) and [NOTICE.md](NOTICE.md) for the separate code and illustration boundaries. Source and live demos can be used from the repository; this guide makes no public npm or GitHub Packages publication claim. A future code-only release must independently audit the packed file list, ensure runtime-relative dependencies remain functional, and exclude any separately licensed media as required. The fact that the source preview contains an illustration does not make that illustration MIT-licensed.

For a local development preview, the existing package can be packed from the collection root with `npm pack ./cut-confirm --offline --ignore-scripts`. This creates a local tarball only; it neither publishes anything nor certifies the code-only release contents. Inspect the archive and its manifest before installing it into an isolated local project.
