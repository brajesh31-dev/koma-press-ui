# Integrate a component

Choose a gallery component and open its README. The shipped demo shows the exact markup used in testing. Styles are component-specific, and most controls use native HTML semantics with small browser-only JavaScript; the README identifies any custom element, properties and events.

## Source-first
Clone the repository, run a local static server (for example `python -m http.server 8000`), and visit the component's `index.html`. Copy its JS, CSS and original assets together with the documented markup. Serve files over HTTP for ES modules. Do not assume all component APIs are identical.

## Local packages
From the repository, run `npm pack ./panel-cut`; then install the resulting archive from your local project. A package contains the component's source and original assets, not a remote dependency. The kit's root `npm pack` builds the umbrella archive.

## Accessibility and customization
Keep the visible labels and native control semantics; customize typography, colors and layout without obscuring focus outlines. Preserve the actual inactive and invalid states and honor reduced motion. Re-run the interaction tests after changing choreography or replacing artwork.

Public npm package names are planned until separately published and are not available merely because this source can be packed locally.
