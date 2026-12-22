/** Enhances a native, named radio group without changing its form semantics. */
export class KomaEditionSelect extends HTMLElement {
  #controller;
  #form;
  #name;

  connectedCallback() {
    if (this.#controller) return;
    const first = this.querySelector('input[type="radio"][name]');
    if (!first) return;
    this.#name = first.name;
    this.#form = first.form;
    this.#controller = new AbortController();
    const { signal } = this.#controller;
    this.addEventListener('change', ({target}) => {
      if (!this.#radios().includes(target)) return;
      this.#render();
      this.dispatchEvent(new CustomEvent('koma-edition', {
        bubbles: true, detail: { name: this.#name, value: this.value }
      }));
    }, { signal });
    this.#form?.addEventListener('reset', () => setTimeout(() => {
      if (this.isConnected && !signal.aborted) this.#render();
    }, 0), { signal });
    this.#render();
  }

  disconnectedCallback() {
    this.#controller?.abort();
    this.#controller = undefined;
    this.#form = undefined;
  }

  #radios() {
    return [...this.querySelectorAll('input[type="radio"][name]')].filter(
      radio => radio.name === this.#name && radio.form === this.#form
    );
  }

  #selected() { return this.#radios().find(radio => radio.checked && !radio.matches(':disabled')); }

  get value() { return this.#selected()?.value ?? ''; }

  select(value) {
    const radio = this.#radios().find(item => item.value === value && !item.matches(':disabled'));
    if (!radio) return false;
    radio.checked = true;
    this.#render();
    return true;
  }

  #render() {
    const output = this.querySelector('output');
    if (!output) return;
    output.textContent = this.#selected()?.closest('label')?.querySelector('.edition-name')?.textContent?.trim() || 'No edition';
  }
}

if (!customElements.get('koma-edition-select')) customElements.define('koma-edition-select', KomaEditionSelect);
