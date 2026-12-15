import '../../stock-correction/stock-correction.js';
import {reorderThreshold} from '../../reorder-threshold/reorder-threshold.js';

const tray = {id:'sample-01', label:'Sample tray 01', quantity:17};
const initialReview = {history:[4,2,0,5,3,6,1],leadDays:5,safety:6,onHand:17};
const ledger=document.querySelector('kelp-stock-correction');
const review=document.querySelector('kelp-reorder-threshold');
const summary=document.querySelector('#summary');

function printSummary() {
  const count=ledger.records.find(row=>row.id===tray.id).quantity;
  const {threshold,gap}=reorderThreshold({...review.inputs,onHand:count});
  const relation=gap<0 ? `${-gap} below the line` : gap>0 ? `${gap} above the line` : 'at the line';
  const text=`Recorded stock ${count} · Review line ${threshold} · ${relation}`;
  if(summary.value!==text)summary.value=text;
}
function restore() {
  ledger.records=[tray];
  review.inputs=initialReview;
  printSummary();
}
ledger.addEventListener('kelp-commit',()=>{
  review.inputs={onHand:ledger.records.find(row=>row.id===tray.id).quantity};
  printSummary();
});
review.addEventListener('kelp-threshold',printSummary);
document.querySelector('#restore').addEventListener('click',restore);
document.querySelector('#print').addEventListener('click',()=>window.print());
restore();
