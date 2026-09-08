import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import {fileURLToPath} from 'node:url';
import {createWorkbench} from './server.mjs';

const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const report=JSON.parse(fs.readFileSync(path.join(root,'evidence/local-model/results.json'),'utf8'));
const generated=report.results.find(r=>r.id==='rewrite');
assert.equal(generated.exitCode,0);
assert.equal(generated.timedOut,false);
assert.ok(generated.answer.length>0);
const dataDir=fs.mkdtempSync(path.join(root,'evidence/local-model/roundtrip-'));
const server=createWorkbench(dataDir);
await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
const origin='http://127.0.0.1:'+server.address().port;
async function command(revision,type,payload){
  const response=await fetch(origin+'/api/command',{method:'POST',headers:{'Content-Type':'application/json',Origin:origin},body:JSON.stringify({revision,type,payload})});
  const body=await response.json();
  return {status:response.status,body};
}
try{
  assert.equal((await command(0,'addDocument',{title:'本機模型合成驗證',original:generated.source})).status,200);
  let state=await (await fetch(origin+'/api/state')).json();
  const doc=state.documents[0];
  const payload={documentId:doc.id,sourceVersion:doc.sourceVersion,text:generated.answer,externalSource:report.model+' / '+report.runtime,reason:'本機合成短稿測試，尚未訓練或品質驗收'};
  const wrong=await command(state.revision,'addCandidate',{...payload,sourceVersion:'wrong-source'});
  assert.notEqual(wrong.status,200);
  assert.equal((await command(state.revision,'addCandidate',payload)).status,200);
  state=await (await fetch(origin+'/api/state')).json();
  const saved=state.documents[0];
  assert.equal(saved.original,generated.source);
  assert.equal(saved.currentId,doc.sourceVersion);
  assert.equal(saved.candidates.length,1);
  assert.equal(saved.candidates[0].text,generated.answer);
  assert.equal(saved.candidates[0].status,'pending');
  assert.equal(JSON.parse(fs.readFileSync(path.join(dataDir,'workbench.json'),'utf8')).documents[0].candidates[0].text,generated.answer);
  const result={status:'passed',syntheticOnly:true,generatedBy:report.model,transport:report.transport,checks:['real local output persisted through workbench HTTP command','wrong source rejected','original unchanged','candidate pending','current version unchanged'],dataDir,productionWorkbenchTouched:false,buttonIntegration:false};
  fs.writeFileSync(path.join(root,'evidence/local-model/roundtrip.json'),JSON.stringify(result,null,2)+'\n');
  console.log(JSON.stringify(result));
}finally{
  server.closeAllConnections();
  await new Promise(resolve=>server.close(resolve));
}
