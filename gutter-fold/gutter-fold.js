let serial = 0;

export class KomaGutterFold extends HTMLElement {
  #sections = [];
  #value = null;
  #listeners;

  connectedCallback() {
    if (this.#listeners) return;
    const sections = [...this.querySelectorAll(':scope > [data-fold]')].map(row => ({
      row,
      value: row.dataset.fold,
      button: row.querySelector(':scope > :is(h2,h3,h4,h5,h6) > button'),
      panel: row.querySelector(':scope > [data-fold-panel]')
    }));
    if (!sections.length || sections.some(({value,button,panel}) => !value || !button || !panel)
        || new Set(sections.map(x => x.value)).size !== sections.length) return;
    this.#sections = sections;
    this.#listeners = new AbortController();
    const {signal} = this.#listeners;
    for (const [i, {value,button,panel}] of sections.entries()) {
      const makeID = type => {
        let id;
        do { id = `koma-fold-${type}-${++serial}`; } while (this.ownerDocument.getElementById(id));
        return id;
      };
      button.id ||= makeID('label');
      panel.id ||= makeID('panel');
      button.setAttribute('aria-controls', panel.id);
      panel.setAttribute('role', 'region');
      panel.setAttribute('aria-labelledby', button.id);
      button.addEventListener('click', () => this.#apply(this.#value === value ? null : value, true), {signal});
      button.addEventListener('keydown', event => {
        const next = {ArrowDown:(i+1)%sections.length,ArrowUp:(i+sections.length-1)%sections.length,Home:0,End:sections.length-1}[event.key];
        if (next === undefined) return;
        event.preventDefault();
        sections[next].button.focus();
      }, {signal});
    }
    const initial = this.getAttribute('initial');
    this.#apply(sections.some(s => s.value === initial) ? initial : null, false);
    this.dataset.ready = '';
  }

  disconnectedCallback() {
    this.#listeners?.abort();
    this.#listeners = undefined;
  }

  get value() { return this.#value; }

  select(value) {
    if (!this.#sections.length || (value !== null && !this.#sections.some(s => s.value === value))) return false;
    this.#apply(value, false);
    return true;
  }

  #apply(value, notify) {
    const previous = this.#value;
    this.#value = value;
    for (const {row, value:key, button, panel} of this.#sections) {
      const open = key === value;
      if (!open && panel.contains(this.ownerDocument.activeElement)) button.focus();
      row.toggleAttribute('data-open', open);
      button.setAttribute('aria-expanded', String(open));
      panel.inert = !open;
    }
    if (notify && previous !== value) {
      this.dispatchEvent(new CustomEvent('koma-fold', {
        detail: {value, previous}, bubbles: true, composed: true
      }));
    }
  }
}

if (!customElements.get('koma-gutter-fold')) customElements.define('koma-gutter-fold', KomaGutterFold);
