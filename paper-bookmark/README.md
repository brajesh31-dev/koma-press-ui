# Paper Bookmark

A native-button-backed bookmark component. It works with tapping, pointer clicks, Enter and Space. The demo marks an original manga cover with a paper tab; toggling again reverses it.

```html
<link rel="stylesheet" href="./paper-bookmark.css">
<script type="module" src="./paper-bookmark.js"></script>
<koma-paper-bookmark item-id="chapter-15" item-label="Chapter 15"></koma-paper-bookmark>
```

- `saved` is a reflected Boolean attribute/property. Set it to change state without sending a user-intent event.
- `disabled` disables the real button. `item-label` supplies a stable accessible name, and `item-id` is passed through in the event.
- On activation, `koma-bookmark` bubbles with `{id, saved, persistent}`, exactly once. No follow-up network action is implied.
- Supply a unique `storage-key` at initial connection for **optional** localStorage persistence. An existing stored state takes priority when the element first connects. Otherwise state lives in memory. A denied write does not block toggling; `persistent` reports the outcome. For application persistence, omit the key and handle the event yourself.
- The stand-alone demonstration reverses its CSS paper-marker transition if toggled mid-motion and removes animation when reduced motion is requested.
- Planned package: `@brajesh31-dev/koma-paper-bookmark`. It is not staged or published. To test now, run `npm pack` in this folder and install the generated archive locally.
