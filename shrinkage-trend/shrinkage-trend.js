const integer=(v,min=0,max=999999)=>Number.isInteger(v)&&v>=min&&v<=max;
const escape=v=>String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export function shrinkageTrend({periods}){
 if(typeof periods!=='string')throw new RangeError('Enter one period per line.');
 const lines=periods.trim().split(/\r?\n/),seen=new Set();
 if(lines.length<1||lines.length>24)throw new RangeError('Use 1–24 periods.');
 const rows=lines.map(line=>{
  const [name,rawExpected,rawActual,extra]=line.split('|').map(v=>v.trim()),expected=Number(rawExpected),actual=Number(rawActual);
  if(!name||name.length>28||seen.has(name)||![rawExpected,rawActual].every(a=>/^\d+$/.test(a??''))||!integer(expected,1)||!integer(actual)||extra!==undefined)throw new RangeError('Use unique names | expected positive count | actual count.');
  seen.add(name);const loss=expected-actual;return {name,expected,actual,loss,rate:100*loss/expected};
 });
 const baseline=rows.reduce((sum,x)=>sum+x.expected,0),loss=rows.reduce((sum,x)=>sum+x.loss,0);
 return {rows,baseline,loss,rate:100*loss/baseline};
}
const spec={
 model:shrinkageTrend,event:'kelp-shrinkage',heading:'Ordered counts by period',plate:'PLATE 09 · SIGNED WATERLINE',tableName:'Loss versus expected quantities',columns:['Period','Expected','Actual','Net loss','Loss %'],
 defaults:{periods:'Apr W1 | 80 | 75\nApr W2 | 240 | 234\nApr W3 | 60 | 64\nApr W4 | 145 | 141'},
 fields:[['periods','Counts by period','textarea',{help:'One per line: period | expected | actual. Keep earlier periods first. Negative loss means overage.'}]],
 engraving:`<path d="M76 53h528v156H76Z" fill="#243b3b" stroke="#9fa887"/><path class="etch" d="M76 79h528M76 105h528M76 131h528M76 157h528M76 183h528"/><path d="M76 131q35-13 66 0t65 0 67 0 66 0 66 0 66 0 67 0 65 0" fill="none" stroke="#ddcb99" stroke-width="1.6"/><text x="603" y="228" text-anchor="end" class="caption">LOSS ABOVE · OVERAGE BELOW</text>`,
 read:r=>`${r.loss>0?'+':''}${r.loss} net loss across ${r.baseline} expected units · weighted loss ${r.rate.toFixed(2)}%.`,
 rows:r=>r.rows.map(x=>[x.name,x.expected,x.actual,x.loss,x.rate.toFixed(2)+'%']),
 paint:r=>{const span=Math.max(1,...r.rows.map(x=>Math.abs(x.rate))),slot=512/r.rows.length;
  return r.rows.map((v,i)=>{const x=83+slot*i,h=v.rate/span*60,w=slot*.63;
   return `<g class="veil" style="animation-delay:${Math.min(210,i*24)}ms"><path d="M${x} 131v${-h}h${w}v${h}Z" fill="url(#${v.rate>0?'rust':'leaf'})" stroke="#dad19b"/><path d="M${x} 131v${-h}h${w}v${h}Z" fill="url(#stipple)" opacity=".70"/><path d="M${x} ${131-h}q${w/3} -3 ${w*2/3} 0t${w/3} 0" stroke="#fee4a5" stroke-width="1.3" fill="none"/>${r.rows.length<10?`<text x="${x+w/2}" y="215" class="readout" style="font-size:12px">${i+1}</text>`:''}</g>`;
  }).join('');
 }
};
const css=`<style>
:host{display:block;color:#f6e6c6;--line:#7b8e81}*{box-sizing:border-box}svg{display:block;width:100%;height:auto;overflow:visible}.etch{fill:none;stroke:#d3bf8b;stroke-width:1.2;opacity:.45}.caption{fill:#ffe2a5;font:11px ui-monospace,monospace;letter-spacing:1.5px}.readout{fill:#f4e4b6;dominant-baseline:middle;text-anchor:middle;font:18px Georgia,serif}.pulse{transform-box:fill-box;transform-origin:center;animation:press .39s cubic-bezier(.2,.7,.32,1.12) both}.veil{animation:ink .42s .09s both}.accent{animation:ink .39s .16s both}@keyframes press{from{transform:translateY(4px) scaleY(.94)}to{transform:none}}@keyframes ink{from{opacity:.22}to{opacity:1}}fieldset{min-inline-size:0;display:flex;flex-wrap:wrap;gap:.55rem;align-items:end;margin:.7rem 0;border:1px solid var(--line);border-radius:.55rem;padding:.65rem}legend{padding:0 .35rem;font-weight:650}label{display:grid;align-content:start;gap:.2rem;flex:1 1 8rem;min-width:0}.wide{flex-basis:100%}input,textarea,select{min-inline-size:0;font:inherit;width:100%;max-width:100%;min-height:44px;color:#ffefcc;background:#213a3d;border:1px solid #a0ae94;border-radius:.36rem;padding:.5rem}textarea{resize:vertical}input[type=date]{color-scheme:dark}:focus-visible{outline:3px solid #ffe1a4;outline-offset:3px}.help{color:#c8d1b6;font-size:.89rem;margin:0}.read{font-weight:650;margin:.6rem 0}.read:empty,.error:empty{display:none}.error{color:#ffcca2}.stale{opacity:.7}table{width:100%;table-layout:fixed;border-collapse:collapse;margin-top:.55rem;font-variant-numeric:tabular-nums}th,td{padding:.32rem .2rem;text-align:left;overflow-wrap:anywhere;border-bottom:1px solid #688076}caption{text-align:left;color:#c8d1b6}
.veil{transform-box:fill-box;transform-origin:center;animation-name:traceLoss;animation-duration:.53s}@keyframes traceLoss{from{transform:scaleX(.15);opacity:.35}to{transform:none;opacity:1}}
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
export class ShrinkageTrend extends HTMLElement{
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
if(!customElements.get('kelp-shrinkage-trend'))customElements.define('kelp-shrinkage-trend',ShrinkageTrend);
