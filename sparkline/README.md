# Sparkline

Enter actual ordered numeric samples to draw a miniature line chart. Inspect any sample with keyboard or touch and see the exact minimum, maximum and net change.

Labeled input and native sample slider, text summary and complete accessible sample list. Selected sample moves on the actual plot; reduced motion removes the point transition.

Serve `index.html` with independent script, CSS and dedicated original WebP. Planned install: `npm i @brajesh31-dev/koma-sparkline` (not staged or published). Verify with `node verify.cjs` and local `npm pack ./sparkline`.

`parseSeries(text)` validates a comma-separated ordered decimal series; `sparklineData(values)` computes extrema, net change and scaled SVG coordinates (flat series at center). `mountSparkline(root)` provides copied state, destroy and `koma-sparkline` selection events.
