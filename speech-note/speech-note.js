const countText=text=>typeof Intl.Segmenter==='function'?[...new Intl.Segmenter(undefined,{granularity:'grapheme'}).segment(text)].length:Array.from(text).length;
class KomaSpeechNote extends HTMLElement{
 #field;#form;#undo=null;#proofValue=null;#listeners;#limit=140;
 connectedCallback(){
  if(this.#listeners)return;
  this.#field=this.querySelector('textarea');this.#form=this.querySelector('form');if(!this.#field||!this.#form)return;
  this.#limit=Math.max(1,Math.min(1000,Number(this.getAttribute('limit'))||140));
  this.#listeners=new AbortController();const opts={signal:this.#listeners.signal};
  this.#field.addEventListener('input',()=>{this.#undo=null;this.#sync();},opts);
  this.#form.addEventListener('submit',e=>{e.preventDefault();this.commit();},opts);
  this.querySelector('.clear').addEventListener('click',()=>{
   if(this.#field.value==='')return;
   this.#undo=this.#field.value;this.#showEditor();this.#field.value='';this.#sync();this.#field.focus();this.#setStatus('Line cleared. Undo is available.');
  },opts);
  this.querySelector('.undo').addEventListener('click',()=>{
   if(this.#undo===null)return;
   this.#field.value=this.#undo;this.#undo=null;this.#showEditor();this.#sync();this.#field.focus();this.#setStatus('Cleared line restored.');
  },opts);
  this.querySelector('.edit').addEventListener('click',()=>{this.#showEditor();this.#field.focus();this.#setStatus('Editing the proof.');},opts);
  this.#form.addEventListener('reset',()=>{queueMicrotask(()=>{this.#undo=null;this.#proofValue=null;this.#showEditor();this.#sync();});},opts);
  this.#sync();
 }
 disconnectedCallback(){this.#listeners?.abort();this.#listeners=null;}
 get value(){return this.#field?.value??'';}
 set value(text){if(!this.#field)return;this.#field.value=String(text);this.#undo=null;this.#showEditor();this.#sync();}
 get proof(){return this.#proofValue;}
 #setStatus(text){this.querySelector('.status').textContent=text;}
 #showEditor(){this.querySelector('.bubble').hidden=false;this.querySelector('.proof').hidden=true;this.querySelector('.stamp').classList.remove('active');this.querySelector('.commit').disabled=false;}
 #sync(){
  const n=countText(this.value), invalid=n>this.#limit, empty=!this.value.trim();
  this.querySelector('#count').textContent=n+' / '+this.#limit;
  this.querySelector('.fill').style.width=Math.min(100,n/this.#limit*100)+'%';
  this.querySelector('.bubble').toggleAttribute('data-invalid',invalid);
  this.#field.setAttribute('aria-invalid',String(invalid));
  this.querySelector('.error').textContent=invalid?'Remove '+(n-this.#limit)+' character'+(n-this.#limit===1?'':'s')+' to fit the proof.':'';
  this.querySelector('.commit').disabled=empty||invalid||this.querySelector('.bubble').hidden;
  this.querySelector('.clear').disabled=this.value==='';
  this.querySelector('.undo').disabled=this.#undo===null;
  this.#field.style.height='auto';this.#field.style.height=Math.min(190,Math.max(75,this.#field.scrollHeight))+'px';
 }
 commit(){
  const n=countText(this.value);
  if(!this.value.trim()||n>this.#limit){this.#sync();return false;}
  const changed=this.#proofValue!==this.value;this.#proofValue=this.value;
  this.querySelector('.proof p').textContent=this.value;
  this.querySelector('.bubble').hidden=true;this.querySelector('.proof').hidden=false;
  const stamp=this.querySelector('.stamp');stamp.classList.remove('active');void stamp.offsetWidth;stamp.classList.add('active');
  this.querySelector('.commit').disabled=true;this.querySelector('.edit').focus();
  this.#setStatus('Proof set locally. Nothing was sent.');
  if(changed)this.dispatchEvent(new CustomEvent('koma-note',{bubbles:true,detail:{value:this.#proofValue,count:n}}));return true;
 }
}
if(!customElements.get('koma-speech-note'))customElements.define('koma-speech-note',KomaSpeechNote);
export {KomaSpeechNote,countText};
