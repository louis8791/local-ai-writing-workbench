import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {createWorkbench} from './server.mjs';
import {createAIJobs} from './ai-jobs.mjs';
const pause=ms=>new Promise(r=>setTimeout(r,ms));
test('教材版本變更後拒絕舊架構，重新產生才可確認',async()=>{
  const dir=fs.mkdtempSync(path.resolve(import.meta.dirname,'../evidence/lesson-version-test-'));
  const state={revision:0,documents:[{id:'doc',sourceVersion:'source',original:'合成原稿',settings:{},candidates:[]}],materials:[]};
  const options={getState:()=>state,addCandidate:()=>{},run:async()=> '合成架構',available:()=>true};
  let ai=createAIJobs(dir,options);
  const input={documentId:'doc',sourceVersion:'source',revision:0};
  ai.start(input);
  for(let i=0;i<100&&ai.publish().jobs.at(-1).status!=='awaiting_confirmation';i++)await pause(10);
  const plan=ai.publish().jobs.at(-1);
  assert.equal(plan.status,'awaiting_confirmation');
  ai.close();
  const file=path.join(dir,'ai-jobs.json'),records=JSON.parse(fs.readFileSync(file,'utf8'));
  delete records[0].lessonHash;
  fs.writeFileSync(file,JSON.stringify(records));
  ai=createAIJobs(dir,options);
  assert.throws(()=>ai.start({...input,planId:plan.id}),/教材已更新/);
  ai.start(input);
  for(let i=0;i<100&&ai.publish().jobs.at(-1).status!=='awaiting_confirmation';i++)await pause(10);
  assert.doesNotThrow(()=>ai.start({...input,planId:ai.publish().jobs.at(-1).id}));
  ai.close();
});
test('本機任務：架構確認、版本隔離、停止、失敗、重啟與重複送出',async()=>{
  const dir=fs.mkdtempSync(path.resolve(import.meta.dirname,'../evidence/ai-jobs-test-'));
  let nextResult='整體主旨：先查證再行動。\n一、查證來源。\n二、人工確認。',release;
  const run=async(prompt,{signal})=>{
    if(nextResult==='delay')return new Promise((resolve,reject)=>{release=resolve;signal.addEventListener('abort',()=>reject(Error('stopped')),{once:true});});
    if(nextResult==='fail')throw Error('測試模型失敗');
    return nextResult;
  };
  let server=createWorkbench(dir,{run,available:()=>true});
  const listen=async()=>{await new Promise(r=>server.listen(0,'127.0.0.1',r));return 'http://127.0.0.1:'+server.address().port;};
  let base=await listen();
  const get=async route=>(await fetch(base+route)).json();
  async function post(route,body){const response=await fetch(base+route,{method:'POST',headers:{Origin:base,'Content-Type':'application/json'},body:JSON.stringify(body)});return {status:response.status,body:await response.json()};}
  async function start(extra={}){const state=await get('/api/state'),doc=state.documents[0];return post('/api/ai/start',{revision:state.revision,documentId:doc.id,sourceVersion:doc.sourceVersion,...extra});}
  async function wait(status){for(let i=0;i<100;i++){const job=(await get('/api/ai')).jobs.at(-1);if(job?.status===status)return job;await pause(10);}throw Error('job state timeout '+status);}
  try{
    await post('/api/command',{revision:0,type:'addDocument',payload:{original:'先查來源，再由人確認。'}});
    assert.equal((await start({sourceVersion:'wrong'})).status,400);
    assert.equal((await start({planId:'missing'})).status,400);
    assert.equal((await start()).status,202);
    const plan=await wait('awaiting_confirmation');
    assert.equal((await get('/api/state')).documents[0].candidates.length,0);
    nextResult='先查清楚來源，再交給人確認。';
    assert.equal((await start({planId:plan.id})).status,202);
    await wait('completed');
    assert.equal((await start({planId:plan.id})).status,400);
    const doc=(await get('/api/state')).documents[0];
    assert.equal(doc.original,'先查來源，再由人確認。');assert.equal(doc.currentId,doc.sourceVersion);
    assert.equal(doc.candidates.length,1);assert.equal(doc.candidates[0].status,'pending');
    nextResult='另一份架構';await start();const stalePlan=await wait('awaiting_confirmation');
    let savedState=await get('/api/state');
    await post('/api/command',{revision:savedState.revision,type:'saveSettings',payload:{documentId:doc.id,settings:{instructions:'確認架構前已改要求'}}});
    assert.equal((await start({planId:stalePlan.id})).status,400);
    nextResult='delay';await start();await wait('running');
    assert.equal((await start()).status,400);
    let state=await get('/api/state');
    await post('/api/command',{revision:state.revision,type:'saveSettings',payload:{documentId:doc.id,settings:{instructions:'新要求'}}});
    release('過期架構');await wait('failed');
    assert.equal((await get('/api/state')).documents[0].candidates.length,1);
    await start();const running=await wait('running');
    assert.equal((await post('/api/ai/cancel',{id:running.id})).status,200);await wait('cancelled');await pause(15);
    nextResult='fail';await start();assert.match((await wait('failed')).error,/測試模型失敗/);
    server.closeAllConnections();await new Promise(r=>server.close(r));
    const records=JSON.parse(fs.readFileSync(path.join(dir,'ai-jobs.json'),'utf8'));
    records.at(-1).status='running';fs.writeFileSync(path.join(dir,'ai-jobs.json'),JSON.stringify(records));
    server=createWorkbench(dir,{run,available:()=>false});base=await listen();
    assert.match((await get('/api/ai')).jobs.at(-1).error,/服務曾中斷/);
    assert.equal((await start()).status,400);
    assert.equal((await get('/api/state')).documents[0].candidates.length,1);
  }finally{server.closeAllConnections();await new Promise(r=>server.close(r));}
});
