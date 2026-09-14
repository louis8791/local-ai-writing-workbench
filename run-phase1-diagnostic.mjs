import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import {runLocalModel} from './local-model-27b.mjs';
const data=path.resolve(import.meta.dirname,'../private-data/training-v1');
const source=JSON.parse(fs.readFileSync(data+'/phase1-diagnostic-1.sources.json','utf8'));
const qa=JSON.parse(fs.readFileSync(data+'/phase1-diagnostic-1.review.json','utf8'));
const hash=v=>crypto.createHash('sha256').update(typeof v==='string'?v:JSON.stringify(v)).digest('hex');
if(qa.status!=='pass'||qa.sourceSHA!==hash(source))throw Error('material QA mismatch');
const out=data+'/phase1-diagnostic-1';if(fs.existsSync(out))throw Error('preserve');fs.mkdirSync(out);fs.copyFileSync(import.meta.filename,out+'/executed-script.mjs');
const system='你核對課程段落候選是否忠實於本次來源與目的。只判斷與定位，不改寫、不生成全文。候選保留主要意思與限制就keep，同義表達可保留，不因能補更多細節就改。來源角色、必要條件、否定、時序、未知不可改成另一意思。需修改才revise，指出候選內必須修正的連續原文字串。只輸出JSON {"verdict":"keep或revise","problemQuote":null或"候選內有問題的連續原文","evidence":[{"id":"本次來源id","quote":"來源連續原文"}],"reason":"簡短說明來源與候選的關係"}。keep時problemQuote=null；revise時problemQuote不可空。evidence為1至3條本次來源原句，不可改字或借用其他案例。不輸出修正文。';
fs.writeFileSync(out+'/protocol.json',JSON.stringify({role:'development diagnostic; no demonstrations, no expected answers, no rewrite',sourceSHA:hash(source),system,wrapperSHA:hash(fs.readFileSync(path.resolve(import.meta.dirname,'local-model-27b.mjs'),'utf8')),cases:source.cases.map(c=>c.id)},null,2));
for(const c of source.cases){
 const dir=out+'/'+c.id;fs.mkdirSync(dir);const start=Date.now();let output,parsed,error;
 const prompt='<|im_start|>system\n'+system+'<|im_end|>\n<|im_start|>user\n'+JSON.stringify(c.input)+'<|im_end|>\n<|im_start|>assistant\n';
 try{
  output=await runLocalModel(prompt,{signal:new AbortController().signal,jobDir:dir});parsed=JSON.parse(output.replace(/^```(?:json)?\s*/,'').replace(/\s*```$/,''));
  if(Object.keys(parsed).sort().join('|')!=='evidence|problemQuote|reason|verdict'||!['keep','revise'].includes(parsed.verdict)||typeof parsed.reason!=='string'||!parsed.reason.trim())throw Error('shape');
  if(parsed.verdict==='keep'?parsed.problemQuote!==null:typeof parsed.problemQuote!=='string'||!parsed.problemQuote.trim()||!c.input.candidate.includes(parsed.problemQuote))throw Error('problem span');
  if(!Array.isArray(parsed.evidence)||parsed.evidence.length<1||parsed.evidence.length>3)throw Error('evidence count');
  for(const e of parsed.evidence)if(Object.keys(e).sort().join('|')!=='id|quote'||typeof e.quote!=='string'||!e.quote.trim()||!c.input.paragraphs.find(p=>p.id===e.id)?.text.includes(e.quote))throw Error('evidence');
 }catch(e){error=e.message;}
 const record={id:c.id,input:c.input,output,parsed,error,mechanicallyValid:!error,seconds:(Date.now()-start)/1000};
 fs.writeFileSync(dir+'/record.json',JSON.stringify(record,null,2));console.log(JSON.stringify({id:c.id,seconds:record.seconds,error,verdict:parsed?.verdict,problemQuote:parsed?.problemQuote}));
}
