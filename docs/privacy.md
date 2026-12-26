# Privacy and local interaction boundaries

Koma Press is a static source-first collection. No backend, account, production authentication or payment system is required to operate the demos. The hosting provider, browser and optional APIs have their own policies; this guide does not promise zero device log entries or blanket privacy certification. Use fictional sample data and an isolated local static server for reviews.

## Inputs and local actions

| Source family | Boundary to preserve |
| --- | --- |
| [Sealed Password](../sealed-password/README.md), [Ink Address](../ink-address/README.md) | Demonstration value and validation; never use actual credentials or sensitive addresses |
| [Drop Proof](../drop-proof/README.md), [Local File Digest](../local-file-digest/README.md) | Explicit local chooser, file validation and local processing. Do not send user files to a server |
| [Form Draft Save](../form-draft-save/README.md), [Paper Bookmark](../paper-bookmark/README.md) | Optional browser-origin storage; report unavailable storage honestly. Review and clear local saved state when finished |
| [Reference Copy](../reference-copy/README.md) | Explicit clipboard request; if denied provide documented truthful fallback, not a fake success |
| [CSV Export](../csv-export/README.md), [Manifest Index Export](../manifest-index-export/README.md) | Local explicit export paths; review outputs for private content before sharing |
| [Cut Confirm](../cut-confirm/README.md), [Draft History](../draft-history/README.md) | Local draft state and Undo, not external deletion or account changes |
| [Sound Level](../sound-level/README.md), [Press Audio Transport](../press-audio-transport/README.md) | Existing local media/tone-related demonstration source, not a real recording/streaming service. No audio generation/playback is part of this enhancement |

The existing component README describes the actual implemented behavior, storage keys or local file boundary. Avoid assumptions shared by all controls. Clear permissions and local stored test data at the end of review when appropriate. Browser origin boundaries matter when embedding frames; do not blindly load an external source or reuse a demo as trusted authentication.

## Integration

Treat text, URLs, files, CSV/JSON and numeric inputs as untrusted. Keep ordinary HTML rendering literal and bounded, avoid inserting unvalidated user strings into markup, and validate server-side independently if integrating into a real production application. An input's local validity is usability, not an authorization/security guarantee. File selection is not consent to send or publish the file.

No public media or artwork is added or restored in this maintenance. Code-only distribution must exclude artwork and media; do not access protected audio or sound recordings. Existing visual gallery assets remain part of the source experience, not a general redistribution grant.

## Reporting and evidence

Use fictional examples in bug reports, images and logs. Omit raw passwords, tokens, personal records, clipboard contents and identifying local file names. For sensitive findings contact the maintainer privately using [SECURITY](../SECURITY.md). Record the exact component and non-sensitive behavior. See [integration](integration.md), [accessibility](accessibility.md) and [testing](testing.md).
