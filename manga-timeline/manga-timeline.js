export class KomaMangaTimeline extends HTMLElement {
  #rows = [];
  #filter;
  #current;
  #controller;

  connectedCallback() {
    if (this.#controller) return;
    const track = this.querySelector('ol');
    const filter = this.querySelector('select');
    if (!track || !filter) return;
    this.#filter = filter;
    const details = new Map([...this.querySelectorAll('article[id]')].map(article => ['#'+article.id, article]));
    this.#rows = [...track.children].map(row => {
      const time = row.querySelector('time[datetime]');
      const link = row.querySelector('a[href]');
      return { row, date: time?.dateTime, link, detail: details.get(link?.getAttribute('href')) };
    }).filter(entry => entry.date && entry.link && entry.detail)
      .sort((a,b) => a.date.localeCompare(b.date));
    track.append(...this.#rows.map(entry=>entry.row));
    this.#controller = new AbortController();
    const { signal } = this.#controller;

    this.#filter.addEventListener('change', () => {
      const shown = this.#visible();
      const next = shown.includes(this.#current) ? this.#current : shown[0];
      if (this.#current && !shown.includes(this.#current) && location.hash === this.#current.link.getAttribute('href')) {
        history.replaceState(history.state, '', location.pathname+location.search);
      }
      this.#render(next);
      this.#emit();
    }, { signal });
    for (const item of this.#rows) item.link.addEventListener('click', event => {
      if (event.metaKey || event.ctrlKey || event.altKey || event.shiftKey || event.button !== 0) return;
      this.#render(item);
      this.#emit();
    }, { signal });
    addEventListener('hashchange', () => this.#followHash(), { signal });
    this.#followHash();
  }

  disconnectedCallback() {
    this.#controller?.abort();
    this.#controller = undefined;
  }

  #visible() {
    const month = this.#filter.value;
    return month === 'all' ? this.#rows : this.#rows.filter(entry => entry.date.startsWith(month+'-'));
  }

  #followHash() {
    const target = this.#rows.find(item => item.link.getAttribute('href') === location.hash);
    if (target && !this.#visible().includes(target)) this.#filter.value = 'all';
    this.#render(target || this.#visible()[0]);
  }

  #render(next) {
    const shown = this.#visible();
    this.#current = shown.includes(next) ? next : shown[0];
    for (const item of this.#rows) {
      item.row.hidden = !shown.includes(item);
      item.detail.hidden = item !== this.#current;
      if (item === this.#current) item.link.setAttribute('aria-current','location');
      else item.link.removeAttribute('aria-current');
    }
    this.toggleAttribute('data-has-detail', Boolean(this.#current));
    this.querySelector('[data-empty]').hidden = shown.length !== 0;
    this.querySelector('[data-count]').textContent = shown.length + (shown.length===1?' milestone':' milestones');
  }

  get selected() {
    return this.#current ? { id:this.#current.detail.id, date:this.#current.date } : null;
  }

  #emit() {
    this.dispatchEvent(new CustomEvent('koma-timeline', {
      bubbles:true, detail:{ period:this.#filter.value, selected:this.selected }
    }));
  }
}
if (!customElements.get('koma-manga-timeline')) customElements.define('koma-manga-timeline', KomaMangaTimeline);
