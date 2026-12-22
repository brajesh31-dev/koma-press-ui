export class KomaEditableChipList extends HTMLElement {
  #listeners;
  #list;
  #template;
  #undo;
  #empty;
  #status;
  #editor;
  #history = [];
  get labels() {
    return Array.from(this.#list?.children ?? [], chip => this.#formField(chip).value);
  }

  connectedCallback() {
    this.#listeners?.abort();
    this.#list = this.querySelector('[data-chips]');
    this.#template = this.querySelector('[data-editor]');
    this.#undo = this.querySelector('[data-undo]');
    this.#empty = this.querySelector('[data-empty]');
    this.#status = this.querySelector('[data-status]');
    if (!this.#list || !this.#template || !this.#undo || !this.#empty || !this.#status) return;

    this.#listeners = new AbortController();
    const { signal } = this.#listeners;
    this.#list.addEventListener('click', event => this.#action(event), { signal });
    this.#list.addEventListener('keydown', event => {
      if (event.target !== this.#editor?.input || event.isComposing) return;
      if (event.key === 'Enter') {
        event.preventDefault();
        this.#save();
      } else if (event.key === 'Escape') {
        event.preventDefault();
        this.#closeEdit()?.querySelector('[data-edit]').focus();
      }
    }, { signal });
    this.#list.addEventListener('input', event => {
      if (event.target === this.#editor?.input) this.#validation('');
    }, { signal });
    this.#undo.addEventListener('click', () => this.#restore(), { signal });
    this.#sync();
  }

  disconnectedCallback() {
    this.#listeners?.abort();
    this.#closeEdit();
  }

  #action(event) {
    const button = event.target.closest('button');
    const chip = button?.closest('[data-chip-id]');
    if (!chip) return;
    if (button.matches('[data-edit]')) this.#openEdit(chip);
    if (button.matches('[data-save]')) this.#save();
    if (button.matches('[data-cancel]')) this.#closeEdit()?.querySelector('[data-edit]').focus();
    if (button.matches('[data-remove]')) this.#remove(chip);
  }

  #openEdit(chip) {
    this.#closeEdit();
    const editor = this.#template.content.firstElementChild.cloneNode(true);
    const input = editor.querySelector('input');
    input.value = this.#formField(chip).value;
    for (const element of chip.querySelectorAll('[data-label], [data-edit], [data-remove]')) element.hidden = true;
    chip.append(editor);
    this.#editor = { chip, input, editor };
    input.focus();
    input.select();
  }

  #closeEdit() {
    if (!this.#editor) return null;
    const { chip, editor } = this.#editor;
    editor.remove();
    for (const element of chip.querySelectorAll('[data-label], [data-edit], [data-remove]')) element.hidden = false;
    this.#editor = null;
    return chip;
  }

  #formField(chip) {
    return chip.querySelector('input[type="hidden"]');
  }

  #setLabel(chip, label) {
    this.#formField(chip).value = label;
    chip.querySelector('[data-label]').textContent = label;
    chip.querySelector('[data-edit]').setAttribute('aria-label', 'Edit ' + label);
    chip.querySelector('[data-remove]').setAttribute('aria-label', 'Remove ' + label);
  }

  #validation(message) {
    if (!this.#editor) return;
    const { editor, input } = this.#editor;
    input.setCustomValidity(message);
    input.setAttribute('aria-invalid', String(!!message));
    const error = editor.querySelector('[data-edit-error]');
    error.hidden = !message;
    error.textContent = message;
  }

  #save() {
    if (!this.#editor) return;
    const { chip, input } = this.#editor;
    const value = input.value.trim();
    const previous = this.#formField(chip).value;
    const duplicate = Array.from(this.#list.children).some(other =>
      other !== chip && this.#formField(other).value.normalize('NFC').toLowerCase() === value.normalize('NFC').toLowerCase()
    );
    let error = '';
    if (!value) error = 'Enter a label name.';
    else if ([...value].length > 40) error = 'Use 40 characters or fewer.';
    else if (duplicate) error = 'This label already exists.';
    this.#validation(error);
    if (!input.reportValidity()) {input.focus();return;}

    this.#closeEdit();
    if (value !== previous) {
      this.#history.push({ chip, previous });
      this.#setLabel(chip, value);
      this.#sync('Renamed ' + previous + ' to ' + value + '.');
      this.#emit('rename', chip);
    }
    chip.querySelector('[data-edit]').focus();
  }

  #remove(chip) {
    this.#closeEdit();
    const next = chip.nextElementSibling;
    const neighbor = next || chip.previousElementSibling;
    this.#history.push({ chip, next });
    chip.remove();
    this.#sync('Removed ' + this.#formField(chip).value + '.');
    this.#emit('remove',chip);
    (neighbor?.querySelector('[data-edit]') || this.#undo).focus();
  }

  #restore() {
    const step = this.#history.pop();
    if (!step) return;
    this.#closeEdit();
    const { chip, next, previous } = step;
    if (previous === undefined) this.#list.insertBefore(chip, next);
    else this.#setLabel(chip, previous);
    this.#sync('Restored ' + this.#formField(chip).value + '.');
    this.#emit('undo',chip);
    chip.querySelector('[data-edit]').focus();
  }

  #emit(action,chip) {
    this.dispatchEvent(new CustomEvent('koma-chips-change',{
      bubbles:true,detail:{action,id:chip.dataset.chipId,labels:this.labels}
    }));
  }

  #sync(message = '') {
    this.#undo.disabled = !this.#history.length;
    this.#empty.hidden = !!this.#list.children.length;
    this.#status.textContent = message;
  }
}

if (!customElements.get('koma-editable-chip-list')) {
  customElements.define('koma-editable-chip-list', KomaEditableChipList);
}
