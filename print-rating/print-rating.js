export class KomaPrintRating extends HTMLElement {
  #listeners;

  connectedCallback() {
    this.#listeners?.abort();
    this.#listeners = new AbortController();
    const { signal } = this.#listeners;
    this.addEventListener('change', () => this.#render(), { signal });
    this.closest('form')?.addEventListener('reset', () => {
      queueMicrotask(() => this.#render());
    }, { signal });
    this.#render();
  }

  disconnectedCallback() {
    this.#listeners?.abort();
  }

  get value() {
    return this.querySelector('input[type="radio"]:checked')?.value ?? '';
  }

  #render() {
    const output = this.querySelector('output');
    if (output) {
      output.value = this.value ? `Rated ${this.value} of 5` : 'No rating selected';
    }
  }
}

if (!customElements.get('koma-print-rating')) {
  customElements.define('koma-print-rating', KomaPrintRating);
}
