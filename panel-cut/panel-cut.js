class KomaPanelTabs extends HTMLElement {
  #tabs=[]; #index=-1; #listeners; #sound=false; #context;
  connectedCallback(){
    if(this.#listeners) return;
    this.#listeners=new AbortController();
    const opts={signal:this.#listeners.signal};
    this.#tabs=[...this.querySelectorAll('[role=tab][data-key]')];
    if(!this.#tabs.length) return;
    this.#tabs.forEach((tab,i)=>{
      tab.addEventListener('click',()=>this.#select(i,true),opts);
      tab.addEventListener('keydown',e=>{
        const keys={ArrowLeft:i-1,ArrowRight:i+1,Home:0,End:this.#tabs.length-1};
        if(!(e.key in keys))return;
        e.preventDefault();
        const index=(keys[e.key]+this.#tabs.length)%this.#tabs.length;
        this.#select(index,true);this.#tabs[index].focus();
      },opts);
    });
    this.querySelector('.nav-prev')?.addEventListener('click',()=>this.#select(this.#index-1,true),opts);
    this.querySelector('.nav-next')?.addEventListener('click',()=>this.#select(this.#index+1,true),opts);
    const audio=this.querySelector('.sound');
    audio?.addEventListener('click',async()=>{
      if(this.#sound){this.#sound=false;audio.setAttribute('aria-pressed','false');audio.textContent='Sound off';return;}
      try{
        this.#context??=new AudioContext();
        await this.#context.resume();
        this.#sound=this.#context.state==='running';
      }catch{this.#sound=false;}
      audio.setAttribute('aria-pressed',String(this.#sound));
      audio.textContent=this.#sound?'Sound on':'Sound unavailable';
      if(this.#sound)this.#play(1);
    },opts);
    this.#index=-1; const initial=this.#tabs.findIndex(t=>t.dataset.key===this.getAttribute('value'));
    this.#select(Math.max(0,initial),false);
  }
  disconnectedCallback(){this.#listeners?.abort();this.#listeners=null;this.#context?.close().catch(()=>{});this.#context=null;this.#sound=false;}
  get value(){return this.#tabs[this.#index]?.dataset.key??null;}
  set value(key){this.select(key);}
  select(key){const index=this.#tabs.findIndex(t=>t.dataset.key===key);return index>=0&&this.#select(index,false);}
  #select(index,emit){
    if(index<0||index>=this.#tabs.length||index===this.#index)return false;
    const prev=this.#index,dir=index>prev?1:-1;this.#index=index;
    this.#tabs.forEach((tab,i)=>{
      const on=i===index;tab.setAttribute('aria-selected',String(on));tab.tabIndex=on?0:-1;tab.classList.remove('is-cut');
      const id=tab.getAttribute('aria-controls');const panel=[...this.querySelectorAll('[role=tabpanel]')].find(p=>p.id===id);
      if(panel){panel.hidden=!on;panel.classList.remove('fresh');if(on&&prev>=0){void panel.offsetWidth;panel.classList.add('fresh');}}
    });
    const current=this.#tabs[index];current.dataset.direction=dir>0?'forward':'back';if(prev>=0){void current.offsetWidth;current.classList.add('is-cut');}
    this.setAttribute('value',current.dataset.key);
    const previous=this.querySelector('.nav-prev'),next=this.querySelector('.nav-next'),readout=this.querySelector('.readout');
    if(previous)previous.disabled=index===0;if(next)next.disabled=index===this.#tabs.length-1;
    if(readout)readout.textContent=String(index+1).padStart(2,'0')+' / '+String(this.#tabs.length).padStart(2,'0');
    if(emit){this.#play(dir);this.dispatchEvent(new CustomEvent('koma-change',{bubbles:true,detail:{value:this.value,index,previousIndex:prev}}));}return true;
  }
  #play(dir){
    if(!this.#sound||this.#context?.state!=='running')return;
    const ctx=this.#context,t=ctx.currentTime,len=Math.round(ctx.sampleRate*.115),buf=ctx.createBuffer(1,len,ctx.sampleRate),data=buf.getChannelData(0);
    for(let i=0;i<len;i++)data[i]=(Math.random()*2-1)*Math.pow(1-i/len,2.2);
    const src=ctx.createBufferSource(),filter=ctx.createBiquadFilter(),gain=ctx.createGain();
    src.buffer=buf;filter.type='bandpass';filter.frequency.setValueAtTime(dir>0?1400:2600,t);filter.frequency.exponentialRampToValueAtTime(dir>0?2600:1400,t+.1);filter.Q.value=.65;gain.gain.value=.12;
    src.connect(filter).connect(gain).connect(ctx.destination);src.start(t);
  }
}
if(!customElements.get('koma-panel-tabs'))customElements.define('koma-panel-tabs',KomaPanelTabs);
export {KomaPanelTabs};
