# Issue Actions

A compact accessible action menu for the items in a list. The demo operates on a real in-memory print run: flag or unflag an issue, duplicate it, or reorder it to the top. The top item cannot move to the top again; the demo limits the list to eight issues. Nothing is sent or persisted.

Open `index.html` with a static server, or run `npm pack ./issue-actions` and install the tarball. The planned npm name `@brajesh31-dev/koma-issue-actions` is not published.

Import the module and `/style.css`. Inside a `<koma-issue-menu>`, supply a labeled native button marked `data-issue-trigger` and a `role="menu"` element marked `data-issue-menu`. Use named native buttons with `role="menuitem"` or `role="menuitemcheckbox"` and a `data-action` value. The app handles the bubbling `koma-issue-action` event, reads `detail.action`, and updates the surrounding list and any checked state. Buttons with `aria-disabled="true"` can be focused but cannot activate. `opened`, `open('first'|'last')`, and `close(restoreFocus)` provide programmatic controls.

Enter and Space operate the trigger and actions; the arrow keys and Home/End move inside the menu. Typing an initial cycles matching action names. Escape restores focus to the trigger. Outside pointer interactions and leaving the menu close it without taking focus away from the destination. The paper-ticket reveal honors reduced motion.
