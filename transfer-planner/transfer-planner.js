const integer=(v,min=0,max=999999)=>Number.isInteger(v)&&v>=min&&v<=max;
const escape=v=>String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export function transferPlan({source,reserve,destination,capacity,request}){
 if(![source,reserve,destination,capacity,request].every(n=>integer(n))||reserve>source||destination>capacity)throw new RangeError('Reserve cannot exceed source stock; destination units cannot exceed its capacity.');
 const movable=source-reserve,room=capacity-destination,approved=Math.min(request,movable,room);
 return {request,approved,movable,room,unfilled:request-approved,sourceAfter:source-approved,destinationAfter:destination+approved,total:source+destination,limit:approved===request?'Request':movable===room?'Reserve and capacity':movable<room?'Source reserve':'Destination capacity'};
}
const spec={
 model:transferPlan,event:'kelp-transfer',heading:'Proposed transfer',plate:'PLATE 08 · LOCK CHANNEL PROOF',tableName:'Conservation check',columns:['Measure','Units'],
 defaults:{source:58,reserve:21,destination:22,capacity:53,request:38},
 fields:[['source','Source stock','number'],['reserve','Source reserve','number'],['destination','Destination stock','number'],['capacity','Destination capacity','number'],['request','Requested units','number']],
 engraving:`<path d="M65 111h550v58H65Z" fill="#233b3c" stroke="#9cac8e"/><path class="etch" d="M195 125q60 20 109 0t111 0 78 0M199 142q65 20 109 0t111 0 70 0m-290 18q65 20 109 0t111 0 70 0"/><path d="M64 68h140v148H64Zm412 0h140v148H476Z" fill="#203438" stroke="#acb18b"/><path class="etch" d="M77 80h114v124H77Zm412 0h114v124H489Z"/><text x="134" y="229" text-anchor="middle" class="caption">SOURCE</text><text x="546" y="229" text-anchor="middle" class="caption">DESTINATION</text>`,
 read:r=>`${r.approved} of ${r.request} can move · ${r.unfilled} unfilled · limit: ${r.limit.toLowerCase()}. Total stays ${r.total}.`,
 rows:r=>[['Available above reserve',r.movable],['Room before transfer',r.room],['Source after',r.sourceAfter],['Destination after',r.destinationAfter]],
 paint:r=>`<path class="veil" d="M211 133h224l-12-10 6-7 32 24-32 25-6-7 12-10H211Z" fill="url(#${r.approved?'leaf':'metal'})" stroke="#cdbb88"/>
 <text x="339" y="183" class="readout">${r.approved} units</text>`+[[134,r.sourceAfter],[546,r.destinationAfter]].map(([x,n])=>`<g class="pulse" style="animation-delay:${x>300?180:20}ms"><path d="M${x-41} 163h82v24h-82Zm5-15h72v12h-72Zm6-14h60v11h-60Z" fill="url(#leaf)" stroke="#9ca47c"/><text x="${x}" y="118" class="readout">${n}</text></g>`).join('')
};
const css=`<style>
:host{display:block;color:#f6e6c6;--line:#7b8e81}*{box-sizing:border-box}svg{display:block;width:100%;height:auto;overflow:visible}.etch{fill:none;stroke:#d3bf8b;stroke-width:1.2;opacity:.45}.caption{fill:#ffe2a5;font:11px ui-monospace,monospace;letter-spacing:1.5px}.readout{fill:#f4e4b6;dominant-baseline:middle;text-anchor:middle;font:18px Georgia,serif}.pulse{transform-box:fill-box;transform-origin:center;animation:press .39s cubic-bezier(.2,.7,.32,1.12) both}.veil{animation:ink .42s .09s both}.accent{animation:ink .39s .16s both}@keyframes press{from{transform:translateY(4px) scaleY(.94)}to{transform:none}}@keyframes ink{from{opacity:.22}to{opacity:1}}fieldset{display:flex;flex-wrap:wrap;gap:.55rem;align-items:end;margin:.7rem 0;border:1px solid var(--line);border-radius:.55rem;padding:.65rem}legend{padding:0 .35rem;font-weight:650}label{display:grid;align-content:start;gap:.2rem;flex:1 1 8rem;min-width:0}.wide{flex-basis:100%}input,textarea,select{font:inherit;width:100%;max-width:100%;min-height:44px;color:#ffefcc;background:#213a3d;border:1px solid #a0ae94;border-radius:.36rem;padding:.5rem}textarea{resize:vertical}input[type=date]{color-scheme:dark}:focus-visible{outline:3px solid #ffe1a4;outline-offset:3px}.help{color:#c8d1b6;font-size:.89rem;margin:0}.read{font-weight:650;margin:.6rem 0}.read:empty,.error:empty{display:none}.error{color:#ffcca2}.stale{opacity:.7}table{width:100%;table-layout:fixed;border-collapse:collapse;margin-top:.55rem;font-variant-numeric:tabular-nums}th,td{padding:.32rem .2rem;text-align:left;overflow-wrap:anywhere;border-bottom:1px solid #688076}caption{text-align:left;color:#c8d1b6}
.veil{transform-box:fill-box;transform-origin:left;animation-name:flow;animation-duration:.52s}.pulse{animation-name:arrive}@keyframes flow{from{transform:scaleX(.07);opacity:.3}to{transform:none;opacity:1}}@keyframes arrive{from{transform:translateX(-9px);opacity:.35}to{transform:none;opacity:1}}
@media(prefers-reduced-motion:reduce){.pulse,.veil,.accent{animation:none}}
</style>`;
const defs=`<defs>
<linearGradient id="metal" x2=".3" y2="1"><stop stop-color="#b49666"/><stop offset=".23" stop-color="#695b48"/><stop offset=".52" stop-color="#293e3d"/><stop offset=".83" stop-color="#866f55"/><stop offset="1" stop-color="#303b3b"/></linearGradient>
<radialGradient id="paper"><stop stop-color="#52664f"/><stop offset="1" stop-color="#20363b"/></radialGradient>
<linearGradient id="leaf" x2=".6" y2="1"><stop stop-color="#f1d69b"/><stop offset=".33" stop-color="#a7b882"/><stop offset="1" stop-color="#416d62"/></linearGradient>
<linearGradient id="rust" x2=".25" y2="1"><stop stop-color="#f0c080"/><stop offset=".52" stop-color="#ad7d57"/><stop offset="1" stop-color="#604a40"/></linearGradient>
<pattern id="stipple" width="13" height="11" patternUnits="userSpaceOnUse"><circle cx="2" cy="3" r=".7" fill="#e5cf91" opacity=".25"/><path d="M4 8h4m2-6h2" stroke="#e5cf91" stroke-width=".6" opacity=".24"/></pattern></defs>`;
const art=`<svg aria-hidden="true" viewBox="0 0 680 300">${defs}
<path d="M27 14h626l15 16v240l-15 15H27l-15-15V30Z" fill="url(#metal)" stroke="#b7a484"/>
<path d="M38 26h604l14 13v220l-14 14H38l-14-14V40Z" fill="url(#paper)" stroke="#9a9f79"/>
<path d="M38 26h604l14 13v220l-14 14H38l-14-14V40Z" fill="url(#stipple)"/>
${spec.engraving}<g class="impression"></g><text x="42" y="255" class="caption">${spec.plate}</text></svg>`;
const field=([key,label,type,config={}])=>{
 const desc=config.help?`<small class="help" id="hint-${key}">${escape(config.help)}</small>`:'',a=`data-name="${key}" ${desc?`aria-describedby="hint-${key}"`:''}`;
 return `<label class="${type==='textarea'?'wide':''}">${escape(label)}${type==='textarea'?`<textarea rows="3" ${a}></textarea>`:type==='select'?`<select ${a}>${config.options.map(([v,w])=>`<option value="${escape(v)}">${escape(w)}</option>`).join('')}</select>`:`<input type="${type}" ${a} ${type==='number'?`min="${config.min??0}" max="${config.max??999999}" step="1"`:''} required>`}${desc}</label>`;
};
export class TransferPlanner extends HTMLElement{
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
if(!customElements.get('kelp-transfer-planner'))customElements.define('kelp-transfer-planner',TransferPlanner);
