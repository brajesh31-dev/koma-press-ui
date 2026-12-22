# Print Count

A bounded quantity input for print-shop forms. A small paper stack rises as the order grows; the native field and exact price remain readable without artwork or animation. The demo has no checkout or network request.

## Use

Import `@brajesh31-dev/koma-print-count` and `@brajesh31-dev/koma-print-count/style.css` or use the shipped CSS and ES module directly. The npm name is planned and is **not yet published**. Use the demo's `koma-print-count` markup as a reference.

- Supply a named native number input with integer `min`, `max`, `step="1"`, and `required`; label it normally. Surround with a native form to use validation, reset, and FormData.
- Supply two type=button controls with `data-decrease` / `data-increase` and an `output[data-total]`. Set `data-unit-cents` to a nonnegative integer in hundredths, and optionally `data-currency` (USD by default).
- `value` and `subtotalCents` expose the current valid values or null. `koma-quantity-change` bubbles once on a committed changed valid count, with `{quantity, subtotalCents}`. Reset restores the form default silently.
- Direct input updates the quote and native invalid state; an invalid count has no subtotal. Plus/minus from invalid input recover to the minimum or maximum respectively. At a bound, controls stay focusable but have `aria-disabled` and cannot increment/decrement further.
- Motion follows the actual count and reverses on subtraction. Reduced-motion removes the transition. Native number input supports arrow keys; buttons support pointer, touch, Enter and Space.

Package locally with `npm pack ./print-count` from the kit root.
