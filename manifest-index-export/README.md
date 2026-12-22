# Manifest Index Export

Search the actual generated package manifest index by name or description. Preview and download the precise JSON catalog or only matching entries, using the same validated package metadata.

Labeled search and export scope, explicit counts, exact readable JSON preview and download. Search and preview update in place with no decorative motion.

Serve `index.html` with independent script, CSS and dedicated original WebP. Planned install: `npm i @brajesh31-dev/koma-manifest-index-export` (not staged or published). Verify with `node verify.cjs` and local `npm pack ./manifest-index-export`.

`generate-index.cjs` generates the actual standalone catalog JS snapshot from the root package.json and each component manifest. Run `node manifest-index-export/generate-index.cjs . manifest-index-export/catalog-index.js` from the repository root after changes. `filterIndex` and `serializeIndex` produce actual filtered JSON output. `mountManifestExport(root)` provides exact preview/download bytes and local search events. The root catalog gate verifies the generated snapshot is current.
