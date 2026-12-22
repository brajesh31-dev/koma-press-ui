export class KomaMarginMeter extends HTMLElement {
  #listeners;

  connectedCallback() {
    this.#listeners?.abort();
    this.#listeners = new AbortController();
    const { signal } = this.#listeners;
    const input = this.querySelector('input[type="range"][name="margin"]');
    input?.addEventListener('input', () => this.#update(), { signal });
    input?.addEventListener('change', () => this.#update(), { signal });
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
    return this.querySelector('input[type="range"][name="margin"]')?.valueAsNumber ?? null;
  }

  #update() {
    const value = this.value;
    if (!Number.isFinite(value)) return;
    this.querySelector('[data-preview]')?.style.setProperty('--writing-margin', `${value}px`);
    const output = this.querySelector('output');
    if (output) output.value = `${value} px`;
  }
}

if (!customElements.get('koma-margin-meter')) {
  customElements.define('koma-margin-meter', KomaMarginMeter);
}
