(() => {
  const controls = [];
  let visible;
  const delay = 350;

  for (const anchor of document.querySelectorAll('[data-margin-anchor]')) {
    const ids = (anchor.getAttribute('aria-describedby') || '').trim().split(/\s+/);
    const tooltip = ids.map(id => document.getElementById(id)).find(el => el?.getAttribute('role') === 'tooltip');
    if (!tooltip) continue;
    const wrapper = anchor.parentElement;
    const popover = typeof tooltip.showPopover === 'function' && tooltip.hasAttribute('popover');
    let focused = false, hovering = false, pinned = false, suppressed = false, timer;
    const isOpen = () => tooltip.hasAttribute('data-open');
    const wantsOpen = () => !suppressed && (focused || hovering || pinned);
    const contains = target => target instanceof Node && (wrapper.contains(target) || tooltip.contains(target));

    function show() {
      if (!wantsOpen()) return;
      if (visible && visible !== controller) visible.dismiss();
      tooltip.setAttribute('data-open','');
      if (popover) tooltip.showPopover();
      visible = controller;
      position();
    }

    function hide() {
      clearTimeout(timer);
      timer = undefined;
      if (!isOpen()) return;
      if (popover) tooltip.hidePopover();
      tooltip.removeAttribute('data-open');
      if (visible === controller) visible = undefined;
    }

    function dismiss() {
      pinned = false;
      suppressed = true;
      hide();
    }

    function position() {
      if (!isOpen()) return;
      const rect = anchor.getBoundingClientRect();
      if (rect.bottom < 0 || rect.top > innerHeight) { dismiss(); return; }
      const width = tooltip.offsetWidth;
      const height = tooltip.offsetHeight;
      const viewportWidth = document.documentElement.clientWidth;
      const left = Math.max(8, Math.min(rect.left + (rect.width - width) / 2, viewportWidth - width - 8));
      const top = rect.bottom + height <= innerHeight - 8 ? rect.bottom : Math.max(8, rect.top - height);
      tooltip.style.left = left + 'px';
      tooltip.style.top = top + 'px';
    }

    function update() {
      if (!wantsOpen()) { hide(); return; }
      if (timer === undefined && !isOpen()) timer = setTimeout(() => {
        timer = undefined;
        show();
      }, delay);
    }

    const controller = {
      dismiss, position,
      hasActivity: () => timer !== undefined || isOpen(),
      outside: target => { if (pinned && !contains(target)) dismiss(); }
    };
    controls.push(controller);

    anchor.addEventListener('focus', () => {
      focused = anchor.matches(':focus-visible');
      if (focused) suppressed = false;
      update();
    });
    anchor.addEventListener('blur', () => { focused = false; update(); });
    for (const target of [wrapper, tooltip]) {
      target.addEventListener('pointerenter', event => {
        if (event.pointerType === 'touch') return;
        hovering = true;
        if (target === wrapper && !tooltip.contains(event.relatedTarget)) suppressed = false;
        update();
      });
      target.addEventListener('pointerleave', event => {
        if (event.pointerType === 'touch' || contains(event.relatedTarget)) return;
        hovering = false;
        update();
      });
    }
    anchor.addEventListener('click', () => {
      if (pinned) { dismiss(); return; }
      pinned = true;
      suppressed = false;
      update();
    });
  }

  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') controls.filter(control => control.hasActivity()).forEach(control => control.dismiss());
  });
  document.addEventListener('pointerdown', event => controls.forEach(control => control.outside(event.target)));
  function positionVisible() { visible?.position(); }
  window.addEventListener('resize', positionVisible);
  window.addEventListener('scroll', positionVisible, true);
})();
