# Consent Summary

Demonstration consent UI only: does not create accounts, subscribe, submit or transmit consent. Required demo conditions and two optional choices initially unchecked. Review displays exact current boolean choices. Confirm locally becomes available only with required choice selected and an unchanged reviewed snapshot. Changing any choice invalidates review/confirmation. Reset clears all. `consentSnapshot(data)` reads named checkbox FormData; `sameConsent(a,b)` compares only the named choices; `mountConsentSummary(root)` exposes state/destroy and emits `koma-consent-summary`. No storage or network.

Serve `index.html` with independent module, stylesheet and original WebP. Planned install: `npm i @brajesh31-dev/koma-consent-summary` (not staged or published). Verify with `node verify.cjs` and local `npm pack ./consent-summary`.
