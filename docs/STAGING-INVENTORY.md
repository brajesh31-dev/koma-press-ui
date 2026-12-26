# Durable Koma Press archive inventory

Source commit: `8475c7e12df1a08b4c177da27a168844a43f81ef`
Version: 0.1.0 preview. Offline archive environment Node 24.24.0 / npm 11.21.3.

528 archives were prepared and installed offline, 176 for each distinct channel/scope combination. 2,106 installed runtime file checks matched exact source JavaScript/CSS. The original source includes 180 illustrated live controls; this package distribution contains the reviewed 175 source controls without hardcoded artwork dependencies, plus umbrella. The nine existing audio-related controls are byte-verified only in the new package suite; 166 non-audio controls were exercised as local source-markup fixtures importing both actual installed package forms. The original full-gallery behavior tests and code scanning also passed. All 176 public GitHub Packages were verified by name and linked to the repository, and all 176 named prereleases target the exact source commit. All 528 attached tarball/evidence/checksum file digests match independently constructed archives. [Publication workflow](https://github.com/brajesh31-dev/koma-press-ui/actions/runs/51961492716) passed 177 jobs. Direct GitHub-backed jsDelivr verification returned HTTP 403; it remains unverified. The live GitHub Pages gallery is verified with 181 sitemap routes.

| Scope | Channel | Archives | Inventory |
|---|---|---:|---|
| @brajesh31 | npm | 176 | [Exact digest records](STAGING-INVENTORY-brajesh31-npm.md) |
| @brajesh31-dev | github | 176 | [Exact digest records](STAGING-INVENTORY-brajesh31-dev-github.md) |
| @brajesh31-dev | npm | 176 | [Exact digest records](STAGING-INVENTORY-brajesh31-dev-npm.md) |

## Future official staged submission

Actual npm submissions are deferred; these local/CI archive builds are not registry reservations and do not imply npm approval/publication. After the owner explicitly resumes official staging, reconstruct from the exact SHA and use the same Node/npm versions. Run `node tools/prepare-code-only.mjs . NEW_OUTPUT SCOPE npm EXACT_SHA` with scope brajesh31 or brajesh31-dev. Before using any archive, match its name, scope, channel, version, SHA-256, SHA-1 and integrity to the corresponding inventory. Observe actual available reservation capacity and avoid duplication of immutable versions. The owner personally completes required approval/2FA through the [official npm staged publishing workflow](https://docs.npmjs.com/staged-publishing/). No automated public npm submission exists in this repository.

## Original work boundary

The exact reviewed [code-only roster](../distribution/code-only-roster.json) records all eligible source digests and five art-dependent exceptions. All original illustrated demos remain available and all original source notices are preserved; no third-party art or gallery media is included in the new registries. Do not submit a different archive of the same version. See [distribution guide](DISTRIBUTION.md) for exact install coordinates and user-supplied markup requirements.
