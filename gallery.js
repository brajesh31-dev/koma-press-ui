const form = document.querySelector('#gallery-filter');
if (form) {
 const query = document.querySelector('#gallery-search');
 const category = document.querySelector('#gallery-category');
 const count = document.querySelector('#gallery-count');
 const empty = document.querySelector('#gallery-empty');
 const normalize = value => value.normalize('NFKD').replace(/\p{M}/gu,'').toLowerCase().trim();
 const cards = [...document.querySelectorAll('main article')].map(article => {
   const heading = article.previousElementSibling;
   const group = heading?.textContent.split('/').slice(1).join('/').trim() || 'Other';
   const name = article.querySelector('h2').textContent;
   const type = article.querySelector('.label span').textContent;
   return {article, heading, name, group, haystack: normalize([name,group,type,article.id].join(' '))};
 });
 const groups = [...new Set(cards.map(c => c.group))].sort((a,b)=>a.localeCompare(b));
 for (const group of groups) {
   const option = document.createElement('option'); option.value=group; option.textContent=group; category.append(option);
 }
 function filter() {
   const words = normalize(query.value).split(/\s+/).filter(Boolean);
   let found=0;
   for (const c of cards) {
     const show = (!category.value || c.group === category.value) && words.every(word => c.haystack.includes(word));
     c.article.hidden = !show; if(c.heading?.classList.contains('eyebrow')) c.heading.hidden = !show; if(show)found++;
   }
   count.textContent = found === cards.length ? `${found} interactive components` : `${found} of ${cards.length} components`;
   empty.hidden = found !== 0;
 }
 query.addEventListener('input', filter); category.addEventListener('change',filter);
 form.addEventListener('submit',e=>{e.preventDefault(); filter()});
 form.addEventListener('reset',()=>setTimeout(filter,0)); filter();
}
