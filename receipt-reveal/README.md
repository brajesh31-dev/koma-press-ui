# Receipt Reveal

An expandable order summary on native `details` and `summary`. The paper unfolds around a perforated line and reverses when closed; reduced-motion preferences disable the transition. Print uses a separate, single-copy view with the same itemized data, without artwork or controls.

```html
<link rel="stylesheet" href="./receipt-reveal.css">
<script type="module" src="./receipt-reveal.js"></script>
<koma-receipt-reveal></koma-receipt-reveal>
<script type="module">
await customElements.whenDefined('koma-receipt-reveal');
document.querySelector('koma-receipt-reveal').order={
 number:'KP–029',label:'Demo receipt',
 items:[{label:'Volume one',quantity:2,unitCents:1500}],
 discountCents:200,taxCents:230
};
</script>
```

- Inputs and intermediate amounts must be nonnegative safe integers; quantity is positive and discount cannot exceed the subtotal. An invalid assignment throws without replacing the valid receipt.
- Each line is `quantity × unitCents`; total is subtotal minus discount plus the supplied tax. No tax rate, payment, or order API is inferred. USD display formats the exact cents, even for unusually large safe values.
- Read the integer amounts using `totals`. An initial `open` attribute or the `expanded` property controls disclosure programmatically.
- Use the native Print receipt button or browser print; the itemization prints even when the disclosure is closed. Host websites can additionally hide their own page chrome in print CSS.
- Demo data and artwork are local. Planned package `@brajesh31-dev/koma-receipt-reveal` is not staged or published; use `npm pack` for a local archive.
