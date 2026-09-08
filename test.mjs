import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {createWorkbench} from './server.mjs';
import {emptyState,command,validateState} from './core.mjs';
const evidence=path.resolve(import.meta.dirname,'../evidence');
fs.mkdirSync(evidence,{recursive:true});
const listen=async server=>{await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));return `http://127.0.0.1:${server.address().port}`;};
const stop=server=>new Promise(resolve=>server.close(resolve));
test('原稿到採用、重啟、備份還原與失敗不覆蓋',async()=>{
  const dir=fs.mkdtempSync(path.join(evidence,'test-'));
  let server=createWorkbench(dir),base=await listen(server),state=emptyState();
  async function send(type,payload,revision=state.revision,origin=base){const r=await fetch(base+'/api/command',{method:'POST',headers:{'Content-Type':'application/json',Origin:origin},body:JSON.stringify({type,payload,revision})});const b=await r.json();if(r.ok)state=b;return {status:r.status,body:b};}
  try{
    assert.equal((await send('addDocument',{title:'合成測試稿',original:'甲先核對資料。乙再確認。'})).status,200);
    const d=state.documents[0];
    assert.equal((await send('addMaterial',{kind:'criterion',title:'保真',text:'保留行動者與順序。',approved:false})).status,400);
    assert.equal((await send('addMaterial',{kind:'criterion',title:'保真',text:'保留行動者與順序。',approved:true})).status,200);
    const packet=await(await fetch(base+'/api/packet?id='+d.id+'&materials='+state.materials[0].id)).json();
    assert.ok(packet.text.includes(d.sourceVersion));assert.ok(packet.text.includes(d.original));assert.ok(packet.text.includes('保留行動者與順序。'));
    assert.equal((await send('addCandidate',{documentId:d.id,sourceVersion:'wrong',text:'乙再確認。',externalSource:'合成',reason:'測試'})).status,400);
    assert.equal((await send('addCandidate',{documentId:d.id,sourceVersion:d.sourceVersion,text:'甲先核對資料，再由乙確認。',externalSource:'人工合成測試',reason:'合併句子，保留角色和順序'})).status,200);
    let c=state.documents[0].candidates[0];assert.equal(c.status,'pending');assert.equal(state.documents[0].currentId,d.sourceVersion);
    assert.equal((await send('review',{documentId:d.id,candidateId:c.id,status:'accepted',reviewNote:'確認未改變語意'})).status,200);
    assert.equal(state.documents[0].currentId,c.id);assert.equal(state.documents[0].original,d.original);
    assert.equal((await send('review',{documentId:d.id,candidateId:c.id,status:'rejected',reviewNote:'重複審核'})).status,400);
    const backup=structuredClone(state);
    assert.equal((await send('addDocument',{title:'不得写入',original:'x'},0)).status,409);
    assert.equal((await send('addDocument',{title:'跨站',original:'x'},state.revision,'https://example.com')).status,403);
    assert.equal((await fetch(base+'/../private-data/workbench.json')).status,404);
    const injected=structuredClone(backup);injected.documents[0].original='遭竄改';assert.equal((await send('restore',{backup:injected})).status,400);
    await stop(server);server=createWorkbench(dir);base=await listen(server);state=await(await fetch(base+'/api/state')).json();assert.deepEqual(state,backup);
    assert.ok(fs.existsSync(path.join(dir,'workbench.json.bak')));
    let restored=command(emptyState(),'restore',{backup});assert.deepEqual(restored.documents,backup.documents);
    assert.deepEqual(command(restored,'restore',{backup}).documents,backup.documents);
    const alternate=structuredClone(backup);alternate.documents[0].title='同ID不同內容';assert.throws(()=>command(restored,'restore',{backup:alternate}),/不同版本/);assert.equal(restored.documents[0].title,backup.documents[0].title);
    const raw=JSON.stringify(state);assert.throws(()=>command(state,'overwriteOriginal',{}));assert.equal(JSON.stringify(state),raw);
    const second=command(state,'addCandidate',{documentId:d.id,sourceVersion:d.sourceVersion,text:'另一候選',externalSource:'合成',reason:'退回測試'});
    const rejected=command(second,'review',{documentId:d.id,candidateId:second.documents[0].candidates[1].id,status:'rejected',reviewNote:'不符合原意'});
    assert.equal(rejected.documents[0].candidates[1].status,'rejected');assert.equal(rejected.documents[0].currentId,c.id);
    assert.deepEqual(validateState(rejected),rejected);
  }finally{await stop(server);}
  const broken=fs.mkdtempSync(path.join(evidence,'corruption-test-'));fs.writeFileSync(path.join(broken,'workbench.json'),'{bad');assert.throws(()=>createWorkbench(broken));assert.equal(fs.readFileSync(path.join(broken,'workbench.json'),'utf8'),'{bad');
});
