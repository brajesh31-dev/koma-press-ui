# Edition Select

Native single-select radio cards for formats, product variants or plans. Every card has a distinct illustrated cover. Selecting a card draws the small press stamp out across the actual cover and updates the press ticket without moving keyboard focus.

- Each radio is a normal form control. Replace its name, value, descriptive label, artwork and disabled state in the markup. Keep the same name for all choices and one group per custom element.
- The checked radio provides the normal `FormData` value. Unavailable choices remain visible with clear text but cannot be selected. Use the native form reset to restore the original choice.
- Read `element.value` or call `element.select(value)` to select an enabled value without firing a user event. A user selection emits `koma-edition` with `detail: {name, value}`. The original native change event is not suppressed.
- Native Tab, Space and arrow keys work. The stamp follows the selection with a short reversible transition; reduced motion disables the transitions.
- The demo does not place an order or contact a server.

Serve the directory over HTTP to run the demo. Create a local archive with `npm pack ./edition-select` from the repository root. Registry availability is not implied.
