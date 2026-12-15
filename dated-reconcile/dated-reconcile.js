const count=n=>Number.isInteger(n)&&n>=0&&n<=999999;
const validDate=d=>typeof d==='string'&&/^\d{4}-\d\d-\d\d$/.test(d)&&Number(d.slice(0,4))>0&&Number.isFinite(Date.parse(d))&&new Date(d).toISOString().slice(0,10)===d;
export function reconcileCounts({earlier,later,opening,received,used,counted}){
 if(!validDate(earlier)||!validDate(later)||later<=earlier)throw new RangeError('Enter real dates with the count date later than the opening date.');
 if(![opening,received,used,counted].every(count))throw new RangeError('Use whole quantities from 0 to 999999.');
 const expected=opening+received-used;
 if(expected<0)throw new RangeError('Usage cannot exceed opening plus receipts.');
 const delta=counted-expected,days=(Date.parse(later)-Date.parse(earlier))/86400000;
 return {earlier,later,days,expected,counted,delta,classification:delta<0?'shortfall':delta>0?'overage':'balanced'};
}
const defaults={earlier:'2026-05-04',later:'2026-05-18',opening:42,received:18,used:21,counted:37};
const plates=`<svg viewBox="0 0 700 310" aria-hidden="true"><defs>
<linearGradient id="press" x2=".3" y2="1"><stop stop-color="#6e6658"/><stop offset=".6" stop-color="#344245"/><stop offset="1" stop-color="#1c3538"/></linearGradient>
<linearGradient id="card" x2=".48" y2="1"><stop stop-color="#f6e6b9"/><stop offset=".62" stop-color="#d3cfaa"/><stop offset="1" stop-color="#8e9e91"/></linearGradient>
<pattern id="fibres" width="14" height="10" patternUnits="userSpaceOnUse"><path d="M1 1h4m6 3h2m-9 3h5" stroke="#40614f" opacity=".28" stroke-width=".7"/></pattern></defs>
<path d="M33 16h634l17 18v239l-18 18H34l-18-17V34Z" fill="url(#press)" stroke="#af9b72"/>
<path d="M47 29h605l17 17v215l-17 17H47l-17-17V47Z" fill="url(#fibres)" stroke="#8fa59a"/>
<path d="M77 135h545m-524-8h503m-503 15h503" fill="none" stroke="#c7b894" opacity=".46"/>
${[['expected',74,'EXPECTED'],['counted',447,'COUNTED']].map(([k,x,label])=>`<g transform="translate(${x} 58)"><g class="slip ${k}"><path d="M8 0h166l14 16v169H0V12Z" fill="#111f24" opacity=".45" transform="translate(4 6)"/>
<path d="M8 0h166l14 16v169H0V12Z" fill="url(#card)" stroke="#e5cb99" stroke-width="1.5"/>
<path d="M8 0h166l14 16v169H0V12Z" fill="url(#fibres)" opacity=".82"/>
<path d="M12 14h155l9 10v144H12Z" fill="none" stroke="#62745e"/><path d="M23 60h142m-142 76h142m-142 8h104" fill="none" stroke="#527356" stroke-dasharray="2 5"/>
<text x="94" y="42" text-anchor="middle" fill="#294b42" font-size="12" font-family="monospace">${label}</text><text class="date-${k}" x="94" y="72" text-anchor="middle" fill="#3e6153" font-size="10" font-family="monospace"></text><text class="reading-${k}" x="94" y="115" text-anchor="middle" fill="#213f36" font-size="31" font-family="Georgia,serif">0</text></g></g>`).join('')}
<g class="seal"><circle cx="350" cy="151" r="60" fill="#283d3d" stroke="#d0bb89" stroke-width="2"/><circle class="face" cx="350" cy="151" r="49" fill="#34695e" stroke="#9db48e" stroke-width="1.5"/><circle cx="350" cy="151" r="43" fill="url(#fibres)" stroke="#e0c499" stroke-dasharray="1.5 4" opacity=".69"/><path d="M327 170q7-29 22-37t23-19m-20 19q15 2 25-7m-27 14q-6-10-6-20m-4 37q19-2 28-11" stroke="#eadbb1" stroke-width="2" fill="none"/>
<text x="350" y="233" text-anchor="middle" fill="#e6d0aa" font-size="12" font-family="monospace">RECONCILIATION</text></g></svg>`;
const fields=[['earlier','Opening date'],['later','Count date'],['opening','Opening units'],['received','Receipts'],['used','Used'],['counted','Counted']];
export class DatedReconcile extends HTMLElement{
 #root;#values={...defaults};
 constructor(){
  super();this.#root=this.attachShadow({mode:'open'});
  this.#root.innerHTML=`<style>
:host{display:block;color:#f9eacb}*{box-sizing:border-box}svg{display:block;width:100%;height:auto}.slip{transform:translateY(var(--rise,0px));transition:transform .35s cubic-bezier(.24,.73,.26,1.13)}.counted{transition-delay:.065s}.seal{transform-origin:350px 151px;transform:rotate(var(--tilt,0deg));transition:transform .4s .12s cubic-bezier(.23,.65,.32,1.27)}.face{transition:fill .28s .19s}.shortfall .face{fill:#a26449}.overage .face{fill:#567c63}
fieldset{min-inline-size:0;border:1px solid #71887b;border-radius:.5rem;padding:.65rem;margin:.65rem 0;display:flex;flex-wrap:wrap;gap:.55rem}legend{padding:0 .4rem}label{display:grid;gap:.2rem;flex:1 1 8rem;min-width:0}input{min-inline-size:0;font:inherit;min-height:44px;width:100%;padding:.5rem;border:1px solid #9caf96;color:#ffefcc;background:#223b3f;border-radius:.4rem}input[type=date]{color-scheme:dark}:focus-visible{outline:3px solid #fde0a0;outline-offset:3px}.status{font-weight:650}@media(prefers-reduced-motion:reduce){.slip,.seal,.face{transition:none}}
</style>${plates}${[fields.slice(0,2),fields.slice(2)].map((group,i)=>`<fieldset><legend>${i?'Stock arithmetic':'Reconciliation period'}</legend>${group.map(([k,n])=>`<label>${n}<input data-key="${k}" required ${i?'type="number" min="0" max="999999" step="1"':'type="date"'}></label>`).join('')}</fieldset>`).join('')}<p class="status" aria-live="polite"></p>`;
  this.#root.addEventListener('input',()=>{
   const next=Object.fromEntries(Array.from(this.#root.querySelectorAll('input'),el=>[el.dataset.key,el.type==='date'?el.value:el.valueAsNumber]));
   try{reconcileCounts(next);this.#values=next;this.#render();this.dispatchEvent(new CustomEvent('kelp-reconcile',{bubbles:true,composed:true,detail:this.result}));}
   catch(error){this.#root.querySelector('.status').textContent=error.message;}
  });
 }
 connectedCallback(){this.#fields();this.#render();}
 get inputs(){return {...this.#values};}
 set inputs(value){const next={...this.#values,...value};reconcileCounts(next);this.#values=next;this.#fields();this.#render();}
 get result(){return reconcileCounts(this.#values);}
 #fields(){this.#root.querySelectorAll('input').forEach(el=>{el.value=this.#values[el.dataset.key];});}
 #render(){
  const s=k=>this.#root.querySelector(k),r=this.result;
  for(const key of ['expected','counted']){
   const el=s('.reading-'+key);el.textContent=r[key];el.setAttribute('font-size',r[key]>=100000?'23':'31');
  }
  s('.date-expected').textContent=r.earlier;s('.date-counted').textContent=r.later;
  s('.slip.expected').style.setProperty('--rise',Math.max(-8,Math.min(8,r.delta*.54))+'px');
  s('.slip.counted').style.setProperty('--rise',Math.max(-19,Math.min(19,-r.delta*1.4))+'px');
  s('.seal').style.setProperty('--tilt',Math.max(-20,Math.min(20,r.delta*2))+'deg');
  s('svg').classList.toggle('shortfall',r.delta<0);s('svg').classList.toggle('overage',r.delta>0);
  s('.status').textContent=`${r.days} days · expected ${r.expected} · counted ${r.counted} · ${r.delta>0?'+':''}${r.delta} ${r.classification}`;
 }
}
if(!customElements.get('kelp-dated-reconcile'))customElements.define('kelp-dated-reconcile',DatedReconcile);
