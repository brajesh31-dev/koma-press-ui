const title = document.querySelector('#title').textContent;
const notes = Array.from(document.querySelectorAll('article li'), item => item.textContent);
const split = document.querySelector('#export');
const primary = document.querySelector('#download');
const trigger = document.querySelector('#formats');
const menu = document.querySelector('#menu');
const json = document.querySelector('#json');
const status = document.querySelector('#status');

function setMenu(open, restoreFocus = false) {
  menu.hidden = !open;
  trigger.setAttribute('aria-expanded', String(open));
  if (open) json.focus();
  else if (restoreFocus) trigger.focus();
}

function download(content, type, extension) {
  const filename = `lantern-errand-notes.${extension}`;
  const url = URL.createObjectURL(new Blob([content], { type }));
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.append(link);
  try {
    link.click();
    status.textContent = `Download started for ${filename}.`;
  } finally {
    link.remove();
    // Keep the URL alive while the browser starts processing the download.
    window.setTimeout(() => URL.revokeObjectURL(url), 1500);
  }
}

primary.addEventListener('click', () => {
  setMenu(false);
  const text = [title, '', ...notes.map((note, index) => `${index + 1}. ${note}`), ''].join('\n');
  download(text, 'text/plain;charset=utf-8', 'txt');
});

trigger.addEventListener('click', () => setMenu(menu.hidden));
trigger.addEventListener('keydown', event => {
  if (!['ArrowDown', 'ArrowUp'].includes(event.key)) return;
  event.preventDefault();
  setMenu(true);
});

json.addEventListener('click', () => {
  download(JSON.stringify({ title, notes }, null, 2) + '\n', 'application/json', 'json');
  setMenu(false, true);
});

split.addEventListener('keydown', event => {
  if (menu.hidden) return;
  if (event.key === 'Escape') {
    event.preventDefault();
    setMenu(false, true);
  } else if (event.key === 'Tab') {
    setMenu(false, true);
  } else if (['ArrowUp', 'ArrowDown', 'Home', 'End'].includes(event.key)) {
    event.preventDefault();
    json.focus();
  }
});

split.addEventListener('focusout', event => {
  if (!menu.hidden && !split.contains(event.relatedTarget)) setMenu(false);
});
document.addEventListener('pointerdown', event => {
  if (!menu.hidden && !split.contains(event.target)) setMenu(false);
});
