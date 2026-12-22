# Panel Cut
Three original manga frames expand and contract to reveal the selected chapter. A genuine accessible tab set, not a carousel of images.

Open `index.html` for the example, or import `panel-cut.js` as an ES module and include `panel-cut.css`. The component enhances a `koma-panel-tabs` element with a tablist of buttons identifying their panels through `aria-controls` and `data-key`. Panel IDs must be unique in the document.

- Click a frame; left/right keys wrap, Home/End jump; previous/next buttons respect boundaries.
- `element.value` reads the selected key, `element.select(key)` changes it without emitting an event.
- `koma-change` bubbles for actual user-initiated changes with `{value,index,previousIndex}`.
- Opt-in synthesized paper sound; no audio downloads, no autoplay. Reduced motion removes motion effects.
- Frames are original generated artwork, not existing manga characters. The accessible tab titles identify the chapters; artwork is decorative.

```html
<script type="module" src="./panel-cut.js"></script>
<link rel="stylesheet" href="./panel-cut.css">
```
