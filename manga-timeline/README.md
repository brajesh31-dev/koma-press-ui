# Manga Timeline

Follow a fictional manga production from script to shelf. Each visible year/month filters the actual chronological list. Event links open real article anchors, and the vermilion ink marker moves with selection.

- Supply `<li><time datetime="YYYY-MM-DD">…</time><a href="#unique-id">…</a></li>` pairs under the ordered list, with matching `<article id="unique-id">` descriptions. The component sorts ISO dates from earliest to latest; same-date entries retain their authored order.
- The native period control takes `all` or an ISO year/month. If the current event stays in a new period, selection is preserved; otherwise the first matching event is displayed. An empty period shows a clear no-results message. A real shared event URL opens its detail, widening the filter if necessary.
- Read `element.selected` for `{ id, date }` or `null`. User filter or link interactions emit `koma-timeline` with `{ period, selected }`; hash navigation itself does not duplicate the event.
- Use the keyboard or pointing device with native links and select. The underline and ink marker settle in both directions and become immediate with reduced motion.

Serve `index.html` via HTTP. Use `npm pack ./manga-timeline` in the repository root to build a local archive. Registry availability is not implied.
