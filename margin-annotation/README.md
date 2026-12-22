# Margin Annotation
Attach an editorial note to an identified passage in a reading preview. Select any of four demo passages with native radios, enter a note and save. Marks appear under the original excerpt; note records keep their original passage ID even after choosing another passage. Edit, remove, undo removal, or clear all. There is no network request and no claim of real document persistence.

Load `margin-annotation.js` and `margin-annotation.css`, then use `<koma-margin-annotation></koma-margin-annotation>`. The `.annotations` getter returns fresh objects with id, passage and note; changes emit `koma-annotations-change` with source and annotations. The form's hidden annotations field includes the same JSON. Each passage has at most one note; notes are plain text (180 UTF-16 units maximum). Undo does not overwrite a newer note. Reset clears all notes. A radio-and-textarea flow is usable without drawing a pointer-based text selection.

## Artwork gate
Original `margin-annotation-desk.webp` depicts: 1200×600 editorial manga scene, overhead close-up of loose manuscript sheets with handwritten proofreader strokes (no legible type), an ink-black pen, red wax pencil and cream paper, antique printing-room window shadows. Detailed framing, subtle halftone, deliberate dark ink shadows; no borrowed IP. The note markings in the actual control reflect state, not baked artwork.
