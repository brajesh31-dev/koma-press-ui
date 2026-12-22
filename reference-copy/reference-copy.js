const mounted = new WeakSet();

export function mountReferenceCopy(root) {
  if (!root?.querySelector || mounted.has(root)) return;
  const field = root.querySelector('[data-copy-value][readonly], input[readonly], textarea[readonly]');
  const button = root.querySelector('[data-copy-button], button');
  const status = root.querySelector('[role="status"]');
  if (!field || !button || !status) return;

  mounted.add(root);
  button.hidden = false;
  let pending = false;

  button.addEventListener('click', async () => {
    if (pending) return;
    pending = true;
    status.textContent = '';
    delete status.dataset.copyState;
    try {
      await navigator.clipboard.writeText(field.value);
      status.textContent = 'Reference copied.';
      status.dataset.copyState = 'copied';
    } catch {
      field.focus();
      field.select();
      const selected = field.selectionStart === 0 && field.selectionEnd === field.value.length;
      status.textContent = selected ? 'Clipboard unavailable. Copy the selected reference manually.' : 'Clipboard unavailable. Select the reference and copy it manually.';
      status.dataset.copyState = 'manual';
    } finally {
      pending = false;
    }
  });
}

if (typeof document !== 'undefined') {
  document.querySelectorAll('[data-reference-copy]').forEach(mountReferenceCopy);
}
