(() => {
  const allowed=new Set(['comfortable','compact']);
  for(const gallery of document.querySelectorAll('[data-gallery-density]')){
    const form=gallery.querySelector('form[data-density-controls]');
    const cards=form&&document.getElementById(form.getAttribute('aria-controls'));
    const group=form?.elements.namedItem('density');
    if(!cards||!gallery.contains(cards)||!group)continue;
    const update=()=>{
      if(allowed.has(group.value))cards.dataset.density=group.value;
    };
    form.addEventListener('change',event=>{
      if(event.target.name==='density')update();
    });
    // Observe the browser's normal reset, without blocking reset of other fields.
    form.addEventListener('reset',event=>{
      requestAnimationFrame(()=>{if(!event.defaultPrevented)update();});
    });
    update();
  }
})();
