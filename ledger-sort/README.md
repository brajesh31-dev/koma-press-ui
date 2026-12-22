# Ledger Sort

A sortable native table for small print inventories, schedules, or catalogues. Click (or use Enter/Space on) a heading to sort ascending, and activate the same heading again to reverse its order. A native table header, `aria-sort`, live text, and visible arrow communicate the active order.

```html
<link rel="stylesheet" href="./ledger-sort.css">
<script type="module" src="./ledger-sort.js"></script>
<koma-ledger-sort caption="Stock register"></koma-ledger-sort>
<script type="module">
  await customElements.whenDefined('koma-ledger-sort');
  document.querySelector('koma-ledger-sort').data = {
    columns: [{key:'item',label:'Print'}, {key:'stock',label:'Stock',type:'number'}],
    rows: [{item:'Night Edition',stock:12},{item:'Cloud Counter',stock:0}]
  };
</script>
```

- Text columns use the platform locale's case-insensitive natural comparison. Numeric columns accept finite number values. Missing/non-finite numeric values show a dash and sort last in either direction. Tied rows keep their original order.
- Use `sortBy(key, 'ascending' | 'descending')` for silent programmatic sorting, and `state` for the current key and direction. Changes by the user emit one bubbling `koma-ledger-sort` with `{key,direction}`.
- Captions and cell text are rendered literally. Reusable code has no dependencies; the demonstration data is local and illustrative.
- Original `bindery-counter.webp`; reversible column ink sweep respects reduced motion.
- Planned npm package: `@brajesh31-dev/koma-ledger-sort`. Not published or staged; build a local archive with `npm pack`.
