# Manga Character Counter

Serve this package directory over HTTP and open `index.html`. Write or paste into the draft field to see live character, word, and sentence counts. Clear draft restores the empty editor and zero counts.

`countDraft(text)` uses `Intl.Segmenter` for graphemes, word-like units, and sentences containing meaningful content. Character counts include whitespace. The fallback counts Unicode code points and approximates word boundaries with letter and number runs and sentence boundaries with terminal punctuation. Results can differ for combining characters, abbreviations, and languages that require dictionary-based word segmentation.

The demo mounts automatically from `[data-character-counter]`. The module also exports `mountCharacterCounter(form)` for manual mounting. Run `npm test` for Chromium checks at 930/390/320 px, including segmentation, fallback, editable text, keyboard/touch, and reset. Set `CHROMIUM_DIR` or `PLAYWRIGHT_MODULE` for an alternate local setup; `node verify.cjs --pack` also verifies an offline install. The demo never sends or stores textarea content.
