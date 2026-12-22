/** A bookmark toggle. State is local and opt-in persistence is best effort. */
export class KomaPaperBookmark extends HTMLElement {
  static observedAttributes = ['saved', 'item-label', 'disabled'];
  #button;
  #verb;
  #persistent = false;

  get saved() { return this.hasAttribute('saved'); }
  set saved(value) { this.toggleAttribute('saved', Boolean(value)); }
  get persistent() { return this.#persistent; }

  connectedCallback() {
    if (!this.#button) {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'kb-toggle';
      const glyph = document.createElement('span');
      glyph.className = 'kb-glyph';
      glyph.setAttribute('aria-hidden', 'true');
      const verb = document.createElement('span');
      button.append(glyph, verb);
      this.append(button);
      this.#button = button;
      this.#verb = verb;
      button.addEventListener('click', () => this.#activate());
      this.#read();
    }
    this.#paint();
  }

  attributeChangedCallback() { this.#paint(); }

  #read() {
    const key = this.getAttribute('storage-key');
    if (!key) return;
    try {
      const value = window.localStorage.getItem(key);
      if (value === 'true' || value === 'false') this.saved = value === 'true';
      // Confirm the storage area can be written without leaking any other keys.
      window.localStorage.setItem(key, String(this.saved));
      this.#persistent = true;
    } catch { this.#persistent = false; }
  }

  #paint() {
    if (!this.#button) return;
    const subject = this.getAttribute('item-label')?.trim();
    this.#button.setAttribute('aria-label', subject ? `Bookmark ${subject}` : 'Bookmark');
    this.#button.setAttribute('aria-pressed', String(this.saved));
    this.#button.disabled = this.hasAttribute('disabled');
    this.#verb.textContent = 'Bookmark';
  }

  #activate() {
    if (this.hasAttribute('disabled')) return;
    this.saved = !this.saved;
    const key = this.getAttribute('storage-key');
    this.#persistent = false;
    if (key) {
      try {
        window.localStorage.setItem(key, String(this.saved));
        this.#persistent = true;
      } catch { /* The in-memory bookmark remains usable. */ }
    }
    this.dispatchEvent(new CustomEvent('koma-bookmark', {
      bubbles: true,
      composed: true,
      detail: { id: this.getAttribute('item-id') ?? '', saved: this.saved, persistent: this.persistent }
    }));
  }
}
if (!customElements.get('koma-paper-bookmark')) {
  customElements.define('koma-paper-bookmark', KomaPaperBookmark);
}
