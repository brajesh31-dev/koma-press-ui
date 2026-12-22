# Ink Tag Input

A token field drawn as a filing case. File new labels with Enter, comma, or **File label**. Trim surrounding whitespace, collapse internal runs of whitespace, and normalize equivalent Unicode forms. Case-insensitive duplicates are rejected but display case is kept. Overlong tags and full trays leave the typed value in place.

## Integration

Import `ink-tag-input.js`, load `ink-tag-input.css`, then add the element inside a form:

```html
<koma-ink-tag-input name="tag" max-tags="6" max-length="24" initial-tags="Edition 04, Proof"></koma-ink-tag-input>
```

The field contributes one native hidden input per tag, in entry order. Read their values with `new FormData(form).getAll("tag")`. Unfiled draft text is never included. Native form reset restores valid initial tags. Defaults are six tags and 24 characters (graphemes where supported). Set limits and initial tags before connection; `name` can change afterward.

`element.tags` returns a copy of the values. `add(value)`, `remove(value)` and `clear()` report whether they changed the queue and emit the bubbling `koma-tags-change` event once per successful action. Its detail contains `action`, `value` and `tags`. Form reset does not emit a change event.

## Input and motion

Delete the last tag with Backspace on an empty field. Each tag has a named remove button; keyboard deletion moves focus to the nearest remaining tag or to the field. Clear returns focus to the input. A live status announces edits and validation results. Adding a tag settles it into the case and presses its brass eyelet; reduced-motion settings remove both effects. The demo shows exact FormData locally and does not send a request.

Package name: `@brajesh31-dev/koma-ink-tag-input`. Local archive verification does not publish to npm.
