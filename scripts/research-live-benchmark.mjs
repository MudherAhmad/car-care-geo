import {readFile,writeFile} from 'node:fs/promises';
import {performance} from 'node:perf_hooks';
const [input,output]=process.argv.slice(2);
if(!input||!output) throw Error('Usage: node scripts/research-live-benchmark.mjs reference.json results.json');
const key=process.env.GEOAPIFY_API_KEY;
if(!key) throw Error('GEOAPIFY_API_KEY required');
const cases=JSON.parse(await readFile(input,'utf8'));
if(!Array.isArray(cases)||!cases.length||cases.length>50) throw Error('Require 1–50 cases per run');
const valid=(lat,lon)=>Number.isFinite(lat)&&Number.isFinite(lon)&&Math.abs(lat)<=90&&Math.abs(lon)<=180;
const norm=s=>String(s??'').normalize('NFKC').trim().toLowerCase().replace(/\s+/g,' ');
const ids=new Set();
for(const c of cases){
 if(!c.id||ids.has(c.id)||c.publicLocation!==true||!c.source||!c.license||!c.street||!c.houseNumber||!c.city||!c.postcode||!/^[a-z]{2}$/i.test(c.country)||!valid(c.lat,c.lon)||!Number.isFinite(c.toleranceMetres)||c.toleranceMetres<=0)throw Error('Invalid public reference case');
 ids.add(c.id);
}
const distance=(a,b,c,d)=>{const r=Math.PI/180;const h=Math.sin((c-a)*r/2)**2+Math.cos(a*r)*Math.cos(c*r)*Math.sin((d-b)*r/2)**2;return 6371000*2*Math.asin(Math.sqrt(Math.min(1,h)));};
const results=[];
for(const c of cases){
 const url=new URL('https://api.geoapify.com/v1/geocode/search');
 for(const [k,v] of Object.entries({street:c.street,housenumber:c.houseNumber,city:c.city,postcode:c.postcode,filter:'countrycode:'+c.country.toLowerCase(),format:'json',limit:5,apiKey:key}))url.searchParams.set(k,v);
 const start=performance.now();
 try{
 const res=await fetch(url,{signal:AbortSignal.timeout(15000),redirect:'error'});
 if(!res.ok){results.push({id:c.id,status:'http-error',httpStatus:res.status,latencyMs:performance.now()-start});if(res.status===429||res.status===401||res.status===403)break;continue;}
 const data=await res.json();
 if(!Array.isArray(data.results))throw Error('Unexpected schema');
 const candidates=data.results.map(p=>{
 const coordinateValid=valid(p.lat,p.lon);
 const match=[['street','street'],['housenumber','houseNumber'],['city','city'],['postcode','postcode'],['country_code','country']].every(([a,b])=>norm(p[a])===norm(c[b]));
 const confidence=p.rank?.confidence;
 const errorMetres=coordinateValid?distance(c.lat,c.lon,p.lat,p.lon):null;
 return {confidence:confidence??null,match,coordinateValid,resultType:p.result_type??null,errorMetres,referenceMatch:coordinateValid&&errorMetres<=c.toleranceMetres,confidenceAccept:Number.isFinite(confidence)&&confidence>=.95,strictAccept:Number.isFinite(confidence)&&confidence>=.95&&match&&coordinateValid&&p.result_type==='building'};
 });
 results.push({id:c.id,status:'ok',latencyMs:performance.now()-start,candidates});
 }catch{results.push({id:c.id,status:'request-or-schema-error',latencyMs:performance.now()-start});}
 await new Promise(r=>setTimeout(r,300));
}
await writeFile(output,JSON.stringify({mode:'live',timestamp:new Date().toISOString(),requested:cases.length,attempted:results.length,referenceNote:'Coordinate proximity is not proof of address identity; reference provenance must be audited separately.',results},null,2),{flag:'wx'});
