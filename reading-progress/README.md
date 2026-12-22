# Reading Progress
A truthful scroll-position control for long content. The actual scrollable region drives the native progress element and the vermilion ink rail. First panel and End of page buttons move that same region in either direction. Progress describes position, never comprehension. Zero overflow yields 0% and disables both jumps.

Use the demo markup: a labelled focusable `[data-reading-region]`, native `progress[data-progress]` with max 100, text `[data-percent]`, decorative `[data-ink]`, and two buttons `[data-top]` / `[data-bottom]`. Read `position`, call `jump(finiteNumber)` to clamp and scroll to a percentage, and listen for `koma-reading-position` with `detail.position`. Resize and child geometry changes refresh the measurement; reduced motion avoids smooth scrolling and transitions. The demo is local and sends nothing.

Planned package `@brajesh31-dev/koma-reading-progress`, not yet published. Build a local archive with npm pack.
