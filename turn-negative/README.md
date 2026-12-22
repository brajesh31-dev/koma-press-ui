# Turn Negative

Load a local PNG, JPEG, or WebP image, turn it by quarter turns, or flip it in the currently displayed horizontal or vertical direction. The actual canvas pixels are transformed. Undo reverses a single action, and Cancel Changes restores the original local image. Download PNG exports the displayed orientation and exact pixel dimensions, not its CSS size.

- The image is decoded in the browser and never uploaded or stored. Decoding honors supported original orientation metadata. The image limits are 20 MiB, 16 million pixels and 8192 pixels on either side.
- The public `element.dimensions` getter returns the exported `{ width, height }`, or `null` when empty. No image filename is sent or persisted.
- Native file selection and buttons work with keyboard and touch. Reduced motion removes the small proof impression after edits. Changing the input file replaces the edit history only after successful decoding.

The original `negative-desk.webp` (1024 × 1536) is included. Run `node verify.cjs --pack` for full visual, canvas behavior and package verification; `--source-only` is a functional diagnostic. No public registry release is implied.

## Original artwork brief
Portrait 1024×1536 manga print-shop still life: a human hand turns one translucent photo negative over a rectangular light table while an old contact sheet and chalk marks fan out on the counter. Stark black nib ink, textured warm cream paper, one vermilion accent, narrow vintage film gutters, no text or recognizable IP. Compose the film and hand in the center third for the mobile strip crop.
