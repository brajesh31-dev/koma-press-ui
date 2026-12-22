# Animation Timeline

Play, pause, resume and scrub a real 4.4-second manga panel reveal. One elapsed-time clock drives three Web Animations tracks: the exposed image area, traveling registration cut and caption imprint. The readout displays the same animation time applied to all three tracks.

## Integration

Import animation-timeline.js and load animation-timeline.css. Add `<koma-animation-timeline></koma-animation-timeline>` to the page. The component starts paused and does not automatically animate, including in reduced-motion mode. Play explicitly starts motion. Pause holds the current frame; Replay restarts from zero after the end; Reset returns to frame zero paused. A hidden or removed component stops playing. Scrubbing or selecting a cue pauses at its chosen time.

Read `.currentTime` and `.duration` in milliseconds, inspect `.playing`, or call `play()`, `pause()` and `seek(ms)`. The native slider supports pointer and touch. Arrow keys move 100 ms and Page Up/Down move a second; Home/End move to bounds. The timestamp is announced as the slider value, and only play-state actions produce live messages so the readout doesn't announce every frame. This demo makes no network request apart from loading its own files.

## Original artwork

The original platform-gate-reveal.webp is included. Run normal verification for the actual animation controls and artwork.

Image brief: one 2.75:1 wide overhead manga panel of a small local train platform gate as two old metal shutters have just opened at first light. Shot from low behind the turnstile toward the narrow platform; a distant paper shop sign blank and anonymous coat silhouette on far right; cropped heavy gate uprights at the far left edge. Original mature nonfiction seinen linework, warm natural cream pulp, black hatching and a tiny muted vermilion signal flag. The opening cut travels left to right so keep a readable silhouette and dark shapes along the entire center band. Leave the lower left visually quiet for an actual HTML caption. No words, numerals, labels, promotional text, recognizable franchise characters, copied imagery or artificial digital color gradients.

Package name: @brajesh31-dev/koma-animation-timeline. No npm publication.
