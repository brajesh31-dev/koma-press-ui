# Press Compression

Choose a local PNG, JPEG, or WebP. The browser decodes and re-encodes it using Canvas at the requested JPEG or WebP quality, retaining original dimensions. The left and right previews show the actual source and output, with measured bytes and the exact size difference. The result may be larger than the source. Unsupported encoders do not silently substitute another format. JPEG flattens transparency onto white.

Inputs must be non-empty, at most 12 MiB and 16 megapixels. Changing source, format or quality hides the stale download immediately; only the newest encoding can publish its result. Each finished encoding emits bubbling `koma-compression-result` with `{type, quality, sourceBytes, outputBytes, width, height}`. The download is the actual encoded local Blob; no image leaves the device.

Import the module and stylesheet and adapt the demo markup. Planned package: `@brajesh31-dev/koma-press-compression`. Original `plate-compression.webp` artwork is included at 1440 × 480, depicting offset proofs at distinct ink densities. `node verify.cjs --behavior-only` tests with an in-browser PNG fixture, not a replacement illustration; `node verify.cjs --pack` also checks the artwork and installed package.
