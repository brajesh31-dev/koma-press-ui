(() => {
  for (const root of document.querySelectorAll('[data-page-case]')) {
    const form = root.querySelector('form[data-jump]');
    const input = form?.elements.page;
    const pages = Array.from(root.querySelector('template[data-pages]')?.content.querySelectorAll('article') ?? [])
      .map(entry => [entry.querySelector('h3')?.textContent ?? '', entry.querySelector('p')?.textContent ?? '']);
    const status = root.querySelector('[data-status]');
    const title = root.querySelector('[data-title]');
    const summary = root.querySelector('[data-summary]');
    const result = root.querySelector('[data-result]');
    const error = root.querySelector('[data-error]');
    if (!input || !pages.length || !status || !title || !summary || !result || !error) continue;
    input.min = '1';
    input.max = String(pages.length);
    input.step = '1';
    const initial = Number(input.defaultValue);
    const firstPage = Number.isInteger(initial)&&initial>=1&&initial<=pages.length?initial:1;
    input.defaultValue = String(firstPage);
    input.value = String(firstPage);
    let current;

    function validation(show) {
      error.hidden = !show;
      error.textContent = show ? `Enter a whole page number from 1 to ${pages.length}.` : '';
      input.setAttribute('aria-invalid', String(show));
    }

    function open(page, notify) {
      if (!Number.isInteger(page) || page < 1 || page > pages.length || page === current) return;
      current = page;
      const [heading, description] = pages[page - 1];
      title.textContent = heading;
      summary.textContent = description;
      status.textContent = `Page ${page} of ${pages.length}`;
      if (notify) {
        result.getAnimations?.().forEach(anim => anim.cancel());
        if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
          result.animate([{opacity:.58,transform:'translateY(4px)'},{opacity:1,transform:'translateY(0)'}],{duration:210,easing:'cubic-bezier(.12,.72,.26,1)'});
        }
        root.dispatchEvent(new CustomEvent('koma-page-jump', {bubbles:true,detail:{page,title:heading}}));
      }
    }

    open(firstPage,false);
    validation(false);
    form.addEventListener('submit', event => {
      event.preventDefault();
      if (input.validity.valid) {
        validation(false);
        open(input.valueAsNumber,true);
      }
    });
    input.addEventListener('invalid', () => validation(true));
    input.addEventListener('input', () => { if (input.validity.valid) validation(false); });
    form.addEventListener('reset', event => requestAnimationFrame(() => {
      if (event.defaultPrevented) return;
      validation(false);
      open(firstPage,false);
      input.focus();
    }));
  }
})();
