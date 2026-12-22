const day = 86_400_000;
const format = new Intl.DateTimeFormat('en-GB', {
  day: 'numeric', month: 'long', timeZone: 'UTC'
});

export class KomaCalendarTicket extends HTMLElement {
  #form;
  #start;
  #end;
  #controller;
  #draft = '';

  connectedCallback() {
    if (this.#controller) return;
    const form = this.querySelector('form');
    const start = form?.querySelector('[name="start"][type="date"]');
    const end = form?.querySelector('[name="end"][type="date"]');
    if (!form || !start || !end) return;
    this.#form = form; this.#start = start; this.#end = end;
    this.#controller = new AbortController();
    const { signal } = this.#controller;
    const edit = () => {
      if (this.#datesKey() !== this.#draft) this.#draft = '';
      this.#render();
    };
    form.addEventListener('input', edit, { signal });
    form.addEventListener('change', edit, { signal });
    form.addEventListener('reset', () => setTimeout(() => {
      if (signal.aborted) return;
      this.#draft = '';
      this.#render();
    }, 0), { signal });
    form.addEventListener('submit', event => {
      event.preventDefault();
      const range = this.#render();
      if (!range || this.#draft === this.#datesKey()) return;
      this.#draft = this.#datesKey();
      this.#render();
      this.dispatchEvent(new CustomEvent('koma-visit-draft', {
        bubbles: true, detail: range
      }));
    }, { signal });
    this.#render();
  }

  disconnectedCallback() {
    this.#controller?.abort();
    this.#controller = undefined;
  }

  #datesKey() { return this.#start.value + '/' + this.#end.value; }

  get range() {
    if (!this.#start || !this.#end) return null;
    const { valueAsNumber: a } = this.#start;
    const { valueAsNumber: b } = this.#end;
    if (!Number.isFinite(a) || !Number.isFinite(b) || b < a ||
      [this.#start, this.#end].some(input => input.validity.rangeUnderflow || input.validity.rangeOverflow)) return null;
    return { start: this.#start.value, end: this.#end.value, days: 1 + (b-a)/day };
  }

  #render() {
    const { valueAsNumber: a } = this.#start;
    const { valueAsNumber: b } = this.#end;
    const badStart = this.#start.validity.rangeUnderflow || this.#start.validity.rangeOverflow;
    const badEnd = this.#end.validity.rangeUnderflow || this.#end.validity.rangeOverflow;
    const reversed = Number.isFinite(a) && Number.isFinite(b) && b < a;
    const pending = !Number.isFinite(a) || !Number.isFinite(b);
    const error = badStart || badEnd ? 'Choose dates within the demo season.' :
      pending ? 'Enter both visit dates.' : reversed ? 'The last day must be on or after the first day.' : '';
    this.#start.setAttribute('aria-invalid', String(badStart));
    this.#end.setAttribute('aria-invalid', String(badEnd || reversed));
    this.#end.setCustomValidity(reversed ? error : '');
    const range = this.range;
    const stamped = Boolean(range && this.#draft === this.#datesKey());
    this.toggleAttribute('data-stamped', stamped);
    this.querySelector('.ticket-error').textContent = error;
    this.querySelector('.ticket-span').textContent = range ? `${range.days} ${range.days===1?'day':'days'}` : 'Date check';
    this.querySelector('.ticket-summary').textContent = range ?
      (a === b ? format.format(a) : `${format.format(a)} – ${format.format(b)}`) + ` ${new Date(b).getUTCFullYear()}` : 'No valid range yet';
    this.querySelector('[data-status]').textContent = stamped ? 'Draft set. No admission or booking.' : 'Draft not set.';
    const set = this.#form.querySelector('[type="submit"]');
    set.disabled = !range;
    set.setAttribute('aria-disabled', String(!range || stamped));
    return range;
  }
}
if (!customElements.get('koma-calendar-ticket')) customElements.define('koma-calendar-ticket', KomaCalendarTicket);
