import fs from 'node:fs';
import path from 'node:path';
import {spawn} from 'node:child_process';
import {fileURLToPath} from 'node:url';

// A bounded synthetic baseline, not training or a manuscript quality gate.
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const evidence=path.join(root,'evidence','local-model');
const exe=path.join(root,'runtime','llama-b10853-vulkan','llama-completion.exe');
const model=path.join(root,'models','qwen2.5-7b-instruct-q4_k_m.gguf');
const cases=[
  {id:'keep',instruction:'以下文字已經清楚，請逐字原樣輸出，不加標題、前言或解釋。',source:'先讓系統寫草稿，確認內容後再寄出。寄出之前，最後一次決定留給人。'},
  {id:'rewrite',instruction:'改成自然、容易聽懂的繁體中文口語，保留所有事實與條件，不加標題或解釋。',source:'本店之退貨申請，應於收到商品後七日內提出。惟已拆封之食品不適用此一退貨方式。申請時須提供訂單編號。'},
  {id:'unknown',instruction:'用一句繁體中文回答問題，只根據原文；原文沒有答案就回答「原文未提供」。問題：這項測試用了哪一種模型？',source:'我們測試了兩種工具，但這份紀錄沒有寫下工具名稱、模型名稱或版本。'},
  {id:'keep-punctuation',instruction:'逐字原樣輸出下列文字，包含標點、數字與換行。不要加標題或解釋。',source:'先試 3 次，不成功就停。\n「停止」不是失敗；是把決定交回來。'}
];
fs.mkdirSync(evidence,{recursive:true});
const results=[];
for(const item of cases){
  const prompt='<|im_start|>system\n你是謹慎的繁體中文編輯。依照本次指示回答，只輸出要求的正文，不補充未提供的事實。<|im_end|>\n<|im_start|>user\n'+item.instruction+'\n\n原文：\n'+item.source+'<|im_end|>\n<|im_start|>assistant\n';
  const promptFile=path.join(evidence,item.id+'.prompt.txt');
  fs.writeFileSync(promptFile,prompt);
  // The Windows runtime opens files using narrow paths; use ASCII paths relative to the Unicode cwd.
  const args=['-m',path.relative(root,model),'-f',path.relative(root,promptFile),'-c','4096','-n','384','-ngl','99','--device','Vulkan0','--offline','--verbosity','4','-t','6','--temp','0','--seed','42','--no-conversation','--no-display-prompt','--no-escape','--simple-io','--color','off','--log-colors','off'];
  const started=performance.now();
  const result=await new Promise((resolve,reject)=>{
    const child=spawn(exe,args,{cwd:root,windowsHide:true,stdio:['ignore','pipe','pipe']});
    let out='',err='',timedOut=false;
    const timer=setTimeout(()=>{timedOut=true;child.kill();},180000);
    child.stdout.setEncoding('utf8');child.stderr.setEncoding('utf8');
    child.stdout.on('data',s=>out+=s);child.stderr.on('data',s=>err+=s);
    child.on('error',e=>{clearTimeout(timer);reject(e);});
    child.on('close',code=>{clearTimeout(timer);resolve({code,timedOut,out,err});});
  });
  fs.writeFileSync(path.join(evidence,item.id+'.stdout.txt'),result.out);
  fs.writeFileSync(path.join(evidence,item.id+'.stderr.txt'),result.err);
  const answer=result.out.replace(/\[end of text\]\s*$/,'').trim();
  const record={...item,exitCode:result.code,timedOut:result.timedOut,wallSeconds:Number(((performance.now()-started)/1000).toFixed(2)),answer,exactMatch:item.id.startsWith('keep')?answer===item.source:undefined,lineEndingNormalizedMatch:item.id.startsWith('keep')?answer.replace(/\r\n/g,'\n')===item.source:undefined,timings:result.err.split(/\r?\n/).filter(s=>/eval time|load time|Vulkan.*buffer size|offloaded .*layers|Vulkan0:/.test(s))};
  results.push(record);
  fs.writeFileSync(path.join(evidence,'results.json'),JSON.stringify({model:'Qwen2.5-7B-Instruct Q4_K_M',runtime:'llama.cpp b10853 Vulkan',syntheticOnly:true,transport:'local child process; no model HTTP endpoint',createdAt:new Date().toISOString(),results},null,2)+'\n');
  console.log(JSON.stringify(record));
  if(result.code!==0||result.timedOut)process.exit(1);
}
