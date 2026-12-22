# Drop Proof

Local image intake with a drag-responsive press slot, native file picker, and a removable proof rack. Nothing is posted to a server or persisted.

- Accepts up to four decodable PNG, JPEG, or WebP files, 5 MiB each.
- Uses native picker activation, file drag-and-drop, clear rejection text, and local object-URL previews. Removing a file revokes its URL and returns focus to a remaining remove button or Choose images.
- Re-adding a removed file works; duplicate fingerprints (name/type/size/last modified) are blocked within the active rack.
- `files` returns a fresh array of current `File` objects. `koma-proofs-change` bubbles on additions and removals with `detail.files`. Removal/disconnect releases preview URLs; the demo does not persist selections.
- The slot opens for an entering file drag and reverses on leave. Accepted proofs make the illustrated sheet feed through the slot. Reduced motion removes the travel.
- For an actual upload integration, consume the files in your own explicit upload flow and validate again on your server.

Load the companion module and CSS, then adapt the `koma-drop-proof` markup in `index.html`. Package locally with `npm pack ./drop-proof`. The planned npm name `@brajesh31-dev/koma-drop-proof` is not yet published.
