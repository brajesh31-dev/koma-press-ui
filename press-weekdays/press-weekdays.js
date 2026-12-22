const day = 86_400_000;
const maxDays = 31;
const dateFormat = new Intl.DateTimeFormat('en-GB',{weekday:'short',day:'numeric',month:'short',timeZone:'UTC'});

export function recurringDates(startMs, endMs, weekdays) {
  if (!Number.isFinite(startMs) || !Number.isFinite(endMs) || endMs<startMs ||
      (endMs-startMs)/day>=maxDays || startMs%day || endMs%day || Math.abs(startMs)>8.64e15 || Math.abs(endMs)>8.64e15) return [];
  const chosen=new Set(weekdays);
  const dates=[];
  for(let ms=startMs;ms<=endMs;ms+=day){
    const date=new Date(ms);
    if(chosen.has(date.getUTCDay()))dates.push(date.toISOString().slice(0,10));
  }
  return dates;
}

export class KomaPressWeekdays extends HTMLElement {
  #form;
  #first;
  #last;
  #days;
  #controller;
  #baseline;
  #applied=false;

  connectedCallback(){
    if(this.#controller)return;
    this.#form=this.querySelector('form');
    this.#first=this.#form?.querySelector('input[type=date][name=start]');
    this.#last=this.#form?.querySelector('input[type=date][name=end]');
    this.#days=[...this.querySelectorAll('input[type=checkbox][name=weekday]')];
    if(!this.#first||!this.#last||!this.#days.length)return;
    this.#controller=new AbortController();
    const {signal}=this.#controller;
    this.#baseline=this.#snapshot();
    this.#applied=false;
    this.#form.addEventListener('input',()=>this.#render(),{signal});
    this.#form.addEventListener('reset',event=>setTimeout(()=>{
      if(signal.aborted||event.defaultPrevented)return;
      this.#baseline=this.#snapshot();this.#applied=false;this.#render();
    },0),{signal});
    this.querySelector('[data-cancel]')?.addEventListener('click',()=>{
      this.#first.value=this.#baseline.start;
      this.#last.value=this.#baseline.end;
      for(const day of this.#days)day.checked=this.#baseline.weekdays.includes(Number(day.value));
      this.#render();
      this.#first.focus({preventScroll:true});
    },{signal});
    this.#form.addEventListener('submit',event=>{
      event.preventDefault();
      const rule=this.rule;
      if(!rule||!rule.dates.length||(this.#applied&&!this.#dirty()))return;
      this.#baseline=this.#snapshot();
      this.#applied=true;
      this.#render();
      this.dispatchEvent(new CustomEvent('koma-press-rule',{bubbles:true,detail:rule}));
    },{signal});
    this.#render();
  }

  disconnectedCallback(){this.#controller?.abort();this.#controller=undefined;}

  #snapshot(){
    return {start:this.#first.value,end:this.#last.value,weekdays:this.#days.filter(e=>e.checked).map(e=>Number(e.value))};
  }

  #dirty(){return JSON.stringify(this.#snapshot())!==JSON.stringify(this.#baseline);}

  #rangeIssue(){
    if(!this.#first.value || !this.#last.value)return 'Enter both dates.';
    if(this.#first.validity.rangeUnderflow||this.#first.validity.rangeOverflow||
      this.#last.validity.rangeUnderflow||this.#last.validity.rangeOverflow)return 'Choose dates in January–March 2027.';
    const start=this.#first.valueAsNumber,end=this.#last.valueAsNumber;
    if(end<start)return 'The last date must not precede the first.';
    if((end-start)/day>=maxDays)return 'Choose a window of no more than 31 days.';
    return '';
  }

  get rule(){
    if(!this.#first||this.#rangeIssue())return null;
    const rule=this.#snapshot();
    return {...rule,dates:recurringDates(this.#first.valueAsNumber,this.#last.valueAsNumber,rule.weekdays)};
  }

  #render(){
    const issue=this.#rangeIssue();
    const invalidFirst=this.#first.validity.rangeUnderflow||this.#first.validity.rangeOverflow;
    const invalidLast=!!issue&&!!this.#last.value&&!invalidFirst;
    this.#first.setAttribute('aria-invalid',String(invalidFirst));
    this.#last.setAttribute('aria-invalid',String(invalidLast));
    this.#last.setCustomValidity(issue);
    const rule=this.rule;
    const ol=this.querySelector('[data-occurrences]');
    const dates=rule?.dates??[];
    const items=dates.map(iso=>{
      const li=document.createElement('li'),time=document.createElement('time');
      time.dateTime=iso;
      time.textContent=dateFormat.format(new Date(iso+'T00:00:00.000Z'));
      li.append(time);
      return li;
    });
    ol.replaceChildren(...items);
    const dirty=this.#dirty(),applied=this.#applied&&!dirty;
    this.toggleAttribute('data-applied',applied);
    this.querySelector('[data-schedule-state]').textContent=applied?'LOCAL RULE SET':'DRAFT';
    this.querySelector('[role=status]').textContent=issue||
      (!rule.weekdays.length?'Choose at least one weekday.':
        dates.length?dates.length+(dates.length===1?' print date.':' print dates.'):
          'No chosen weekdays occur in this window.');
    this.querySelector('[data-cancel]').disabled=!dirty;
    const submit=this.#form.querySelector('[type=submit]');
    submit.disabled=!dates.length;
    submit.setAttribute('aria-disabled',String(!dates.length||applied));
  }
}

if(!customElements.get('koma-press-weekdays'))customElements.define('koma-press-weekdays',KomaPressWeekdays);
