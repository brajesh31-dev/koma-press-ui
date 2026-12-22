# Test and release gates

Every component folder is an independent installable archive with its own original WebP assets, HTML, CSS, JavaScript and usage notes. The gallery embeds the actual component demos, not screenshots or simulated results.

## Local gate

```sh
node tools/verify-catalog.cjs
node tools/verify.cjs
bash tools/verify-standalone.sh
bash tools/verify-pack.sh
```

The catalog gate checks exact gallery/manifest membership, unique npm names, generated catalog index parity, local exports/assets, valid WebP headers, notices and absence of runtime package dependencies or remote executable script tags. These structural checks are not a full vulnerability audit.

Browser tests exercise actual intermediate and final state at 930, 390 and 320 CSS pixels with keyboard, pointer, emulated touch and reduced-motion coverage. The package gate installs each component and the umbrella offline, then compares runtime files byte-for-byte.

## CI and production

```mermaid
flowchart TD
  A[Pull request or main push] --> B[Catalog + integrated browser checks]
  A --> C[Standalone checks in four shards]
  B --> D[Offline clean installs]
  D --> E[Upload checked Pages artifact]
  C --> F[All checks passed]
  E --> F
  F --> G[Publish from main via Actions]
```

The standalone suite is split deterministically by component position across four shards. All shards and the integrated/package verification are required before deployment. Tests are not skipped to make failing runs green. No automatic npm publication or staging is configured.
