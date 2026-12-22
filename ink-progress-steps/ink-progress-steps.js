const statuses=new Map([['complete','Complete'],['current','Current'],['upcoming','Upcoming'],['skipped','Skipped']]);
const node=(tag,klass,text)=>{
 const n=document.createElement(tag);if(klass)n.className=klass;
 if(text!==undefined)n.textContent=text;return n;
};
/** Read-only, ordered view. State changes only when the host supplies steps. */
export class KomaInkProgressSteps extends HTMLElement{
 #steps=[];#list;#summary;
 get steps(){return this.#steps.map(step=>({...step}));}
 set steps(value){
  if(!Array.isArray(value))throw new TypeError('steps must be an array');
  const ids=new Set();let current=0;
  const copy=value.map(item=>{
   if(!item||typeof item.id!=='string'||!item.id.trim()||ids.has(item.id))throw new TypeError('steps need unique nonempty string ids');
   if(!statuses.has(item.status))throw new TypeError('unknown step status');
   if(item.status==='current'&&++current>1)throw new RangeError('at most one step may be current');
   const optional=item.optional===true;
   if(item.status==='skipped'&&!optional)throw new RangeError('only optional steps may be skipped');
   ids.add(item.id);
   return {id:item.id,label:String(item.label??item.id),description:String(item.description??''),optional,status:item.status};
  });
  this.#steps=copy;this.#paint();
 }
 connectedCallback(){
  if(this.#list)return;
  this.#list=node('ol','ip-steps');
  this.#list.setAttribute('aria-label',this.getAttribute('label')||'Workflow steps');
  this.#summary=node('p','ip-summary');
  this.#summary.setAttribute('role','status');this.#summary.setAttribute('aria-atomic','true');
  this.append(this.#summary,this.#list);this.#paint();
 }
 #paint(){
  if(!this.#list)return;
  const complete=this.#steps.filter(x=>x.status==='complete').length;
  const skipped=this.#steps.filter(x=>x.status==='skipped').length;
  const active=this.#steps.find(x=>x.status==='current');
  const total=this.#steps.length;
  this.#summary.textContent=!total?'No steps':[
   `${complete} of ${total} completed`,
   skipped?`${skipped} skipped`:'',
   active?`Current: ${active.label}`:complete+skipped===total?'Finished':'No current step'
  ].filter(Boolean).join(' · ');
  this.#list.replaceChildren(...this.#steps.map((step,i)=>{
   const cell=node('li','ip-step');cell.dataset.id=step.id;cell.dataset.status=step.status;
   if(step.status==='current')cell.setAttribute('aria-current','step');
   const number=node('span','ip-number',String(i+1).padStart(2,'0'));number.setAttribute('aria-hidden','true');
   const body=node('div','ip-step-copy');
   const flag=node('span','ip-flag',statuses.get(step.status)+(step.optional?' · Optional':''));
   body.append(flag,node('strong','ip-name',step.label));
   if(step.description)body.append(node('span','ip-descript',step.description));
   cell.append(number,body);return cell;
  }));
 }
}
if(!customElements.get('koma-ink-progress-steps'))customElements.define('koma-ink-progress-steps',KomaInkProgressSteps);
