export function mountViewportProof(form) {
  const slider = form.elements.width;
  const frame = form.querySelector('.proof-page');
  const size = form.querySelector('output');
  const presets = form.querySelectorAll('[data-width]');

  function render(width) {
    slider.value = width;
    frame.style.setProperty('--proof-width', `${slider.value}px`);
    const applied = frame.getBoundingClientRect().width;
    size.value = `${applied} px`;
    presets.forEach(button => {
      button.setAttribute('aria-pressed', String(Number(button.dataset.width) === applied));
    });
  }

  presets.forEach(button => button.addEventListener('click', () => render(button.dataset.width)));
  slider.addEventListener('input', () => render(slider.value));
  form.addEventListener('reset', () => render(slider.defaultValue));
  render(slider.value);
}

if (typeof document !== 'undefined') {
  document.querySelectorAll('[data-viewport-proof]').forEach(mountViewportProof);
}
