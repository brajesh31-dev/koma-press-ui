const viewport = document.querySelector('.stage');
const artwork = viewport.querySelector('img');
const zoom = document.querySelector('#zoom');
const output = document.querySelector('output');
const zoomOut = document.querySelector('#out');
const zoomIn = document.querySelector('#in');
const reset = document.querySelector('#reset');
let x = 0;
let y = 0;
let scale = 1;
let drag;

function render() {
  if (artwork.naturalWidth) {
    const fit = Math.min(
      viewport.clientWidth / artwork.naturalWidth,
      viewport.clientHeight / artwork.naturalHeight
    );
    const width = artwork.naturalWidth * fit;
    const height = artwork.naturalHeight * fit;
    const limitX = Math.max(0, (width * scale - viewport.clientWidth) / 2);
    const limitY = Math.max(0, (height * scale - viewport.clientHeight) / 2);
    x = Math.max(-limitX, Math.min(limitX, x));
    y = Math.max(-limitY, Math.min(limitY, y));
    artwork.style.width = `${width}px`;
    artwork.style.height = `${height}px`;
    artwork.style.transform = `translate(${x}px, ${y}px) scale(${scale})`;
    viewport.dataset.pannable = String(limitX > 0 || limitY > 0);
  }
  output.value = `${zoom.value}%`;
  zoom.setAttribute('aria-valuetext', `${zoom.value} percent`);
  zoomOut.disabled = zoom.value === zoom.min;
  zoomIn.disabled = zoom.value === zoom.max;
}

function updateZoom() {
  const previous = scale;
  scale = zoom.valueAsNumber / 100;
  x *= scale / previous;
  y *= scale / previous;
  render();
}

zoom.addEventListener('input', updateZoom);
zoomOut.addEventListener('click', () => {
  zoom.stepDown();
  updateZoom();
});
zoomIn.addEventListener('click', () => {
  zoom.stepUp();
  updateZoom();
});
reset.addEventListener('click', () => {
  x = 0;
  y = 0;
  zoom.value = zoom.min;
  updateZoom();
});

viewport.addEventListener('pointerdown', event => {
  if (drag || event.button !== 0 || viewport.dataset.pannable !== 'true') return;
  drag = event;
  viewport.setPointerCapture(event.pointerId);
  viewport.dataset.dragging = 'true';
});
viewport.addEventListener('pointermove', event => {
  if (drag?.pointerId !== event.pointerId) return;
  x += event.clientX - drag.clientX;
  y += event.clientY - drag.clientY;
  drag = event;
  render();
});
viewport.addEventListener('lostpointercapture', event => {
  if (drag?.pointerId !== event.pointerId) return;
  drag = undefined;
  delete viewport.dataset.dragging;
});

const offsets = { ArrowLeft: [24, 0], ArrowRight: [-24, 0], ArrowUp: [0, 24], ArrowDown: [0, -24] };
viewport.addEventListener('keydown', event => {
  const offset = offsets[event.key];
  if (!offset || viewport.dataset.pannable !== 'true') return;
  event.preventDefault();
  x += offset[0];
  y += offset[1];
  render();
});

artwork.addEventListener('load', render);
new ResizeObserver(render).observe(viewport);
render();
