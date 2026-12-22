(() => {
  for (const root of document.querySelectorAll('[data-frame-carousel]')) {
    const viewport = root.querySelector('[data-viewport]');
    if (!viewport) continue;
    const slides = [...viewport.children];
    const pages = [...root.querySelectorAll('[data-page]')];
    const prev = root.querySelector('[data-prev]');
    const next = root.querySelector('[data-next]');
    const status = root.querySelector('[data-status]');
    if (!slides.length || pages.length !== slides.length || !prev || !next || !status) continue;
    const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
    let index = 0;
    let gesture;

    function select(requested, animate = true) {
      const before = index;
      index = Math.max(0, Math.min(requested, slides.length - 1));
      viewport.scrollTo({
        left: index * viewport.clientWidth,
        behavior: animate && !reducedMotion.matches ? 'smooth' : 'instant'
      });
      slides.forEach((slide, position) => {
        const active = position === index;
        slide.inert = !active;
        slide.setAttribute('aria-hidden', String(!active));
        if (active) pages[position].setAttribute('aria-current', 'true');
        else pages[position].removeAttribute('aria-current');
      });
      prev.setAttribute('aria-disabled', String(index === 0));
      next.setAttribute('aria-disabled', String(index === slides.length - 1));
      const label = slides[index].querySelector('figcaption')?.textContent || '';
      const message = (index + 1) + ' / ' + slides.length + (label ? ' · ' + label : '');
      if (status.textContent !== message) status.textContent = message;
      if (before !== index) root.dispatchEvent(new CustomEvent('koma-frame-change', {bubbles: true, detail: {index, label}}));
    }

    prev.addEventListener('click', () => select(index - 1));
    next.addEventListener('click', () => select(index + 1));
    pages.forEach((page, position) => page.addEventListener('click', () => select(position)));

    root.addEventListener('keydown', event => {
      if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey ||
          !event.target.matches('[data-viewport], button')) return;
      const destinations = { ArrowLeft: index - 1, ArrowRight: index + 1, Home: 0, End: slides.length - 1 };
      if (!Object.hasOwn(destinations, event.key)) return;
      event.preventDefault();
      select(destinations[event.key]);
    });

    viewport.addEventListener('pointerdown', event => {
      if (event.pointerType === 'mouse' || !event.isPrimary) return;
      gesture = { id: event.pointerId, x: event.clientX, y: event.clientY, origin: index * viewport.clientWidth, dragging: false };
      viewport.setPointerCapture(event.pointerId);
    });

    viewport.addEventListener('pointermove', event => {
      if (gesture?.id !== event.pointerId) return;
      const dx = event.clientX - gesture.x;
      const dy = event.clientY - gesture.y;
      if (!gesture.dragging && (Math.abs(dx) < 9 || Math.abs(dx) <= Math.abs(dy) * 1.25)) return;
      gesture.dragging = true;
      viewport.scrollTo({left: gesture.origin - dx, behavior: 'instant'});
    });

    viewport.addEventListener('pointerup', event => {
      if (gesture?.id !== event.pointerId) return;
      const dx = event.clientX - gesture.x;
      const dy = event.clientY - gesture.y;
      gesture = undefined;
      if (Math.abs(dx) >= 35 && Math.abs(dx) > Math.abs(dy) * 1.25) select(index + (dx < 0 ? 1 : -1));
      else select(index);
    });

    for (const cancellation of ['pointercancel', 'lostpointercapture']) {
      viewport.addEventListener(cancellation, event => {
        if (gesture?.id !== event.pointerId) return;
        gesture = undefined;
        select(index);
      });
    }

    new ResizeObserver(() => select(index, false)).observe(viewport);
    reducedMotion.addEventListener('change', () => select(index, false));
    select(0, false);
  }
})();
