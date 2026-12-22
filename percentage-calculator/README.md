# Percentage Calculator

Calculate percent of a number, part as percentage of whole, or relative change (new−old)/|old|. Signed values allowed within ±1 billion and finite results only. Whole/old denominator cannot be zero. Actual result is reflected in local named FormData; visual bar is clamped 0–100% magnitude and negative values distinguished. Display rounds to six decimals (or scientific notation for very large/tiny values). `calculatePercentage(mode,a,b)` returns exact JS numeric result, percent and unit or null; `mountPercentageCalculator(root)` exposes state/destroy and emits `koma-percentage-calculator`.

Serve `index.html` with independent module, stylesheet and original WebP. Planned install: `npm i @brajesh31-dev/koma-percentage-calculator` (not staged or published). Verify with `node verify.cjs` and local `npm pack ./percentage-calculator`.
