import fs from 'node:fs';
import path from 'node:path';
import {spawn} from 'node:child_process';

const root=path.resolve(import.meta.dirname,'..');
const exe=path.join(root,'runtime/llama-b10853-vulkan/llama-completion.exe');
const model=path.join(root,'models/Qwen3.5-27B-Q3_K_M.gguf');
export const modelName='Qwen3.5 27B · 本機候選';
export const modelAvailable=()=>fs.existsSync(exe)&&fs.existsSync(model);
export async function runLocalModel(prompt,{signal,jobDir}){
  if(!modelAvailable())throw Error('找不到本機模型或執行工具');
  fs.mkdirSync(jobDir,{recursive:true});
  const promptFile=path.join(jobDir,'prompt.txt');
  fs.writeFileSync(promptFile,prompt+'<think>\n\n</think>\n\n');
  // Unicode cwd + ASCII relative paths avoid the runtime's Windows narrow-path limitation.
  const args=['-m',path.relative(root,model),'-f',path.relative(root,promptFile),'-c','16384','-n','6144','-b','512','-ub','128','-ngl','99','--device','Vulkan0','--offline','--no-context-shift','-t','6','--temp','0.2','--top-p','0.8','--top-k','20','--min-p','0','--presence-penalty','0','--repeat-penalty','1','--seed','42','--no-conversation','--no-display-prompt','--no-escape','--simple-io','--color','off','--log-colors','off'];
  return new Promise((resolve,reject)=>{
    const child=spawn(exe,args,{cwd:root,windowsHide:true,stdio:['ignore','pipe','pipe']});
    let output='',logs='',failure='';
    const stop=()=>{failure='已停止本機改稿';child.kill();};
    const timer=setTimeout(()=>{failure='本機改稿超過 3 分鐘，已停止，沒有新增候選';child.kill();},180000);
    signal.addEventListener('abort',stop,{once:true});
    if(signal.aborted)stop();
    const cleanup=()=>{clearTimeout(timer);signal.removeEventListener('abort',stop);};
    child.stdout.setEncoding('utf8');child.stderr.setEncoding('utf8');
    child.stdout.on('data',chunk=>{output+=chunk;if(output.length>300000){failure='模型輸出超過上限';child.kill();}});
    child.stderr.on('data',chunk=>{logs=(logs+chunk).slice(-100000);});
    child.on('error',()=>{cleanup();reject(Error('本機執行工具無法啟動'));});
    child.on('close',code=>{
      cleanup();
      try{
        fs.writeFileSync(path.join(jobDir,'output.txt'),output);
        fs.writeFileSync(path.join(jobDir,'runtime.log'),logs);
        if(failure)throw Error(failure);
        if(code!==0)throw Error('本機模型執行失敗，請檢查模型、顯示卡或輸入長度');
        if(!/\[end of text\]\s*$/.test(output))throw Error('模型輸出未完整結束，沒有保存不完整候選；請縮短稿件或要求');
        const text=output.replace(/\[end of text\]\s*$/,'').replace(/\r\n/g,'\n').trim();
        if(!text||text.length>200000)throw Error('模型沒有產生可保存的結果');
        resolve(text);
      }catch(error){reject(error);}
    });
  });
}
