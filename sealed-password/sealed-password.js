const segmenter = typeof Intl.Segmenter === 'function' ? new Intl.Segmenter(undefined,{granularity:'grapheme'}) : null;
const countCharacters = value => segmenter ? Array.from(segmenter.segment(value)).length : Array.from(value).length;

export class KomaSealedPassword extends HTMLElement {
  #input;
  #toggle;
  #abort;
  #minimum = 12;
  #visible = false;
  #attempted = false;

  connectedCallback() {
    if (this.#abort) return;
    const input = this.querySelector('input[type="password"][name]');
    const toggle = this.querySelector('button[data-seal-toggle]');
    if (!input || !toggle) return;
    const min = Number(this.getAttribute('minimum') ?? 12);
    this.#minimum = Number.isSafeInteger(min) && min >= 1 && min <= 256 ? min : 12;
    this.#input = input;
    this.#toggle = toggle;
    this.#abort = new AbortController();
    const { signal } = this.#abort;
    const rule = this.querySelector('[data-seal-rule]');
    if (rule) rule.textContent = `At least ${this.#minimum} characters`;
    toggle.disabled = false;
    if (input.id) toggle.setAttribute('aria-controls',input.id);
    toggle.addEventListener('click', () => this.setVisible(!this.#visible), {signal});
    input.addEventListener('input', () => this.#validate(), {signal});
    // A submit attempt triggers the native invalid event if the field is invalid.
    input.addEventListener('invalid', () => { this.#attempted = true;this.#validate(); }, {signal});
    input.form?.addEventListener('reset', () => queueMicrotask(() => {
      if (signal.aborted) return;
      this.#attempted = false;
      this.setVisible(false);
      this.#validate();
    }), {signal});
    this.setVisible(false);
    this.#validate();
  }

  disconnectedCallback() {
    this.setVisible(false);
    this.#abort?.abort();
    this.#abort = undefined;
  }

  get visible() { return this.#visible; }

  setVisible(visible) {
    if (!this.#input) return false;
    const input = this.#input;
    const start = input.selectionStart, end = input.selectionEnd, direction = input.selectionDirection;
    this.#visible = Boolean(visible);
    input.type = this.#visible ? 'text' : 'password';
    if (start !== null && end !== null) input.setSelectionRange(start,end,direction);
    this.toggleAttribute('data-unsealed',this.#visible);
    this.#toggle.setAttribute('aria-pressed',String(this.#visible));
    const action = this.querySelector('[data-seal-action]');
    if (action) action.textContent = this.#visible ? 'Reseal' : 'Unseal';
    return true;
  }

  validate() {
    if (!this.#input) return false;
    this.#attempted = true;
    this.#validate();
    return this.#input.validity.valid;
  }

  #validate() {
    const input = this.#input;
    const count = countCharacters(input.value);
    const short = count > 0 && count < this.#minimum;
    const invalid = short || (input.required && !count);
    input.setCustomValidity(short ? `Enter at least ${this.#minimum} characters.` : '');
    input.setAttribute('aria-invalid',String(this.#attempted && invalid));
    const output = this.querySelector('[data-seal-count]');
    if (output) output.textContent = `${count} ${count === 1 ? 'character' : 'characters'}`;
    this.toggleAttribute('data-short',this.#attempted && invalid);
  }
}

if (!customElements.get('koma-sealed-password')) customElements.define('koma-sealed-password', KomaSealedPassword);

for (const form of document.querySelectorAll('.sealed-demo .sealed-form')) {
  const field = form.querySelector('koma-sealed-password');
  const input = form.querySelector('input');
  const status = form.querySelector('.sealed-status');
  const check = form.querySelector('[data-seal-check]');
  function validate(event) {
    event.preventDefault();
    const valid = field.validate();
    status.textContent = valid ? 'Meets the length requirement.' : 'Too short. Add more characters.';
    if (!valid) input.focus();
  }
  check.disabled = false;
  check.addEventListener('click',validate);
  form.addEventListener('submit',validate);
  form.addEventListener('reset', () => {status.textContent = '';});
  input.addEventListener('input', () => {status.textContent = '';});
  input.addEventListener('keydown', event => {
    if (event.key==='Enter' && !event.isComposing) validate(event);
  });
}
