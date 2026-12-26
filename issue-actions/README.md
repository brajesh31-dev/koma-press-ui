# Issue Actions

**Koma Press UI · component 43 · `<koma-issue-menu>`**

Issue Actions is reusable menu emitting local action intent. Standalone consumer flags, duplicates or moves actual print rows; menu and consumer mutation are separate. No external issue-tracker action occurs.

[Standalone demonstration](index.html) · [Runtime module](issue-actions.js) · [Component stylesheet](issue-actions.css) · [Development manifest](package.json) · [Collection gallery](../index.html) · [Browser verification program](verify.cjs)

## Contents

- [Integration and markup](#integration-and-markup)
- [Public API and ownership](#public-api-and-ownership)
- [State and visual choreography](#state-and-visual-choreography)
- [Keyboard, accessibility and interaction](#keyboard-accessibility-and-interaction)
- [Verification and troubleshooting](#verification-and-troubleshooting)
- [Original artwork and distribution](#original-artwork-and-distribution)

## Integration and markup

This is an independently consumable browser-native component. Serve the existing folder over HTTP rather than relying on a browser opening a module from a `file:` URL. Include the original module and stylesheet; their paths are relative to this component folder. Within koma-issue-menu keep direct button[data-issue-trigger] and direct data-issue-menu role=menu, native menuitem/menuitemcheckbox buttons with data-action. Example builds instances from a template.

```html
<link rel="stylesheet" href="./issue-actions.css">
<script type="module" src="./issue-actions.js"></script>
```

The following host is copied from the standalone source, not invented as a replacement interface. Keep unique IDs when adapting repeated markup within a shared document. The surrounding sample shell and any integration scripts remain available in the full demonstration.

```html
<koma-issue-menu>
<button class="issue-trigger" data-issue-trigger type="button" aria-haspopup="menu" aria-expanded="false" disabled><span>Actions</span><span class="issue-holes" aria-hidden="true"></span></button>
<div class="issue-menu" role="menu" data-issue-menu hidden>
<button type="button" role="menuitemcheckbox" aria-checked="false" tabindex="-1" data-action="flag"><span aria-hidden="true">◆</span> Flag for proof</button>
<button type="button" role="menuitem" tabindex="-1" data-action="duplicate"><span aria-hidden="true">▤</span> Duplicate issue</button>
<button type="button" role="menuitem" tabindex="-1" data-action="first"><span aria-hidden="true">↑</span> Move to top</button>
</div>
</koma-issue-menu>
```

Menu itself does not mutate checked application state or rows. Host handles exact action detail. Demo uses flag, duplicate and first; maximum eight rows, unavailable operations aria-disabled.

## Public API and ownership

| Surface | Exact current contract |
| --- | --- |
| .opened | Read-only actual menu open Boolean. |
| .open(edge="first") | False before setup; otherwise opens/positions and focuses first/last. |
| .close(restore=false) | False if closed; otherwise hides and optionally restores trigger focus. |
| koma-issue-action | Bubbling composed {action} from enabled real activation; disabled/aria-disabled blocked. |
| Menu labels | Generated IDs if absent, aria-haspopup/controls/labelledby and expanded. |

Consumer example (after the delivered script has initialized the component):

```js
const menu=document.querySelector('koma-issue-menu');
menu.addEventListener('koma-issue-action',({detail})=>console.log(detail.action));
menu.open('first');menu.close(true);
```

## State and visual choreography

Open positions menu above when below space insufficient and above favorable, focuses requested edge. Resize recomputes placement. Enabled actual action closes/restores focus before dispatch.

Local demo consumer toggles flag checked/indicator, duplicates new unique row below source up to eight, or moves existing row to top and focuses its trigger. Those operations belong to demo, not reusable menu API.

## Keyboard, accessibility and interaction

- Native trigger Enter/Space; ArrowDown/Up open first/last. Menu arrows wrap, Home/End, printable initial cycles labels.

- Escape restores trigger; outside/focusout close without stealing focus.

- aria-disabled items remain focusable but blocked.

- Reduced motion removes paper-ticket reveal.

Do not remove native labels, keyboard targets, state attributes or live status elements merely to simplify the design. Artwork is visual context rather than a replacement for the named control and textual state.

## Verification and troubleshooting

The retained [verify.cjs](verify.cjs) is the component-specific browser test program. It is a specification of local test cases, not a claim that this documentation batch reran the browser or deployed a new revision.

- Retained test checks keyboard/touch actions, typeahead, focus, outside closure, blocked actions and actual local list changes.

### Common integration failures

- If not initialized check direct trigger/menu and native item roles.
- If event does not mutate your rows, implement actual consumer logic.
- Disabled item focus is intentional; activation remains blocked.

The documentation batch changes no JavaScript, CSS, artwork or package metadata. Source inspection and JavaScript syntax checks establish the guide’s contract; they do not substitute for hosted browser, accessibility, security or deployment evidence.

## Original artwork and distribution

Artwork already present: [`kiosk-ticket.webp`](kiosk-ticket.webp). These are retained original repository assets; keep their relative filenames and aspect ratios where the component depends on them. No artwork or audio is added by this guide.

The existing development package identity is `@brajesh31-dev/koma-issue-actions`, version `0.1.0`. Review [LICENSE](LICENSE) and [NOTICE.md](NOTICE.md) for the separate code and illustration boundaries. Source and live demos can be used from the repository; this guide makes no public npm or GitHub Packages publication claim. A future code-only release must independently audit the packed file list, ensure runtime-relative dependencies remain functional, and exclude any separately licensed media as required. The fact that the source preview contains an illustration does not make that illustration MIT-licensed.

For a local development preview, the existing package can be packed from the collection root with `npm pack ./issue-actions --offline --ignore-scripts`. This creates a local tarball only; it neither publishes anything nor certifies the code-only release contents. Inspect the archive and its manifest before installing it into an isolated local project.
