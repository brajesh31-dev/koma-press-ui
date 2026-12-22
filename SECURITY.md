# Security policy

Report suspected vulnerabilities privately using GitHub private vulnerability reporting when enabled. If it is unavailable, contact the maintainer through a private channel without disclosing exploit details or personal information publicly.

This browser-native collection does not require a backend, telemetry, remote script, or external runtime npm dependency. The catalog gate checks local exports/assets, package membership and runtime dependency declarations. Browser tests exercise literal text rendering, actual file validation, focus, input/reset and truthful storage or clipboard failures where relevant. These checks do not amount to a complete security assessment.

## Safe integration

- Serve the source over HTTPS or a local static server.
- Treat form and file data as untrusted in your own application; validate on the server for real submissions.
- Do not embed credentials or tokens in client-side components or commit them.
- Optional clipboard/storage/download controls only perform the local action described in their README.
- Treat original artwork as a local asset; do not fetch or replace it with untrusted executable content.

The current supported development snapshot is the latest main branch. Public package staging and release publication are paused; package names are provisional until verified.
