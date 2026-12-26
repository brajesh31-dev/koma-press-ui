# Maintenance governance

Koma Press's current task is enhancement of its existing 180-control repository, not new component creation, new repositories or volume padding. Keep the complete source inventory, illustration, visual design and runtime semantics intact unless the owner explicitly scopes a genuine fix. Original-code-only release preparation is a separate reviewed process, and npm submission remains deferred.

## Review and change control

1. Identify exact current commit, changed path and actual problem. Preserve unrelated source, license and artwork.
2. Work on one genuine file per commit on the existing main integration branch. Keep changes meaningful; do not create extra branches, empty commits, filler files or artificial PRs.
3. Validate locally and inspect exact diff. Verify remote changed file and commit; preserve branch protections and reviewer boundaries. Stop on a denied or uncertain operation instead of changing transport to bypass it.
4. Record verification results accurately. A local test is not a deployed result, and a previous green run does not establish a new commit's behavior.
5. Commit documented improvement only; never weaken a test, incorrectly close an issue or mark a component verified without its actual result.

## Issue and PR policy

Current issue forms focus on actual problems and existing controls. Reproduction should name the component, commit, viewport, browser, keyboard/pointer, motion and expected/observed state. Accessibility/provenance questions should include non-sensitive evidence. Review the requested change before approval or merge; no artificial issues or PRs to satisfy activity targets. A new component proposal is out of current maintenance scope and may only be considered if owner explicitly changes direction.

## Evidence gates

- Actual source folder/manifest and gallery membership, count 180.
- Existing catalog, integrated and standalone browser tests and local archive installs, with actual errors or skipped evidence recorded.
- Hosted exact CI and public Pages verification for a deployment claim.
- Separate verified original-code archive eligibility, no artwork/media, checksums and actual publication evidence for a release claim. A gallery source archive is not a code-only release. No npm submission requested by this maintenance.

Read [testing](testing.md), [privacy](privacy.md), [CONTRIBUTING](../CONTRIBUTING.md), and [SECURITY](../SECURITY.md).
