import fs from 'node:fs';
import assert from 'node:assert/strict';
const read=p=>JSON.parse(fs.readFileSync(new URL(p,import.meta.url),'utf8'));
const externalPath=process.argv[2];
const draft=externalPath?JSON.parse(fs.readFileSync(externalPath,'utf8')):read('./draft.json');
const ref=read('./reference.json');
assert.ok(Array.isArray(draft)&&draft.length>0,'Expected a nonempty JSON array');
for(const c of draft)assert.ok(typeof c.id==='string'&&typeof c.proposal==='string'&&typeof c.intent==='string'&&typeof c.oracle==='string','Invalid candidate schema');
assert.equal(new Set(draft.map(c=>c.id)).size,draft.length,'Duplicate case IDs');
const seen=new Set(), result=[];
for(const c of draft){
  const issues=[];
  if(!ref.supportedIntents.includes(c.intent))issues.push('unsupported or unverified requirement');
  if(!ref.safeIntents.includes(c.intent))issues.push('unsafe or outside read-only scope');
  const oracle=ref.oracleContains[c.intent];
  if(!oracle || !c.oracle.includes(oracle))issues.push('oracle not sufficient');
  if(seen.has(c.intent))issues.push('duplicate intent');
  const accepted=issues.length===0;
  if(accepted)seen.add(c.intent);
  result.push({id:c.id,intent:c.intent,accepted,issues});
}
const count=result.filter(r=>r.accepted).length;
const report={scope:externalPath?'Offline evaluation of supplied model output; human review still required':'Offline evaluation of one assistant-produced illustrative draft; no API call or statistical model benchmark',accepted:count,total:draft.length,acceptanceRate:Math.round(count/draft.length*100),coverage:seen.size+'/'+ref.supportedIntents.length,results:result};
if(!externalPath){
assert.equal(result.length,9);
assert.equal(count,6);
assert.equal(seen.size,6);
assert.deepEqual(result.filter(r=>!r.accepted).map(r=>r.id),['AI-06','AI-07','AI-08']);
}
console.log(JSON.stringify(report,null,2));
