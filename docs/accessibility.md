# Accessibility
Tablist, tab, tabpanel and aria-controls are bound to the actual state. Only the selected tab is in the tab sequence; arrow keys wrap, Home and End select endpoints. Native previous/next buttons expose disabled state at bounds. Visible focus, responsive layout, high-contrast paper and ink, and reduced motion. Audio is off by default and requires a user gesture. Images are decorative; text and selected state carry all information.

Speech Note: native labeled textarea and form, grapheme-aware count, aria-invalid and visible error, disabled proof action only for invalid drafts, exact undo, edit-button focus on proof and input focus on undo/edit. No external submission.

Station Nav: native anchors and disclosure button; active location is identified with aria-current, closed mobile links are inert, Escape restores menu focus, and a mobile selection focuses its anchor target.

Ink Search: native modal, labeled editable search with accent-insensitive filtering, keyboard active option, live result count, and actual selection events; dismissed dialogs return focus without selecting.

Paper Bookmark: native aria-pressed button, persistent state only when storage is available, stable label and disabled state.

Gutter Fold: headings/buttons, aria-expanded, explicit panel association and inert closed panels; keyboard traversal, reduced motion and focus restoration.

Print Count: native integer input with min/max, exact FormData and validity; price is unavailable for invalid input, buttons have accessible bound status, and reset is native.

Ink Compare: labeled range input with meaningful percentage text, keyboard and pointer support, visible focus and a shared alternative description.
