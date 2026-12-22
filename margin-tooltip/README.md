# Margin Tooltip

Short, contextual print definitions sit beside their focusable terms. The description is linked from each button with `aria-describedby`, so it is available to assistive technology without having to wait for the visual panel.

- Hover or Tab focus opens a tooltip after 350 ms. It stays open when the pointer moves into the definition. Escape dismisses it without moving focus.
- Activate or tap a term to keep the definition visible; activate again or press/tap outside to dismiss. Buttons retain their native Space and Enter behavior.
- Each tooltip is noninteractive text with `role="tooltip"` and a unique ID. The popover stays within the viewport. Browsers without Popover API support use the same fixed-position layout.
- Reduced motion disables the small ink-imprint animation; the activation delay is unchanged.

Serve `index.html` over HTTP. For reuse, copy the markup and load the CSS plus the deferred JS. Run `node verify.cjs --pack` for Chromium and an offline local install; supply `CHROMIUM_DIR` for an explicit browser binary, or `PLAYWRIGHT_MODULE` for the module location. Registry publication is not implied.
