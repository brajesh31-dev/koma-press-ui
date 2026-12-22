const segmenter = typeof Intl.Segmenter === 'function' ? Intl.Segmenter : null;
const graphemes = segmenter && new segmenter(undefined, { granularity: 'grapheme' });
const words = segmenter && new segmenter(undefined, { granularity: 'word' });
const sentences = segmenter && new segmenter(undefined, { granularity: 'sentence' });
const meaningful = /[\p{L}\p{N}\p{S}]/u;

export function countDraft(text, useIntl = true) {
  if (useIntl && graphemes) {
    return {
      characters: Array.from(graphemes.segment(text)).length,
      words: Array.from(words.segment(text)).filter(part => part.isWordLike).length,
      sentences: Array.from(sentences.segment(text)).filter(part => meaningful.test(part.segment)).length
    };
  }

  return {
    characters: Array.from(text).length,
    words: (text.match(/[\p{L}\p{N}][\p{L}\p{N}\p{M}]*(?:['’][\p{L}\p{N}][\p{L}\p{N}\p{M}]*)*/gu) ?? []).length,
    sentences: text.split(/[.!?。！？]+/u).filter(part => meaningful.test(part)).length
  };
}

export function mountCharacterCounter(root) {
  const field = root.querySelector('textarea');
  const output = root.querySelector('output');
  if (!field || !output) return;

  function render() {
    const counts = countDraft(field.value);
    output.value = Object.entries(counts).map(([label, count]) => `${count} ${count === 1 ? label.slice(0, -1) : label}`).join(' · ');
  }

  field.addEventListener('input', render);
  root.addEventListener('reset', () => requestAnimationFrame(render));
  render();
}

if (typeof document !== 'undefined') {
  document.querySelectorAll('[data-character-counter]').forEach(mountCharacterCounter);
}
