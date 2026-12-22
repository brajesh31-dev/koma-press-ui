(() => {
  const targetFor = hash => {
    if (!hash || hash === '#') return null;
    try { return document.getElementById(decodeURIComponent(hash.slice(1))); }
    catch { return null; }
  };
  for (const nav of document.querySelectorAll('[data-section-index]')) {
    const known = new Set();
    const entries = [...nav.querySelectorAll('a[href^="#"]')].flatMap(link => {
      const section = targetFor(link.hash);
      if (!section || known.has(section)) return [];
      known.add(section);
      return [{link,section}];
    });
    if (!entries.length) continue;
    let active = -1;
    let frame = 0;

    function mark(index) {
      if (index === active) return;
      for (const {link} of entries) link.removeAttribute('aria-current');
      entries[index].link.setAttribute('aria-current','location');
      active = index;
    }

    function measure() {
      const offset = Math.ceil(nav.getBoundingClientRect().height)+12;
      for (const {section} of entries) section.style.setProperty('--si-offset',`${offset}px`);
    }

    function update() {
      frame = 0;
      // Allow room below the sticky index, then select the last section whose top
      // has crossed this line. Intentionally do not rewrite the URL on scrolling.
      const line = Math.max(1, nav.getBoundingClientRect().bottom + 18);
      let current = 0;
      entries.forEach(({section},position) => {
        if (section.getBoundingClientRect().top <= line) current = position;
      });
      const bottom = innerHeight + scrollY >= document.documentElement.scrollHeight - 2;
      if (scrollY > 0 && bottom) current = entries.length - 1;
      mark(current);
    }

    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }

    // Keep native link history and modified-click behavior; place focus at the
    // heading/section only for deliberate unmodified navigation, not scrolling.
    entries.forEach(({link,section},index) => {
      if(!section.hasAttribute('tabindex'))section.setAttribute('tabindex','-1');
      link.addEventListener('click',event => {
        if (event.defaultPrevented || event.button !== 0 || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey || link.target || link.hasAttribute('download')) return;
        mark(index);
        section.focus({preventScroll:true});
        schedule();
      });
    });
    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver(schedule);
      entries.forEach(({section}) => observer.observe(section));
    }
    if ('ResizeObserver' in window) {
      const observer = new ResizeObserver(()=>{ measure(); schedule(); });
      observer.observe(nav);
    }
    addEventListener('scroll',schedule,{passive:true});
    addEventListener('resize',()=>{measure();schedule();},{passive:true});
    addEventListener('hashchange',schedule);
    addEventListener('pageshow',schedule);
    measure();
    update();
    schedule();
  }
})();
