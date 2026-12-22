const solidHex = /^#[0-9a-f]{6}$/i;

// WCAG 2.2: sRGB channels must be linearized before weighting luminance.
export function relativeLuminance(hex) {
  if (typeof hex !== 'string' || !solidHex.test(hex)) throw new TypeError('Expected an opaque six-digit sRGB hex color.');
  const [r,g,b] = [1,3,5].map(offset => {
    const channel = Number.parseInt(hex.slice(offset,offset+2),16)/255;
    return channel <= 0.04045 ? channel/12.92 : ((channel+0.055)/1.055)**2.4;
  });
  return 0.2126*r + 0.7152*g + 0.0722*b;
}

export function contrastRatio(ink,paper) {
  const a = relativeLuminance(ink), b = relativeLuminance(paper);
  return (Math.max(a,b)+0.05)/(Math.min(a,b)+0.05);
}

export class KomaContrastProof extends HTMLElement {
  #abort;
  #ink;
  #paper;
  #initial;
  #sample;
  #ratio;
  #outputs;

  connectedCallback() {
    if (this.#abort) return;
    const local = selector => [...this.querySelectorAll(selector)]
      .find(node => node.closest('koma-contrast-proof')===this);
    const ink = local('input[type=color][data-proof-ink]');
    const paper = local('input[type=color][data-proof-paper]');
    const sample = local('[data-proof-sample]');
    if(!ink || !paper || !sample) return;
    this.#ink = ink;
    this.#paper = paper;
    this.#sample = sample;
    this.#initial ??= [ink.value,paper.value];
    this.#outputs = Object.fromEntries(['ink-hex','paper-hex','ratio','normal','large','announcement']
      .map(name => [name,local(`[data-proof-${name}]`)]));
    this.#abort = new AbortController();
    const {signal} = this.#abort;
    for(const field of [ink,paper]) {
      field.disabled = false;
      field.addEventListener('input', () => this.#render(false), {signal});
      field.addEventListener('change', () => this.#render(true), {signal});
    }
    for(const [role,fn] of [
      ['swap',()=>this.#set(this.#paper.value,this.#ink.value,true)],
      ['reset',()=>this.#set(...this.#initial,true)],
    ]) {
      const button = local(`button[data-proof-${role}]`);
      if(!button) continue;
      button.disabled = false;
      button.addEventListener('click',fn,{signal});
    }
    this.#render(false);
  }

  disconnectedCallback() {
    this.#abort?.abort();
    this.#abort = undefined;
  }

  get ratio() { return this.#ratio; }

  setColors(ink,paper) {
    if(!this.#ink || ![ink,paper].every(value=>typeof value==='string' && solidHex.test(value))) return false;
    this.#set(ink,paper,false);
    return true;
  }

  #set(ink,paper,announce) {
    this.#ink.value = ink;
    this.#paper.value = paper;
    this.#render(announce);
  }

  #render(announce) {
    const ink = this.#ink.value, paper = this.#paper.value;
    const ratio = contrastRatio(ink,paper);
    this.#ratio = ratio;
    this.#sample.style.color = ink;
    this.#sample.style.backgroundColor = paper;
    const shown = (Math.floor(ratio*100)/100).toFixed(2)+':1';
    const puts = (key,value) => {const el=this.#outputs[key];if(el && el.textContent!==value) el.textContent=value;};
    puts('ink-hex',ink.toUpperCase());
    puts('paper-hex',paper.toUpperCase());
    puts('ratio',shown);
    for(const [label,min] of [['normal',4.5],['large',3]]) {
      const passes = ratio>=min;
      this.#outputs[label]?.toggleAttribute('data-proof-pass',passes);
      puts(label,passes?'Pass':'Below AA');
    }
    if(announce) puts('announcement',
      `${shown} contrast. AA normal text: ${ratio>=4.5?'passes':'below threshold'}. AA large text: ${ratio>=3?'passes':'below threshold'}.`);
  }
}

if (!customElements.get('koma-contrast-proof')) customElements.define('koma-contrast-proof',KomaContrastProof);
