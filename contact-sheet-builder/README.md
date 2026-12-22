# Contact Sheet Builder

Arrange up to six PNG/JPEG/WebP images in a real sheet, one to three columns, 160×120 fixed cells with eight-pixel gutters. Actual canvas composition centers and fits without stretching. Download the exact PNG; original procedural sample images allow immediate interaction. Validate signatures and 8 MB/20 MP image bounds; failed files preserve previous composition. No upload. `layoutSheet(count,columns)` returns exact geometry, `imageSignature(bytes,mime)` checks header; `mountContactSheet(root)` exposes state/destroy and emits `koma-contact-sheet`. Close images and revoke generated URLs on replacement/disposal.

Serve `index.html` with independent module, stylesheet and original WebP. Planned install: `npm i @brajesh31-dev/koma-contact-sheet-builder` (not staged or published). Verify with `node verify.cjs` and local `npm pack ./contact-sheet-builder`.
