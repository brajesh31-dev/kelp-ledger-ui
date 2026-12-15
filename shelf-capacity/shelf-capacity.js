const integer=(v,min=0,max=999999)=>Number.isInteger(v)&&v>=min&&v<=max;
const escape=v=>String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export function shelfCapacity({bayWidth,bayDepth,boxWidth,boxDepth,reserved,rotation}){
 if(![bayWidth,bayDepth,boxWidth,boxDepth].every(n=>integer(n,1,3200))||!integer(reserved)||!['standard','rotated','choose'].includes(rotation))throw new RangeError('Enter dimensions 1–3200 mm and a nonnegative occupied slot count.');
 const normal={columns:Math.floor(bayWidth/boxWidth),rows:Math.floor(bayDepth/boxDepth),orientation:'Standard'};
 const turned={columns:Math.floor(bayWidth/boxDepth),rows:Math.floor(bayDepth/boxWidth),orientation:'Rotated'};
 const total=x=>x.columns*x.rows;
 const chosen=rotation==='rotated'||rotation==='choose'&&total(turned)>total(normal)?turned:normal;
 return {...chosen,total:total(chosen),reserved,free:Math.max(0,total(chosen)-reserved),overflow:Math.max(0,reserved-total(chosen)),normal:total(normal),rotated:total(turned)};
}
const spec={
 model:shelfCapacity,event:'kelp-capacity',heading:'Shelf and bin footprints (mm)',plate:'PLATE 05 · LATTICE BAY',tableName:'Single-orientation layout',columns:['Layout','Slots','Available'],
 defaults:{bayWidth:820,bayDepth:540,boxWidth:240,boxDepth:173,reserved:4,rotation:'choose'},
 fields:[['bayWidth','Bay width','number',{min:1,max:3200}],['bayDepth','Bay depth','number',{min:1,max:3200}],['boxWidth','Bin width','number',{min:1,max:3200}],['boxDepth','Bin depth','number',{min:1,max:3200}],['reserved','Occupied slots','number'],['rotation','Orientation','select',{options:[['choose','Use the greater of both'],['standard','Standard only'],['rotated','Rotated only']]}]],
 engraving:`<path d="M78 59h524l15 15v132l-15 15H78l-15-15V74Z" fill="#1b3437" stroke="#9ba888" stroke-width="2"/><path d="M95 78h490v125H95Z" fill="url(#stipple)" stroke="#b4b190"/><path class="etch" d="M97 69h486m-504 13v116m524-116v116m-506 16h486"/>`,
 read:r=>`${r.orientation}: ${r.columns} × ${r.rows} slots · ${r.free} free${r.overflow?` · ${r.overflow} occupied positions exceed the shelf`:''}. This is one orientation, not mixed packing.`,
 rows:r=>[['Standard',r.normal,Math.max(0,r.normal-r.reserved)],['Rotated',r.rotated,Math.max(0,r.rotated-r.reserved)]],
 paint:r=>{
  if(!r.total)return '<text x="340" y="142" class="readout">No bins fit</text>';
  const c=Math.min(r.columns,14),h=Math.min(r.rows,7),w=485/c,dy=118/h;
  return Array.from({length:c*h},(_,i)=>{const x=98+i%c*w,y=83+Math.floor(i/c)*dy,z=Math.floor(i/c)*r.columns+i%c;return `<g class="pulse" style="animation-delay:${Math.min(190,(i%c+Math.floor(i/c))*17)}ms"><path d="M${x} ${y+3}l3-2h${w-9}l3 2v${dy-7}l-3 2h-${w-9}l-3-2Z" fill="url(#${z<r.reserved?'rust':'leaf'})" stroke="#d3c592"/><path d="M${x+4} ${y+4}h${w-11}v${Math.max(1,dy-11)}h-${w-11}Z" fill="url(#stipple)" stroke="#385746" opacity=".58"/><path d="M${x+3} ${y+dy-6}h${w-9}" stroke="#172e2b" opacity=".72"/><path d="M${x+4} ${y+2}h${w-11}" stroke="#efe3b6" opacity=".64"/></g>`;}).join('')+(r.columns>14||r.rows>7?'<text x="340" y="237" class="readout" style="font-size:12px">Grid excerpt</text>':'');
 }
};
const css=`<style>
:host{display:block;color:#f6e6c6;--line:#7b8e81}*{box-sizing:border-box}svg{display:block;width:100%;height:auto;overflow:visible}.etch{fill:none;stroke:#d3bf8b;stroke-width:1.2;opacity:.45}.caption{fill:#ffe2a5;font:11px ui-monospace,monospace;letter-spacing:1.5px}.readout{fill:#f4e4b6;dominant-baseline:middle;text-anchor:middle;font:18px Georgia,serif}.pulse{transform-box:fill-box;transform-origin:center;animation:press .39s cubic-bezier(.2,.7,.32,1.12) both}.veil{animation:ink .42s .09s both}.accent{animation:ink .39s .16s both}@keyframes press{from{transform:translateY(4px) scaleY(.94)}to{transform:none}}@keyframes ink{from{opacity:.22}to{opacity:1}}fieldset{min-inline-size:0;display:flex;flex-wrap:wrap;gap:.55rem;align-items:end;margin:.7rem 0;border:1px solid var(--line);border-radius:.55rem;padding:.65rem}legend{padding:0 .35rem;font-weight:650}label{display:grid;align-content:start;gap:.2rem;flex:1 1 8rem;min-width:0}.wide{flex-basis:100%}input,textarea,select{min-inline-size:0;font:inherit;width:100%;max-width:100%;min-height:44px;color:#ffefcc;background:#213a3d;border:1px solid #a0ae94;border-radius:.36rem;padding:.5rem}textarea{resize:vertical}input[type=date]{color-scheme:dark}:focus-visible{outline:3px solid #ffe1a4;outline-offset:3px}.help{color:#c8d1b6;font-size:.89rem;margin:0}.read{font-weight:650;margin:.6rem 0}.read:empty,.error:empty{display:none}.error{color:#ffcca2}.stale{opacity:.7}table{width:100%;table-layout:fixed;border-collapse:collapse;margin-top:.55rem;font-variant-numeric:tabular-nums}th,td{padding:.32rem .2rem;text-align:left;overflow-wrap:anywhere;border-bottom:1px solid #688076}caption{text-align:left;color:#c8d1b6}
.pulse{animation-name:register}@keyframes register{0%{transform:translate(-4px,5px) scale(.88);opacity:.33}100%{transform:none;opacity:1}}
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
export class ShelfCapacity extends HTMLElement{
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
if(!customElements.get('kelp-shelf-capacity'))customElements.define('kelp-shelf-capacity',ShelfCapacity);
