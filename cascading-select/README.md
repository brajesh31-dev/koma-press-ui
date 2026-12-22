# Cascading Select

Pick an imprint to enable its series selector. Changing the imprint clears any previous series and fills the native child selector with only that imprint's options. The draft ticket says what is available or selected without consulting a backend.

- A named, required parent select and named, required child select preserve normal keyboard and mobile picker behavior. The disabled child is omitted from `FormData`; an enabled but unchosen child contributes an empty value and fails form validation.
- Reuse the markup with a `template[data-series-options]`. Each option has a `data-imprint` matching its parent option value. IDs for the selects and their labels must be unique on the page.
- Reset restores the authored default imprint and clears the child selection. When no series belongs to an imprint, the child stays disabled and the status explains why.
- The final series prints a status stamp; reduced motion removes the brief slide. Neither control contacts a live catalogue.

Serve the folder over HTTP and open `index.html`. Use `node verify.cjs --source-only` for functional diagnostics only. The included `imprint-bookshop.webp` (1024 × 1536) depicts a fictional bookseller. Run `node verify.cjs --pack` for full visual and offline package verification. Registry publication is not implied.
