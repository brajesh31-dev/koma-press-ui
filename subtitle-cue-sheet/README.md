# Subtitle Cue Sheet

Edit an ordered caption track for a manga motion proof. Set start and end in seconds, add or edit a caption, jump to its start or scrub the exact preview time, and download a standard WebVTT text file. The preview is a local caption clock, not video playback.

## Integration

Import `subtitle-cue-sheet.js` and load `subtitle-cue-sheet.css`. Render `<koma-subtitle-cue-sheet>`, then call `configure(durationMs, [{start, end, text}])` with integer milliseconds. Cues are sorted by start time and cannot overlap; adjacent cues are permitted. The cue ending at a timestamp is no longer active there. Read the current copies through `.cues`, move the preview with `setTime(ms)`, or retrieve WebVTT text using `exportVtt()`. User-entered markup is treated as plain text; the export escapes the WebVTT text payload. Reset restores the configured cues.

Native fields, labels and buttons support keyboard and touch. The status announces edits and validation errors. Nothing is sent to a server. All exports are created in the browser and require a user action.

## Artwork and verification

The original `caption-viewing-desk.webp` depicts a fictional editor arranging caption slips under a hand-cranked film viewer. The standard verifier decodes the artwork and tests actual caption timings and export. `SKIP_ART_CHECK=1 npm test` is a source-only diagnostic, not a release gate.

Package: `@brajesh31-dev/koma-subtitle-cue-sheet`. No npm publication.
