# Calendar Ticket

**Koma Press UI · component 19 · `<koma-calendar-ticket>`**

Calendar Ticket is a paired native date editor that creates a local draft ticket for a valid inclusive date range. It explicitly separates a valid range from a user-set draft stamp: neither represents a reservation, admission, availability check or booked visit.

[Standalone demonstration](index.html) · [Runtime module](calendar-ticket.js) · [Component stylesheet](calendar-ticket.css) · [Development manifest](package.json) · [Collection gallery](../index.html) · [Browser verification program](verify.cjs)

## Contents

- [Integration and markup](#integration-and-markup)
- [Public API and ownership](#public-api-and-ownership)
- [State and visual choreography](#state-and-visual-choreography)
- [Keyboard, accessibility and interaction](#keyboard-accessibility-and-interaction)
- [Verification and troubleshooting](#verification-and-troubleshooting)
- [Original artwork and distribution](#original-artwork-and-distribution)

## Integration and markup

This is an independently consumable browser-native component. Serve the existing folder over HTTP rather than relying on a browser opening a module from a `file:` URL. Include the original module and stylesheet; their paths are relative to this component folder. Keep the form inside the host with named start and end native date inputs, configured min/max, submit button, ticket-error, ticket-span, ticket-summary and data-status. Update the visible demo-season note when changing bounds.

```html
<link rel="stylesheet" href="./calendar-ticket.css">
<script type="module" src="./calendar-ticket.js"></script>
```

The following host is copied from the standalone source, not invented as a replacement interface. Keep unique IDs when adapting repeated markup within a shared document. The surrounding sample shell and any integration scripts remain available in the full demonstration.

```html
<koma-calendar-ticket>
  <form class="ticket-form">
    <fieldset>
      <legend>Visit dates</legend>
      <p id="ticket-season" class="ticket-season">Demo season · 12 January–28 February 2027</p>
      <div class="ticket-dates">
        <label for="ticket-from">First day<input type="date" id="ticket-from" name="start" min="2027-01-12" max="2027-02-28" value="2027-01-23" required aria-describedby="ticket-season ticket-error"></label>
        <label for="ticket-to">Last day<input type="date" id="ticket-to" name="end" min="2027-01-12" max="2027-02-28" value="2027-01-25" required aria-describedby="ticket-season ticket-error"></label>
      </div>
      <p id="ticket-error" class="ticket-error" role="status"></p>
    </fieldset>
    <figure class="ticket">
      <img src="./colophon-gallery.webp" alt="" width="1536" height="1024">
      <figcaption><span class="ticket-kind">VISIT DRAFT / NO ADMISSION</span><span class="ticket-span">3 days</span><span class="ticket-summary">23 January – 25 January 2027</span></figcaption>
      <div class="ticket-state" aria-hidden="true"><span>DRAFT SET</span></div>
    </figure>
    <div class="ticket-controls">
      <p data-status role="status">Draft not set.</p>
      <div><button type="reset">Reset dates</button> <button type="submit">Set draft</button></div>
    </div>
  </form>
</koma-calendar-ticket>
```

Date inputs produce ISO strings and UTC-day valueAsNumber. Same-day ranges are valid and represent one day; reversed or outside native min/max are not. Use native form validity before consuming dates.

## Public API and ownership

| Surface | Exact current contract |
| --- | --- |
| `.range` | Read-only {start,end,days} or null; finite native dates, nonreversed and no range overflow/underflow required. |
| `koma-visit-draft` | Bubbling exact range detail when a valid changed range is explicitly submitted; duplicate stamped range is ignored. |
| Native form values | start and end remain raw ISO date strings; no fake form values or booking result. |
| Stamp state | data-stamped derived from valid dates matching the last set draft; edit/reset clears stamp. |

Consumer example (after the delivered script has initialized the component):

```js
const ticket = document.querySelector('koma-calendar-ticket');
ticket.addEventListener('koma-visit-draft', ({detail}) => console.log(detail.days));
console.log(ticket.range);
```

## State and visual choreography

The component reads date valueAsNumber and counts 1 + (end-start)/86400000, so daylight-saving hour changes do not reduce or increase a day. It displays date range via an en-GB formatter in UTC and specifies the end year. Invalid reversed input is setCustomValidity on the end field.

Input or change returns the stamp to an unsettled state when dates differ. Form submit is intercepted; a valid changed date key is stored locally, then the stamp appears and the exact range event dispatches. Re-submission of the same stamped key is ignored. Native reset clears the draft after resetting actual input values.

## Keyboard, accessibility and interaction

- Native date controls support keyboard and device-specific date pickers.

- aria-invalid and visible error distinguish out-of-season, missing and reversed values.

- The draft status explicitly states no admission or booking.

- Reduced motion removes press stamp, preserving valid/drafted distinctions.

Do not remove native labels, keyboard targets, state attributes or live status elements merely to simplify the design. Artwork is visual context rather than a replacement for the named control and textual state.

## Verification and troubleshooting

The retained [verify.cjs](verify.cjs) is the component-specific browser test program. It is a specification of local test cases, not a claim that this documentation batch reran the browser or deployed a new revision.

- Inspect retained test for same-day inclusive count, reversed/out-of-season rejection, actual FormData, stamp invalidation, duplicate prevention/reset and reduced motion.

### Common integration failures

- If range stays null, verify both dates entered, order, and min/max bounds.
- If a valid ticket does not stamp again, the same date key is already confirmed; edit dates to clear.
- Do not interpret an emitted draft as external availability or successful booking.

The documentation batch changes no JavaScript, CSS, artwork or package metadata. Source inspection and JavaScript syntax checks establish the guide’s contract; they do not substitute for hosted browser, accessibility, security or deployment evidence.

## Original artwork and distribution

Artwork already present: [`colophon-gallery.webp`](colophon-gallery.webp). These are retained original repository assets; keep their relative filenames and aspect ratios where the component depends on them. No artwork or audio is added by this guide.

The existing development package identity is `@brajesh31-dev/koma-calendar-ticket`, version `0.1.0`. Review [LICENSE](LICENSE) and [NOTICE.md](NOTICE.md) for the separate code and illustration boundaries. Source and live demos can be used from the repository; this guide makes no public npm or GitHub Packages publication claim. A future code-only release must independently audit the packed file list, ensure runtime-relative dependencies remain functional, and exclude any separately licensed media as required. The fact that the source preview contains an illustration does not make that illustration MIT-licensed.

For a local development preview, the existing package can be packed from the collection root with `npm pack ./calendar-ticket --offline --ignore-scripts`. This creates a local tarball only; it neither publishes anything nor certifies the code-only release contents. Inspect the archive and its manifest before installing it into an isolated local project.
