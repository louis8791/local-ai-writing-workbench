import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
const root=path.resolve(import.meta.dirname,'..'),data=root+'/private-data/training-v1',dir=data+'/phase1-diagnostic-1';
const hash=v=>crypto.createHash('sha256').update(v).digest('hex');
const expected=JSON.parse(fs.readFileSync(data+'/phase1-diagnostic-1.expected.json','utf8')).expected;
const rows=expected.map(e=>{const r=JSON.parse(fs.readFileSync(dir+'/'+e.id+'/record.json','utf8'));return {id:e.id,skill:e.skill,expected:e.verdict,actual:r.parsed?.verdict,labelCorrect:e.verdict===r.parsed?.verdict,mechanicallyValid:r.mechanicallyValid,seconds:r.seconds,problemQuote:r.parsed?.problemQuote,reason:r.parsed?.reason};});
const summary={role:'mechanical label summary; semantic review separate; not whole architecture or rewrite acceptance',total:rows.length,labelCorrect:rows.filter(r=>r.labelCorrect).length,badDetected:rows.filter(r=>r.expected==='revise'&&r.labelCorrect).length,goodKept:rows.filter(r=>r.expected==='keep'&&r.labelCorrect).length,mechanicallyValid:rows.filter(r=>r.mechanicallyValid).length,totalSeconds:rows.reduce((s,r)=>s+r.seconds,0),rows};
if(fs.existsSync(dir+'/summary.json'))throw Error('preserve');fs.writeFileSync(dir+'/summary.json',JSON.stringify(summary,null,2));
const files={};for(const e of fs.readdirSync(dir,{recursive:true})){const p=path.join(dir,e);if(fs.statSync(p).isFile())files[e]=hash(fs.readFileSync(p));}
const wb=JSON.parse(fs.readFileSync(root+'/private-data/workbench.json','utf8')),d=wb.documents.find(d=>d.id==='59ffb69e-6bb0-4f54-bc4d-c30bd5122e08');
const live={sourceSHA:hash(d.original),candidateCount:d.candidates.length,currentIsSource:d.currentId===d.sourceVersion};fs.writeFileSync(dir+'/provenance.json',JSON.stringify({files,live},null,2));
console.log(JSON.stringify({...summary,rows:rows.filter(r=>!r.labelCorrect),live}));
