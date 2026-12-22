# Text Emphasis Editor

Select actual text in a draft and apply bold, italic or highlight to that selection. Overlapping marks combine in a safe text preview; remove marks from the selected range.

Labeled native textarea and named emphasis actions; exact selection range and mark status in text. Preview updates immediately; no decorative motion.

Serve `index.html` with independent script, CSS and dedicated original WebP. Planned install: `npm i @brajesh31-dev/koma-text-emphasis-editor` (not staged or published). Verify with `node verify.cjs` and local `npm pack ./text-emphasis-editor`.

`normalizeRange(text,start,end)` expands selections to grapheme boundaries (code point fallback). `applyMark(mask,text,start,end,action)` safely combines style bits or clears the chosen range, preserving exact text. `mountTextEmphasis(root)` builds text nodes/spans instead of HTML, clears marks on source edits and emits `koma-text-emphasis` counts without source text.
