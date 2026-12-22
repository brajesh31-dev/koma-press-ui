# Contrast Proof

Check a real foreground/background pair against WCAG 2.2 AA text contrast thresholds while seeing the actual colors on a type specimen. Swap the pair to reverse the specimen without changing its contrast ratio, or reset both native color inputs.

Serve `index.html`, or run `npm pack ./contrast-proof` and install the tarball. The planned npm name `@brajesh31-dev/koma-contrast-proof` is not published.

Import the module and `/style.css`. Mark up a `<koma-contrast-proof>` around native `type=color` inputs with `data-proof-ink` / `data-proof-paper` and a specimen with `data-proof-sample`. See the demo for optional hex readouts, ratio, result stamps, announcements, swap, and reset. Reset restores the first values supplied by the two inputs. The `ratio` property holds the unrounded value; `setColors(ink,paper)` silently sets two six-digit opaque sRGB hex colors, returning false for invalid input. `relativeLuminance(hex)` and `contrastRatio(ink,paper)` are exported for reuse.

The calculation linearizes each sRGB channel, computes weighted relative luminance, and divides (lighter + 0.05) by (darker + 0.05). The exact ratio is compared with 4.5:1 for normal text and 3:1 for large text. The displayed ratio truncates to two decimals, so a below-threshold value is never rounded up to a passing-looking label. This does not assess images, transparency, gradients, actual font legibility, or page-level accessibility. The design supports reduced motion and sends no data.
