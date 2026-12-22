const form = document.querySelector('#column-settings');
const cells = document.querySelectorAll('[data-column]');

function applyVisibility() {
  for (const cell of cells) {
    cell.hidden = !form.elements.namedItem(cell.dataset.column).checked;
  }
}

form.addEventListener('change', applyVisibility);
form.addEventListener('reset', event => {
  event.preventDefault();
  for (const input of form.querySelectorAll('input[type="checkbox"]')) {
    input.checked = input.defaultChecked;
  }
  applyVisibility();
});
applyVisibility();
