export class KomaSpeechBubbleAlignment extends HTMLElement {
  #listeners;

  connectedCallback() {
    this.#listeners?.abort();
    this.#listeners = new AbortController();
    const { signal } = this.#listeners;
    this.addEventListener('change', event => {
      if (event.target.matches('input[type="radio"][name="alignment"]')) this.#update();
    }, { signal });
    this.closest('form')?.addEventListener('reset', () => {
      // The browser applies the reset after dispatching this event.
      setTimeout(() => {
        if (!signal.aborted) this.#update();
      }, 0);
    }, { signal });
    this.#update();
  }

  disconnectedCallback() {
    this.#listeners?.abort();
  }

  get value() {
    return this.querySelector('input[type="radio"][name="alignment"]:checked')?.value ?? '';
  }

  #update() {
    const preview = this.querySelector('[data-preview]');
    if (preview) preview.dataset.alignment = this.value;
  }
}

if (!customElements.get('koma-speech-bubble-alignment')) {
  customElements.define('koma-speech-bubble-alignment', KomaSpeechBubbleAlignment);
}
