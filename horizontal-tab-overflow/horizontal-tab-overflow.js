(() => {
  for (const root of document.querySelectorAll('[data-tabs]')) {
    const strip = root.querySelector('[role=tablist]');
    if (!strip) continue;
    const tabs = [...strip.querySelectorAll('[role=tab]')];
    const panels = tabs.map(tab => document.getElementById(tab.getAttribute('aria-controls')));
    const left = root.querySelector('[data-left]');
    const right = root.querySelector('[data-right]');
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    if (!tabs.length || panels.some(panel => !root.contains(panel)) || !left || !right) continue;
    let index = Math.max(0, tabs.findIndex(tab => tab.getAttribute('aria-selected') === 'true'));

    function update() {
      left.setAttribute('aria-disabled', String(strip.scrollLeft < 1));
      right.setAttribute('aria-disabled', String(strip.scrollLeft + strip.clientWidth >= strip.scrollWidth - 1));
    }

    function reveal(tab) {
      const bounds = strip.getBoundingClientRect();
      const item = tab.getBoundingClientRect();
      const delta = Math.min(0, item.left - bounds.left - 6) || Math.max(0, item.right - bounds.right + 6);
      strip.scrollTo({ left: strip.scrollLeft + delta, behavior: 'instant' });
      update();
    }

    function select(position, focus = false) {
      index = position;
      tabs.forEach((tab, i) => {
        const current = i === index;
        tab.tabIndex = current ? 0 : -1;
        tab.setAttribute('aria-selected', String(current));
        panels[i].hidden = !current;
      });
      const tab = tabs[index];
      if (focus) tab.focus({ preventScroll: true });
      reveal(tab);
    }

    tabs.forEach((tab, i) => tab.addEventListener('click', () => select(i)));
    strip.addEventListener('focusin', event => {
      if (tabs.includes(event.target)) reveal(event.target);
    });
    strip.addEventListener('keydown', event => {
      if (!tabs.includes(event.target) || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
      const last = tabs.length - 1;
      const positions = { ArrowLeft: index === 0 ? last : index - 1, ArrowRight: index === last ? 0 : index + 1, Home: 0, End: last };
      if (!Object.hasOwn(positions, event.key)) return;
      event.preventDefault();
      select(positions[event.key], true);
    });

    for (const [button, direction] of [[left, -1], [right, 1]]) {
      button.addEventListener('click', () => {
        if (button.getAttribute('aria-disabled') === 'true') return;
        strip.scrollBy({ left: direction * strip.clientWidth * .8, behavior: motion.matches ? 'instant' : 'smooth' });
      });
    }
    strip.addEventListener('scroll', update, { passive: true });
    if (typeof ResizeObserver === 'function') new ResizeObserver(update).observe(strip);
    else addEventListener('resize', update);
    select(index);
  }
})();
