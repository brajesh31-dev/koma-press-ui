const statuses={pass:'Pass',review:'Review',unknown:'Unreported'};
const n=(tag,text,klass)=>{const e=document.createElement(tag);if(text!==undefined)e.textContent=text;if(klass)e.className=klass;return e};
let serial=0;
function normalize(input){
 if(!Array.isArray(input))throw new TypeError('Jobs must be an array');
 const keys=new Set();
 return input.map(job=>{if(typeof job.id!=='string'||!job.id.trim()||keys.has(job.id)||!Array.isArray(job.checks))throw new RangeError('Provide a unique ID and checks array');keys.add(job.id);return {id:job.id,title:String(job.title??job.id),checks:job.checks.map(c=>{if(!Object.hasOwn(statuses,c.status))throw new RangeError('Unknown inspection status');return {label:String(c.label??''),status:c.status,note:String(c.note??'')}})}});
}
export class KomaProofRowDetails extends HTMLElement{
 #jobs=[];#expanded=new Set();#table;#body;#status;#all;#prefix='proof-details-'+(++serial);
 get expanded(){return this.#jobs.filter(j=>this.#expanded.has(j.id)).map(j=>j.id)}
 set jobs(value){const next=normalize(value);const focus=this.#body?.contains(document.activeElement)?document.activeElement.closest('tr')?.dataset.job:null;this.#jobs=next;this.#expanded=new Set(next.filter(j=>this.#expanded.has(j.id)).map(j=>j.id));if(this.#body){this.#render();if(focus)(this.#button(focus)||this.#all).focus()}}
 connectedCallback(){
  if(this.#table)return;
  this.innerHTML='<div class="pd-tools"><button type="button" data-action="all">Expand all</button><p class="pd-status" aria-live="polite"></p></div><div class="pd-wrap" tabindex="0" role="region" aria-label="Scrollable inspection results"><table><caption>Proof inspection jobs</caption><thead><tr><th scope="col">Proof</th><th scope="col">Passed</th><th scope="col">Review</th><th scope="col">Details</th></tr></thead><tbody></tbody></table></div>';
  this.#table=this.querySelector('table');this.#body=this.querySelector('tbody');this.#status=this.querySelector('.pd-status');this.#all=this.querySelector('[data-action=all]');
  this.#all.addEventListener('click',()=>{const collapse=this.#jobs.length>0&&this.#expanded.size===this.#jobs.length;this.#expanded=new Set(collapse?[]:this.#jobs.map(j=>j.id));this.#sync();this.#emit(collapse?'collapse-all':'expand-all')});
  this.#render();
 }
 #button(id){return [...this.querySelectorAll('button[data-toggle]')].find(b=>b.dataset.toggle===id)}
 #render(){
  this.#body.replaceChildren();
  if(!this.#jobs.length){const tr=n('tr'),td=n('td','No proof jobs supplied.');td.colSpan=4;tr.append(td);this.#body.append(tr)}
  this.#jobs.forEach((job,index)=>{
   const tr=n('tr');tr.dataset.job=job.id;
   const label=n('th');label.scope='row';label.append(n('strong',job.title),n('small',job.id));
   const passed=job.checks.filter(x=>x.status==='pass').length,review=job.checks.filter(x=>x.status==='review').length;
   const td=n('td'),button=n('button','Open details');button.type='button';button.dataset.toggle=job.id;button.setAttribute('aria-controls',this.#prefix+'-'+index);button.addEventListener('click',()=>{if(this.#expanded.has(job.id))this.#expanded.delete(job.id);else this.#expanded.add(job.id);this.#sync();this.#emit(job.id)});td.append(button);
   tr.append(label,n('td',String(passed)),n('td',String(review)),td);this.#body.append(tr);
   const detail=n('tr',undefined,'pd-detail');detail.dataset.job=job.id;detail.id=this.#prefix+'-'+index;
   const wide=n('td');wide.colSpan=4;const title=n('h3',job.title+' inspection');const dl=n('dl');
   for(const check of job.checks){const item=n('div',undefined,'pd-check');const dt=n('dt',check.label),dd=n('dd');const badge=n('b',statuses[check.status]);badge.dataset.status=check.status;dd.append(badge,n('span',check.note));item.append(dt,dd);dl.append(item)}
   if(!job.checks.length)wide.append(title,n('p','No inspection checks supplied.'));else wide.append(title,dl);detail.append(wide);this.#body.append(detail);
  });this.#sync()
 }
 #sync(){
  for(const job of this.#jobs){const b=this.#button(job.id),open=this.#expanded.has(job.id),detail=document.getElementById(b.getAttribute('aria-controls'));if(!open&&detail.contains(document.activeElement))b.focus();detail.hidden=!open;b.setAttribute('aria-expanded',String(open));b.textContent=open?'Close details':'Open details';b.setAttribute('aria-label',(open?'Close':'Open')+' details for '+job.title)}
  this.#all.disabled=!this.#jobs.length;this.#all.textContent=this.#jobs.length&&this.#expanded.size===this.#jobs.length?'Collapse all':'Expand all';this.#status.textContent=this.#expanded.size+' of '+this.#jobs.length+' proofs expanded.';
 }
 #emit(source){this.dispatchEvent(new CustomEvent('koma-proof-details-change',{bubbles:true,detail:{expanded:this.expanded,source}}))}
}
if(!customElements.get('koma-proof-row-details'))customElements.define('koma-proof-row-details',KomaProofRowDetails);
