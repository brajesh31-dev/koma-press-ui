const node=(tag,klass,text)=>{
 const n=document.createElement(tag);
 if(klass)n.className=klass;if(text!==undefined)n.textContent=text;
 return n;
};
const option=(value,label)=>{const o=node('option','',label);o.value=String(value);return o;};
function normalized(model){
 if(!Array.isArray(model?.lanes)||!model.lanes.length||!Array.isArray(model.tasks))throw new TypeError('Provide lanes and tasks arrays.');
 const lanes=new Map();
 for(const value of model.lanes){
  if(typeof value?.id!=='string'||!value.id||lanes.has(value.id))throw new TypeError('Lanes require unique ids.');
  const capacity=value.capacity??Infinity;
  if(capacity!==Infinity&&(!Number.isSafeInteger(capacity)||capacity<1))throw new RangeError('Capacity must be a positive integer.');
  lanes.set(value.id,{id:value.id,label:String(value.label??value.id),capacity,tasks:[]});
 }
 const known=new Set();
 for(const value of model.tasks){
  const dest=lanes.get(value?.lane);
  if(!dest||typeof value?.id!=='string'||!value.id||known.has(value.id))throw new TypeError('Tasks require unique ids and a recognized lane.');
  if(dest.tasks.length>=dest.capacity)throw new RangeError('Starting lane exceeds capacity.');
  known.add(value.id);dest.tasks.push({id:value.id,title:String(value.title??value.id)});
 }
 return [...lanes.values()];
}
const copy=lanes=>lanes.map(lane=>({...lane,tasks:lane.tasks.map(task=>({...task}))}));
export class KomaProofLanes extends HTMLElement{
 #lanes=[];#history=[];#pending=null;#board;#status;#undo;#form;#dest;#index;#apply;#prompt;#json;#focusById=new Map();
 get snapshot(){return this.#lanes.map(({id,label,tasks})=>({id,label,taskIds:tasks.map(task=>task.id)}));}
 set model(value){
  const next=normalized(value);
  this.#lanes=next;this.#history=[];this.#pending=null;
  this.#draw();
  this.#say('Local proof board. No changes sent.');
 }
 connectedCallback(){
  if(this.#board)return;
  this.#board=node('div','pl-board');
  this.#status=node('p','pl-status');this.#status.setAttribute('role','status');this.#status.setAttribute('aria-atomic','true');
  this.#form=node('form','pl-mover');this.#form.hidden=true;
  this.#prompt=node('strong','pl-prompt');
  const dl=node('label','','Destination');
  this.#dest=node('select');this.#dest.name='destination';dl.append(this.#dest);
  const il=node('label','','Position');
  this.#index=node('select');this.#index.name='position';il.append(this.#index);
  this.#apply=node('button','pl-apply','Apply move');this.#apply.type='submit';
  const cancel=node('button','pl-cancel','Cancel move');cancel.type='button';
  this.#form.append(this.#prompt,dl,il,this.#apply,cancel);
  this.#undo=node('button','pl-undo','Undo last change');this.#undo.type='button';
  const order=node('details','pl-data'), summary=node('summary','','Ordered status data');
  this.#json=node('pre','pl-json');order.append(summary,this.#json);
  this.append(this.#status,this.#form,this.#board,this.#undo,order);
  this.#dest.addEventListener('change',()=>{
   const lane=this.#lanes.find(l=>l.id===this.#dest.value);
   if(!this.#pending||!lane)return;
   this.#pending.destination=lane.id;
   this.#pending.to=lane.id===this.#pending.from?this.#pending.fromIndex:lane.tasks.length;
   this.#editing();
  });
  this.#index.addEventListener('change',()=>{
   if(this.#pending){this.#pending.to=Number(this.#index.value);this.#editing(false);}
  });
  this.#form.addEventListener('submit',event=>{event.preventDefault();this.#commit();});
  cancel.addEventListener('click',()=>this.#cancel());
  this.addEventListener('keydown',event=>{
   if(event.key==='Escape'&&this.#pending){event.preventDefault();this.#cancel();}
  });
  this.#undo.addEventListener('click',()=>this.#restore());
  this.#draw();this.#say('Local proof board. No changes sent.');
 }
 #say(text){if(this.#status)this.#status.textContent=text;}
 #emit(action,taskId){this.dispatchEvent(new CustomEvent('koma-proof-lanes',{bubbles:true,composed:true,detail:{action,taskId,lanes:this.snapshot}}));}
 #choose(lane,task,index){
  if(this.#pending)return;
  this.#pending={task,from:lane.id,fromIndex:index,destination:lane.id,to:index};
  this.#prompt.textContent='Move '+task.title;
  this.#dest.replaceChildren(...this.#lanes.map(l=>option(l.id,l.label)));
  this.#dest.value=lane.id;
  this.#editing();this.#form.hidden=false;
  this.#undo.disabled=true;this.#board.inert=true;
  this.#dest.focus();
 }
 #editing(rebuild=true){
  const move=this.#pending;
  const lane=this.#lanes.find(l=>l.id===move.destination);
  const same=move.from===lane.id;
  const available=lane.tasks.filter(task=>task.id!==move.task.id);
  const full=!same&&lane.tasks.length>=lane.capacity;
  if(rebuild){
   this.#index.replaceChildren(...Array.from({length:available.length+1},(_,i)=>option(i,i===available.length?`${i+1} · End of lane`:`${i+1} · Before ${available[i].title}`)));
   this.#index.value=String(move.to);
  }
  this.#apply.disabled=full||(same&&move.to===move.fromIndex);
  this.#say(full?`${lane.label} is full (${lane.tasks.length}/${lane.capacity}). No cards moved.`:
    `Move ${move.task.title} to ${lane.label}, position ${move.to+1}, or cancel. Nothing changed yet.`);
 }
 #cancel(){
  const id=this.#pending?.task.id;if(!id)return;
  this.#pending=null;this.#form.hidden=true;
  this.#undo.disabled=!this.#history.length;this.#board.inert=false;
  this.#say('Move cancelled. Nothing changed.');
  this.#focusById.get(id)?.focus();
 }
 #commit(){
  const move=this.#pending;if(!move)return;
  const from=this.#lanes.find(l=>l.id===move.from);
  const dest=this.#lanes.find(l=>l.id===move.destination);
  const old=from.tasks.findIndex(task=>task.id===move.task.id);
  if(old<0||(from!==dest&&dest.tasks.length>=dest.capacity)||(from===dest&&old===move.to))return;
  if(!Number.isSafeInteger(move.to)||move.to<0||move.to>dest.tasks.length-(from===dest?1:0))return;
  this.#history.push({lanes:copy(this.#lanes),id:move.task.id});
  if(this.#history.length>20)this.#history.shift();
  const [value]=from.tasks.splice(old,1);
  dest.tasks.splice(move.to,0,value);
  this.#pending=null;this.#draw();
  this.#say(`${value.title}: ${dest.label}, position ${move.to+1}. Saved on this page only.`);
  this.#focusById.get(value.id)?.focus();
  this.#emit('move',value.id);
 }
 #restore(){
  if(this.#pending||!this.#history.length)return;
  const prior=this.#history.pop();this.#lanes=prior.lanes;this.#draw();
  this.#say('Undid the last move. Previous lane and order restored.');
  this.#focusById.get(prior.id)?.focus();
  this.#emit('undo',prior.id);
 }
 #draw(){
  if(!this.#board)return;
  this.#focusById.clear();
  this.#board.replaceChildren(...this.#lanes.map(lane=>{
   const section=node('section','pl-lane');section.dataset.lane=lane.id;
   const title=node('h2','pl-title',lane.label);
   const count=node('span','pl-count',lane.capacity===Infinity?`${lane.tasks.length} ${lane.tasks.length===1?'proof':'proofs'}`:`${lane.tasks.length} / ${lane.capacity} proofs`);
   const entries=node('ol','pl-cards');entries.setAttribute('aria-label',lane.label+' proofs');
   entries.replaceChildren(...lane.tasks.map((task,index)=>{
    const card=node('li','pl-card');card.dataset.id=task.id;
    const button=node('button','pl-move','Move');button.type='button';button.setAttribute('aria-label','Move '+task.title);
    button.addEventListener('click',()=>this.#choose(lane,task,index));
    this.#focusById.set(task.id,button);
    card.append(node('strong','pl-name',task.title),button);
    return card;
   }));
   if(!entries.children.length)entries.append(node('li','pl-empty','No proofs'));
   section.append(title,count,entries);return section;
  }));
  this.#form.hidden=!this.#pending;this.#board.inert=!!this.#pending;this.#undo.disabled=!!this.#pending||!this.#history.length;
  this.#json.textContent=JSON.stringify(this.snapshot,null,2);
 }
}
if(!customElements.get('koma-proof-lanes'))customElements.define('koma-proof-lanes',KomaProofLanes);
