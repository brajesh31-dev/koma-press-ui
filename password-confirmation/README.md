# Password Confirmation

Demonstration only: do not enter real passwords. Two native masked inputs compare exact strings, with first entry length 8–64 UTF-16 code units. The result exposes only booleans for length/match/valid; the named FormData contains only confirmationValid. No actual password values in events, state, storage, logs or network; form submit prevented, Clear resets both and pagehide clears values. `validateConfirmation(first,second)` returns three booleans; `mountPasswordConfirmation(root)` exposes state/destroy and emits `koma-password-confirmation` with boolean-only detail. This is not an authentication or password-strength system.

Serve `index.html` with independent module, stylesheet and original WebP. Planned install: `npm i @brajesh31-dev/koma-password-confirmation` (not staged or published). Verify with `node verify.cjs` and local `npm pack ./password-confirmation`.
