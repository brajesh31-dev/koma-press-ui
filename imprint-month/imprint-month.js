const months=['January','February','March','April','May','June','July','August','September','October','November','December'];
function parse(value){
  const match=/^(\d{4})-(0[1-9]|1[0-2])$/.exec(value);
  return match&&Number(match[1])>0 ? Number(match[1])*12+Number(match[2])-1 : null;
}
const yearOf=serial=>Math.floor(serial/12);
const code=serial=>String(yearOf(serial)).padStart(4,'0')+'-'+String(serial%12+1).padStart(2,'0');
const title=serial=>months[serial%12]+' '+yearOf(serial);

export class KomaImprintMonth extends HTMLElement {
  #input; #grid; #prev; #next; #year; #status; #error; #buttons=[]; #listeners;
  #start; #end; #shown; #previous; #showError=false;

  get value(){
    const current=this.#serial();
    return current===null ? null : code(current);
  }

  connectedCallback(){
    this.#input=this.querySelector('input[name]');
    this.#grid=this.querySelector('[data-months]');
    this.#prev=this.querySelector('[data-prev]');
    this.#next=this.querySelector('[data-next]');
    this.#year=this.querySelector('[data-year]');
    this.#status=this.querySelector('[data-status]');
    this.#error=this.querySelector('[data-error]');
    if([this.#input,this.#grid,this.#prev,this.#next,this.#year,this.#status,this.#error].some(node=>!node))return;
    this.#start=parse(this.#input.getAttribute('min'))??12;
    this.#end=parse(this.#input.getAttribute('max'))??(9999*12+11);
    if(this.#end<this.#start)return;
    if(this.#input.type==='text'){
      this.#input.pattern='[0-9]{4}-(0[1-9]|1[0-2])';
      this.#input.placeholder='YYYY-MM';
    }
    this.#shown=yearOf(this.#serial()??this.#start);
    this.#previous=this.value;
    this.#listeners?.abort();this.#listeners=new AbortController();
    const opts={signal:this.#listeners.signal};
    this.#buttons=months.map((name,index)=>{
      const button=document.createElement('button');
      button.type='button';
      button.dataset.month=String(index);
      button.textContent=name.slice(0,3);
      return button;
    });
    this.#grid.replaceChildren(...this.#buttons);
    this.#grid.addEventListener('click',event=>{
      const button=event.target.closest('button[data-month]');
      if(button)this.#choose(this.#shown*12+Number(button.dataset.month));
    },opts);
    this.#grid.addEventListener('keydown',event=>this.#keys(event),opts);
    this.#prev.addEventListener('click',()=>this.#browse(-1),opts);
    this.#next.addEventListener('click',()=>this.#browse(1),opts);
    this.#input.addEventListener('input',()=>this.#inputChanged(false),opts);
    this.#input.addEventListener('change',()=>this.#inputChanged(true),opts);
    this.#input.addEventListener('invalid',()=>{this.#showError=true;this.#inputChanged(false);},opts);
    this.#input.form?.addEventListener('submit',event=>{
      if(this.value!==null)return;
      event.preventDefault();
      this.#showError=true;this.#inputChanged(false);
      this.#input.reportValidity();this.#input.focus();
    },opts);
    this.#input.form?.addEventListener('reset',event=>requestAnimationFrame(()=>{
      if(event.defaultPrevented||!this.isConnected)return;
      this.#input.setCustomValidity('');
      this.#showError=false;
      this.#previous=this.value;
      this.#shown=yearOf(this.#serial()??this.#start);
      this.#render();
    }),opts);
    this.#inputChanged(false);
  }

  disconnectedCallback(){this.#listeners?.abort();}

  #serial(){
    const value=parse(this.#input?.value);
    return value!==null&&value>=this.#start&&value<=this.#end ? value : null;
  }
  #inputChanged(commit){
    const value=this.#serial();
    if(value!==null)this.#shown=yearOf(value);
    this.#input.setCustomValidity(value===null?'Choose an edition month within the allowed range.':'');
    if(commit)this.#showError=value===null;
    this.#render();
    if(commit)this.#emit('direct');
  }
  #browse(delta){
    const year=this.#shown+delta;
    if(year<yearOf(this.#start)||year>yearOf(this.#end))return;
    this.#shown=year;
    this.#render();
  }
  #choose(serial,focus=false){
    if(serial<this.#start||serial>this.#end)return;
    const previous=this.#input.value;
    this.#input.value=code(serial);
    this.#showError=false;
    this.#shown=yearOf(serial);
    this.#input.setCustomValidity('');
    this.#render();
    if(focus)this.#buttons[serial%12].focus();
    if(previous!==this.#input.value)this.#input.dispatchEvent(new Event('input',{bubbles:true}));
    this.#emit('calendar');
  }
  #keys(event){
    const button=event.target.closest('button[data-month]');
    if(!button||event.altKey||event.ctrlKey||event.metaKey||event.shiftKey)return;
    const active=this.#shown*12+Number(button.dataset.month);
    const destinations={
      ArrowLeft:active-1,ArrowRight:active+1,ArrowUp:active-4,ArrowDown:active+4,
      Home:this.#shown*12,End:this.#shown*12+11,PageUp:active-12,PageDown:active+12
    };
    if(!Object.hasOwn(destinations,event.key))return;
    event.preventDefault();
    this.#choose(Math.max(this.#start,Math.min(this.#end,destinations[event.key])),true);
  }
  #render(){
    const selection=this.#serial();
    this.#year.textContent=String(this.#shown);
    this.#grid.setAttribute('aria-label','Choose a month in '+this.#shown);
    this.#prev.setAttribute('aria-disabled',String(this.#shown<=yearOf(this.#start)));
    this.#next.setAttribute('aria-disabled',String(this.#shown>=yearOf(this.#end)));
    const first=Math.max(this.#start,this.#shown*12);
    const reachable=selection!==null&&yearOf(selection)===this.#shown ? selection:first;
    for(const [index,button] of this.#buttons.entries()){
      const serial=this.#shown*12+index;
      button.disabled=serial<this.#start||serial>this.#end;
      button.tabIndex=serial===reachable?0:-1;
      button.setAttribute('aria-label',title(serial));
      button.setAttribute('aria-pressed',String(serial===selection));
    }
    const label=selection===null?'No valid edition month selected.':title(selection)+' selected.';
    if(this.#status.textContent!==label)this.#status.textContent=label;
    const invalid=this.#showError&&selection===null;
    this.#input.setAttribute('aria-invalid',String(invalid));
    this.#error.hidden=!invalid;
    this.#error.textContent=invalid?`Choose a month from ${title(this.#start)} to ${title(this.#end)}.`:'';
  }
  #emit(source){
    const value=this.value;
    if(value===null||value===this.#previous)return;
    this.#previous=value;
    this.dispatchEvent(new CustomEvent('koma-imprint-change',{bubbles:true,detail:{value,source}}));
  }
}
if(!customElements.get('koma-imprint-month'))customElements.define('koma-imprint-month',KomaImprintMonth);
