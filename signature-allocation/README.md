# Signature Allocation

Move whole paper signatures from one of three piles to another without altering the total of 120. Native selectors and amount control reject same-pile, zero, decimal, negative and over-stock transfers. Undo restores the exact previous allocation; Reset restores 50/40/30. A real FormData payload reflects current allocation and never sends data.

`transferAllocation(current,from,to,amount)` returns an independent valid object or null. `mountSignatureAllocation(root)` exposes state/destroy and emits `koma-signature-allocation` on valid transfer, undo and reset. Visual stock bars track counts and support reduced motion.

Serve `index.html` with the separate stylesheet, module and original WebP. Planned install: `npm i @brajesh31-dev/koma-signature-allocation` (not staged or published). Local verification: `npm pack ./signature-allocation`; `node verify.cjs` with Playwright/Chromium.
