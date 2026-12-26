# Security policy

Koma Press is a browser-native illustrated UI collection. The current supported development scope is main and its existing 180 source controls. The collection contains local sample interactions, not actual external commerce, authentication, device control, or remote task execution. Nonetheless scripts, files, forms, package metadata and hosted deployment require careful security review.

## Private vulnerability reporting

Use GitHub private vulnerability reporting when enabled. If unavailable, contact the maintainer through an established private channel; if necessary, open a public issue asking for a private reporting path without exploit details. Do not publish secrets, personal information, identifying file contents or exploitable payloads. Supply the exact affected component or root path, commit/Pages run, environment, minimal non-sensitive reproduction, expected/observed behavior and likely impact. Do not test third-party services or exfiltrate data.

No guaranteed response time, support term, bounty or security certification is promised. A finding is resolved only when the actual problem and verification are recorded.

## Safe testing and integration

- Use an isolated local checkout with a server bound to localhost. Sample storage, clipboard, file decoding/export and input validation must accurately report failure/refusal.
- Do not put credentials or actual personal data in browser demos, fixtures, screenshots, logs or issue reports.
- Treat user-provided strings/files/URLs as untrusted; preserve literal presentation, bounded values and native validity. Real application submission requires independent server-side validation and authorization.
- Never weaken source checks, disable security protections to force publication, load untrusted executable assets, or add protected audio or media. Current media-related examples remain local source; no new audio is generated or played here.
- Review package archive entry lists, dependency declarations, rights and notices. Existing gallery-source archive checks include artwork; proposed original-code-only release excludes artwork/media and requires separate verification.
- Preserve pinned workflow references and least-privilege job permissions. Do not expose workflow tokens or credentials.

The existing catalog and browser verification cover structural local paths, no runtime package dependencies, literal text rendering, file validation, input/reset and truthful permission failure where applicable. These checks are not full online vulnerability scans or legal clearance. See [testing](docs/testing.md), [privacy](docs/privacy.md) and [governance](docs/governance.md).
