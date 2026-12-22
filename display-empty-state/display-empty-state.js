const stateCopy = {
  'no-data': ['This shelf is empty', 'Create a draft to start collecting proofs here. Drafts last until you reload.'],
  empty: ['No proofs in this view', 'Choose all proofs to see what is on this shelf, or start a local draft.'],
  'no-match': ['No titles match', 'Clear the search to restore proofs in this view.'],
};

export class KomaDisplayEmptyState extends HTMLElement {
  #listeners;
  #records = [
    { shelf: 'active', title: 'After the last train', state: 'ready' },
    { shelf: 'active', title: 'Red paper moon', state: 'ready' },
  ];
  #draftCount = 0;
  #shelf;
  #view;
  #search;
  #results;
  #empty;
  #status;

  connectedCallback() {
    this.#listeners?.abort();
    this.#shelf = this.querySelector('[data-shelf]');
    this.#view = this.querySelector('[data-view]');
    this.#search = this.querySelector('[data-search]');
    this.#results = this.querySelector('[data-results]');
    this.#empty = this.querySelector('[data-empty]');
    this.#status = this.querySelector('[data-status]');
    if (!this.#shelf || !this.#view || !this.#search || !this.#results || !this.#empty || !this.#status) return;

    this.#listeners = new AbortController();
    const { signal } = this.#listeners;
    this.#shelf.addEventListener('change', () => this.#render(), { signal });
    this.#view.addEventListener('change', () => this.#render(), { signal });
    this.#search.addEventListener('input', () => this.#render(), { signal });
    this.querySelector('[data-clear]').addEventListener('click', () => {
      this.#search.value = '';
      this.#render();
      this.#search.focus();
    }, { signal });
    this.querySelector('[data-all]').addEventListener('click', () => {
      this.#view.value = 'all';
      this.#search.value = '';
      this.#render();
      this.#view.focus();
    }, { signal });
    this.querySelector('[data-create]').addEventListener('click', () => this.#create(), { signal });
    this.#render();
  }

  disconnectedCallback() {
    this.#listeners?.abort();
  }

  #create() {
    this.#draftCount += 1;
    const draft = { shelf: this.#shelf.value, title: 'Untitled draft ' + this.#draftCount, state: 'draft' };
    this.#records.push(draft);
    this.#view.value = 'draft';
    this.#search.value = '';
    this.#render(draft);
  }

  #render(created) {
    const shelf = this.#records.filter(record => record.shelf === this.#shelf.value);
    const view = shelf.filter(record => this.#view.value === 'all' || record.state === this.#view.value);
    const query = this.#search.value.trim().toLocaleLowerCase();
    const visible = view.filter(record => record.title.toLocaleLowerCase().includes(query));
    const state = visible.length ? 'populated' : !shelf.length ? 'no-data' : !view.length ? 'empty' : 'no-match';

    let newItem;
    const items = visible.map(record => {
      const item = document.createElement('li');
      const title = document.createElement('strong');
      const status = document.createElement('span');
      title.textContent = record.title;
      status.textContent = record.state === 'draft' ? 'Local draft' : 'Ready';
      item.append(title, status);
      if (record === created) {
        item.tabIndex = -1;
        newItem = item;
      }
      return item;
    });
    this.#results.replaceChildren(...items);
    this.#results.hidden = !items.length;
    this.#empty.hidden = !!items.length;
    this.dataset.state = state;
    const count = items.length === 1 ? '1 proof shown' : items.length + ' proofs shown';
    this.#status.textContent = created ? 'Created ' + created.title + ' locally. ' + count + '.' :
      items.length ? count + '.' : stateCopy[state][0] + '.';

    if (!items.length) {
      const [heading, description] = stateCopy[state];
      this.querySelector('[data-heading]').textContent = heading;
      this.querySelector('[data-description]').textContent = description;
      this.querySelector('[data-clear]').hidden = state !== 'no-match';
      this.querySelector('[data-all]').hidden = state !== 'empty';
      this.querySelector('[data-create]').hidden = state === 'no-match';
    }

    newItem?.focus();
  }
}

if (!customElements.get('koma-display-empty-state')) {
  customElements.define('koma-display-empty-state', KomaDisplayEmptyState);
}
