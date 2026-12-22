# Aspect Ratio Calculator

Set integer target ratio (1–1000 each) and lock either width or height. Calculates the other dimension using nearest-pixel rounding; both 1–100,000 px. GCD-reduced target and actual post-rounded ratios are shown separately. This is a mathematical dimension calculator, not a bitmap resize. Invalid calculations clear named width/height FormData. `gcd(a,b)` and `aspectDimensions(rw,rh,lock,pixels)` validate and compute exact integer dimensions. `mountAspectCalculator(root)` exposes state/destroy and emits `koma-aspect-ratio`.

Serve `index.html` with independent module, stylesheet and original WebP. Planned install: `npm i @brajesh31-dev/koma-aspect-ratio-calculator` (not staged or published). Verify with `node verify.cjs` and local `npm pack ./aspect-ratio-calculator`.
