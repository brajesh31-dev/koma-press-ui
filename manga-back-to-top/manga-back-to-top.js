(() => {
  for (const frame of document.querySelectorAll('[data-scroll-frame]')) {
    const pane = frame.querySelector('[data-reading-pane]');
    const button = frame.querySelector('[data-back]');
    if (!pane || !button) continue;
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    const configured = frame.dataset.threshold;
    const threshold = configured && Number.isFinite(Number(configured)) ? Math.max(0,Number(configured)) : 160;
    let returning = false;

    function update() {
      if (pane.scrollTop <= 0) returning = false;
      if (pane.scrollTop > threshold) button.hidden = false;
      else if (document.activeElement !== button) button.hidden = true;
    }

    pane.addEventListener('scroll', update, { passive: true });
    button.addEventListener('blur', () => requestAnimationFrame(update));
    button.addEventListener('click', () => {
      returning = pane.scrollTop > 0;
      pane.focus({ preventScroll: true });
      pane.scrollTo({ top: 0, behavior: motion.matches ? 'instant' : 'smooth' });
      update();
    });
    for (const type of ['wheel','touchstart','keydown']) {
      pane.addEventListener(type, () => { returning = false; }, {passive:true});
    }
    motion.addEventListener('change', () => {
      if (motion.matches && returning) {
        pane.scrollTo({ top: 0, behavior: 'instant' });
        update();
      }
    });
    update();
  }
})();
