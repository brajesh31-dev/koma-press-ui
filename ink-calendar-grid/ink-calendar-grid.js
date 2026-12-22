const monthName = new Intl.DateTimeFormat('en-GB',{month:'long',year:'numeric',timeZone:'UTC'});
const fullDate = new Intl.DateTimeFormat('en-GB',{weekday:'long',day:'numeric',month:'long',year:'numeric',timeZone:'UTC'});
function date(y,m,d){
  const result=new Date(0);
  result.setUTCFullYear(y,m,d);
  return result;
}
function format(value){
  return `${String(value.getUTCFullYear()).padStart(4,'0')}-${String(value.getUTCMonth()+1).padStart(2,'0')}-${String(value.getUTCDate()).padStart(2,'0')}`;
}
function parse(value){
  if(typeof value!=='string' || !/^\d{4}-\d{2}-\d{2}$/.test(value) || value.startsWith('0000')) return null;
  const [y,m,d]=value.split('-').map(Number), parsed=date(y,m-1,d);
  return format(parsed)===value ? parsed : null;
}
const firstOf = value => date(value.getUTCFullYear(),value.getUTCMonth(),1);
const lastOf = value => date(value.getUTCFullYear(),value.getUTCMonth()+1,0);
const daysFrom = (value,count)=>date(value.getUTCFullYear(),value.getUTCMonth(),value.getUTCDate()+count);
const mondayIndex = value=>(value.getUTCDay()+6)%7;
function monthsFrom(value,count){
  const head=date(value.getUTCFullYear(),value.getUTCMonth()+count,1);
  return date(head.getUTCFullYear(),head.getUTCMonth(),Math.min(value.getUTCDate(),lastOf(head).getUTCDate()));
}
const clamp = (value,min,max)=> value<min ? min : value>max ? max : value;

export class KomaInkCalendar extends HTMLElement {
  #abort;
  #days;
  #heading;
  #previous;
  #next;
  #reset;
  #input;
  #status;
  #initial;
  #value = '';
  #active;
  #min;
  #max;
  #unavailable;
  #drawnMonth='';

  connectedCallback(){
    if(this.#abort) return;
    this.#days=this.querySelector('[data-calendar-days]');
    this.#heading=this.querySelector('[data-calendar-month]');
    if(!this.#days || !this.#heading) return;
    this.#previous=this.querySelector('button[data-calendar-prev]');
    this.#next=this.querySelector('button[data-calendar-next]');
    this.#reset=this.querySelector('button[data-calendar-reset]');
    this.#input=this.querySelector('input[type=hidden][data-calendar-value]');
    this.#status=this.querySelector('[data-calendar-status]');
    this.#min=parse(this.getAttribute('min')) ?? date(1,0,1);
    this.#max=parse(this.getAttribute('max')) ?? date(9999,11,31);
    if(this.#max<this.#min) this.#max=this.#min;
    this.#unavailable=new Set((this.getAttribute('unavailable')||'').trim().split(/\s+/)
      .filter(value=>parse(value)));
    const initial=parse(this.getAttribute('value'));
    this.#initial=initial && this.#enabled(initial) ? format(initial) : '';
    this.#value=this.#initial;
    const today=new Date();
    this.#active=clamp(initial ?? date(today.getUTCFullYear(),today.getUTCMonth(),today.getUTCDate()),this.#min,this.#max);
    this.#abort = new AbortController();
    const {signal}=this.#abort;
    for(const [button,action] of [[this.#previous,()=>this.#goMonth(-1)],[this.#next,()=>this.#goMonth(1)],[this.#reset,()=>this.#restore(true)]]){
      if(!button) continue;
      button.disabled=false;
      button.addEventListener('click',action,{signal});
    }
    this.#days.addEventListener('focusin',event=>{
      const day=parse(event.target.dataset.date);
      if(day && format(day)!==format(this.#active)){this.#active=day;this.#draw(false);}
    },{signal});
    this.#days.addEventListener('click',event=>{
      const button=event.target.closest('button[data-date]');
      if(button) this.#choose(button.dataset.date,true);
    },{signal});
    this.#days.addEventListener('keydown',event=>this.#key(event),{signal});
    this.closest('form')?.addEventListener('reset',()=>queueMicrotask(()=>{
      if(!signal.aborted) this.#restore(false);
    }),{signal});
    this.#drawnMonth='';
    this.#draw(false);
  }

  disconnectedCallback(){this.#abort?.abort();this.#abort=undefined;}

  get value(){return this.#value;}
  setValue(value){
    if(!this.#abort || (value!=='' && !this.#enabled(parse(value)))) return false;
    return this.#choose(value,false);
  }

  #enabled(day){return day!==null && day>=this.#min && day<=this.#max && !this.#unavailable.has(format(day));}

  #choose(value,notify){
    const day=parse(value);
    if(value!=='' && !this.#enabled(day)) return false;
    const previous=this.#value;
    const hasGridFocus=this.#days.contains(this.ownerDocument.activeElement);
    this.#value=value;
    if(day) this.#active=day;
    this.#draw(hasGridFocus);
    if(notify && value!==previous) this.#emit();
    return true;
  }

  #emit(){
    this.dispatchEvent(new CustomEvent('koma-calendar',{detail:{value:this.#value},bubbles:true,composed:true}));
  }

  #restore(notify){
    const previous=this.#value;
    this.#value=this.#initial;
    const today=new Date();
    this.#active=clamp(parse(this.#value) ?? date(today.getUTCFullYear(),today.getUTCMonth(),today.getUTCDate()),this.#min,this.#max);
    this.#draw(this.#days.contains(this.ownerDocument.activeElement));
    if(notify && previous!==this.#value) this.#emit();
  }

  #goMonth(offset){
    if((offset<0 && firstOf(this.#active)<=firstOf(this.#min)) || (offset>0 && firstOf(this.#active)>=firstOf(this.#max))) return;
    this.#active=clamp(monthsFrom(this.#active,offset),firstOf(this.#min),lastOf(this.#max));
    this.#draw(false);
  }

  #key(event){
    if(!event.target.matches('button[data-date]')) return;
    const hot={ArrowRight:1,ArrowLeft:-1,ArrowDown:7,ArrowUp:-7};
    let target;
    if(Object.hasOwn(hot,event.key)) target=daysFrom(this.#active,hot[event.key]);
    else if(event.key==='Home') target=daysFrom(this.#active,-mondayIndex(this.#active));
    else if(event.key==='End') target=daysFrom(this.#active,6-mondayIndex(this.#active));
    else if(event.key==='PageUp' || event.key==='PageDown') target=monthsFrom(this.#active,(event.key==='PageUp'?-1:1)*(event.shiftKey?12:1));
    else return;
    event.preventDefault();
    this.#active=clamp(target,firstOf(this.#min),lastOf(this.#max));
    this.#draw(true);
  }

  #draw(focus){
    const active=format(this.#active);
    const key=active.slice(0,7);
    if(key!==this.#drawnMonth){
      this.#drawnMonth=key;
      this.#heading.textContent=monthName.format(this.#active);
      const start=firstOf(this.#active), end=lastOf(this.#active);
      const first=mondayIndex(start);
      const doc=this.ownerDocument;
      const rows=doc.createDocumentFragment();
      for(let r=0;r<6;r++){
        const row=doc.createElement('tr');
        for(let c=0;c<7;c++){
          const index=r*7+c-first+1;
          const cell=doc.createElement('td');
          if(index>=1 && index<=end.getUTCDate()){
            const day=date(start.getUTCFullYear(),start.getUTCMonth(),index);
            const button=doc.createElement('button');
            button.type='button';
            button.dataset.date=format(day);
            button.textContent=String(index);
            button.setAttribute('aria-label',fullDate.format(day));
            button.setAttribute('aria-disabled',String(!this.#enabled(day)));
            cell.append(button);
          } else cell.dataset.blank='';
          row.append(cell);
        }
        rows.append(row);
      }
      this.#days.replaceChildren(rows);
    }
    let activeButton;
    for(const button of this.#days.querySelectorAll('button[data-date]')){
      const isActive=button.dataset.date===active;
      button.tabIndex=isActive ? 0 : -1;
      button.parentElement.setAttribute('aria-selected',String(button.dataset.date===this.#value));
      if(isActive) activeButton=button;
    }
    this.#previous?.setAttribute('aria-disabled',String(firstOf(this.#active)<=firstOf(this.#min)));
    this.#next?.setAttribute('aria-disabled',String(firstOf(this.#active)>=firstOf(this.#max)));
    if(this.#input) this.#input.value=this.#value;
    if(this.#status){
      const label=this.#value ? `Selected ${fullDate.format(parse(this.#value))}.` : 'No date selected.';
      if(this.#status.textContent!==label) this.#status.textContent=label;
    }
    if(focus) activeButton?.focus({preventScroll:true});
  }
}
if(!customElements.get('koma-ink-calendar')) customElements.define('koma-ink-calendar',KomaInkCalendar);
document.querySelector('.calendar-demo .calendar-example')?.addEventListener('submit',event=>event.preventDefault());
