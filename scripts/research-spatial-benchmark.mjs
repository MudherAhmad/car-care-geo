import assert from 'node:assert/strict';
// Authored synthetic coordinates and labels, not live provider observations.
const fixtures=[
 ['correct',true,true,.99,0,0,true],
 ['nearby entrance',true,true,.98,0,.0001,true],
 ['wrong building coordinates',true,true,.99,0,.01,false],
 ['wrong street',false,true,.99,0,.01,false],
 ['postcode centroid',false,false,.98,.01,0,false],
 ['correct low confidence',true,true,.7,0,0,true],
 ['missing coordinates',true,true,.99,null,null,false],
 ['ambiguous name',false,true,.96,0,.02,false],
 ['correct borderline',true,true,.95,0,.0002,true],
 ['wrong distant city',true,true,1,1,1,false],
 ['correct non-building classification',true,false,.97,0,0,true],
 ['wrong low confidence',false,true,.2,0,.01,false]
];
const rows=fixtures.map(([id,match,building,confidence,lat,lon,reference])=>({id,match,building,confidence,lat,lon,reference}));
const distance=(lat,lon)=>{if(lat===null||lon===null)return null;const rad=Math.PI/180;const a=Math.sin(lat*rad/2)**2+Math.cos(lat*rad)*Math.sin(lon*rad/2)**2;return 6371000*2*Math.asin(Math.sqrt(Math.min(1,a)));};
const policies={
 confidence:r=>r.confidence>=.95,
 strict:r=>r.confidence>=.95&&r.match&&r.building&&r.lat!==null&&r.lon!==null
};
const results=Object.entries(policies).map(([policy,accept])=>{
 const counts={TP:0,FP:0,TN:0,FN:0};
 for(const r of rows){const a=accept(r);counts[a?(r.reference?'TP':'FP'):(r.reference?'FN':'TN')]++;}
 assert.equal(Object.values(counts).reduce((a,b)=>a+b,0),rows.length);
 return {policy,...counts};
});
assert.equal(results[1].FP,2);
console.log(JSON.stringify({mode:'authored-synthetic',referenceCoordinate:[0,0],limitations:'Labels authored independently of acceptance rules but not independently observed. Reference coordinates are evaluation-only, unavailable to the policies.',results,cases:rows.map(r=>({...r,errorMetres:distance(r.lat,r.lon)}))},null,2));
