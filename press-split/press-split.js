const desk = document.querySelector('.desk');
const divider = document.querySelector('.divider');
const output = document.querySelector('output');
const defaultWidth = 36;
const minimum = Number(divider.getAttribute('aria-valuemin'));
const maximum = Number(divider.getAttribute('aria-valuemax'));
let width = defaultWidth;
let drag;

function setWidth(value) {
  width = Math.round(Math.max(minimum, Math.min(maximum, value)));
  desk.style.setProperty('--notes-width', width / 100);
  output.value = `${width}%`;
  divider.setAttribute('aria-valuenow', width);
  divider.setAttribute('aria-valuetext', `${width} percent of available pane width`);
}

divider.addEventListener('pointerdown', event => {
  if (drag || event.button !== 0) return;
  const rect = divider.getBoundingClientRect();
  drag = { id: event.pointerId, offset: event.clientX - rect.left };
  divider.setPointerCapture(event.pointerId);
  divider.dataset.dragging = 'true';
});
divider.addEventListener('pointermove', event => {
  if (drag?.id !== event.pointerId) return;
  const paneSpace = desk.clientWidth - divider.offsetWidth;
  const left = desk.getBoundingClientRect().left + desk.clientLeft;
  setWidth(100 * (event.clientX - left - drag.offset) / paneSpace);
});
divider.addEventListener('lostpointercapture', event => {
  if (drag?.id !== event.pointerId) return;
  drag = undefined;
  delete divider.dataset.dragging;
});

divider.addEventListener('keydown', event => {
  const step = event.shiftKey ? 10 : 2;
  const positions = { ArrowLeft: width - step, ArrowRight: width + step, Home: minimum, End: maximum, Enter: defaultWidth };
  if (!Object.hasOwn(positions, event.key)) return;
  event.preventDefault();
  setWidth(positions[event.key]);
});

document.querySelector('#reset').addEventListener('click', () => setWidth(defaultWidth));
setWidth(defaultWidth);
