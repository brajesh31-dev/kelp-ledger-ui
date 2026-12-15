import assert from 'node:assert/strict';
import {test} from 'node:test';
import {readFile} from 'node:fs/promises';
globalThis.HTMLElement=class {};
const tags=new Map();
globalThis.customElements={get:n=>tags.get(n),define:(n,c)=>tags.set(n,c)};
const {correctCount,checkRecords,reorderThreshold,reconcileCounts}=await import('../kelp-ledger-ui.js');
const slugs=['stock-correction','reorder-threshold','dated-reconcile'];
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
