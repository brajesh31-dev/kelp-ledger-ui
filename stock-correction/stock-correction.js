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
const art=`<svg viewBox="0 0 720 376" aria-hidden="true">
<defs><radialGradient id="pool" cx=".42" cy=".64" r=".68"><stop stop-color="#355f5d"/><stop offset=".49" stop-color="#203d41"/><stop offset="1" stop-color="#13282c"/></radialGradient>
<linearGradient id="shore" x2=".8" y2="1"><stop stop-color="#c1a178"/><stop offset=".24" stop-color="#735a51"/><stop offset=".59" stop-color="#463f3b"/><stop offset="1" stop-color="#242e32"/></linearGradient>
<linearGradient id="frond" x2=".65" y2="1"><stop stop-color="#dfbb6e"/><stop offset=".32" stop-color="#ac9c52"/><stop offset=".68" stop-color="#698755"/><stop offset="1" stop-color="#294d47"/></linearGradient>
<linearGradient id="light"><stop stop-color="#e4c493" stop-opacity=".63"/><stop offset=".35" stop-color="#a6d3ae" stop-opacity=".2"/><stop offset="1" stop-color="#b1d2d2" stop-opacity="0"/></linearGradient>
<pattern id="silt" width="23" height="17" patternUnits="userSpaceOnUse"><path d="M3 5h4m6 7h5m-10 3h2M18 3l2 1" stroke="#f5d7b4" stroke-width=".65" opacity=".32"/><circle cx="6" cy="13" r=".9" fill="#172d35"/></pattern>
<clipPath id="basin"><path d="M84 173C73 99 163 42 259 51c95 8 140-27 233-6 66 15 142 45 149 116 4 65-36 94-91 118-77 34-134 22-204 27-81 8-182 21-232-27-29-28-17-60-30-106Z"/></clipPath>
</defs>
<path d="M25 14h670l15 15v316l-15 16H25L10 345V29Z" fill="#1d3438" stroke="#837d62"/>
<path d="M36 24h648l15 18v291l-12 17H36l-15-17V41Z" fill="url(#shore)" stroke="#b09270"/>
<path d="M36 24h648l15 18v291l-12 17H36l-15-17V41Z" fill="url(#silt)"/>
<path d="M73 176C59 90 163 33 259 41c100 10 142-30 238-8 80 18 154 53 154 124 5 74-33 107-95 132-82 33-148 25-207 30-93 8-188 24-242-30-30-30-20-68-34-113Z" fill="#1a282a" stroke="#b99a77" stroke-width="2"/>
<path d="M84 173C73 99 163 42 259 51c95 8 140-27 233-6 66 15 142 45 149 116 4 65-36 94-91 118-77 34-134 22-204 27-81 8-182 21-232-27-29-28-17-60-30-106Z" fill="url(#pool)" stroke="#867962"/>
<g clip-path="url(#basin)">
<g fill="none" stroke="#b5b89b" opacity=".30"><path d="M67 181Q169 140 245 170T414 162T648 131m-572 72q117-47 173-16t168 0 235-37m-548 76q76-34 161-14t127 2 257-44m-556 87q79-26 158-21t156-4 230-42m-524 97q88-34 161-25t146-9 219-48"/><path d="M139 130q51-47 114-48t147-6 141 8m-402 31q51-52 119-44t147-7 141 8"/><ellipse cx="559" cy="190" rx="27" ry="8"/><ellipse cx="559" cy="190" rx="38" ry="14"/></g>
<g class="fronds">
<path d="M310 290Q290 221 213 124c-18-20-42-37-61-41 17 25 24 47 56 55 14 4 24 15 27 28-21-10-34-12-50-7 16 9 37 10 51 24 19 21 31 33 41 57-22-17-37-15-59-14 25 11 54 19 68 41 8 14 12 21 24 23Z" fill="url(#frond)"/>
<path d="M303 284Q306 214 317 123c4-34 21-62 45-77 0 26-9 47-31 67-8 7-12 19-11 29 19-11 35-32 63-33-15 14-35 29-55 39-9 6-11 17-12 30 18-10 44-25 62-21-15 13-43 28-62 44-8 18-8 28-6 40 16-9 20-23 43-26-8 13-18 29-32 39-10 11-10 23-11 31Z" fill="url(#frond)"/>
<path d="M309 286Q338 227 434 178c36-18 68-44 84-75 2 29-14 48-68 79-18 10-25 16-28 20 26-5 48-15 74-14-23 22-63 26-94 29-22 13-31 18-39 31 20-3 33-7 54-1-16 11-38 11-57 12-26 5-36 19-47 29Z" fill="url(#frond)"/>
<path d="M310 291C298 242 281 216 248 173m60 117q2-95 19-166m-17 166q51-74 147-110M275 243l-35-10m41-11 3-18m30 17 24-23m-22-22 27-14m-3 104 42-8m-1-22 39-14" stroke="#e4c885" stroke-width="1.5" fill="none" opacity=".62"/>
<g fill="#a38f61"><circle cx="138" cy="222" r="4"/><circle cx="159" cy="238" r="2.8"/><circle cx="574" cy="221" r="4.5"/><circle cx="590" cy="215" r="2.1"/><circle cx="599" cy="181" r="3.4"/></g></g>
<path class="trace" d="M-41 279Q150 237 289 275C445 317 571 226 748 251L742 366H-44Z" fill="url(#light)" opacity=".64"/>
<path class="scribe" d="M86 260Q169 239 244 253T397 270 642 197" fill="none" stroke="#fae3a6" stroke-width="1.3" opacity=".27"/>
</g>
<path d="M43 40h42m-31 8h17m570 280h36m-30 8h15" stroke="#d2ac7f"/><text x="43" y="337" font-size="11" font-family="monospace" fill="#f1d5ab">PLATE 03 · LOW TIDE EXPOSURE</text></svg>`;
const tpl=`<style>
:host{display:block;color:#f3e6d0}*{box-sizing:border-box}svg{display:block;width:100%;height:auto;overflow:visible}.fronds{transform-origin:309px 290px;transition:transform .48s .04s cubic-bezier(.25,.72,.33,1.18)}.trace{transform-origin:50% 100%;transform:translateY(var(--tide,0px));transition:transform .47s cubic-bezier(.19,.78,.39,1)}.scribe{transition:opacity .38s .2s}.editing .scribe{opacity:.85}.editing .fronds{transform:rotate(-3deg) scaleX(1.05)}.settled .scribe{opacity:.99}.settled .fronds{transform:rotate(2deg)}
fieldset{border:1px solid #71837a;border-radius:.5rem;padding:.65rem;margin:.65rem 0;display:flex;flex-wrap:wrap;gap:.6rem;align-items:end}legend{padding:0 .4rem;font-weight:650}label{display:grid;gap:.2rem;flex:1 1 11rem;min-width:0}select,input,button{font:inherit;background:#223b3f;color:#ffefcc;border:1px solid #97a493;padding:.52rem;border-radius:.4rem;min-height:44px;max-width:100%}button{cursor:pointer}button:disabled{opacity:.58;cursor:default}:focus-visible{outline:3px solid #fde0a0;outline-offset:3px}.Actions{display:flex;flex-wrap:wrap;gap:.55rem;margin:.6rem 0}.status{font-weight:660;min-height:2.3em}.error{color:#ffca9e}table{width:100%;border-collapse:collapse;table-layout:fixed}th,td{text-align:left;padding:.25rem;border-bottom:1px solid #59716b;overflow-wrap:anywhere}th:first-child{width:72%}caption{text-align:left;color:#c7d4be}@media(prefers-reduced-motion:reduce){.fronds,.trace,.scribe{transition:none}}
</style>${art}
<fieldset><legend>Count correction</legend><label>Stock record<select></select></label><label>Preview quantity<input type="number" min="0" max="999999" step="1" required></label></fieldset>
<div class="Actions"><button class="record" type="button">Record correction</button><button class="discard" type="button">Discard preview</button></div>
<p class="status" aria-live="polite"></p><p class="error" role="status"></p>
<table><caption>Committed ledger</caption><thead><tr><th>Record</th><th>Quantity</th></tr></thead><tbody></tbody></table>`;
export class StockCorrection extends HTMLElement{
 #records=checkRecords(init);#id=this.#records[0].id;#draft=null;#root;#timer;
 constructor(){
  super();this.#root=this.attachShadow({mode:'open'});this.#root.innerHTML=tpl;
  const s=k=>this.#root.querySelector(k);
  s('select').addEventListener('change',()=>{this.#draft=null;this.#id=s('select').value;this.#field();this.#paint();});
  s('input').addEventListener('input',()=>{
   this.#draft=s('input').valueAsNumber;this.#paint();
   if(count(this.#draft))this.#send('kelp-preview',this.preview);
  });
  s('.discard').addEventListener('click',()=>{this.#cancel();s('input').focus();});
  s('.record').addEventListener('click',()=>this.#commit());
  this.#root.addEventListener('keydown',e=>{if(e.key==='Escape'&&this.#draft!==null){e.preventDefault();this.#cancel();}});
 }
 connectedCallback(){this.#options();this.#field();this.#table();this.#paint();}
 disconnectedCallback(){clearTimeout(this.#timer);this.#root.querySelector('svg').classList.remove('settled');}
 get records(){return this.#records.map(r=>({...r}));}
 set records(value){
  const records=checkRecords(value);if(!records.some(r=>r.id===this.#id))this.#id=records[0].id;
  this.#records=records;this.#draft=null;this.#options();this.#field();this.#table();this.#paint();
 }
 get selectedId(){return this.#id;}
 set selectedId(id){
  if(!this.#records.some(r=>r.id===id))throw new RangeError('Stock ID not found.');
  this.#id=id;this.#draft=null;this.#options();this.#field();this.#paint();
 }
 get selected(){return {...this.#records.find(r=>r.id===this.#id)};}
 get preview(){return this.#draft===null||!count(this.#draft)?null:correctCount(this.#records,this.#id,this.#draft).patch;}
 #send(type,detail){this.dispatchEvent(new CustomEvent(type,{bubbles:true,composed:true,detail}));}
 #options(){
  const sel=this.#root.querySelector('select');
  sel.replaceChildren(...this.#records.map(r=>new Option(r.label,r.id)));sel.value=this.#id;
 }
 #field(){this.#root.querySelector('input').value=this.selected.quantity;}
 #table(){
  const body=this.#root.querySelector('tbody'),d=this.ownerDocument;
  body.replaceChildren(...this.#records.map(r=>{
   const row=d.createElement('tr'),name=d.createElement('th'),value=d.createElement('td');
   name.scope='row';name.textContent=r.label;value.textContent=String(r.quantity);row.append(name,value);return row;
  }));
 }
 #cancel(){
  if(this.#draft===null)return;
  this.#draft=null;this.#field();this.#paint();this.#send('kelp-cancel',this.selected);
 }
 #commit(){
  const patch=this.preview;if(!patch||!patch.delta)return;
  this.#records=correctCount(this.#records,this.#id,patch.quantity).records;
  this.#draft=null;this.#table();this.#field();this.#paint();
  const svg=this.#root.querySelector('svg');svg.classList.add('settled');clearTimeout(this.#timer);
  this.#timer=setTimeout(()=>svg.classList.remove('settled'),600);
  this.#root.querySelector('input').focus();this.#send('kelp-commit',patch);
 }
 #paint(){
  const s=k=>this.#root.querySelector(k),patch=this.preview,invalid=this.#draft!==null&&!patch,d=patch?.delta??0;
  s('.record').disabled=!d;s('.discard').disabled=this.#draft===null;
  s('.error').textContent=invalid?'Enter a whole quantity from 0 to 999999. The ledger is unchanged.':'';
  s('.status').textContent=patch&&d?`Preview ${patch.quantity} · ${d>0?'+':''}${d} units · ${patch.prior} still in ledger`:`${this.selected.label} · ${this.selected.quantity} units recorded`;
  s('svg').classList.toggle('editing',!!d);s('.trace').style.setProperty('--tide',Math.max(-108,Math.min(76,-d*8))+'px');
 }
}
if(!customElements.get('kelp-stock-correction'))customElements.define('kelp-stock-correction',StockCorrection);
