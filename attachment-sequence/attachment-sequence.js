const node=(tag,text,cls)=>{const n=document.createElement(tag);if(text!==undefined)n.textContent=text;if(cls)n.className=cls;return n};
export class KomaAttachmentSequence extends HTMLElement{
 #files=[];#previous=null;#picker;#list;#status;#undo;#form;#id=0;
 get files(){return this.#files.map(row=>row.file)}
 get maxFiles(){const n=Number(this.getAttribute('max-files')||6);return Number.isSafeInteger(n)&&n>0&&n<=30?n:6}
 connectedCallback(){
  if(this.#picker){this.#bind();return}
  this.innerHTML='<div class="as-tools"><label>Choose local attachments<input type="file" multiple></label><button type="button" data-action="undo" disabled>Undo change</button></div><p class="as-status" role="status" aria-live="polite">No files chosen.</p><ol class="as-list" aria-label="Attachment order"></ol><p class="as-help">Use Move up and Move down to set the submitted file order. No upload occurs in this demo.</p>';
  this.#picker=this.querySelector('input');this.#list=this.querySelector('ol');this.#status=this.querySelector('.as-status');this.#undo=this.querySelector('[data-action=undo]');
  this.#picker.addEventListener('change',()=>{const incoming=Array.from(this.#picker.files),available=this.maxFiles-this.#files.length;this.#picker.value='';if(!incoming.length)return;if(available<=0){this.#render('File limit reached. Remove a file first.');return}this.#remember();this.#files.push(...incoming.slice(0,available).map(file=>({file,id:++this.#id})));this.#render(incoming.length>available?'Added '+available+'; '+(incoming.length-available)+' exceed the limit.':undefined);this.#emit('add')});
  this.#undo.addEventListener('click',()=>{if(!this.#previous)return;this.#files=this.#previous;this.#previous=null;this.#render();this.#picker.focus();this.#emit('undo')});
  this.#list.addEventListener('click',e=>{const button=e.target.closest('button[data-job]');if(!button||button.disabled)return;const row=button.closest('li'),id=Number(row.dataset.id),i=this.#files.findIndex(x=>x.id===id);if(i<0)return;const action=button.dataset.job;this.#remember();if(action==='remove'){this.#files.splice(i,1);this.#render();const target=this.#list.children[Math.min(i,this.#files.length-1)]?.querySelector('[data-job=remove]');(target||this.#picker).focus()}else{const j=i+(action==='up'?-1:1);if(j<0||j>=this.#files.length)return;[this.#files[i],this.#files[j]]=[this.#files[j],this.#files[i]];this.#render();const target=this.#list.children[j]?.querySelector('[data-job='+action+']');if(target?.disabled)this.#list.children[j]?.querySelector('[data-job='+(action==='up'?'down':'up')+']')?.focus();else target?.focus()}this.#emit(action)});
  this.#bind();this.#render();
 }
 disconnectedCallback(){this.#form?.removeEventListener('formdata',this.#formdata);this.#form?.removeEventListener('reset',this.#reset);this.#form=null}
 #bind(){this.#form=this.#picker.form;this.#form?.addEventListener('formdata',this.#formdata);this.#form?.addEventListener('reset',this.#reset)}
 #formdata=e=>{const name=this.getAttribute('name')||'attachments';for(const {file} of this.#files)e.formData.append(name,file,file.name)};
 #reset=e=>queueMicrotask(()=>{if(!e.defaultPrevented){this.#files=[];this.#previous=null;this.#picker.value='';this.#render()}});
 #remember(){this.#previous=[...this.#files]}
 #emit(source){this.dispatchEvent(new CustomEvent('koma-attachments-change',{bubbles:true,detail:{files:this.files,source}}))}
 #render(message){this.#list.replaceChildren();this.#files.forEach((item,i)=>{const li=node('li');li.dataset.id=String(item.id);const slip=node('div',undefined,'as-slip');slip.append(node('b',String(i+1).padStart(2,'0')),node('span',item.file.name),node('small',item.file.size+' B'));const buttons=node('div',undefined,'as-row-actions');for(const [job,label,disabled] of [['up','Move up',i===0],['down','Move down',i===this.#files.length-1],['remove','Remove',false]]){const b=node('button',label);b.type='button';b.dataset.job=job;b.disabled=disabled;b.setAttribute('aria-label',label+' '+item.file.name+' from position '+(i+1));buttons.append(b)}li.append(slip,buttons);this.#list.append(li)});this.#undo.disabled=this.#previous===null;this.#status.textContent=message??(this.#files.length?this.#files.length+' of '+this.maxFiles+' files selected in order.':'No files chosen.')}
}
if(!customElements.get('koma-attachment-sequence'))customElements.define('koma-attachment-sequence',KomaAttachmentSequence);
