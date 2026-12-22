# Chapter Snap

A native horizontal reading strip, not a single-image carousel. Multiple chapters are visible at once and all remain available to assistive technology. Scroll, swipe, or use the focused region's Arrow Left/Right, Home, and End keys. Prev and Next are bounded. The current chapter is synchronized only after native scrolling settles; size changes realign the same active chapter. Reduced motion makes programmatic navigation instant.

Adapt the `koma-chapter-snap` scaffold in `index.html`: a labelled scroll region containing uniquely identified `[data-chapter]` articles, trailing spacer, two buttons, and a live status. `index` is the zero-based active position. The bubbling `koma-chapter-position` event provides `{index,id,title}` only on an actual settled chapter change. Native scrolling needs no external service.

Original `market-serial.webp` is included. See ART-BRIEF.md. `node verify.cjs --pack` verifies browser behavior, artwork and offline package checks. Planned name: `@brajesh31-dev/koma-chapter-snap`.
