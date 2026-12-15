const integer=(v,min=0,max=999999)=>Number.isInteger(v)&&v>=min&&v<=max;
const date=v=>typeof v==='string'&&/^\d{4}-\d\d-\d\d$/.test(v)&&Number(v.slice(0,4))>0&&Number.isFinite(Date.parse(v))&&new Date(v).toISOString().slice(0,10)===v;
const escape=v=>String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export function orderLots({lots,asOf,watchDays}){
 if(typeof lots!=='string'||!date(asOf)||!integer(watchDays,0,365))throw new RangeError('Use a real review date, 0–365 watch days, and one lot per line.');
 const ids=new Set(),lines=lots.trim().split(/\r?\n/);
 if(lines.length<1||lines.length>40)throw new RangeError('Enter 1–40 lot records.');
 const rows=lines.map((line,index)=>{
  const [id,expiry,raw,extra]=line.split('|').map(v=>v.trim()),units=Number(raw);
  if(!id||id.length>26||ids.has(id)||!date(expiry)||!/^\d+$/.test(raw??'')||!integer(units,1)||extra!==undefined)throw new RangeError('Each lot needs a unique ID | YYYY-MM-DD | positive units.');
  ids.add(id);const delta=(Date.parse(expiry)-Date.parse(asOf))/86400000;
  return {id,expiry,units,delta,status:delta<0?'Past date':delta<=watchDays?'Watch':'Later',index};
 }).sort((a,b)=>a.delta-b.delta||a.index-b.index);
 return {rows,eligible:rows.filter(row=>row.delta>=0)[0]?.id??null,watch:rows.filter(row=>row.status==='Watch').length,overdue:rows.filter(row=>row.status==='Past date').length};
}
const spec={
 model:orderLots,event:'kelp-expiry',heading:'Lot dates and units',plate:'PLATE 04 · DATE FLAG RAIL',tableName:'First-expiry-first-out order',columns:['Lot','Expires','Units','Window'],
 defaults:{lots:'BL-19 | 2026-05-13 | 12\nSU-21 | 2026-05-26 | 8\nDL-07 | 2026-05-22 | 23',asOf:'2026-05-18',watchDays:5},
 fields:[['lots','Lot list','textarea',{help:'One per line: lot ID | YYYY-MM-DD | units. Dates are compared, not interpreted as shelf-life advice.'}],['asOf','Review date','date'],['watchDays','Watch window (days)','number',{max:365}]],
 engraving:`<path class="etch" d="M67 78h546M67 215h546M67 93h546M67 228h546"/><path d="M73 113h535v24H73Z" fill="#1b3034" stroke="#b29d73"/><path class="etch" d="M87 125h505" stroke-dasharray="2 5"/><text x="73" y="66" class="caption">EARLIEST FIRST →</text><path class="etch" d="M68 202v-49m544 49v-49"/>`,
 read:r=>`${r.overdue} past date · ${r.watch} in watch window · first dated lot not past: ${r.eligible??'none'}.`,
 rows:r=>r.rows.map(x=>[x.id,x.expiry,x.units,x.status]),
 paint:r=>{
 const rows=r.rows.slice(0,12),lo=Math.min(0,...rows.map(x=>x.delta)),hi=Math.max(1,...rows.map(x=>x.delta));
 const x=day=>100+480*(day-lo)/Math.max(1,hi-lo),today=x(0),stacks=new Map();
 return `<path d="M${today} 100v111" stroke="#f5d398" stroke-width="1.7" stroke-dasharray="3 4"/><text x="${today}" y="233" text-anchor="middle" class="caption" style="font-size:9px">REVIEW DAY</text>`+rows.map((v,i)=>{
  const base=x(v.delta),clump=stacks.get(v.delta)??0;stacks.set(v.delta,clump+1);
  const shift=(clump%3)*(clump%2?14:-11),y=108+26*(clump%3)+(i%2)*7,pos=Math.max(65,Math.min(625,base+shift));
  return `<g class="pulse" style="animation-delay:${Math.min(i*18,190)}ms"><path d="M${base} 126Q${pos} 130 ${pos} ${y+11}" stroke="#b7b392" fill="none"/><path d="M${pos-15} ${y}h30v48l-15-7-15 7Z" fill="url(#${v.status==='Later'?'leaf':'rust'})" stroke="#e6c697" stroke-width=".9"/><path d="M${pos-12} ${y+4}h24v32h-24Z" fill="url(#stipple)" stroke="#364e47" stroke-opacity=".60" stroke-width=".7"/><circle cx="${pos}" cy="${y+8}" r="2.4" fill="#28473f"/><text x="${pos}" y="${y+24}" class="readout" style="font-size:12px;fill:#1d3934">${i+1}</text>${v.id===r.eligible?`<path d="M${pos-18} ${y+48}h36" stroke="#ffedb8" stroke-width="2.7"/>`:''}</g>`;
 }).join('');
 }
};
const css=`<style>
:host{display:block;color:#f6e6c6;--line:#7b8e81}*{box-sizing:border-box}svg{display:block;width:100%;height:auto;overflow:visible}.etch{fill:none;stroke:#d3bf8b;stroke-width:1.2;opacity:.45}.caption{fill:#ffe2a5;font:11px ui-monospace,monospace;letter-spacing:1.5px}.readout{fill:#f4e4b6;dominant-baseline:middle;text-anchor:middle;font:18px Georgia,serif}.pulse{transform-box:fill-box;transform-origin:center;animation:press .39s cubic-bezier(.2,.7,.32,1.12) both}.veil{animation:ink .42s .09s both}.accent{animation:ink .39s .16s both}@keyframes press{from{transform:translateY(4px) scaleY(.94)}to{transform:none}}@keyframes ink{from{opacity:.22}to{opacity:1}}fieldset{min-inline-size:0;display:flex;flex-wrap:wrap;gap:.55rem;align-items:end;margin:.7rem 0;border:1px solid var(--line);border-radius:.55rem;padding:.65rem}legend{padding:0 .35rem;font-weight:650}label{display:grid;align-content:start;gap:.2rem;flex:1 1 8rem;min-width:0}.wide{flex-basis:100%}input,textarea,select{min-inline-size:0;font:inherit;width:100%;max-width:100%;min-height:44px;color:#ffefcc;background:#213a3d;border:1px solid #a0ae94;border-radius:.36rem;padding:.5rem}textarea{resize:vertical}input[type=date]{color-scheme:dark}:focus-visible{outline:3px solid #ffe1a4;outline-offset:3px}.help{color:#c8d1b6;font-size:.89rem;margin:0}.read{font-weight:650;margin:.6rem 0}.read:empty,.error:empty{display:none}.error{color:#ffcca2}.stale{opacity:.7}table{width:100%;table-layout:fixed;border-collapse:collapse;margin-top:.55rem;font-variant-numeric:tabular-nums}th,td{padding:.32rem .2rem;text-align:left;overflow-wrap:anywhere;border-bottom:1px solid #688076}caption{text-align:left;color:#c8d1b6}
.pulse{transform-origin:center top;animation-name:hang}@keyframes hang{0%{transform:rotate(-9deg) translateY(-9px);opacity:.35}62%{transform:rotate(3deg) translateY(2px)}100%{transform:none;opacity:1}}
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
export class LotExpiry extends HTMLElement{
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
if(!customElements.get('kelp-lot-expiry'))customElements.define('kelp-lot-expiry',LotExpiry);
