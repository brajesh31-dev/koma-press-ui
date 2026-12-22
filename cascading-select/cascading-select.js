export class KomaCascadingSelect extends HTMLElement {
  #listeners;
  #imprint;
  #series;
  #status;
  #catalogue;
  #activeImprint;

  connectedCallback() {
    this.#listeners?.abort();
    this.#imprint = this.querySelector('[data-imprint]');
    this.#series = this.querySelector('[data-series]');
    this.#status = this.querySelector('[data-status]');
    this.#catalogue = this.querySelector('[data-series-options]')?.content;
    if (!this.#imprint || !this.#series || !this.#status || !this.#catalogue) return;

    this.#listeners = new AbortController();
    const { signal } = this.#listeners;
    this.#imprint.addEventListener('change', () => this.#sync(), { signal });
    this.#series.addEventListener('change', () => this.#announce(), { signal });
    this.closest('form')?.addEventListener('reset', event => {
      setTimeout(() => {
        if (!signal.aborted && !event.defaultPrevented) this.#sync();
      }, 0);
    }, { signal });
    this.#activeImprint = undefined;
    this.#sync();
  }

  disconnectedCallback() {
    this.#listeners?.abort();
  }

  #sync() {
    const imprint = this.#imprint.value;
    if (imprint !== this.#activeImprint) {
      const options = Array.from(this.#catalogue.querySelectorAll('option'))
        .filter(option => option.dataset.imprint === imprint)
        .map(option => new Option(option.textContent, option.value));
      this.#series.replaceChildren(new Option('Choose a series', ''), ...options);
      this.#series.disabled = !options.length;
      this.#activeImprint = imprint;
    }
    this.#announce();
  }

  #announce() {
    const series = this.#series.selectedOptions[0];
    this.toggleAttribute('data-has-series', Boolean(!this.#series.disabled && series?.value));
    if (this.#series.disabled) {
      this.#status.textContent = this.#imprint.value ? 'No series for this imprint.' : 'Choose an imprint to see its series.';
    } else if (series?.value) {
      this.#status.textContent = 'Selected: ' + series.textContent + '.';
    } else {
      const count = this.#series.options.length - 1;
      this.#status.textContent = count === 1 ? '1 series available.' : count + ' series available.';
    }
  }
}

if (!customElements.get('koma-cascading-select')) {
  customElements.define('koma-cascading-select', KomaCascadingSelect);
}
