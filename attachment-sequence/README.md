# Attachment Sequence

A local file collator, not an upload service. Choose several files, change their order with native buttons, remove individual files, or undo the last change. Each actual File object is appended to the containing form's FormData under the configured name, in visible order, retaining exact filename and bytes. The demo reviews names locally without sending anything.

Load the CSS and module, then use `<koma-attachment-sequence name="pages" max-files="6"></koma-attachment-sequence>` inside a form. Use a unique form name; other fields are preserved. Limits apply only to the number of attachments (1–30, default 6). `.files` returns a fresh ordered array containing the original File objects. User actions emit `koma-attachments-change` with `{files,source}`; native reset clears and emits no custom event. Removing, reordering and undo transfer focus predictably. Files aren't decoded or uploaded.

## Artwork gate

The included original `binding-tray.webp` (1080 × 720) depicts a fictional bindery with staggered steel sheet trays and press clamp. The physical tray metaphor informs the actual file order control; the illustration is not an interface. Run the normal full verification before release.
