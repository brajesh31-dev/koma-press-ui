# Proof Checklist

**Koma Press UI · component 59 · `<koma-proof-checklist>`**

Proof Checklist is a native preflight checkbox aggregate. Master supports checked, unchecked and mixed states based on actual enabled tasks. Disabled tasks are excluded from both completion denominator and bulk operations.

[Standalone demonstration](index.html) · [Runtime module](proof-checklist.js) · [Component stylesheet](proof-checklist.css) · [Development manifest](package.json) · [Collection gallery](../index.html) · [Browser verification program](verify.cjs)

## Contents

- [Integration and markup](#integration-and-markup)
- [Public API and ownership](#public-api-and-ownership)
- [State and visual choreography](#state-and-visual-choreography)
- [Keyboard, accessibility and interaction](#keyboard-accessibility-and-interaction)
- [Verification and troubleshooting](#verification-and-troubleshooting)
- [Original artwork and distribution](#original-artwork-and-distribution)

## Integration and markup

This is an independently consumable browser-native component. Serve the existing folder over HTTP rather than relying on a browser opening a module from a `file:` URL. Include the original module and stylesheet; their paths are relative to this component folder. Use labelled native checkboxes with data-task, shared form name and unique values. Master input[data-master] should have no form name; include data-count. Keep surrounding form for reset and exact FormData.

```html
<link rel="stylesheet" href="./proof-checklist.css">
<script type="module" src="./proof-checklist.js"></script>
```

The following host is copied from the standalone source, not invented as a replacement interface. Keep unique IDs when adapting repeated markup within a shared document. The surrounding sample shell and any integration scripts remain available in the full demonstration.

```html
<koma-proof-checklist>
      <fieldset>
        <legend>Preflight checklist</legend>
        <div class="check-summary"><label><input type="checkbox" data-master> Mark all available</label><output role="status" data-count>1 / 4 complete</output></div>
        <ul>
          <li><label><input type="checkbox" data-task name="proof-task" value="trim" checked><span class="check-task">Trim and bleed <small>Crop marks clear the art.</small></span><span class="check-index" aria-hidden="true">01</span></label></li>
          <li><label><input type="checkbox" data-task name="proof-task" value="letters"><span class="check-task">Lettering <small>No dialogue is clipped.</small></span><span class="check-index" aria-hidden="true">02</span></label></li>
          <li><label><input type="checkbox" data-task name="proof-task" value="registration"><span class="check-task">Ink registration <small>Black and spot plates align.</small></span><span class="check-index" aria-hidden="true">03</span></label></li>
          <li><label><input type="checkbox" data-task name="proof-task" value="sequence"><span class="check-task">Page order <small>Folio numbers match.</small></span><span class="check-index" aria-hidden="true">04</span></label></li>
          <li><label><input type="checkbox" data-task name="proof-task" value="physical" disabled><span class="check-task">Physical proof <small>Not available in this demo.</small></span><span class="check-index" aria-hidden="true">05</span></label></li>
        </ul>
      </fieldset>
    </koma-proof-checklist>
```

Read values for enabled checked task strings in DOM order. After changing checkbox.checked or disabled programmatically, refresh aggregate explicitly; direct native property edits do not dispatch user change on their own.

## Public API and ownership

| Surface | Exact current contract |
| --- | --- |
| .values | Fresh enabled checked task values in actual DOM order; disabled incl fieldsets excluded. |
| .refresh() | Recomputes master.checked, indeterminate, disabled, and actual complete/available count. |
| koma-proof-checks | Bubbling {action,values,complete,total}, action all/none for changed bulk, single on enabled native task change. Reset silent. |
| Native FormData | Named enabled selected tasks represented as repeated values; master unnamed. |

Consumer example (after the delivered script has initialized the component):

```js
const proof=document.querySelector('koma-proof-checklist');
proof.addEventListener('koma-proof-checks',({detail})=>console.log(detail.complete,detail.total));
proof.refresh();
```

## State and visual choreography

Master actual checked value after native change determines whether all enabled tasks become checked or unchecked. Iterate only available tasks, then refresh; emit bulk event only when at least one enabled task changed. Single enabled task change refreshes and emits current count.

Refresh derives master checked if all and at least one, indeterminate for partial, disabled for zero available. Count text reflects complete/total enabled tasks. Native reset uses requestAnimationFrame to measure restored checked defaults without emitting a user event.

## Keyboard, accessibility and interaction

- Native checkbox labels support keyboard, pointer/touch and mixed master state.

- Do not name master if it is not an application task; native FormData then represents only actual task values.

- Disabled tasks remain displayed but excluded from aggregate and bulk.

- Reduced motion removes ink tick choreography without affecting exact states.

Do not remove native labels, keyboard targets, state attributes or live status elements merely to simplify the design. Artwork is visual context rather than a replacement for the named control and textual state.

## Verification and troubleshooting

The retained [verify.cjs](verify.cjs) is the component-specific browser test program. It is a specification of local test cases, not a claim that this documentation batch reran the browser or deployed a new revision.

- Retained test checks mixed aggregate, all/none, disabled exclusions, actual repeated FormData, native task and bulk events, reset and reduced motion.

### Common integration failures

- If master/count stale after programmatic property edits, call refresh.
- If checked disabled tasks absent from values, exclusion is intentional.
- If native form includes master unexpectedly, remove its name per contract.

The documentation batch changes no JavaScript, CSS, artwork or package metadata. Source inspection and JavaScript syntax checks establish the guide’s contract; they do not substitute for hosted browser, accessibility, security or deployment evidence.

## Original artwork and distribution

Artwork already present: [`preflight-table.webp`](preflight-table.webp). These are retained original repository assets; keep their relative filenames and aspect ratios where the component depends on them. No artwork or audio is added by this guide.

The existing development package identity is `@brajesh31-dev/koma-proof-checklist`, version `0.1.0`. Review [LICENSE](LICENSE) and [NOTICE.md](NOTICE.md) for the separate code and illustration boundaries. Source and live demos can be used from the repository; this guide makes no public npm or GitHub Packages publication claim. A future code-only release must independently audit the packed file list, ensure runtime-relative dependencies remain functional, and exclude any separately licensed media as required. The fact that the source preview contains an illustration does not make that illustration MIT-licensed.

For a local development preview, the existing package can be packed from the collection root with `npm pack ./proof-checklist --offline --ignore-scripts`. This creates a local tarball only; it neither publishes anything nor certifies the code-only release contents. Inspect the archive and its manifest before installing it into an isolated local project.
