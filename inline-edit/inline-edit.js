const readView = document.querySelector('#read-view');
const form = document.querySelector('#edit-view');
const input = form.elements.namedItem('title');
const value = document.querySelector('#value');
const edit = document.querySelector('#edit');
const undo = document.querySelector('#undo');
const error = document.querySelector('#error');
const status = document.querySelector('#status');
let previous;

function showError(message) {
  error.textContent = message;
  if (message) input.setAttribute('aria-invalid', 'true');
  else input.removeAttribute('aria-invalid');
}

function closeEditor(message) {
  showError('');
  form.hidden = true;
  readView.hidden = false;
  status.textContent = message;
  edit.focus();
}

edit.addEventListener('click', () => {
  input.value = value.textContent;
  status.textContent = '';
  readView.hidden = true;
  form.hidden = false;
  input.focus();
  input.select();
});

form.addEventListener('submit', event => {
  event.preventDefault();
  const draft = input.value;
  if (!draft.trim() || [...draft].length > 80) {
    showError(draft.trim() ? 'Use 80 characters or fewer.' : 'Enter a title.');
    input.focus();
    return;
  }
  if (draft !== value.textContent) {
    previous = value.textContent;
    value.textContent = draft;
    undo.disabled = false;
  }
  closeEditor('Title saved.');
});

input.addEventListener('input', () => showError(''));
document.querySelector('#cancel').addEventListener('click', () => closeEditor('Edit canceled.'));
form.addEventListener('keydown', event => {
  if (event.key === 'Escape' && !event.isComposing) {
    event.preventDefault();
    closeEditor('Edit canceled.');
  }
});

undo.addEventListener('click', () => {
  value.textContent = previous;
  previous = undefined;
  undo.disabled = true;
  status.textContent = 'Previous title restored.';
  edit.focus();
});
