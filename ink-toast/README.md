# Ink Toast

Queue independent paper-slip notifications, dismiss individual items or clear the tray. A stamp lands over the slip as it enters. The three samples are examples only; no drafts are saved and no requests are sent.

## Use

Load `ink-toast.css` and import `ink-toast.js`. Add `<koma-ink-toast></koma-ink-toast>` and call the API after the element is connected and defined:

```js
const tray = document.querySelector("koma-ink-toast");
const id = tray.notify({ kind: "info", title: "New proof", message: "Issue 04", duration: 8000 });
tray.dismiss(id);
```

Use `success`, `warning` or `info` for `kind`. Notices are persistent by default. Set a positive duration in milliseconds for timed notices. Hover, focus and background tabs pause timers; the remaining duration resumes only when all pause conditions are cleared. `clear()` dismisses the tray and returns the removed count; `size` reports current count. The element emits bubbling `koma-toast-added` and `koma-toast-removed` events. Removal reasons are `dismissed`, `cleared` and `timeout`. Add the `demo` attribute to include sample controls.

## Accessible interaction

A separate polite screen-reader status announces added messages and manual dismissal. The queue itself is a regular list, with keyboard reachable labeled dismiss buttons. A removed item restores focus to the next or previous dismiss button, or to the tray heading; timed notices never take focus. Notices label their severity in text, not color alone. Reduced motion removes the entrance choreography.

Package name: `@brajesh31-dev/koma-ink-toast`. Local archive verification does not publish to npm.
