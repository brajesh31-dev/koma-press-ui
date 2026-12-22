export class KomaInkCompare extends HTMLElement {
  #range;
  #start = 50;
  #controller;

  connectedCallback() {
    if (this.#controller) return;
    const range = this.querySelector('input[type="range"]');
    if (!range) return;
    this.#range = range;
    this.#start = range.valueAsNumber;
    this.#controller = new AbortController();
    const { signal } = this.#controller;
    range.addEventListener('input', () => this.#draw(), { signal });
    range.addEventListener('change', () => {
      this.#draw();
      this.#notify();
    }, { signal });
    this.querySelector('[data-compare-reset]')?.addEventListener('click', () => {
      if (this.value === 50) return;
      this.value = 50;
      this.#notify();
    }, { signal });
    this.#draw();
  }

  disconnectedCallback() {
    this.#controller?.abort();
    this.#controller = undefined;
  }

  get value() { return this.#range?.valueAsNumber ?? this.#start; }

  set value(number) {
    if (!this.#range || !Number.isFinite(number)) return;
    this.#range.valueAsNumber = Math.min(100, Math.max(0, number));
    this.#draw();
  }

  #draw() {
    const tone = this.value, line = 100 - tone;
    this.style.setProperty('--ink-split', tone + '%');
    this.#range.setAttribute('aria-valuetext', `${tone} percent screentone, ${line} percent line art`);
    const result = this.querySelector('output b');
    if (result) result.textContent = tone + '%';
  }

  #notify() {
    this.dispatchEvent(new CustomEvent('koma-compare', {
      bubbles: true,
      detail: { tone: this.value, line: 100 - this.value }
    }));
  }
}
if (!customElements.get('koma-ink-compare')) customElements.define('koma-ink-compare', KomaInkCompare);
