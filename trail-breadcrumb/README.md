# Trail Breadcrumb

A semantic path through a print house with an inked fold-out index when space is limited. The standalone demo follows actual fragments, displays the corresponding room, and uses `aria-current="location"` for the current section.

## Integration

Load `trail-breadcrumb.css` and import `trail-breadcrumb.js`. Wrap a standard breadcrumb in `<koma-trail-breadcrumb>`:

```html
<koma-trail-breadcrumb>
  <nav aria-label="Breadcrumb">
    <ol>
      <li><a href="/">Home</a></li>
      <li><a href="/guides">Guides</a></li>
      <li><a href="/guides/primer" aria-current="page">Primer</a></li>
    </ol>
  </nav>
</koma-trail-breadcrumb>
```

At 620 px or narrower, paths four levels or deeper keep the first and last two locations visible. The intermediate links move into an expanded ordered list controlled by a normal button. No duplicated links or fake navigation are used. Wider or shorter trails show all active links.

For fragment or client-side demo navigation, call `setCurrent(href, "location")` with an exact authored `href`. The default convention is `"page"`. Descendants beyond the active path are hidden and can become visible again when you select a deeper location. Unknown links return false without changing the current item. This method does not change the URL; the real links or host router handle navigation.

## Input and motion

Use Tab to reach the overflow, then Enter/Space to open or Arrow Down to open and focus the first folded link. Escape closes and returns focus to the button. Moving focus outside or selecting a link also closes it. The folded index motion is removed when reduced motion is enabled.

Package name: `@brajesh31-dev/koma-trail-breadcrumb`. Local archives are verified independently; this is not an npm publication claim.
