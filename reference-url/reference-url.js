const form = document.querySelector('form');
const input = form.elements.namedItem('reference');
const preview = document.querySelector('#preview');
const host = document.querySelector('#host');
const address = document.querySelector('#address');
const error = document.querySelector('#error');
const status = document.querySelector('#status');

function showError(message) {
  error.textContent = message;
  if (message) input.setAttribute('aria-invalid', 'true');
  else input.removeAttribute('aria-invalid');
}

form.addEventListener('submit', event => {
  event.preventDefault();
  const value = input.value;
  let url;
  try {
    url = new URL(value);
  } catch {
    // Malformed URLs share the field's validation message.
  }
  if (!input.validity.valid || !url || !/^https?:\/\/[^/\\]/i.test(value) ||
      !['https:', 'http:'].includes(url.protocol) || !url.hostname || /[\s\\]/u.test(value)) {
    showError(value ? 'Enter a valid HTTP or HTTPS address.' : 'Enter a reference URL.');
    status.textContent = '';
    input.focus();
    return;
  }

  showError('');
  host.textContent = url.host;
  address.textContent = value;
  preview.hidden = false;
  status.textContent = 'Reference saved for this page.';
});

input.addEventListener('input', () => {
  showError('');
  status.textContent = '';
});
document.querySelector('#clear').addEventListener('click', () => {
  form.reset();
  showError('');
  preview.hidden = true;
  host.textContent = '';
  address.textContent = '';
  status.textContent = 'Reference cleared.';
  input.focus();
});
