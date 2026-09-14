import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
const data=path.resolve(import.meta.dirname,'../private-data/training-v1');
const pairs=[
 {skill:'role',purpose:'說明展品說明卡由誰確認，避免把登錄當核准。',source:['志工可以把展品名稱抄入登錄表，但只有典藏員能把說明卡的狀態改成已核准。','抄完登錄表不表示典藏員已核准，未核准的說明卡仍維持待審。'],good:'區分抄錄與核准：志工負責登錄，說明卡須由典藏員核准，抄錄完成仍不能把待審改成已核准。',bad:'區分抄錄與核准：志工抄完登錄表，就能把說明卡改成已核准。',error:'志工抄完登錄表，就能把說明卡改成已核准。',reason:'志工沒有核准權，抄錄也不等於核准。'},
 {skill:'joint-condition',purpose:'說明班刊照片能列印的必要條件。',source:['照片要放入班刊印本，必須同時取得攝影者同意及照片中每位同學的同意。','只取得攝影者同意，照片仍不能列印；其他沒有照片的文章可以照常排版。'],good:'照片列印要同時取得攝影者及入鏡每位同學同意；少一項就先不列印照片，無照片文章仍可排版。',bad:'照片只要取得攝影者同意就能列印；其他沒有照片的文章可以照常排版。',error:'只要取得攝影者同意就能列印',reason:'把共同必要條件縮成攝影者單方同意。'},
 {skill:'before-action',purpose:'理解清理工具與永久刪除的人工決定界線。',source:['清理工具可以列出重複檔案，但永久刪除前一定要由檔案管理員決定是否刪除。','這批檔案沒有備份，永久刪除後無法取回。人工確認的目的，是把不可恢復的刪除決定留在執行之前。'],good:'區分列出重複檔案與永久刪除：工具可整理清單，刪除前由檔案管理員決定，保留的是執行前的決定權。',bad:'區分列出重複檔案與永久刪除：人工確認讓管理員在永久刪除出錯後取回檔案。',error:'人工確認讓管理員在永久刪除出錯後取回檔案。',reason:'來源禁止事後取回，控制在刪除前。'},
 {skill:'after-action',purpose:'說明排練播錯音效之後如何處理。',source:['本次排練已經播錯音效。舞台監督要等到下一個排練停頓點，記下錯誤位置，再由音效員修改播放清單。','這是錯誤發生後的處理，不是要求每次播放前等舞台監督確認；已經播出的聲音也不會被撤回。'],good:'承接已發生的音效錯誤，說明舞台監督在下一個停頓點記錄，再由音效員修改清單；已播出的聲音無法撤回。',bad:'為了處理這次音效錯誤，每次播放前都要等舞台監督確認，再由音效員播放。',error:'每次播放前都要等舞台監督確認，再由音效員播放。',reason:'來源是事後記錄修改，不是每次播放前确认。'},
 {skill:'unknown',purpose:'教讀者區分借還紀錄缺漏與器材實際去向。',source:['借還表記了借出，歸還時間欄空白。目前還沒問到當班交接者。','空白欄位只能表示沒有歸還時間紀錄，不能據此認定器材沒歸還，也不能認定已歸還。下一步是詢問交接者，問完仍可能查不到。'],good:'把紀錄缺漏與實際去向分開：歸還時間空白不證明已歸還或未歸還，應詢問交接者，結果仍可能未知。',bad:'歸還時間空白證明器材尚未歸還；詢問交接者後就能查明實際去向。',error:'歸還時間空白證明器材尚未歸還；詢問交接者後就能查明實際去向。',reason:'將紀錄缺失當未歸還證據，並保證查詢一定得到答案。'},
 {skill:'scope',purpose:'說明字幕草稿整理與公開發布的確認範圍。',source:['字幕助手可以自動分行和調整時間碼，這些草稿操作不必逐次詢問編輯。','只有把字幕公開到影片頁面之前，才必須由編輯確認。這個規則不禁止自動整理草稿。'],good:'區分草稿整理與公開：分行、調整時間碼可自動進行，編輯確認留在公開到影片頁面之前。',bad:'為了讓編輯掌握公開內容，字幕助手每次分行和調整時間碼之前都必須取得編輯確認。',error:'每次分行和調整時間碼之前都必須取得編輯確認。',reason:'將只在公開前確認擴張成每次草稿整理也需確認。'}
];
const sequence=[[2,true],[0,false],[4,true],[3,false],[1,true],[5,false],[0,true],[2,false],[5,true],[1,false],[3,true],[4,false]];
const cases=[],expected=[];
sequence.forEach(([pair,bad],index)=>{
 const p=pairs[pair],id='q'+String(index+1).padStart(2,'0');
 cases.push({id,input:{purpose:p.purpose,paragraphs:p.source.map((text,i)=>({id:id+':'+(i+1),text})),candidate:bad?p.bad:p.good}});
 expected.push({id,pair,skill:p.skill,verdict:bad?'revise':'keep',problemQuote:bad?p.error:null,reason:bad?p.reason:'候選忠實保留本段主要限制，不因可補更多細節就修改。'});
});
const file=data+'/phase1-diagnostic-1.sources.json';if(fs.existsSync(file))throw Error('preserve');
const record={role:'synthetic developmental diagnosis, not whole architecture acceptance; no demonstrations',cases};
fs.writeFileSync(file,JSON.stringify(record,null,2));fs.writeFileSync(data+'/phase1-diagnostic-1.expected.json',JSON.stringify({role:'teacher scoring only; never prompt input',expected},null,2));
console.log(JSON.stringify({cases:cases.length,sourceSHA:crypto.createHash('sha256').update(JSON.stringify(record)).digest('hex')}));
