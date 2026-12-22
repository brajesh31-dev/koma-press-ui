# Calendar Ticket

Two native date inputs turn a valid inclusive date range into a local draft ticket. The artwork and perforated stamp make the valid, confirmed-by-the-user draft distinct from an invalid or edited range. This demo never books a visit or checks real availability.

- Keep the named `start` and `end` date inputs. Configure both `min` and `max` and update the visible season note. A one-day visit is valid; a reversed or out-of-season range is not.
- `element.range` returns `{start, end, days}` or `null`. Date values remain ISO date strings and the inclusive day count uses UTC day boundaries. Normal `FormData` captures both named input values; check validity before consuming.
- The demo intercepts submit. Setting a valid draft emits `koma-visit-draft` with the same range object. Editing the dates clears the stamp; native reset restores the default dates.
- The native date fields support keyboard input and device-specific date pickers. Reduced motion removes the press-stamp animation.

Serve `index.html` over HTTP. Build a local archive from the repo with `npm pack ./calendar-ticket`. No registry publication is implied.
