# Discount and Tax

Enter unit price in currency units with up to two decimal places, whole quantity, discount and tax rates (0–100%, two decimal places). Parse to integer cents and basis points; use half-up cent rounding per adjustment, discount applied before tax. Outputs subtotal, discount, net, tax and total. No actual checkout, currency, tax or financial advice; rates are user inputs. `parseHundredths(value,max)`, `calculateInvoice(priceCents,quantity,discountBps,taxBps)` and `centsText(value)` use real integer-cent calculations. Invalid fields clear named totalCents FormData. `mountDiscountTax(root)` exposes state/destroy and emits `koma-discount-tax`.

Serve `index.html` with independent module, stylesheet and original WebP. Planned install: `npm i @brajesh31-dev/koma-discount-tax-calculator` (not staged or published). Verify with `node verify.cjs` and local `npm pack ./discount-tax-calculator`.
