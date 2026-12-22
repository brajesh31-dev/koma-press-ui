# Chapter Pagination

A client-side catalogue navigator with real page links, a live range, bounded previous/next and a reversible paper-number flip. Responsive, keyboard and touch friendly; the animation is disabled under reduced motion.

```html
<link rel="stylesheet" href="./chapter-pagination.css">
<script type="module" src="./chapter-pagination.js"></script>
<koma-chapter-pagination page-size="3" page-sizes="3,6" url-param="chapter"></koma-chapter-pagination>
<script type="module">
await customElements.whenDefined('koma-chapter-pagination');
document.querySelector('koma-chapter-pagination').items = [
  {title: 'A chapter', series: 'VOLUME I'},
  {title: 'Another chapter', series: 'VOLUME II'}
];
</script>
```

- Use `items` (an array of plain `{title, series}` records) to replace the catalogue; text is rendered literally. `goTo(page)` updates paging without an event. `page`, `pageSize`, and `pageCount` are readable.
- Set `page-size` and comma-separated `page-sizes` before connection. A size change keeps the former first chapter on the new page.
- Optional `url-param` provides shareable URLs and browser history. Use a unique parameter per instance. Without it, ordinary in-place navigation does not write browser history.
- Listen for `koma-page-change` with `{page,pageSize,pageCount,source}` from link, size or changed history navigation.
- Original artwork lives in `printer-ledger.webp`; no network data or CDN assets.
- Planned package: `@brajesh31-dev/koma-chapter-pagination`. Not staged or published. Use `npm pack` locally.
