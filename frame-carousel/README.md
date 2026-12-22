# Frame Carousel

A three-shot manga story: a train crosses the flats, a passenger watches from inside, and the tracks vanish toward the setting sun. The carousel supports next/previous buttons, individual frame pagination, Left/Right and Home/End, and direct touch drag and release. It never auto-advances or wraps past the first and last frame. Short gestures snap back; vertical swipes can scroll the enclosing page. Reduced motion skips animated settling.

Import the provided browser module and stylesheet and adapt the demo scaffold, supplying one page button per frame. The current caption is announced through a status region, with inactive slides inert. The bubbling `koma-frame-change` event reports `{index, label}` only when the selected frame changes, using a zero-based index.

Pack locally with `npm pack ./frame-carousel`. The name `@brajesh31-dev/koma-frame-carousel` is planned, not yet published.
