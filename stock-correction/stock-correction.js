const max=999999;
const count=n=>Number.isInteger(n)&&n>=0&&n<=max;
const init=[{id:'sugar-03',label:'Sugar kelp · tray 03',quantity:28},{id:'dulse-08',label:'Dulse · tray 08',quantity:16},{id:'ribbon-11',label:'Ribbon kelp · tray 11',quantity:37}];
export function checkRecords(records){
 if(!Array.isArray(records)||records.length<1||records.length>48)throw new RangeError('Provide 1–48 stock records.');
 const ids=new Set();
 return records.map(record=>{
  const {id,label,quantity}=record??{};
  if(typeof id!=='string'||!id.trim()||id.length>60||ids.has(id)||typeof label!=='string'||!label.trim()||label.length>100||!count(quantity))throw new RangeError('Records need unique IDs, labels, and whole quantities 0–999999.');
  ids.add(id);return {id,label,quantity};
 });
}
export function correctCount(records,id,quantity){
 if(!count(quantity))throw new RangeError('Enter a whole quantity from 0 to 999999.');
 const safe=checkRecords(records),record=safe.find(r=>r.id===id);
 if(!record)throw new RangeError('Stock ID not found.');
 const patch={id,prior:record.quantity,quantity,delta:quantity-record.quantity};
 record.quantity=quantity;return {records:safe,patch};
}
const basin='M97 182C88 132 130 75 191 62c73-15 115-24 157-12 73 21 115-9 181 6 69 15 111 46 106 91-5 51-49 109-105 120-54 11-105 4-161 19-62 17-124 25-170 13-68-17-112-49-102-117Z';
const coast='M82 178C71 113 129 64 185 50c72-19 120-29 161-17 76 22 119-8 188 7 75 17 124 54 118 108-6 62-51 118-115 134-55 15-108 8-167 22-68 17-128 25-179 11-76-22-115-56-109-137Z';
const waterline='M57 243C100 224 161 235 215 218S302 205 345 218s75 13 121-6 105-37 200-31';
const fronds=[
 ['back', 'M286 280Q274 218 244 169C222 132 174 101 165 76c18 4 35 19 54 28 29 14 48 41 55 69 9 36 7 56 18 105Z', 'M286 276Q279 213 244 163t-69-82'],
 ['back', 'M296 285C308 238 333 216 369 198c30-15 59-15 80-41 5 34-34 51-63 57-33 7-71 31-83 70Z', 'M299 282Q324 225 381 210t65-45'],
 ['middle','M299 282C292 256 282 224 260 198c-21-24-49-20-66-43 15-1 20 2 32 4-12-12-27-20-46-35-16-12-24-30-29-52 23 8 35 28 50 42 13 12 22 16 34 19-2-9-7-19-11-31 19 16 27 27 32 50 4 15 13 24 19 38 8 14 12 25 14 42 4 16 8 31 13 48Z', 'M300 282Q288 235 268 197t-52-63q-32-16-58-54'],
 ['middle','M306 281C305 241 308 204 319 170c8-25 15-57 34-81 7-9 19-18 30-21-2 23-12 41-29 57-5 7-9 17-10 22 17-10 32-14 42-16-6 14-18 24-36 32-19 9-25 23-29 40 11-7 22-10 35-14-7 13-14 20-29 29-8 5-9 22-12 33-5 17-3 27-2 30Z','M310 281C303 228 323 175 338 135q14-41 38-61'],
 ['front', 'M312 284C328 271 327 250 351 235 369 222 390 207 419 197c31-10 45-25 56-45 1 13-2 29-14 39-9 6-13 9-16 15 20-2 39-7 56-10-10 18-32 23-54 25-29 1-55 11-69 26 14-2 25-1 41 2-11 9-29 14-50 15-19 2-37 13-55 21Z','M315 285Q345 243 395 224q62-17 76-65'],
 ['front', 'M307 285C297 274 280 260 263 252c-10-6-20-14-27-23 15 4 26 8 37 15-8-13-6-18-21-29-13-12-16-21-22-35 20 6 38 24 47 45 10 16 13 32 31 56Z','M307 286q-13-29-28-43t-44-56'],
 ['front','M307 284C307 253 295 228 293 208c-3-25 4-46 3-70-1-15-9-41-5-54 20 18 26 43 21 67-3 18-6 31-4 42 9-12 14-22 30-32-3 19-13 34-22 52-8 17-5 42-6 71Z','M309 285q-2-35-9-62t3-77q3-33-11-55']
];
const kelpLeaves=fronds.map(([depth,d,spine],i)=>`<g class="leaf ${depth}" style="--leeway:${(i%3+1)*16}ms"><path d="${d}" class="blade" fill="url(#${depth==='front'?'leafHoney':depth==='back'?'leafDeep':'leafOlive'})"/><path d="${d}" fill="url(#membrane)" opacity=".64"/><path d="${spine}" class="vein"/></g>`).join('');
const flecks=Array.from({length:188},(_,i)=>{
 const n=(i*1664525+1013904223)>>>0, x=88+(n%560), y=38+((Math.imul(n,48271)>>>0)%270);
 return i%5===0?`<path d="M${x} ${y}l${1+i%7} ${i%4-2}" stroke="${i%10?'#a7a176':'#e7d3a3'}" stroke-width=".48" opacity=".38"/>`:`<circle cx="${x}" cy="${y}" r="${[.36,.55,.72,1.18][i%4]}" fill="${['#e7c99b','#c8ba8a','#98ab9a','#302d2b'][i%4]}" opacity="${.14+i%5*.07}"/>`;
}).join('');
const art=`<svg class="pool" viewBox="0 0 720 395" aria-hidden="true">
<defs>
<linearGradient id="china" x2=".38" y2="1"><stop stop-color="#fffae7"/><stop offset=".39" stop-color="#ded6b6"/><stop offset=".62" stop-color="#f1e7c7"/><stop offset="1" stop-color="#aaa487"/></linearGradient>
<radialGradient id="poolFloor" cx=".41" cy=".66" r=".66"><stop stop-color="#526652"/><stop offset=".48" stop-color="#29483f"/><stop offset=".76" stop-color="#1b3b3b"/><stop offset="1" stop-color="#152d33"/></radialGradient>
<linearGradient id="pit" x2=".42" y2="1"><stop stop-color="#30352b"/><stop offset=".26" stop-color="#685945"/><stop offset=".81" stop-color="#8e8060"/><stop offset="1" stop-color="#4a4b3b"/></linearGradient>
<linearGradient id="leafDeep" x2=".67" y2="1"><stop stop-color="#ad9b63"/><stop offset=".42" stop-color="#7d9270"/><stop offset="1" stop-color="#263f39"/></linearGradient>
<linearGradient id="leafOlive" x2=".6" y2="1"><stop stop-color="#d9b275"/><stop offset=".37" stop-color="#b39c65"/><stop offset=".77" stop-color="#7a8b54"/><stop offset="1" stop-color="#3f5a41"/></linearGradient>
<linearGradient id="leafHoney" x2=".34" y2="1"><stop stop-color="#e6c181"/><stop offset=".19" stop-color="#cf9c5f"/><stop offset=".68" stop-color="#777d47"/><stop offset="1" stop-color="#33524a"/></linearGradient>
<linearGradient id="light" x2=".18" y2="1"><stop stop-color="#abc6aa" stop-opacity=".37"/><stop offset=".29" stop-color="#8fab98" stop-opacity=".16"/><stop offset="1" stop-color="#70a39c" stop-opacity=".025"/></linearGradient>
<radialGradient id="caustic"><stop stop-color="#d4d2ad" stop-opacity=".24"/><stop offset="1" stop-color="#d4d2ad" stop-opacity="0"/></radialGradient>
<linearGradient id="rail" x2="0" y2="1"><stop stop-color="#6e7560"/><stop offset=".25" stop-color="#a1a58b"/><stop offset=".48" stop-color="#f4ead0"/><stop offset=".78" stop-color="#b4ac8d"/><stop offset="1" stop-color="#e8ddbd"/></linearGradient>
<pattern id="chinaCrackle" width="45" height="27" patternUnits="userSpaceOnUse"><path d="m0 7 11 3 2 12 15 5m-17-17 12-8 10 5 12-2m-12 2 2 11 10 5M13 22l-9 5" fill="none" stroke="#847a54" stroke-width=".45" opacity=".29"/></pattern>
<pattern id="membrane" width="7" height="9" patternUnits="userSpaceOnUse"><path d="M1 1Q3 4 5 4m-4 3 2 1" fill="none" stroke="#fff1b0" stroke-width=".44" opacity=".36"/></pattern>
<clipPath id="basin"><path d="${basin}"/></clipPath>
<filter id="softRim" x="-15%" y="-18%" width="130%" height="138%"><feGaussianBlur stdDeviation="5"/></filter>
</defs>
<ellipse cx="361" cy="312" rx="298" ry="38" fill="#24392b" opacity=".29" filter="url(#softRim)"/>
<path d="M52 92C83 33 190 10 315 14c96 3 158-3 247 14 76 16 118 50 123 103 8 70-35 142-109 171-68 27-122 16-190 32-123 30-223 36-287-9-75-51-78-145-47-233Z" fill="url(#china)" stroke="#8d8b70" stroke-width="1.1"/>
<path d="M52 92C83 33 190 10 315 14c96 3 158-3 247 14 76 16 118 50 123 103 8 70-35 142-109 171-68 27-122 16-190 32-123 30-223 36-287-9-75-51-78-145-47-233Z" fill="url(#chinaCrackle)" opacity=".73"/>
<path d="M62 106c23-53 87-78 182-86m338 18c55 16 81 45 86 75M82 293c28 29 69 49 113 53m308-30c75-8 124-39 147-78" fill="none" stroke="#fff9e6" stroke-width="3" opacity=".68"/>
<path d="${coast}" fill="url(#pit)" stroke="#a39974" stroke-width="2.6"/>
<path d="${basin}" fill="url(#poolFloor)" stroke="#c0ad87" stroke-width="1.4"/>
<g clip-path="url(#basin)">
<path d="M108 269q23-42 66-31t102 19q46 4 77-15t125-36l35 86-358 33Zm339-199q62-36 121-6l57 66-30 42q-47-27-103-67Z" fill="#876e4a" opacity=".25"/>
<path d="M111 237q17-25 41-15l20 16-10 17-47 9Zm73 33 29-16 25 9 3 11-30 13-24-8Zm319-146 24-27 26 11 14 16-14 17-31-4Zm49 130 15-22 37-11 13 20-36 27Z" fill="#9a8b66" opacity=".34" stroke="#c4aa78" stroke-width=".65"/>
<ellipse cx="308" cy="179" rx="232" ry="126" fill="url(#caustic)"/>
<g aria-hidden="true" opacity=".75">${flecks}</g>
<g class="underCurrent" fill="none" stroke="#bbd0af" opacity=".31">
<path d="M91 189c75-47 118 11 197-8s113-53 187-53 99-21 170-25m-579 109c74-31 122 18 215-3s108-37 154-39 122-28 201-31m-529 96c64-25 99 20 182 1s126-25 171-26 82-31 173-48m-520 94c77-22 105 15 186 1s120-22 173-30 99-50 183-46"/>
<path d="M149 147q36-47 93-56t137-1 145-21m-327 49q40-29 88-23t117-5m65 112q42-24 89-20t61 11"/>
</g>
<g class="frondBed">${kelpLeaves}</g>
<g class="trace">
<path d="${waterline}Q705 198 731 260V338H30V251Z" fill="url(#light)"/>
<path d="${waterline}" class="scribe" pathLength="100"/>
<path d="M102 248q53-6 122-24t125 3m32 0q41 18 87-6t131-34" class="capillaries" pathLength="100" fill="none"/>
<path d="M398 229q42 11 73-7m-325 17q20 4 47-6m328-20q39-14 71-19" stroke="#ecf2ca" opacity=".50" stroke-width=".65" fill="none"/>
</g>
<g class="retainedTraces" fill="none" stroke-linecap="round"></g>
</g>
<path d="M119 140q18-39 56-59m4 220q40 13 73 14m292-248q39 11 56 27m-19 150q24-20 39-46" fill="none" stroke="#f6d8a7" opacity=".48" stroke-width="1.4"/>
<g class="rail"><path d="M158 359q202-8 404 0v16q-202-8-404 0Z" fill="url(#rail)" stroke="#9d9c80" stroke-width=".8"/>
<path d="M170 366q190-8 380 0" fill="none" stroke="#53604b" stroke-width="1.6"/><path d="M170 368h380" stroke="#fff7dc" stroke-dasharray="1 10.5" stroke-width="2" opacity=".78"/>
<g class="railPin"><ellipse cx="360" cy="365" rx="13" ry="10" fill="#374a3e" opacity=".26"/><ellipse cx="360" cy="362.5" rx="9" ry="8" fill="#fae8be" stroke="#626f55" stroke-width="1.4"/><path d="M359 355v14m3-13v11" stroke="#90845e" stroke-width=".65"/></g><rect class="scrub-zone" x="148" y="337" width="423" height="58" fill="transparent"/>
</g>
<text x="125" y="371" text-anchor="end" class="plateInk">LESS</text><text x="595" y="371" class="plateInk">MORE</text>
</svg>`;
const tpl=`<style>
:host{display:block;color:#263d35}*{box-sizing:border-box}svg{display:block;width:100%;height:auto;overflow:visible;touch-action:pan-y}
.leaf{transform-origin:304px 279px;transition:transform .52s cubic-bezier(.2,.67,.31,1.12);transition-delay:var(--leeway)}.blade{stroke:#e8c889;stroke-width:.59;stroke-opacity:.53}.vein{fill:none;stroke:#e9d29b;stroke-width:1.07;opacity:.63}.back{opacity:.69}.middle{opacity:.83}.front{opacity:.90}
.trace{transform:translateY(var(--tide,0px));transition:transform .44s cubic-bezier(.15,.73,.27,1)}.scribe{stroke:#e9edba;stroke-width:1.08;fill:none;opacity:.51;transition:opacity .30s .12s}.capillaries{stroke:#c0d3af;stroke-width:.8;stroke-dasharray:21 4 3 9;opacity:.45}.railPin{transform:translateX(var(--pin,0px));transition:transform .34s cubic-bezier(.24,.73,.33,1.12)}.plateInk{fill:#4d6554;font:700 9px ui-monospace,monospace;letter-spacing:1.15px}
.editing .scribe{opacity:1}.editing .leaf.back{transform:rotate(calc(var(--bend) * -0.4))}.editing .leaf.middle{transform:rotate(calc(var(--bend) * 0.65))}.editing .leaf.front{transform:rotate(var(--bend))}.dragging .trace,.dragging .railPin{transition-duration:.13s}.scrub-zone{cursor:ew-resize;touch-action:pan-y}
.settled .leaf.middle{animation:quietSettle .62s cubic-bezier(.2,.7,.26,1) both}.settled .capillaries{animation:inkFlow .70s .08s ease-out both}.wetLine{stroke:#e4e4b8;stroke-width:1.05;opacity:.67}.wetShade{stroke:#d1d3a2;stroke-width:3.75;opacity:.15}.wetLine:nth-of-type(4n){stroke:#b2d1ac}.settled .wetLine.newest{animation:wetEdge .62s .10s ease-out both}
@keyframes quietSettle{0%{transform:rotate(var(--bend))}53%{transform:rotate(calc(var(--bend)*-.20))}100%{transform:none}}
@keyframes inkFlow{from{stroke-dashoffset:31;opacity:.85}to{stroke-dashoffset:0;opacity:.45}}
@keyframes wetEdge{from{stroke-dasharray:0 100;opacity:.22}to{stroke-dasharray:100 0;opacity:.67}}
fieldset{min-inline-size:0;border:0;border-top:1px solid #b7bd9f;padding:.7rem 0 0;margin:.35rem 0 .7rem;display:flex;flex-wrap:wrap;gap:.65rem;align-items:end}legend{padding:0 .45rem 0 0;font-size:.78rem;text-transform:uppercase;letter-spacing:.12em;color:#415849;font-weight:650}label{display:grid;grid-template-columns:minmax(0,1fr);gap:.24rem;flex:1 1 11rem;min-width:0}select,input,button{font:inherit;background:#fffbeb;color:#24433a;border:1px solid #829785;padding:.52rem;border-radius:.43rem;min-height:44px;max-width:100%;min-width:0}input,select{width:100%}button{cursor:pointer}button.record:not(:disabled){background:#30544a;color:#fff5d7;border-color:#30544a}button:disabled{opacity:.58;cursor:default}:focus-visible{outline:3px solid #386e62;outline-offset:3px}.Actions{display:flex;flex-wrap:wrap;gap:.55rem;margin:.6rem 0}.status{font-weight:660;min-height:2.3em}.guide{margin:.1rem 0 .42rem;color:#506750;font-size:.89rem}.error{color:#8e3b28}table{width:100%;border-collapse:collapse;table-layout:fixed;font-variant-numeric:tabular-nums}th,td{text-align:left;padding:.3rem .15rem;border-bottom:1px solid #b6bba4;overflow-wrap:anywhere}th:first-child{width:72%}caption{text-align:left;color:#496151}
@media(prefers-reduced-motion:reduce){.leaf,.trace,.scribe,.railPin{transition:none}.settled .leaf.middle,.settled .capillaries,.settled .wetLine.newest{animation:none}}
</style>${art}
<p class="guide">Slide the inlaid marker to preview a recount. The ledger changes only when you record it.</p>
<fieldset><legend>Count correction</legend><label>Stock record<select></select></label><label>Preview quantity<input type="number" min="0" max="999999" step="1" required></label></fieldset>
<div class="Actions"><button class="record" type="button">Record correction</button><button class="discard" type="button">Discard preview</button></div>
<p class="status" aria-live="polite"></p><p class="error" role="status"></p>
<table><caption>Committed ledger</caption><thead><tr><th>Record</th><th>Quantity</th></tr></thead><tbody></tbody></table>`;
export class StockCorrection extends HTMLElement{
 #records=checkRecords(init);#id=this.#records[0].id;#draft=null;#root;#timer;#drag=null;#datum=new Map(init.map(r=>[r.id,r.quantity]));#scars=new Map();
 constructor(){
  super();this.#root=this.attachShadow({mode:'open'});this.#root.innerHTML=tpl;
  const s=k=>this.#root.querySelector(k);
  s('select').addEventListener('change',()=>{this.#stopDrag();this.#draft=null;this.#id=s('select').value;this.#field();this.#marks();this.#paint();});
  s('input').addEventListener('input',()=>{
   this.#stopDrag();this.#draft=s('input').valueAsNumber;this.#paint();
   if(count(this.#draft))this.#send('kelp-preview',this.preview);
  });
  s('.discard').addEventListener('click',()=>{this.#cancel();s('input').focus();});
  s('.record').addEventListener('click',()=>this.#commit());
  const scrub=s('.scrub-zone');
  scrub.addEventListener('pointerdown',e=>{
   if(e.button!==0||!e.isPrimary||this.#drag)return;
   this.#drag={id:e.pointerId,prior:this.#draft};
   scrub.setPointerCapture(e.pointerId);this.#gesture(e);
  });
  scrub.addEventListener('pointermove',e=>{if(this.#drag?.id===e.pointerId)this.#gesture(e);});
  scrub.addEventListener('pointerup',e=>{if(this.#drag?.id===e.pointerId){this.#gesture(e);this.#stopDrag();this.#paint();}});
  for(const type of ['pointercancel','lostpointercapture'])scrub.addEventListener(type,e=>{
   if(this.#drag?.id!==e.pointerId)return;
   const {prior}=this.#drag;this.#stopDrag();this.#draft=prior;this.#field();this.#paint();this.#send('kelp-cancel',this.preview??this.selected);
  });
  this.#root.addEventListener('keydown',e=>{if(e.key==='Escape'&&this.#draft!==null){e.preventDefault();this.#cancel();}});
 
 }
 connectedCallback(){this.#options();this.#field();this.#table();this.#marks();this.#paint();this.ownerDocument.addEventListener('keydown',this.#escape);}
 disconnectedCallback(){this.ownerDocument.removeEventListener('keydown',this.#escape);this.#stopDrag();clearTimeout(this.#timer);this.#root.querySelector('svg').classList.remove('settled');}
 get records(){return this.#records.map(r=>({...r}));}
 set records(value){
  const records=checkRecords(value);if(!records.some(r=>r.id===this.#id))this.#id=records[0].id;
  this.#stopDrag();const next=new Map();
  for(const r of records){const prior=this.#records.find(row=>row.id===r.id);if(prior?.quantity!==r.quantity)this.#scars.delete(r.id);next.set(r.id,prior?.quantity===r.quantity?(this.#datum.get(r.id)??r.quantity):r.quantity);}
  for(const key of this.#scars.keys())if(!next.has(key))this.#scars.delete(key);this.#datum=next;this.#records=records;this.#draft=null;this.#options();this.#field();this.#table();this.#marks();this.#paint();
 }
 get selectedId(){return this.#id;}
 set selectedId(id){
  if(!this.#records.some(r=>r.id===id))throw new RangeError('Stock ID not found.');
  this.#stopDrag();this.#id=id;this.#draft=null;this.#options();this.#field();this.#marks();this.#paint();
 }
 get selected(){return {...this.#records.find(r=>r.id===this.#id)};}
 get preview(){return this.#draft===null||!count(this.#draft)?null:correctCount(this.#records,this.#id,this.#draft).patch;}
 #send(type,detail){this.dispatchEvent(new CustomEvent(type,{bubbles:true,composed:true,detail}));}
 #options(){
  const sel=this.#root.querySelector('select');
  sel.replaceChildren(...this.#records.map(r=>new Option(r.label,r.id)));sel.value=this.#id;
 }
 #escape=e=>{if(e.key==='Escape'&&this.#drag){e.preventDefault();this.#cancel();}};
 #field(){this.#root.querySelector('input').value=Number.isNaN(this.#draft)?'':this.#draft??this.selected.quantity;}
 #stopDrag(){
  if(!this.#drag)return;
  const {id}=this.#drag,zone=this.#root.querySelector('.scrub-zone');this.#drag=null;
  if(zone.hasPointerCapture(id))zone.releasePointerCapture(id);
 }
 #gesture(e){
  const matrix=this.#root.querySelector('svg').getScreenCTM();
  const p=new DOMPoint(e.clientX,e.clientY).matrixTransform(matrix.inverse());
  const adjustment=Math.round(Math.max(-14,Math.min(14,(p.x-360)/13.6))),quantity=Math.max(0,Math.min(max,this.selected.quantity+adjustment));
  const changed=this.#draft!==quantity;this.#draft=quantity;this.#field();this.#paint();
  if(changed)this.#send('kelp-preview',this.preview);
 }
 #offset(q){
  const origin=this.#datum.get(this.#id)??this.selected.quantity;
  return Math.max(-119,Math.min(73,(origin-q)*5.8));
 }
 #marks(){
  const layer=this.#root.querySelector('.retainedTraces'),ns='http://www.w3.org/2000/svg';
  layer.replaceChildren(...(this.#scars.get(this.#id)??[]).flatMap((y,i,all)=>{
   return ['wetShade','wetLine'].map(cls=>{
    const path=this.ownerDocument.createElementNS(ns,'path');path.setAttribute('d',waterline);path.setAttribute('pathLength','100');path.setAttribute('transform',`translate(0 ${y})`);path.setAttribute('class',cls+(i===all.length-1?' newest':''));return path;
   });
  }));
 }
 
 #table(){
  const body=this.#root.querySelector('tbody'),d=this.ownerDocument;
  body.replaceChildren(...this.#records.map(r=>{
   const row=d.createElement('tr'),name=d.createElement('th'),value=d.createElement('td');
   name.scope='row';name.textContent=r.label;value.textContent=String(r.quantity);row.append(name,value);return row;
  }));
 }
 #cancel(){
  if(this.#draft===null)return;
  this.#stopDrag();this.#draft=null;this.#field();this.#paint();this.#send('kelp-cancel',this.selected);
 }
 #commit(){
  const patch=this.preview;if(!patch||!patch.delta)return;
  const mark=this.#offset(patch.quantity),history=(this.#scars.get(this.#id)??[]).filter(y=>y!==mark);
  this.#scars.set(this.#id,[...history.slice(-11),mark]);
  this.#records=correctCount(this.#records,this.#id,patch.quantity).records;
  this.#draft=null;this.#table();this.#field();this.#marks();this.#paint();
  const svg=this.#root.querySelector('svg');svg.classList.remove('settled');void svg.getBoundingClientRect();svg.classList.add('settled');clearTimeout(this.#timer);
  this.#timer=setTimeout(()=>svg.classList.remove('settled'),760);
  this.#root.querySelector('input').focus();this.#send('kelp-commit',patch);
 }
 #paint(){
  const s=k=>this.#root.querySelector(k),patch=this.preview,invalid=this.#draft!==null&&!patch,d=patch?.delta??0;
  s('.record').disabled=!d;s('.discard').disabled=this.#draft===null;
  s('.error').textContent=invalid?'Enter a whole quantity from 0 to 999999. The ledger is unchanged.':'';
  s('.status').textContent=patch&&d?`Preview ${patch.quantity} · ${d>0?'+':''}${d} units · ${patch.prior} still in ledger`:`${this.selected.label} · ${this.selected.quantity} units recorded`;
  const svg=s('svg');svg.classList.toggle('editing',!!d);svg.classList.toggle('dragging',!!this.#drag);
  svg.style.setProperty('--tide',this.#offset(patch?.quantity??this.selected.quantity)+'px');
  svg.style.setProperty('--pin',Math.max(-190,Math.min(190,d*13.6))+'px');
  if(d)svg.style.setProperty('--bend',Math.max(-6,Math.min(6,d*-.52))+'deg');
 }
}
if(!customElements.get('kelp-stock-correction'))customElements.define('kelp-stock-correction',StockCorrection);
