# Print Shipping Weight

Calculate area from mm width/height, multiply by GSM to obtain grams per sheet, multiply whole sheet count, add entered packing grams. Shows estimated paper and total grams, and kilograms. No physical measurement, carrier rate, or real shipping quote implied. Inputs bounded to 1–2000 mm, 1–1000 GSM, 1–100000 whole sheets, packing 0–1000000 g. Invalid clears named result. `estimateWeight(width,height,gsm,quantity,packing)` computes real area/mass or null. `mountPrintShippingWeight(root)` exposes state/destroy and emits `koma-print-weight`.

Serve `index.html` with independent module, stylesheet and original WebP. Planned install: `npm i @brajesh31-dev/koma-print-shipping-weight` (not staged or published). Verify with `node verify.cjs` and local `npm pack ./print-shipping-weight`.
