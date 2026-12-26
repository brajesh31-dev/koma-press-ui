# Test and release gates

Current source baseline 6b00951 contains 180 independently structured control directories and one umbrella manifest. Test success is evidence tied to an exact commit and environment, not inferred from this documentation. The existing workflow is retained and the gallery embeds actual component demos.

## Existing local commands

```sh
node tools/verify-catalog.cjs
node tools/verify.cjs
bash tools/verify-standalone.sh
bash tools/verify-pack.sh
```

- Catalog checks gallery/manifest membership, unique npm names, generated catalog index parity, local exports/assets, WebP headers and duplicate hashes, notices and absence of runtime package dependencies or remote executable script tags. Structural tests do not certify authorship, accessibility or vulnerability absence.
- Integrated browser suite and individual verify.cjs tests require Playwright and Chromium; the existing workflow installs pinned Playwright 1.56.0 in runner temp. Use PLAYWRIGHT_MODULE/CHROMIUM_DIR only as documented by the actual scripts. If browser executable missing, report the specific limitation, do not claim passing interactions.
- Standalone script distributes remaining components by deterministic serial modulo shard count; integrated helpers skipped in that script are covered through the integrated suite, not arbitrary exclusions.
- Clean pack script packs actual manifests with lifecycle scripts disabled and installs all 180 archives plus umbrella offline in a disposable directory; compares source runtime HTML/JS/CSS/WebP bytes. Existing archives contain artwork and are not original-code-only distribution candidates merely because the test passes. Separate approved artifact verification is required for public code-only distribution.

## Browser acceptance by interaction family

| Area | Actual assertion |
| --- | --- |
| Navigation | Real target, current state, address/scroll and keyboard/focus |
| Form editing | Native FormData, validity, empty/invalid/disabled/reset |
| Selection/reorder | State order, bounds, pointer/keyboard, cancel/undo |
| Dialog/disclosure | Open/close actual panel, Escape and focus restoration |
| Data/chart | Actual derived values, literal text and reflow |
| Local files/media | No unintended upload, truthful validation and cancellation; no audio generated or played during this maintenance |
| Gallery | Actual 180 count, normalized alias search/category filtering, no duplicates |
| Accessibility | 930/390/320 CSS px where tested, reduced motion, visible focus and real input |

The per-component [motion](motion.md) and [accessibility](accessibility.md) notes describe existing source behavior but are not fresh results. Distinguish historical assertions, new test results and cases still requiring manual screen-reader/visual review.

## Hosted workflow and release evidence

```mermaid
flowchart TD
  A[Main push or PR or manual] --> B[Catalog + integrated browser]
  A --> C[Standalone checks in four shards]
  B --> D[Offline clean source installs]
  D --> E[Stage and upload Pages artifact]
  C --> F[All checks passed]
  E --> F
  F --> G[Deploy from main]
```

The workflow's current config checks main before deployment; exact run SHA and real Pages URL must be confirmed before declaring current source live. Never disable tests to obtain green status. Record commit, run ID, exit/conclusion, test scope, skipped cases, viewport/motion and observable public result. Static, browser, clean archive and online security/advisory checks have different meanings. No npm staging or submission follows automatically.

See [privacy](privacy.md), [governance](governance.md), and [SECURITY](../SECURITY.md).
