# Dispatch Time Zone

Convert a local date and time from its actual IANA time zone into another one. Day rollover, non-hour offsets and daylight-saving changes are calculated using the browser's bundled IANA data; no network is involved. The panel is not a timetable or booking system.

- Dates from 2000 through 2099 are accepted. Both zones are selected with native controls.
- If clocks jump over a proposed local time, the panel never invents an answer. If clocks repeat it, choose the earlier or later occurrence, labeled with its origin UTC offset.
- The destination date, local clock and UTC offset are explicit; the native time element stores the exact instant as an ISO UTC timestamp.
- `convertLocalTime({date,clock,origin,destination})` returns all valid candidate instants, oldest first. The supported zone set is intentionally limited to the seven zones in the demo.
- `mountDispatchTimeZone(panel)` mounts the HTML shown in the demo; marked `data-time-zone-panel` nodes mount automatically. Use an HTTP origin to serve the separate ES module.

## Original artwork and verification

`midnight-dispatch.webp` (1080 × 450) depicts two fictional station clocks divided by a vermilion note and railway window. It serves as the visual metaphor; actual conversion is rendered by the functional time-zone interface. Run `node verify.cjs --pack` for full browser and offline package verification, not `--source-only`. Planned package `@brajesh31-dev/koma-dispatch-time-zone` is not staged or published.
