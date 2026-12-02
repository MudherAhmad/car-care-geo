// Synthetic policy sensitivity study; not a provider accuracy benchmark.
import assert from 'node:assert/strict';
const cases=[];
for(const match of [true,false]) for(const building of [true,false]) for(const confidence of [0,.19,.2,.7,.95,1]) cases.push({match,building,confidence,reference:match&&building});
const results=[];
for(const threshold of [.2,.7,.95,1]) for(const policy of ['confidence-only','strict']) {
 const counts={TP:0,FP:0,TN:0,FN:0};
 for(const c of cases){
  const accept=c.confidence>=threshold&&(policy==='confidence-only'||(c.match&&c.building));
  counts[accept?(c.reference?'TP':'FP'):(c.reference?'FN':'TN')]++;
 }
 assert.equal(Object.values(counts).reduce((a,b)=>a+b,0),24);
 results.push({threshold,policy,...counts});
}
assert.equal(results.find(r=>r.threshold===.95&&r.policy==='confidence-only').FP,6);
assert.equal(results.find(r=>r.threshold===.95&&r.policy==='strict').FP,0);
console.log(JSON.stringify({mode:'synthetic',limitations:'Reference labels constructed from component agreement and building level; zero strict false accepts are tautological. No live API calls.',cases:cases.length,results},null,2));
