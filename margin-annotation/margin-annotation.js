const passages = [
  {id:'p1',text:'The last train crossed the iron bridge at dawn.'},
  {id:'p2',text:'At the station, the new edition waited beneath a red ribbon.'},
  {id:'p3',text:'The printer counted each sheet before closing the crate.'},
  {id:'p4',text:'By evening, the bookshop window held its first copy.'}
];
class MarginAnnotation extends HTMLElement {
  #notes = new Map(); #active = 'p1'; #undo = null;
  connectedCallback(){
    if(this.firstElementChild)return;
    this.innerHTML='<section class="annotation"><div class="art"><img src="margin-annotation-desk.webp" alt="Ink-stained editorial desk with a manuscript and pencilled margin marks" width="1200" height="600"><b>PROOF / MARGIN 08</b></div><div class="page"><header><p class="kicker">KOMA PRESS · READING ROOM</p><h1>Margin Annotation</h1><p>Choose a passage and leave an editorial note. The note stays attached to the passage, not its display position.</p></header><form><fieldset><legend>Passages</legend><div class="passages"></div></fieldset><label for="note-editor">Editorial note <span class="limit">0 / 180</span></label><textarea id="note-editor" maxlength="180" rows="3" required placeholder="What needs attention?"></textarea><div class="buttons"><button type="submit">Save note</button><button type="button" class="undo" disabled>Undo removal</button><button type="reset">Reset all</button></div><input type="hidden" name="annotations" value="[]"><p class="status" role="status" aria-live="polite">No notes yet.</p><h2>Margin notes</h2><ol class="notes"></ol></form></div></section>';
    this.querySelector('.passages').replaceChildren(...passages.map((p,i)=>{
      const label=document.createElement('label'); label.className='passage';
      const input=document.createElement('input');input.type='radio';input.name='passage';input.value=p.id;input.checked=i===0;input.defaultChecked=i===0;
      const number=document.createElement('span');number.className='number';number.textContent=String(i+1).padStart(2,'0');
      const sentence=document.createElement('span');sentence.className='sentence';sentence.textContent=p.text;
      const marker=document.createElement('span');marker.className='marker';marker.setAttribute('aria-hidden','true');
      label.append(input,number,sentence,marker);return label;
    }));
    const form=this.querySelector('form'),editor=this.querySelector('textarea');
    form.addEventListener('change',e=>{if(e.target.name==='passage'){this.#active=e.target.value;this.#select();}});
    editor.addEventListener('input',()=>{editor.setCustomValidity('');this.#limit();});
    form.addEventListener('submit',e=>{
      e.preventDefault();const note=editor.value.trim();if(!note||note.length>180){editor.setCustomValidity('Enter a note between 1 and 180 characters.');editor.reportValidity();return}
      const changed=this.#notes.get(this.#active)!==note;
      if(changed){this.#notes.set(this.#active,note);this.#changed('save','Note saved.');}else this.#status('Note unchanged.');
    });
    form.addEventListener('reset',e=>{e.preventDefault();const changed=this.#notes.size>0;this.#notes.clear();this.#active='p1';this.#undo=null;this.#select();changed?this.#changed('reset','All notes cleared.'):this.#render('No notes yet.');});
    this.querySelector('.undo').addEventListener('click',()=>{if(!this.#undo)return;const {id,note}=this.#undo;this.#undo=null;if(this.#notes.has(id)){this.#render('A newer note exists; nothing overwritten.');return;}this.#notes.set(id,note);this.#changed('undo','Removed note restored.');this.#select();});
    this.#select();this.#render('No notes yet.');
  }
  get annotations(){return passages.filter(p=>this.#notes.has(p.id)).map(p=>({id:p.id,passage:p.text,note:this.#notes.get(p.id)}));}
  #status(t){this.querySelector('.status').textContent=t;}
  #limit(){const e=this.querySelector('textarea');this.querySelector('.limit').textContent=e.value.length+' / 180';}
  #select(){for(const e of this.querySelectorAll('input[type=radio]'))e.checked=e.value===this.#active;const editor=this.querySelector('textarea');editor.value=this.#notes.get(this.#active)||'';editor.setCustomValidity('');this.#limit();}
  #changed(source,message){this.#render(message);this.dispatchEvent(new CustomEvent('koma-annotations-change',{bubbles:true,detail:{source,annotations:this.annotations}}));}
  #render(message){
    const data=this.annotations;
    this.querySelector('input[type=hidden]').value=JSON.stringify(data);
    this.querySelector('.undo').disabled=!this.#undo;
    for(const label of this.querySelectorAll('.passage')){const noted=this.#notes.has(label.querySelector('input').value);label.classList.toggle('noted',noted);label.querySelector('.marker').textContent=noted?'NOTE':'';}
    const list=this.querySelector('.notes');list.replaceChildren(...data.map(n=>{
      const li=document.createElement('li');const quote=document.createElement('blockquote');quote.textContent=n.passage;
      const note=document.createElement('p');note.textContent=n.note;const actions=document.createElement('div');actions.className='buttons';
      const edit=document.createElement('button');edit.type='button';edit.textContent='Edit';edit.setAttribute('aria-label','Edit note '+n.id);
      edit.addEventListener('click',()=>{this.#active=n.id;this.#select();this.querySelector('textarea').focus();});
      const remove=document.createElement('button');remove.type='button';remove.textContent='Remove';remove.setAttribute('aria-label','Remove note '+n.id);
      remove.addEventListener('click',()=>{this.#undo={id:n.id,note:n.note};this.#notes.delete(n.id);if(this.#active===n.id)this.#select();this.#changed('remove','Note removed. Undo is available.');this.querySelector('.undo').focus();});
      actions.append(edit,remove);li.append(quote,note,actions);return li;
    }));
    this.#status(message+' '+data.length+' of '+passages.length+' passages annotated.');
  }
}
if(!customElements.get('koma-margin-annotation'))customElements.define('koma-margin-annotation',MarginAnnotation);
