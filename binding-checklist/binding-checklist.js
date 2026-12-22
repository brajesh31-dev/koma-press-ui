const element=(tag,klass,text)=>{
 const n=document.createElement(tag);
 if(klass)n.className=klass;if(text!==undefined)n.textContent=text;return n;
};
function validate(branches){
 if(!Array.isArray(branches))throw new TypeError('Provide a branches array.');
 const branchIds=new Set(),leafIds=new Set();
 return branches.map(branch=>{
  if(typeof branch?.id!=='string'||!branch.id.trim()||branchIds.has(branch.id)||!Array.isArray(branch.leaves))throw new TypeError('Branches require unique nonempty ids and leaves.');
  branchIds.add(branch.id);
  return {id:branch.id,label:String(branch.label??branch.id),leaves:branch.leaves.map(leaf=>{
   if(typeof leaf?.id!=='string'||!leaf.id.trim()||leafIds.has(leaf.id))throw new TypeError('Leaves require unique nonempty ids.');
   leafIds.add(leaf.id);
   return {id:leaf.id,label:String(leaf.label??leaf.id),fixed:leaf.fixed===true,checked:leaf.fixed===true||leaf.checked===true};
  })};
 });
}
function checkbox(label,klass){
 const container=element('label',klass),input=element('input'),text=element('span','',label);
 input.type='checkbox';container.append(input,text);
 return {container,input,text};
}
const same=(a,b)=>a.length===b.length&&a.every((v,i)=>v===b[i]);
export class KomaBindingChecklist extends HTMLElement{
 #branches=[];#form;#groups;#master;#undo;#status;#leaves=[];#rows=[];#history=[];#last=[];
 get selected(){return this.#form?new FormData(this.#form).getAll('binding'):[];}
 get form(){return this.#form;}
 set branches(value){
  this.#branches=validate(value);
  this.#history=[];
  this.#rebuild();
 }
 connectedCallback(){
  if(this.#form)return;
  this.#form=element('form','bc-form');
  this.#master=checkbox('All editable entries','bc-master');
  this.#groups=element('div','bc-groups');
  this.#status=element('p','bc-status');this.#status.setAttribute('role','status');
  const actions=element('div','bc-actions');
  this.#undo=element('button','','Undo');this.#undo.type='button';
  const reset=element('button','','Reset checklist');reset.type='reset';
  actions.append(this.#undo,reset);
  this.#form.append(this.#master.container,this.#groups,actions,this.#status);
  this.append(this.#form);
  this.#master.input.addEventListener('change',()=>this.#toggle(this.#leaves,this.#master.input.checked,'all'));
  this.#form.addEventListener('submit',event=>event.preventDefault());
  this.#form.addEventListener('reset',event=>{
   // The native reset controls every field in the same form. Observe it afterward.
   requestAnimationFrame(()=>{if(!event.defaultPrevented)this.#commit('reset');});
  });
  this.#undo.addEventListener('click',()=>{
   const state=this.#history.pop();if(!state)return;
   this.#leaves.forEach((leaf,i)=>{if(!leaf.disabled)leaf.checked=state[i];});
   this.#last=this.#read();this.#update();this.#emit('undo');
   if(this.#undo.disabled)this.#master.input.focus();
  });
  this.#rebuild();
 }
 #rebuild(){
  if(!this.#groups)return;
  this.#leaves=[];this.#rows=[];
  this.#groups.replaceChildren(...this.#branches.map(branch=>{
   const branchGroup=element('fieldset','bc-branch');branchGroup.dataset.branch=branch.id;
   const legend=element('legend','',branch.label);
   const parent=checkbox('All in '+branch.label,'bc-parent');
   const list=element('ul','bc-leaves');
   const branches=[];
   for(const leaf of branch.leaves){
    const child=checkbox(leaf.label,'bc-leaf');
    child.input.name='binding';child.input.value=leaf.id;
    child.input.defaultChecked=leaf.checked;child.input.checked=leaf.checked;
    if(leaf.fixed){
     child.input.disabled=true;
     child.container.append(element('small','bc-fixed','Required · fixed'));
    }
    child.input.addEventListener('change',()=>this.#commit('leaf'));
    this.#leaves.push(child.input);branches.push(child.input);
    const line=element('li');line.append(child.container);list.append(line);
   }
   parent.input.addEventListener('change',()=>this.#toggle(branches,parent.input.checked,'branch'));
   this.#rows.push({input:parent.input,leaves:branches});
   branchGroup.append(legend,parent.container,list);
   return branchGroup;
  }));
  this.#last=this.#read();this.#update();
 }
 #read(){return this.#leaves.map(node=>node.checked);}
 #toggle(leaves,value,action){
  for(const item of leaves)if(!item.disabled)item.checked=value;
  this.#commit(action);
 }
 #commit(action){
  const state=this.#read();
  const changed=!same(this.#last,state);
  if(changed){
   this.#history.push(this.#last);
   if(this.#history.length>20)this.#history.shift();
   this.#last=state;
  }
  this.#update();if(changed)this.#emit(action);
 }
 #rollUp(parent,leaves){
  const open=leaves.filter(item=>!item.disabled),selected=open.filter(item=>item.checked).length;
  parent.disabled=!open.length;
  parent.indeterminate=selected>0&&selected<open.length;
  parent.checked=open.length>0&&selected===open.length;
 }
 #update(){
  this.#rollUp(this.#master.input,this.#leaves);
  for(const {input,leaves} of this.#rows)this.#rollUp(input,leaves);
  this.#undo.disabled=!this.#history.length;
  const available=this.#leaves.filter(leaf=>!leaf.disabled),fixed=this.#leaves.length-available.length;
  this.#status.textContent=`${this.selected.length} of ${available.length} editable checked${fixed?` · ${fixed} fixed required`:''}.`;
 }
 #emit(action){
  this.dispatchEvent(new CustomEvent('koma-binding-checklist',{bubbles:true,composed:true,detail:{action,selected:this.selected}}));
 }
}
if(!customElements.get('koma-binding-checklist'))customElements.define('koma-binding-checklist',KomaBindingChecklist);
