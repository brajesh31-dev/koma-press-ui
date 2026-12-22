export class KomaInlineValidationSummary extends HTMLElement {
  #listeners;
  #form;
  #summary;
  #list;
  #status;
  #fields;
  #checked = false;

  connectedCallback() {
    this.#listeners?.abort();
    this.#form = this.querySelector('form');
    this.#summary = this.querySelector('[data-summary]');
    this.#list = this.#summary?.querySelector('ul');
    this.#status = this.querySelector('[data-status]');
    this.#fields = Array.from(this.querySelectorAll('input[data-error]'));
    if (!this.#form || !this.#list || !this.#status) return;

    this.#listeners = new AbortController();
    const { signal } = this.#listeners;
    this.#form.addEventListener('submit', event => {
      event.preventDefault();
      this.#checked = true;
      this.#render(true);
    }, { signal });
    this.#form.addEventListener('input', () => {
      if (this.#checked) this.#render(false);
    }, { signal });
    this.#form.addEventListener('reset', () => {
      setTimeout(() => {
        if (signal.aborted) return;
        this.#checked = false;
        this.#render(false);
      }, 0);
    }, { signal });
    this.#list.addEventListener('click', event => {
      const link = event.target.closest('a');
      const field = this.#fields.find(input => input.id === link?.dataset.field);
      if (!field) return;
      event.preventDefault();
      field.focus();
    }, { signal });
    this.#form.querySelector('button[type="submit"]').disabled = false;
    this.#render(false);
  }

  disconnectedCallback() {
    this.#listeners?.abort();
  }

  #message(field) {
    if (field.name === 'title' && !field.value.trim()) return 'Enter an edition title.';
    if (field.validity.valueMissing) return 'Enter a contact email.';
    if (field.validity.typeMismatch) return 'Enter a valid email address, such as editor@example.com.';
    if (!field.validity.valid) return field.validationMessage;
    return '';
  }

  #render(focusSummary) {
    const items = [];
    for (const field of this.#fields) {
      const error = this.querySelector('#' + CSS.escape(field.dataset.error));
      const message = this.#checked ? this.#message(field) : '';
      if (error) {
        error.textContent = message;
        error.hidden = !message;
      }
      const descriptions = new Set((field.getAttribute('aria-describedby') || '').split(/\s+/).filter(Boolean));
      if (message) {
        field.setAttribute('aria-invalid', 'true');
        if (error) descriptions.add(error.id);
        const item = document.createElement('li');
        const link = document.createElement('a');
        link.href = '#' + encodeURIComponent(field.id);
        link.dataset.field = field.id;
        link.textContent = message;
        item.append(link);
        items.push(item);
      } else {
        field.removeAttribute('aria-invalid');
        if (error) descriptions.delete(error.id);
      }
      if (descriptions.size) field.setAttribute('aria-describedby', Array.from(descriptions).join(' '));
      else field.removeAttribute('aria-describedby');
    }

    this.#list.replaceChildren(...items);
    this.#summary.hidden = !items.length;
    this.#status.textContent = this.#checked && !items.length ? 'Intake is valid. Nothing was sent.' : '';
    if (focusSummary && items.length) this.#summary.focus();
  }
}

if (!customElements.get('koma-inline-validation-summary')) {
  customElements.define('koma-inline-validation-summary', KomaInlineValidationSummary);
}
