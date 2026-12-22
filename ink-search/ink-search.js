let count = 0;
const art = new URL("./railway-index.webp", import.meta.url).href;
const normalize = (value) => value.toLowerCase().normalize("NFD").replace(/\p{M}/gu, "");
const fields = ["id", "title", "type", "description", "keywords"];

export class KomaInkSearch extends HTMLElement {
  #entries = [];
  #hits = [];
  #active = -1;
  #ready = false;
  #returnTo;
  #dialog;
  #query;
  #list;
  #summary;
  #empty;
  #launch;
  #output;
  #uid;

  connectedCallback() {
    if (this.#ready) return;
    this.#ready = true;
    const id = this.#uid = `koma-index-${++count}`;
    this.innerHTML = `
      <section class="ink-search-sheet" aria-labelledby="${id}-headline">
        <header class="ink-search-mast"><span>KOMA PRESS / FIND &amp; FILTER</span><span>FILE 004</span></header>
        <div class="ink-search-spread">
          <figure class="ink-search-art"><img width="780" height="1170" alt="" decoding="async"><figcaption>PLATE A <span>THE RAILWAY ARCHIVE</span></figcaption></figure>
          <div class="ink-search-copy">
            <p class="ink-search-eyebrow"><span>04</span> The card catalogue</p>
            <h1 id="${id}-headline">Ink<br><i>Search.</i></h1>
            <p>Pull a card from the railway archive. Search chapter names, characters, places or the small things left between pages.</p>
            <button class="ink-search-launch" type="button" data-open aria-haspopup="dialog" aria-keyshortcuts="Control+K Meta+K"><span aria-hidden="true">⌕</span> Find a card <kbd aria-hidden="true">Ctrl K</kbd></button>
            <div class="ink-search-output" role="status" aria-live="polite"><small>SELECTED RECORD</small><strong>No card pulled yet.</strong></div>
          </div>
        </div>
      </section>
      <dialog class="ink-search-dialog" aria-labelledby="${id}-label">
        <div class="ink-search-slip">
          <div class="ink-search-dialogtop"><span>DRAWER / 004</span><button type="button" class="ink-search-close" data-close aria-label="Close search">×</button></div>
          <h2 id="${id}-label">Find a card</h2>
          <label class="ink-search-field" for="${id}-query">Search the archive</label>
          <input id="${id}-query" type="search" placeholder="Try “rain” or “café”…" autocomplete="off" spellcheck="false" autofocus role="combobox" aria-autocomplete="list" aria-controls="${id}-results" aria-expanded="false">
          <p class="ink-search-summary" role="status" aria-live="polite"></p>
          <ul id="${id}-results" role="listbox" aria-label="Matching cards"></ul>
          <p class="ink-search-empty" hidden>No matching cards. Try a different word.</p>
          <div class="ink-search-help"><span>↑ ↓ Navigate</span><span>↵ Pull card</span><span>Esc Close</span></div>
        </div>
      </dialog>`;
    this.querySelector("img").src = art;
    this.#dialog = this.querySelector("dialog");
    this.#query = this.querySelector("input");
    this.#list = this.querySelector("[role=listbox]");
    this.#summary = this.querySelector(".ink-search-summary");
    this.#empty = this.querySelector(".ink-search-empty");
    this.#launch = this.querySelector("[data-open]");
    this.#output = this.querySelector(".ink-search-output strong");
    this.#launch.addEventListener("click", () => this.open());
    this.querySelector("[data-close]").addEventListener("click", () => this.close());
    this.#dialog.addEventListener("click", (event) => {
      if (event.target === this.#dialog) this.close();
    });
    this.#dialog.addEventListener("close", () => {
      const next = this.#returnTo;
      this.#returnTo = null;
      if (!this.#dialog.open) (next?.isConnected ? next : this.#launch)?.focus();
    });
    this.#query.addEventListener("input", () => this.#render());
    this.#query.addEventListener("keydown", (event) => this.#onInputKey(event));
    this.#list.addEventListener("pointerdown", (event) => {
      if (event.pointerType === "mouse" && event.target.closest("[role=option]")) event.preventDefault();
    });
    this.#list.addEventListener("click", (event) => {
      const hit = event.target.closest("[data-index]");
      if (hit && this.#list.contains(hit)) this.#select(Number(hit.dataset.index));
    });
    this.addEventListener("keydown", (event) => {
      if ((event.ctrlKey || event.metaKey) && !event.altKey && event.key.toLowerCase() === "k") {
        event.preventDefault();
        this.open();
      }
    });
  }

  get entries() { return this.#entries.map(({search, ...entry}) => ({...entry})); }
  set entries(values) {
    if (!Array.isArray(values)) throw new TypeError("entries must be an array");
    const seen = new Set();
    this.#entries = values.map((source) => {
      if (!source || typeof source !== "object") throw new TypeError("each entry must be an object");
      const entry = Object.fromEntries(fields.map((field) => [field, String(source[field] ?? "")]));
      if (!entry.id.trim() || !entry.title.trim() || seen.has(entry.id)) throw new TypeError("entries need unique ids and nonempty titles");
      seen.add(entry.id);
      return {...entry, search: normalize(fields.map((key) => entry[key]).join(" "))};
    });
    if (this.#dialog?.open) this.#render();
  }

  open() {
    if (!this.isConnected || !this.#dialog || this.#dialog.open) return false;
    const focused = this.ownerDocument.activeElement;
    this.#returnTo = this.contains(focused) ? focused : this.#launch;
    this.#query.value = "";
    this.#render();
    this.#dialog.showModal();
    this.#query.focus();
    return true;
  }

  close() {
    if (!this.#dialog?.open) return false;
    this.#dialog.close();
    return true;
  }

  #render() {
    const words = normalize(this.#query.value.trim()).split(/\s+/).filter(Boolean);
    this.#hits = this.#entries.filter((entry) => words.every((word) => entry.search.includes(word)));
    const options = this.#hits.map((entry, index) => {
      const option = document.createElement("li");
      option.id = `${this.#uid}-hit-${index}`;
      option.dataset.index = String(index);
      option.setAttribute("role", "option");
      const number = document.createElement("span");
      number.className = "ink-search-number";
      number.textContent = String(index + 1).padStart(2, "0");
      number.setAttribute("aria-hidden", "true");
      const text = document.createElement("div");
      const title = document.createElement("strong");
      title.textContent = entry.title;
      const detail = document.createElement("span");
      detail.textContent = entry.description || entry.type;
      text.append(title, detail);
      const type = document.createElement("small");
      type.textContent = entry.type;
      option.append(number, text, type);
      return option;
    });
    this.#list.replaceChildren(...options);
    this.#list.scrollTop = 0;
    const n = this.#hits.length;
    this.#summary.textContent = `${n} ${n === 1 ? "card" : "cards"} found`;
    this.#list.hidden = !n;
    this.#empty.hidden = !!n;
    this.#query.setAttribute("aria-expanded", String(!!n));
    this.#setActive(n ? 0 : -1);
  }

  #setActive(index, scroll = false) {
    this.#active = index;
    const options = Array.from(this.#list.children);
    options.forEach((option, i) => option.setAttribute("aria-selected", String(i === index)));
    if (index < 0) this.#query.removeAttribute("aria-activedescendant");
    else {
      this.#query.setAttribute("aria-activedescendant", options[index].id);
      if (scroll) options[index].scrollIntoView({block:"nearest"});
    }
  }

  #onInputKey(event) {
    if (event.isComposing) return;
    if (event.key === "Escape") {
      event.preventDefault();
      this.close();
      return;
    }
    const n = this.#hits.length;
    if ((event.key === "ArrowDown" || event.key === "ArrowUp") && n) {
      event.preventDefault();
      this.#setActive((this.#active + (event.key === "ArrowDown" ? 1 : -1) + n) % n, true);
    } else if (event.key === "Enter" && this.#active >= 0) {
      event.preventDefault();
      this.#select(this.#active);
    }
  }

  #select(index) {
    if (!this.#dialog?.open || !this.#hits[index]) return;
    const {search, ...entry} = this.#hits[index];
    this.#output.textContent = entry.title + (entry.type ? " · " + entry.type : "");
    this.close();
    this.dispatchEvent(new CustomEvent("koma-search-select", {bubbles:true, detail:entry}));
  }
}
if (!customElements.get("koma-ink-search")) customElements.define("koma-ink-search", KomaInkSearch);
