# Panel Order
Reorder a native ordered list by dragging a grip onto another panel; touch follows the same pointer path. Focus a grip and use arrows or Home/End to move it. Escape or pointer cancellation abandons the pending pointer operation. One committed move dispatches `koma-panel-order` with order, previous and action; undo restores the previous order and reset restores the initial sequence. The actual named hidden field is updated, so FormData contains the real comma-separated order. Use unique stable keys without commas. The FLIP transition follows the actual DOM order and is disabled with reduced motion.

Import the standalone JS/CSS and adapt the demonstrated markup. Planned npm package `@brajesh31-dev/koma-panel-order` is not yet published. No data is submitted by the demo.
