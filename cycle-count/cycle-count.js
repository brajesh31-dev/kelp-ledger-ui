const integer=(v,min=0,max=999999)=>Number.isInteger(v)&&v>=min&&v<=max;
const escape=v=>String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function hash(value){
 let h=2166136261;for(let i=0;i<value.length;i++){h=Math.imul(h^value.charCodeAt(i),16777619);}
 return h>>>0;
}
export function sampleCycle({bins,seed,size}){
 if(typeof bins!=='string'||typeof seed!=='string'||!seed.trim()||seed.length>80)throw new RangeError('Enter unique bin IDs and a nonempty seed of at most 80 characters.');
 const ids=bins.trim().split(/[\s,]+/);
 if(ids.length>80||ids.some(id=>!id||id.length>30)||new Set(ids).size!==ids.length||!integer(size,1,ids.length))throw new RangeError('Use unique bins (up to 80 IDs, 30 characters each) and a sample size no larger than the list.');
 const pool=[...ids].sort();let state=(hash(seed)>>>0)||1;
 for(let i=pool.length-1;i>0;i--){
  state=(Math.imul(1664525,state)+1013904223)>>>0;
  const j=Math.floor(state/4294967296*(i+1));[pool[i],pool[j]]=[pool[j],pool[i]];
 }
 return {available:ids.length,size,bins:[...ids].sort(),sample:pool.slice(0,size)};
}
const spec={
 model:sampleCycle,event:'kelp-cycle-count',heading:'Count sample setup',plate:'PLATE 07 · MOSAIC BIN MAP',tableName:'Reproducible check order',columns:['Pick','Bin'],
 defaults:{bins:'N-01 N-02 N-03 N-04 N-05 N-06 N-07 N-08 N-09 N-10 N-11 N-12',seed:'coast-week-18',size:4},
 fields:[['bins','Available bin IDs','textarea',{help:'Separate IDs with spaces or commas.'}],['seed','Reproducibility seed','text'],['size','Sample size','number',{min:1,max:80}]],
 engraving:`<path d="M154 49h372l45 36v114l-44 28H154l-45-28V85Z" fill="#1d3538" stroke="#9bb097"/><path class="etch" d="M128 100q207-88 424 0m-423 96q215 78 423 0M144 84h392M144 211h392"/><path d="M83 115l23 25-23 25-23-25Zm514 0 23 25-23 25-23-25Z" fill="url(#rust)" stroke="#bca277"/>`,
 read:r=>`Inspect ${r.size} of ${r.available} bins. The same seed and bin set give the same ordering.`,
 rows:r=>r.sample.map((id,i)=>[i+1,id]),
 paint:r=>r.bins.slice(0,20).map((bin,i)=>{
 const x=156+i%10*37,y=104+Math.floor(i/10)*52,rank=r.sample.indexOf(bin)+1;
 return `<g class="${rank?'pulse':'veil'}" style="animation-delay:${Math.min(210,i*15)}ms"><path d="M${x} ${y}l16-8 16 8v22l-16 9-16-9Z" fill="url(#${rank?'leaf':'metal'})" stroke="#a6b086"/><path d="M${x+4} ${y+1}l12-7 12 7v19l-12 7-12-7Z" fill="url(#stipple)" stroke="#c2bf8c" stroke-width=".65" opacity=".73"/><path d="M${x+7} ${y+7}l9-4 9 4v9l-9 4-9-4Z" fill="#243f40" opacity="${rank?.48:.27}"/>${rank?`<text x="${x+16}" y="${y+12}" class="readout" style="font-size:11px">${rank}</text>`:''}</g>`;
 }).join('')+(r.available>20?'<text x="340" y="227" class="readout" style="font-size:10px">First 20 bins shown; full sample below</text>':'')
};
const css=`<style>
:host{display:block;color:#f6e6c6;--line:#7b8e81}*{box-sizing:border-box}svg{display:block;width:100%;height:auto;overflow:visible}.etch{fill:none;stroke:#d3bf8b;stroke-width:1.2;opacity:.45}.caption{fill:#ffe2a5;font:11px ui-monospace,monospace;letter-spacing:1.5px}.readout{fill:#f4e4b6;dominant-baseline:middle;text-anchor:middle;font:18px Georgia,serif}.pulse{transform-box:fill-box;transform-origin:center;animation:press .39s cubic-bezier(.2,.7,.32,1.12) both}.veil{animation:ink .42s .09s both}.accent{animation:ink .39s .16s both}@keyframes press{from{transform:translateY(4px) scaleY(.94)}to{transform:none}}@keyframes ink{from{opacity:.22}to{opacity:1}}fieldset{min-inline-size:0;display:flex;flex-wrap:wrap;gap:.55rem;align-items:end;margin:.7rem 0;border:1px solid var(--line);border-radius:.55rem;padding:.65rem}legend{padding:0 .35rem;font-weight:650}label{display:grid;align-content:start;gap:.2rem;flex:1 1 8rem;min-width:0}.wide{flex-basis:100%}input,textarea,select{min-inline-size:0;font:inherit;width:100%;max-width:100%;min-height:44px;color:#ffefcc;background:#213a3d;border:1px solid #a0ae94;border-radius:.36rem;padding:.5rem}textarea{resize:vertical}input[type=date]{color-scheme:dark}:focus-visible{outline:3px solid #ffe1a4;outline-offset:3px}.help{color:#c8d1b6;font-size:.89rem;margin:0}.read{font-weight:650;margin:.6rem 0}.read:empty,.error:empty{display:none}.error{color:#ffcca2}.stale{opacity:.7}table{width:100%;table-layout:fixed;border-collapse:collapse;margin-top:.55rem;font-variant-numeric:tabular-nums}th,td{padding:.32rem .2rem;text-align:left;overflow-wrap:anywhere;border-bottom:1px solid #688076}caption{text-align:left;color:#c8d1b6}
.pulse{animation-name:pick}.veil{animation-name:ground}@keyframes pick{0%{transform:rotate(-5deg) scale(.77);opacity:.18}73%{transform:rotate(1deg) scale(1.08)}100%{transform:none;opacity:1}}@keyframes ground{from{opacity:.38}to{opacity:1}}
@media(prefers-reduced-motion:reduce){.pulse,.veil,.accent{animation:none}}
</style>`;
const defs=`<defs>
<linearGradient id="metal" x2=".3" y2="1"><stop stop-color="#b49666"/><stop offset=".23" stop-color="#695b48"/><stop offset=".52" stop-color="#293e3d"/><stop offset=".83" stop-color="#866f55"/><stop offset="1" stop-color="#303b3b"/></linearGradient>
<radialGradient id="paper"><stop stop-color="#52664f"/><stop offset="1" stop-color="#20363b"/></radialGradient>
<linearGradient id="leaf" x2=".6" y2="1"><stop stop-color="#f1d69b"/><stop offset=".33" stop-color="#a7b882"/><stop offset="1" stop-color="#416d62"/></linearGradient>
<linearGradient id="rust" x2=".25" y2="1"><stop stop-color="#f0c080"/><stop offset=".52" stop-color="#ad7d57"/><stop offset="1" stop-color="#604a40"/></linearGradient>
<pattern id="stipple" width="13" height="11" patternUnits="userSpaceOnUse"><circle cx="2" cy="3" r=".7" fill="#e5cf91" opacity=".25"/><path d="M4 8h4m2-6h2" stroke="#e5cf91" stroke-width=".6" opacity=".24"/></pattern></defs>`;
const art=`<svg aria-hidden="true" viewBox="0 0 680 300">${defs}
<path d="M28 15Q337 7 649 16L668 33V268l-17 14Q328 290 28 282l-16-14V31Z" fill="#d9cfaa" stroke="#a99f7d"/>
<path d="M33 20q301-8 613 0l14 14v230l-13 13q-324 8-615 0l-13-14V34Z" fill="url(#metal)" stroke="#89927a" stroke-width=".6"/>
<path d="M38 26h604l14 13v220l-14 14H38l-14-14V40Z" fill="url(#paper)" stroke="#9a9f79"/>
<path d="M38 26h604l14 13v220l-14 14H38l-14-14V40Z" fill="url(#stipple)"/>
<path d="M48 34Q286 29 641 34m-602 232q329 5 608 1m-610-226v44m608 135v40" fill="none" stroke="#e9d4a3" opacity=".33" stroke-width="1"/>
${spec.engraving}<g class="impression"></g><text x="42" y="255" class="caption">${spec.plate}</text></svg>`;
const field=([key,label,type,config={}])=>{
 const desc=config.help?`<small class="help" id="hint-${key}">${escape(config.help)}</small>`:'',a=`data-name="${key}" ${desc?`aria-describedby="hint-${key}"`:''}`;
 return `<label class="${type==='textarea'?'wide':''}">${escape(label)}${type==='textarea'?`<textarea rows="3" ${a}></textarea>`:type==='select'?`<select ${a}>${config.options.map(([v,w])=>`<option value="${escape(v)}">${escape(w)}</option>`).join('')}</select>`:`<input type="${type}" ${a} ${type==='number'?`min="${config.min??0}" max="${config.max??999999}" step="1"`:''} required>`}${desc}</label>`;
};
export class CycleCount extends HTMLElement{
 #data={...spec.defaults};#root;#result;
 constructor(){
  super();this.#result=spec.model(this.#data);this.#root=this.attachShadow({mode:'open'});
  this.#root.innerHTML=`${css}${art}<fieldset><legend>${spec.heading}</legend>${spec.fields.map(field).join('')}</fieldset><p class="error" role="status"></p><p class="read" aria-live="polite"></p>
  <table><caption>${spec.tableName}</caption><thead><tr>${spec.columns.map(v=>`<th scope="col">${escape(v)}</th>`).join('')}</tr></thead><tbody></tbody></table>`;
  this.#root.addEventListener('input',()=>{
   const next=Object.fromEntries([...this.#root.querySelectorAll('[data-name]')].map(el=>[el.dataset.name,el.type==='number'?el.valueAsNumber:el.value]));
   try{this.#result=spec.model(next);this.#data=next;this.#draw();
   this.dispatchEvent(new CustomEvent(spec.event,{bubbles:true,composed:true,detail:this.result}));}
   catch(error){this.#root.querySelector('.error').textContent=error.message+' Showing last valid result.';this.#root.querySelector('table').classList.add('stale');}
  });
 }
 connectedCallback(){this.#write();this.#draw();}
 get inputs(){return {...this.#data};}
 set inputs(value){const next={...this.#data,...value};const result=spec.model(next);this.#data=next;this.#result=result;this.#write();this.#draw();}
 get result(){return structuredClone(this.#result);}
 #write(){for(const el of this.#root.querySelectorAll('[data-name]'))el.value=this.#data[el.dataset.name];}
 #draw(){
  const q=k=>this.#root.querySelector(k),r=this.#result;
  q('.error').textContent='';q('table').classList.remove('stale');q('.read').textContent=spec.read(r);
  q('tbody').innerHTML=spec.rows(r).map(row=>`<tr><th scope="row">${escape(row[0])}</th>${row.slice(1).map(n=>`<td>${escape(n)}</td>`).join('')}</tr>`).join('');
  q('.impression').innerHTML=spec.paint(r);
 }
}
if(!customElements.get('kelp-cycle-count'))customElements.define('kelp-cycle-count',CycleCount);
