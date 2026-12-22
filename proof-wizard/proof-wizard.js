export class KomaProofWizard extends HTMLElement {
  #index = 0;
  #listeners;
  #form;
  #steps;
  #markers;
  #back;
  #next;

  connectedCallback() {
    this.#listeners?.abort();
    this.#form = this.closest('form');
    this.#steps = Array.from(this.querySelectorAll('[data-step]'));
    this.#markers = Array.from(this.querySelectorAll('.wizard-steps li'));
    this.#back = this.querySelector('[data-back]');
    this.#next = this.querySelector('[data-next]');
    if (!this.#form || !this.#back || !this.#next || this.#steps.length !== 3) return;

    this.#listeners = new AbortController();
    const { signal } = this.#listeners;
    this.#next.addEventListener('click', () => this.#advance(), { signal });
    this.#back.addEventListener('click', () => this.#show(this.#index - 1), { signal });
    this.#form.addEventListener('submit', event => {
      event.preventDefault();
      this.#advance();
    }, { signal });
    this.addEventListener('keydown', event => {
      if (event.key === 'Enter' && !event.isComposing && event.target.matches('input')) {
        event.preventDefault();
        this.#advance();
      }
    }, { signal });
    this.addEventListener('input', event => {
      if (event.target.name === 'title') event.target.setCustomValidity('');
    }, { signal });
    this.#form.addEventListener('reset', event => queueMicrotask(() => {
      if (event.defaultPrevented) return;
      this.#form.elements.namedItem('title').setCustomValidity('');
      this.#show(0);
    }), { signal });
    this.#show(this.#index, false);
  }

  disconnectedCallback() {
    this.#listeners?.abort();
  }

  #advance() {
    if (this.#index === this.#steps.length - 1) return;
    const controls = this.#steps[this.#index].querySelectorAll('input, select');
    for (const control of controls) {
      if (control.name === 'title') {
        control.setCustomValidity(control.value && !control.value.trim() ? 'Enter an edition title.' : '');
      }
      if (!control.reportValidity()) return;
    }
    this.#show(this.#index + 1);
  }

  #show(index, focus = true) {
    this.#index = index;
    this.#steps.forEach((step, i) => { step.hidden = i !== index; });
    this.#markers.forEach((marker, i) => {
      if (i === index) marker.setAttribute('aria-current', 'step');
      else marker.removeAttribute('aria-current');
    });
    this.#back.hidden = index === 0;
    this.#next.hidden = index === this.#steps.length - 1;
    if (this.#next.hidden) {
      const values = new FormData(this.#form);
      for (const item of this.querySelectorAll('[data-review]')) {
        const name = item.dataset.review;
        const field = this.#form.elements.namedItem(name);
        item.textContent = name === 'stock' ? field.selectedOptions[0].textContent : values.get(name);
      }
    }
    if (focus) this.#steps[index].querySelector('h2').focus();
  }
}

if (!customElements.get('koma-proof-wizard')) {
  customElements.define('koma-proof-wizard', KomaProofWizard);
}
