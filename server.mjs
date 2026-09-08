import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {emptyState, validateState, command, materialPacket} from './core.mjs';
import {createAIJobs} from './ai-jobs.mjs';
const here=path.dirname(fileURLToPath(import.meta.url));
export function createWorkbench(dataDir,aiOptions={}) {
  fs.mkdirSync(dataDir,{recursive:true});
  const file=path.join(dataDir,'workbench.json');
  // Fail closed on corruption; never replace an unreadable database with an empty one.
  let state=fs.existsSync(file)?validateState(JSON.parse(fs.readFileSync(file,'utf8'))):emptyState();
  function save(next) {
    const text=JSON.stringify(next,null,2);
    if(Buffer.byteLength(text)>20*1024*1024) throw new Error('本機資料已達20MB上限，請先匯出備份');
    const temporary=file+'.tmp';
    const fd=fs.openSync(temporary,'w',0o600);
    try {fs.writeFileSync(fd,text); fs.fsyncSync(fd);} finally {fs.closeSync(fd);}
    if(fs.existsSync(file)) fs.copyFileSync(file,file+'.bak');
    fs.renameSync(temporary,file);
    state=next;
  }
  const ai=createAIJobs(dataDir,{getState:()=>state,addCandidate:payload=>save(command(state,'addCandidate',payload)),...aiOptions});
  const server=http.createServer(async(req,res)=>{
    res.setHeader('Cache-Control','no-store');
    res.setHeader('X-Content-Type-Options','nosniff');
    res.setHeader('Content-Security-Policy',"default-src 'self'; connect-src 'self'; script-src 'self'; style-src 'self'; img-src 'self' data:; object-src 'none'; frame-ancestors 'none'; base-uri 'none'; form-action 'self'");
    const expected=`127.0.0.1:${server.address().port}`;
    const json=(status,data)=>{res.writeHead(status,{'Content-Type':'application/json; charset=utf-8'});res.end(JSON.stringify(data));};
    if(req.headers.host!==expected) return json(403,{error:'請使用本機工作檯網址開啟'});
    if(req.headers.origin && req.headers.origin!==`http://${expected}`) return json(403,{error:'不接受其他網站的操作'});
    try {
      if(req.method==='GET' && req.url==='/api/state') return json(200,state);
      if(req.method==='GET' && req.url==='/api/ai') return json(200,ai.publish());
      if(req.method==='GET' && req.url.startsWith('/api/packet?')) {
        const query=new URL(req.url,`http://${expected}`).searchParams;
        const d=state.documents.find(d=>d.id===query.get('id'));
        if(!d) return json(404,{error:'找不到稿件'});
        const selected=(query.get('materials')||'').split(',').filter(Boolean);
        if(selected.some(id=>!state.materials.some(m=>m.id===id && m.approved))) return json(400,{error:'材料不存在或尚未核准'});
        return json(200,{text:materialPacket(d,state.materials.filter(m=>selected.includes(m.id)))});
      }
      if(req.method==='POST' && ['/api/command','/api/ai/start','/api/ai/cancel'].includes(req.url)) {
        if(req.headers.origin!==`http://${expected}` || req.headers['content-type']!=='application/json') return json(403,{error:'請從工作檯介面提交'});
        const chunks=[];let bytes=0;
        for await(const chunk of req){bytes+=chunk.length;if(bytes>22*1024*1024){json(413,{error:'檔案過大，請選擇22MB以下的備份'});return;}chunks.push(chunk);}
        const input=JSON.parse(Buffer.concat(chunks).toString('utf8'));
        if(req.url==='/api/ai/start')return json(202,ai.start(input));
        if(req.url==='/api/ai/cancel')return json(200,ai.cancel(input.id));
        if(input.revision!==state.revision) return json(409,{error:'另一個分頁已更新資料。請先保留尚未送出的文字，再重新整理'});
        save(command(state,input.type,input.payload));
        return json(200,state);
      }
      const files={'/':'index.html','/app.js':'app.js','/style.css':'style.css'};
      if(req.method==='GET' && files[req.url]) {
        const name=files[req.url];res.writeHead(200,{'Content-Type':name.endsWith('.html')?'text/html; charset=utf-8':name.endsWith('.js')?'text/javascript; charset=utf-8':'text/css; charset=utf-8'});
        return res.end(fs.readFileSync(path.join(here,'public',name)));
      }
      json(404,{error:'找不到這個頁面'});
    } catch(error) {json(400,{error:error instanceof SyntaxError?'檔案不是有效的JSON，資料未變更':error.code?'資料無法寫入磁碟，請檢查空間與資料夾權限後重試':error.message});}
  });
  server.on('close',()=>ai.close());
  return server;
}
if(process.argv[1] && path.resolve(process.argv[1])===fileURLToPath(import.meta.url)) {
  const port=Number(process.env.WORKBENCH_PORT||4318);
  const server=createWorkbench(path.resolve(here,'../private-data'));
  server.on('error',error=>{console.error(error.code==='EADDRINUSE'?'工作檯連接埠已使用，請開啟 http://127.0.0.1:'+port:error.message);process.exitCode=1;});
  server.listen(port,'127.0.0.1',()=>console.log(`稿件工作檯 http://127.0.0.1:${port}`));
}
