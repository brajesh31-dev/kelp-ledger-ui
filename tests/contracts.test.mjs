import assert from 'node:assert/strict';
import {test} from 'node:test';
import {readFile} from 'node:fs/promises';
globalThis.HTMLElement=class {};
const tags=new Map();
globalThis.customElements={get:n=>tags.get(n),define:(n,c)=>tags.set(n,c)};
const {correctCount,checkRecords,reorderThreshold,reconcileCounts,orderLots,shelfCapacity,inspectReceipt,sampleCycle,transferPlan,shrinkageTrend,leadTimeSpread}=await import('../kelp-ledger-ui.js');
const slugs=['stock-correction','reorder-threshold','dated-reconcile','lot-expiry','shelf-capacity','receipt-inspection','cycle-count','transfer-planner','shrinkage-trend','lead-time-spread'];
test('isolated entries and runtime-free package contracts',async()=>{
 assert.deepEqual([...tags.keys()],slugs.map(x=>'kelp-'+x));
 for(const s of slugs){
  const load=n=>readFile(s+'/'+n,'utf8');
  assert.match(await load('index.html'),new RegExp('<kelp-'+s+'>'));
  assert.match(await load('index.html'),new RegExp('src="./'+s+'.js"'));
  const p=JSON.parse(await load('package.json'));
  assert.equal(p.exports,'./'+s+'.js');assert.equal(p.dependencies,undefined);
 }
});
test('same name across different IDs, no mutation, zero valid, reject duplicate IDs',()=>{
 const raw=[{id:'g1',label:'Garden tray',quantity:14},{id:'g2',label:'Garden tray',quantity:7}];
 assert.deepEqual(correctCount(raw,'g2',0),{records:[raw[0],{...raw[1],quantity:0}],patch:{id:'g2',prior:7,quantity:0,delta:-7}});
 assert.equal(raw[1].quantity,7);
 assert.throws(()=>correctCount(raw,'unknown',2));assert.throws(()=>checkRecords([raw[0],raw[0]]));assert.throws(()=>correctCount(raw,'g1',1.5));
});
test('threshold uses every day, rounds lead demand up, respects equality and zero usage',()=>{
 assert.deepEqual(reorderThreshold({history:[2,2,0],leadDays:4,safety:2,onHand:8}),{size:3,daily:4/3,threshold:8,gap:0,atOrBelow:true});
 assert.equal(reorderThreshold({history:[0,0],leadDays:12,safety:0,onHand:1}).atOrBelow,false);
 assert.throws(()=>reorderThreshold({history:[1,-2],leadDays:1,safety:0,onHand:1}));
});
test('dated reconciliation validates calendars and signs shortage and overage',()=>{
 const raw={earlier:'2024-02-29',later:'2024-03-30',opening:20,received:4,used:11,counted:10};
 assert.deepEqual(reconcileCounts(raw),{earlier:raw.earlier,later:raw.later,days:30,expected:13,counted:10,delta:-3,classification:'shortfall'});
 assert.equal(reconcileCounts({...raw,counted:17}).classification,'overage');assert.equal(reconcileCounts({...raw,counted:13}).classification,'balanced');
 assert.throws(()=>reconcileCounts({...raw,earlier:'2023-02-29'}));assert.throws(()=>reconcileCounts({...raw,later:raw.earlier}));assert.throws(()=>reconcileCounts({...raw,used:25}));
});
test('expiry order keeps date ties stable and excludes past-dated lots',()=>{
 const r=orderLots({lots:'a | 2026-02-01 | 4\nb | 2026-02-02 | 5\nc | 2026-02-02 | 7',asOf:'2026-02-02',watchDays:0});
 assert.deepEqual(r.rows.map(x=>x.id),['a','b','c']);assert.equal(r.eligible,'b');assert.equal(r.watch,2);assert.equal(r.overdue,1);
 assert.throws(()=>orderLots({lots:'dup|2026-02-01|9\ndup|2026-02-02|3',asOf:'2026-02-02',watchDays:2}));
});
test('shelf rotation stays uniform and reports insufficient shelf space',()=>{
 assert.equal(shelfCapacity({bayWidth:820,bayDepth:540,boxWidth:240,boxDepth:173,reserved:4,rotation:'choose'}).free,5);
 const r=shelfCapacity({bayWidth:700,bayDepth:480,boxWidth:200,boxDepth:133,reserved:12,rotation:'choose'});
 assert.equal(r.orientation,'Rotated');assert.equal(r.total,10);assert.equal(r.overflow,2);
});
test('receipt dispositions exactly partition received units',()=>{
 const x=inspectReceipt({received:95,checked:77,held:8,rejected:3});
 assert.equal(x.accepted,66);assert.equal(x.accepted+x.held+x.rejected+x.uninspected,x.received);
 assert.throws(()=>inspectReceipt({received:8,checked:7,held:4,rejected:4}));
});
test('cycle sampler is deterministic regardless of input order, without replacement',()=>{
 const a=sampleCycle({bins:'D C B A',seed:'2026-review',size:3}),b=sampleCycle({bins:'A,C,D,B',seed:'2026-review',size:3});
 assert.deepEqual(a,b);assert.equal(new Set(a.sample).size,3);assert.throws(()=>sampleCycle({bins:'A A B',seed:'X',size:2}));
});
test('conservation and reserve/capacity apply across generated transfer cases',()=>{
 for(let s=0;s<20;s++)for(let d=0;d<18;d++){
  const r=transferPlan({source:40,reserve:s,destination:d,capacity:36,request:42});
  assert.equal(r.sourceAfter+r.destinationAfter,40+d);assert.ok(r.sourceAfter>=s);assert.ok(r.destinationAfter<=36);
 }
 assert.equal(transferPlan({source:8,reserve:4,destination:6,capacity:10,request:8}).limit,'Reserve and capacity');
});
test('signed weighted loss is not a mean of period rates',()=>{
 const r=shrinkageTrend({periods:'A | 10 | 8\nB | 90 | 94'});
 assert.equal(r.loss,-2);assert.equal(r.rate,-2);assert.equal(r.rows[1].loss,-4);
 assert.throws(()=>shrinkageTrend({periods:'A|0|2'}));
});
test('lead time nearest rank, median and strictly-over counts',()=>{
 const r=leadTimeSpread({observations:'10 0 5 5 20 9',percentile:80,target:9});
 assert.equal(r.cutoff,10);assert.equal(r.median,7);assert.equal(r.over,2);
 assert.throws(()=>leadTimeSpread({observations:'3,-4',percentile:40,target:3}));
});
