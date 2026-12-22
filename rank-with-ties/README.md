# Rank with Ties

Edit four actual scores, switch between competition and dense ranking, and choose high or low score first. Ties retain original entry order and share a rank.

Labeled score fields and method controls, real table, explicit tied rank and live summary. Rank rows fade after recalculation, disabled under reduced motion.

Serve `index.html` with independent script, CSS and dedicated original WebP. Planned install: `npm i @brajesh31-dev/koma-rank-with-ties` (not staged or published). Verify with `node verify.cjs` and local `npm pack ./rank-with-ties`.

`rankScores(values, method, order)` computes competition or dense ranking with stable input ordering within ties. `mountRankWithTies(root)` exposes copied state/destroy and `koma-rank-with-ties` events.
