export const AMOUNT_CENTS = 12_345_678;
const decimalPlaces = 2;

export function formatReceipt(locale, currency) {
  // This is display only. Derive a decimal string from integral cents.
  const amount = `${Math.trunc(AMOUNT_CENTS/100)}.${String(AMOUNT_CENTS%100).padStart(2,'0')}`;
  return new Intl.NumberFormat(locale, {
    style:'currency', currency,
    minimumFractionDigits:decimalPlaces, maximumFractionDigits:decimalPlaces
  }).format(amount);
}

export class KomaReceiptCurrency extends HTMLElement {
  #controller;
  #form;
  #locale;
  #currency;
  #value;
  #status;
  #version=0;

  connectedCallback() {
    if (this.#controller) return;
    this.#form = this.querySelector('form');
    this.#locale = this.#form?.querySelector('select[name="locale"]');
    this.#currency = this.#form?.querySelector('select[name="currency"]');
    this.#value = this.querySelector('[data-value]');
    this.#status = this.querySelector('[data-status]');
    if (!this.#locale || !this.#currency || !this.#value || !this.#status) return;
    this.#controller = new AbortController();
    const { signal } = this.#controller;
    this.#form.addEventListener('submit', e=>e.preventDefault(), {signal});
    this.#form.addEventListener('change', ({target}) => {
      if (target !== this.#locale && target !== this.#currency) return;
      this.#render(true);
      this.dispatchEvent(new CustomEvent('koma-receipt-format',{
        bubbles:true,
        detail:{locale:this.#locale.value,currency:this.#currency.value,cents:AMOUNT_CENTS,formatted:this.formatted}
      }));
    }, {signal});
    this.#form.addEventListener('reset', () => setTimeout(() => {
      if (!signal.aborted) this.#render(false);
    },0), {signal});
    this.querySelector('[data-copy]')?.addEventListener('click',()=>this.#copy(),{signal});
    this.#render(false);
  }

  disconnectedCallback() {
    this.#controller?.abort();
    this.#controller=undefined;
    this.#version++;
  }

  get formatted() { return this.#value?.textContent ?? ''; }

  #render(animate) {
    this.#version++;
    const locale=this.#locale.value,currency=this.#currency.value;
    const display = formatReceipt(locale,currency);
    this.#status.textContent='';
    this.#value.setAttribute('lang',locale);
    this.#value.textContent=display;
    const code=this.querySelector('[data-code]');
    if(code)code.textContent=currency;
    const output=this.#value.closest('output');
    if (!output) return;
    output.classList.remove('currency-fresh');
    if (animate) {
      // Re-trigger the short print impression only after a user change.
      void output.offsetWidth;
      output.classList.add('currency-fresh');
    }
  }

  async #copy() {
    const revision=++this.#version, formatted=this.formatted;
    try {
      if (!navigator.clipboard?.writeText) throw new Error('Clipboard unavailable');
      await navigator.clipboard.writeText(formatted);
      if (revision===this.#version) this.#status.textContent='Formatted amount copied.';
    } catch {
      if (revision!==this.#version) return;
      const selected=window.getSelection();
      if(selected){
        const range=document.createRange();
        range.selectNodeContents(this.#value);
        selected.removeAllRanges();
        selected.addRange(range);
      }
      this.#status.textContent=selected?.toString()===formatted ?
        'Clipboard unavailable. Amount selected; copy it manually.' :
        'Clipboard unavailable. Select and copy the amount manually.';
    }
  }
}
if (!customElements.get('koma-receipt-currency')) customElements.define('koma-receipt-currency',KomaReceiptCurrency);
