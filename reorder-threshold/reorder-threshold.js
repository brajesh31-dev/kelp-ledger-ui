const integer=(n,min,max)=>Number.isInteger(n)&&n>=min&&n<=max;
export function reorderThreshold({history,leadDays,safety,onHand}){
 if(!Array.isArray(history)||history.length<1||history.length>90||!history.every(n=>integer(n,0,999999))||!integer(leadDays,0,90)||![safety,onHand].every(n=>integer(n,0,999999)))throw new RangeError('Provide 1–90 whole daily counts (0–999999), 0–90 lead days, and whole stock/buffer counts.');
 const total=history.reduce((sum,d)=>sum+d,0),daily=total/history.length,threshold=Math.ceil(total*leadDays/history.length)+safety,gap=onHand-threshold;
 return {size:history.length,daily,threshold,gap,atOrBelow:gap<=0};
}
const defaults={history:[4,2,0,5,3,6,1],leadDays:5,safety:6,onHand:17};
const map=`<svg viewBox="0 0 690 338" aria-hidden="true"><defs>
<radialGradient id="ink"><stop stop-color="#60654c"/><stop offset=".61" stop-color="#3e514b"/><stop offset="1" stop-color="#223437"/></radialGradient>
<linearGradient id="brass" x2=".2" y2="1"><stop stop-color="#ecd8a0"/><stop offset=".22" stop-color="#b59460"/><stop offset=".54" stop-color="#60513f"/><stop offset=".85" stop-color="#d0aa72"/><stop offset="1" stop-color="#584737"/></linearGradient>
<linearGradient id="daily" x2="0" y2="1"><stop stop-color="#f6d8a2"/><stop offset=".48" stop-color="#a6ba82"/><stop offset="1" stop-color="#446c61"/></linearGradient>
<pattern id="paper" width="12" height="8" patternUnits="userSpaceOnUse"><path d="M1 2h5m1 4h4" stroke="#e0c79c" opacity=".22" stroke-width=".7"/></pattern></defs>
<path d="M27 16h635l16 14v277l-17 15H29l-16-15V31Z" fill="url(#brass)" stroke="#b7a78a"/>
<path d="M40 28h611l15 14v253l-15 15H39l-15-15V43Z" fill="url(#ink)" stroke="#2d3331"/>
<path d="M40 28h611l15 14v253l-15 15H39l-15-15V43Z" fill="url(#paper)"/>
<g fill="none" stroke="#c2c1a2" opacity=".55"><path d="M75 55h540v150H75ZM75 89h540m-540 37h540m-540 37h540" stroke-dasharray="3 5"/><path d="M52 73h11m-7 14h7m-11 16h11m-7 14h7m-11 16h11m-7 14h7m-11 16h11m-7 14h7m-11 16h11"/></g>
<g class="days"></g>
<path d="M68 237h554v46H68Z" fill="#665d47" stroke="#d9c091"/><path d="M75 245h540v29H75Z" fill="#1b3032" stroke="#92a98d"/><path d="M82 249h524m-524 20h524" stroke="#c9c2a3" opacity=".37"/><path d="M81 258h528" stroke="#acc4a4" stroke-dasharray="2 7"/>
<rect class="available" x="82" y="251" width="525" height="15" rx="4" fill="#8fae91"/>
<g class="gate"><path d="M82 239l-8-11h16Zm0 0v43m0 0-8 9h16Z" stroke="#f6d097" fill="#c6a469" stroke-width="1.5"/></g>
<text x="75" y="224" fill="#e3cb9e" font-size="10" font-family="monospace">RECORDED USE →</text><text x="552" y="297" fill="#e3cb9e" font-size="10" font-family="monospace">STOCK LINE</text></svg>`;
const style=`<style>
:host{display:block;color:#f8e9cd}*{box-sizing:border-box}svg{display:block;width:100%;height:auto}.day{transform-box:view-box;transform-origin:0 201px;animation:print .36s both;animation-delay:var(--wait)}@keyframes print{from{transform:scaleY(.14);opacity:.25}to{transform:scaleY(1);opacity:1}}.available{transform-origin:82px 0;transform:scaleX(var(--fill));transition:transform .32s cubic-bezier(.2,.65,.34,1.16),fill .27s}.gate{transform:translateX(var(--gate));transition:transform .38s .1s cubic-bezier(.2,.65,.34,1.14)}.low .available{fill:#d49e74}
fieldset{min-inline-size:0;border:1px solid #71887b;border-radius:.5rem;padding:.65rem;margin:.65rem 0;display:flex;flex-wrap:wrap;gap:.55rem}legend{padding:0 .4rem}label{display:grid;gap:.2rem;flex:1 1 8rem;min-width:0}textarea,input{min-inline-size:0;font:inherit;min-height:44px;max-width:100%;padding:.53rem;border:1px solid #9caf96;color:#fdebcc;background:#223b3f;border-radius:.4rem}textarea{width:100%;resize:vertical}:focus-visible{outline:3px solid #fde0a0;outline-offset:3px}.status{font-weight:650}@media(prefers-reduced-motion:reduce){.day{animation:none}.available,.gate{transition:none}}
</style>`;
export class ReorderThreshold extends HTMLElement{
 #root;#data={...defaults,history:[...defaults.history]};#historyKey='';
 constructor(){
  super();this.#root=this.attachShadow({mode:'open'});this.#root.innerHTML=`${style}${map}<label>Daily units used (comma or whitespace separated; include zero days)<textarea rows="2"></textarea></label>
 <fieldset><legend>Stock line</legend><label>Lead days<input class="leadDays" type="number" min="0" max="90" step="1" required></label><label>Buffer units<input class="safety" type="number" min="0" max="999999" step="1" required></label><label>On hand<input class="onHand" type="number" min="0" max="999999" step="1" required></label></fieldset><p class="status" aria-live="polite"></p>`;
  this.#root.addEventListener('input',()=>{
   const s=k=>this.#root.querySelector(k),draft=s('textarea').value.trim();
   try{
    if(!/^\d+(?:[\s,]+\d+)*$/.test(draft))throw new RangeError('Enter whole daily counts separated by commas or spaces.');
    const inputs={history:draft.split(/[\s,]+/).map(Number),leadDays:s('.leadDays').valueAsNumber,safety:s('.safety').valueAsNumber,onHand:s('.onHand').valueAsNumber};
    reorderThreshold(inputs);this.#data=inputs;this.#paint();
    this.dispatchEvent(new CustomEvent('kelp-threshold',{bubbles:true,composed:true,detail:this.result}));
   }catch(error){s('.status').textContent=error.message;}
  });
 }
 connectedCallback(){this.#fields();this.#paint();}
 get inputs(){return {...this.#data,history:[...this.#data.history]};}
 set inputs(value){const next={...this.#data,...value};reorderThreshold(next);this.#data={...next,history:[...next.history]};this.#fields();this.#paint();}
 get result(){return reorderThreshold(this.#data);}
 #fields(){
  const root=this.#root;
  root.querySelector('textarea').value=this.#data.history.join(', ');
  for(const k of ['leadDays','safety','onHand'])root.querySelector('.'+k).value=this.#data[k];
 }
 #paint(){
  const s=k=>this.#root.querySelector(k),r=this.result,data=this.#data.history,last=data.slice(-24),limit=Math.max(1,...last),slot=532/last.length;
  const next=last.join(',');if(this.#historyKey!==next){this.#historyKey=next;s('.days').innerHTML=last.map((n,i)=>{const x=79+slot*i,w=slot*.71,y=n/limit*136;return `<g class="day" style="--wait:${Math.min(i*22,216)}ms"><path d="M${x} 201v-${y}h${w}v${y}Z" fill="url(#daily)" stroke="#d9c89d" stroke-width=".7"/><path d="M${x+1} ${201-y}h${Math.max(0,w-2)}v${y}h-${Math.max(0,w-2)}Z" fill="url(#paper)" opacity=".77"/><path d="M${x} ${201-y}q${w/2} 2 ${w} 0" fill="none" stroke="#e0d6ac" opacity=".72"/></g>`;}).join('');}
  const max=Math.max(1,this.#data.onHand,r.threshold);
  s('.available').style.setProperty('--fill',this.#data.onHand/max);
  s('.gate').style.setProperty('--gate',r.threshold/max*525+'px');
  s('svg').classList.toggle('low',r.atOrBelow);
  s('.status').textContent=`${r.daily.toFixed(2)} units/day across ${r.size} days · threshold ${r.threshold} · ${r.gap<0?Math.abs(r.gap)+' below':r.gap>0?r.gap+' above':'at'} threshold. ${r.atOrBelow?'Review reorder.':'Above reorder line.'}`;
 }
}
if(!customElements.get('kelp-reorder-threshold'))customElements.define('kelp-reorder-threshold',ReorderThreshold);
