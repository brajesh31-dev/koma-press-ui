const MAX_SNAPSHOTS=12;
const MAX_TEXT=4000;
const node=(tag,klass,text)=>{
 const n=document.createElement(tag);if(klass)n.className=klass;
 if(text!==undefined)n.textContent=text;return n;
};
export class KomaDraftHistory extends HTMLElement{
 #draft='';#entries=[];#before=null;#next=1;#active=null;
 #text;#status;#save;#undo;#list;#board;
 #now=new Intl.DateTimeFormat(undefined,{month:'short',day:'numeric',hour:'2-digit',minute:'2-digit',second:'2-digit'});
 get draft(){return this.#draft;}
 set draft(value){
  const text=String(value??'').replace(/\r\n?/g,'\n');
  if(text===this.#draft)return;
  this.#draft=text;this.#before=null;this.#active=null;this.#motion('');
  if(this.#text)this.#text.value=text;
  this.#paint();
 }
 get snapshots(){return this.#entries.map(({id,label,createdAt,text})=>({id,label,createdAt,text}));}
 connectedCallback(){
  if(this.#board)return;
  this.#board=node('section','dh-board');
  const label=node('label','dh-field','Working draft');
  this.#text=node('textarea','dh-text');
  this.#text.rows=3;this.#text.value=this.#draft;
  label.append(this.#text);
  const actions=node('div','dh-actions');
  this.#save=node('button','dh-save','Save snapshot');this.#save.type='button';
  this.#undo=node('button','dh-undo','Undo restore');this.#undo.type='button';
  actions.append(this.#save,this.#undo);
  this.#status=node('p','dh-status');this.#status.setAttribute('role','status');
  const title=node('h2','dh-stack','Proof stack');
  this.#list=node('ol','dh-list');this.#list.setAttribute('aria-label','Saved draft snapshots');
  this.#board.append(label,actions,this.#status,title,this.#list);this.append(this.#board);
  this.#text.addEventListener('input',()=>{
   this.#draft=this.#text.value;
   this.#before=null;this.#active=null;this.#motion('');this.#paint();
  });
  this.#save.addEventListener('click',()=>{
   const entry=this.save();
   if(entry){this.#text.focus({preventScroll:true});this.#announce('Saved '+entry.label+'.');this.#emit('save',entry.id);}
  });
  this.#undo.addEventListener('click',()=>{
   if(this.#before!==null){
    this.undo();
    this.#text.focus({preventScroll:true});
    this.#announce('Restored the draft you were editing.');
    this.#emit('undo',null);
   }
  });
  this.#drawList();this.#paint();
 }
 #valid(){return this.#draft.trim().length>0&&this.#draft.length<=MAX_TEXT;}
 save(label){
  if(!this.#valid()||this.#entries.length>=MAX_SNAPSHOTS||this.#entries[0]?.text===this.#draft)return null;
  const id=this.#next++;
  const display=String(label??'').trim().slice(0,80)||'Proof '+String(id).padStart(2,'0');
  const entry={id,label:display,createdAt:new Date().toISOString(),text:this.#draft};
  this.#entries.unshift(entry);
  this.#motion('save');this.#drawList();this.#paint();
  return {...entry};
 }
 restore(id){
  const entry=this.#entries.find(e=>e.id===id);
  if(!entry||entry.text===this.#draft)return false;
  this.#before=this.#draft;this.#draft=entry.text;this.#active=entry.id;
  if(this.#text)this.#text.value=this.#draft;
  this.#motion('restore');this.#paint();
  return true;
 }
 undo(){
  if(this.#before===null)return false;
  this.#draft=this.#before;this.#before=null;this.#active=null;
  if(this.#text)this.#text.value=this.#draft;
  this.#motion('undo');this.#paint();
  return true;
 }
 #emit(action,id){
  this.dispatchEvent(new CustomEvent('koma-draft-history',{bubbles:true,composed:true,detail:{action,id,count:this.#entries.length}}));
 }
 #motion(name){
  if(!this.#board)return;
  if(name)this.#board.dataset.motion=name;
  else delete this.#board.dataset.motion;
 }
 #announce(text){
  if(this.#status)this.#status.textContent=text;
 }
 #drawList(){
  if(!this.#list)return;
  this.#list.replaceChildren(...this.#entries.map(entry=>{
   const row=node('li','dh-proof');
   const line=node('div','dh-meta');
   const label=node('strong','dh-proof-title',entry.label);
   const time=node('time','dh-time',this.#now.format(new Date(entry.createdAt)));time.dateTime=entry.createdAt;
   line.append(label,time);
   const btn=node('button','dh-restore','Restore');btn.type='button';btn.dataset.id=String(entry.id);
   btn.setAttribute('aria-label','Restore '+entry.label);
   btn.addEventListener('click',()=>{
    if(this.restore(entry.id)){
     this.#undo.focus({preventScroll:true});this.#announce('Restored '+entry.label+'. Undo restore is available.');this.#emit('restore',entry.id);
    }
   });
   row.append(line,btn);
   return row;
  }));
  if(!this.#entries.length)this.#list.append(node('li','dh-empty','No snapshots yet.'));
 }
 #paint(){
  if(!this.#board)return;
  const tooLong=this.#draft.length>MAX_TEXT;
  this.#text.setAttribute('aria-invalid',String(tooLong));
  this.#save.disabled=!this.#valid()||this.#entries.length>=MAX_SNAPSHOTS||this.#entries[0]?.text===this.#draft;
  this.#undo.disabled=this.#before===null;
  for(const btn of this.#list.querySelectorAll('button[data-id]')){
   const e=this.#entries.find(x=>x.id===Number(btn.dataset.id));
   btn.disabled=e.text===this.#draft;
   btn.closest('li').toggleAttribute('data-active',e.id===this.#active);
  }
  this.#announce(tooLong?'Draft exceeds 4,000 characters. Edit to save a snapshot.':`${this.#entries.length} of 12 snapshots · This page only.`);
 }
}
if(!customElements.get('koma-draft-history'))customElements.define('koma-draft-history',KomaDraftHistory);
