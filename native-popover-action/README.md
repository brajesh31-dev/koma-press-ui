# Native Popover Action

Open a native popover and choose a real editorial status. The proof mark changes immediately; Escape and outside clicks dismiss the tray without changing the mark.

Native popover and invoker, keyboard-accessible status choices, Escape/outside dismissal and live mark. Popover tray reveals with a short fade, disabled under reduced motion.

Serve `index.html` with independent script, CSS and dedicated original WebP. Planned install: `npm i @brajesh31-dev/koma-native-popover-action` (not staged or published). Verify with `node verify.cjs` and local `npm pack ./native-popover-action`.

`isMark(value)` validates supported status identifiers. `mountStampPopover(root)` uses native auto popover with light dismissal and viewport-clamped placement, exposing state/destroy and `koma-stamp-popover` events. A feature-detected disclosure fallback supports actual selection and Escape when popover API is absent; both are tested.
