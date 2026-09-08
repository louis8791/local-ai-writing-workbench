const $=selector=>document.querySelector(selector);
const escape=value=>String(value??'').replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
let state=null,selected='',comparison='',view='original',showDiff=false,busy=false;
let lastRefresh=0,deferredRender=false;
let aiState={available:false,model:'本機模型',jobs:[]},aiRequest=false,aiPolling=false;
const settingDrafts=new Map(),settingTimers=new Map(),settingSequences=new Map(),dirtySettings=new Set();
const dialog=$('#dialog');
const labels={pending:'待你審核',accepted:'已採用',rejected:'已退回'};
const date=value=>new Date(value).toLocaleString('zh-TW',{month:'numeric',day:'numeric',hour:'2-digit',minute:'2-digit'});

function report(message,error=false){
  if(!error)$('#error').hidden=true;
  const element=$(error?(dialog.open?'#dialog-error':'#error'):'#notice');
  element.textContent=message;element.hidden=false;
}
async function api(url,options){
  const response=await fetch(url,options);const body=await response.json();
  if(!response.ok)throw new Error(body.error||'工作檯暫時無法處理');
  return body;
}
async function mutate(type,payload,{renderAfter=false,quiet=false}={}){
  if(busy)return false;
  busy=true;$('#connection').textContent='正在保存…';document.querySelectorAll('button[type=submit]').forEach(button=>button.disabled=true);
  let succeeded=false;
  try{
    state=await api('/api/command',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({revision:state.revision,type,payload})});
    succeeded=true;
    if(renderAfter)render();
    return true;
  }catch(error){
    if(!quiet)report(error.message||'無法連線，文字仍留在表單中，請啟動工作檯後重試',true);
    return false;
  }finally{
    busy=false;$('#connection').textContent=succeeded?'本機可用':'保存失敗';document.querySelectorAll('button[type=submit]').forEach(button=>button.disabled=false);
  }
}
function download(name,text,type='text/plain;charset=utf-8'){
  const link=document.createElement('a'),url=URL.createObjectURL(new Blob([text],{type}));
  link.href=url;link.download=name.replace(/[<>:"/\\|?*]/g,'_');link.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
}
async function readTextFile(file){
  if(!/\.txt$/i.test(file.name))throw new Error('請選擇 UTF-8 的 .txt 純文字檔');
  if(file.size>800000)throw new Error('文字檔過大，請選擇較小的稿件');
  let text;try{text=new TextDecoder('utf-8',{fatal:true}).decode(await file.arrayBuffer());}catch{throw new Error('無法以 UTF-8 讀取，請另存為 UTF-8 文字檔後重試');}
  if(text.includes('\u0000'))throw new Error('這不是 UTF-8 純文字，請重新另存文字檔');
  if(text.length>200000)throw new Error('文字超過 20 萬字元限制');
  $('#dialog-error').hidden=true;return text;
}
function openDialog(title,html){$('#dialog-title').textContent=title;$('#dialog-content').innerHTML=html;$('#dialog-error').hidden=true;dialog.showModal();}
function closeDialog(){if(busy)return;dialog.close();$('#dialog-content').replaceChildren();}
$('#close-dialog').onclick=()=>{
  if(dialog.querySelector('form')&&[...dialog.querySelectorAll('textarea,input:not([type=checkbox]):not([type=file])')].some(input=>input.value)&&!confirm('關閉會捨棄尚未保存的表單文字，確定關閉？'))return;
  closeDialog();
};
dialog.addEventListener('cancel',event=>{event.preventDefault();$('#close-dialog').click();});
window.addEventListener('beforeunload',event=>{if((dialog.open&&dialog.querySelector('form'))||dirtySettings.size){event.preventDefault();event.returnValue='';}});

function currentDocument(){return state?.documents.find(document=>document.id===selected);}
function latestCandidate(document){return document?.candidates.at(-1)||null;}
function setSelectedDocument(id){
  selected=id;const document=currentDocument();comparison=latestCandidate(document)?.id||'';view=comparison?'candidate':'original';showDiff=false;render();
}
function sidebarHTML(){
  if(!state.documents.length)return '<p class="muted">還沒有稿件。<br>從新增第一份原稿開始。</p>';
  return state.documents.map(document=>{
    const preview=document.original.replace(/\s+/g,' ').trim().slice(0,34)||'原稿內容';
    const pending=document.candidates.filter(candidate=>candidate.status==='pending').length;
    return `<button data-doc="${escape(document.id)}" aria-current="${document.id===selected}"><strong>${escape(document.title||'未命名稿件')}</strong><small>${escape(preview)}</small><span class="doc-meta">${pending?pending+' 份待審 · ':''}${date(document.createdAt)}</span></button>`;
  }).join('');
}
function settingsHTML(document){
  const settings=settingDrafts.get(document.id)||document.settings||{};
  const lengthOptions=['','維持目前篇幅','更精簡','可按理解需要展開'];
  if(settings.length&&!lengthOptions.includes(settings.length))lengthOptions.push(settings.length);
  return `<aside class="rewrite-panel" aria-labelledby="rewrite-title">
    <p class="panel-kicker">本次任務</p><h2 id="rewrite-title">這次怎麼改</h2>
    <p class="panel-intro">設定會保留在這份稿件。送出前，你都能再確認。</p>
    <form id="settings-form">
      <div class="field"><label for="purpose">用途</label><input id="purpose" data-setting="purpose" maxlength="200" value="${escape(settings.purpose)}" placeholder="例如：完整課程逐字稿"></div>
      <div class="field"><label for="audience">讀者</label><input id="audience" data-setting="audience" maxlength="200" value="${escape(settings.audience)}" placeholder="例如：第一次接觸主題的一般聽眾"></div>
      <div class="field"><label for="length">篇幅偏好</label><select id="length" data-setting="length">${lengthOptions.map(option=>`<option value="${escape(option)}" ${settings.length===option?'selected':''}>${escape(option||'未指定')}</option>`).join('')}</select></div>
      <div class="field"><label for="instructions">其他要求</label><textarea id="instructions" data-setting="instructions" maxlength="4000" placeholder="寫下必須保留、不能新增或需要特別處理的內容。">${escape(settings.instructions)}</textarea></div>
    </form>
    <div id="ai-controls">${aiControls(document)}</div>
    <p id="start-status" class="start-note" role="status"></p>
    <p id="settings-state" class="saved-state" role="status">${dirtySettings.has(document.id)?'尚未保存':'設定已保存'}</p>
    <details class="secondary-tools"><summary>改稿依據與其他操作</summary><div class="tool-list">
      <button data-action="materials">判準與核准範例</button>
      <button data-action="packet">下載／複製改稿材料</button>
      <button data-action="candidate">手動帶回候選</button>
      <button data-action="export-current">匯出目前版本</button>
      <button data-action="backup">匯出稿件與材料備份</button>
      <button data-action="restore">匯入備份</button>
    </div></details>
  </aside>`;
}
function aiControls(document){
  const job=aiState.jobs.filter(j=>j.documentId===document.id).at(-1);
  const running=aiState.jobs.some(j=>['queued','running'].includes(j.status));
  let status='',action='';
  if(job){
    if(['queued','running'].includes(job.status)){
      status=(job.kind==='plan'?'正在整理架構':'正在產生完整候選')+' · '+Math.max(0,Math.floor((Date.now()-Date.parse(job.createdAt))/1000))+' 秒';
      action='<button data-action="stop-ai" data-job="'+escape(job.id)+'">停止這次任務</button>';
    }else if(job.status==='awaiting_confirmation'){
      status='架構已準備好，確認後才會生成全文。';
      action='<button class="primary wide" data-action="view-plan" data-job="'+escape(job.id)+'">查看並確認架構</button>';
    }else if(job.status==='completed'){
      status='候選已保存，請閱讀後決定是否採用。';
      action='<button data-action="read-ai-result" data-candidate="'+escape(job.candidateId)+'">閱讀候選結果</button>';
    }
    else status=job.error||(job.status==='cancelled'?'已停止，沒有新增候選。':'任務未完成，請重試。');
  }
  return '<div class="connection-card"><span class="status-dot" aria-hidden="true"></span><div><strong>'+escape(aiState.available?aiState.model:'本機模型尚未就緒')+'</strong><small>在這台電腦執行，不扣雲端模型額度。先確認架構，再生成全文。已核准的材料會一起使用。</small></div></div>'
    +'<button class="'+(job?.status==='awaiting_confirmation'?'wide':'primary wide')+'" data-action="start" '+(!aiState.available||running||aiRequest?'disabled':'')+'>'+(job?'重新產生架構':'開始改稿')+'</button>'
    +'<p id="ai-progress" role="status" aria-live="polite">'+escape(status)+'</p>'+action;
}
async function startAI(documentId,planId){
  if(aiRequest)return;
  aiRequest=true;
  try{
    if(!await saveSettingsNow(documentId))throw Error('設定尚未保存，因此沒有送出任務。請稍後再試。');
    if(selected!==documentId)throw Error('已切換稿件，因此沒有送出任務。');
    const doc=state.documents.find(d=>d.id===documentId);
    aiState=await api('/api/ai/start',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({documentId,sourceVersion:doc.sourceVersion,revision:state.revision,...(planId?{planId}:{})})});
    if(dialog.open)closeDialog();
    render();
    report(planId?'本機開始產生完整候選，原稿會保留。':'本機開始整理架構，完成後請先確認。');
  }catch(error){report(error.message,true);}
  finally{aiRequest=false;if($('#ai-controls'))$('#ai-controls').innerHTML=aiControls(currentDocument());}
}
function viewPlan(jobId){
  const job=aiState.jobs.find(j=>j.id===jobId),documentId=selected;
  if(!job||job.documentId!==documentId)return;
  openDialog('確認整篇架構','<p class="tip">請讀完整體順序與保留內容。需要調整時，關閉後修改「其他要求」，再重新產生架構。這份架構尚不是改稿全文。</p><div class="reading plan-reading">'+escape(job.text)+'</div><div class="actions"><button id="confirm-plan" class="primary">確認架構，生成全文</button></div>');
  $('#confirm-plan').onclick=()=>startAI(documentId,job.id);
}
async function pollAI(){
  if(!state||busy||aiRequest||aiPolling)return;
  aiPolling=true;
  try{
    const fresh=await api('/api/ai'),changed=JSON.stringify(fresh)!==JSON.stringify(aiState);
    aiState=fresh;
    if(changed){
      const revision=state.revision,data=await api('/api/state');
      if(!busy&&state.revision===revision){
        state=data;
        const completed=aiState.jobs.filter(j=>j.documentId===selected&&j.status==='completed').at(-1);
        if(completed&&comparison!==completed.candidateId){comparison=completed.candidateId;view='candidate';showDiff=false;}
        if(!dirtySettings.has(selected)&&!document.activeElement?.matches?.('[data-setting]'))render();
        else deferredRender=true;
        const latest=aiState.jobs.filter(j=>j.documentId===selected).at(-1);
        if(latest?.status==='completed')report('候選已保存，請閱讀後決定是否採用。');
        else if(latest?.status==='awaiting_confirmation')report('架構已準備好，請先查看並確認。');
      }
    }
    if(changed&&$('#ai-controls'))$('#ai-controls').innerHTML=aiControls(currentDocument());
    else{
      const job=aiState.jobs.filter(j=>j.documentId===selected).at(-1);
      if(job&&['queued','running'].includes(job.status)&&$('#ai-progress'))$('#ai-progress').textContent=(job.kind==='plan'?'正在整理架構':'正在產生完整候選')+' · '+Math.max(0,Math.floor((Date.now()-Date.parse(job.createdAt))/1000))+' 秒';
    }
  }catch{$('#connection').textContent='本機未連線';}
  finally{aiPolling=false;}
}
function readerHTML(document){
  const candidate=document.candidates.find(item=>item.id===comparison)||latestCandidate(document);
  if(candidate&&comparison!==candidate.id)comparison=candidate.id;
  if(!candidate)view='original';
  const current=document.currentId===document.sourceVersion?null:document.candidates.find(item=>item.id===document.currentId);
  const tabs=`<div class="tabs" aria-label="閱讀版本"><button data-view="original" aria-pressed="${view==='original'}">原稿</button>${candidate?`<button data-view="candidate" aria-pressed="${view==='candidate'}">候選結果</button>`:''}</div>`;
  let body;
  if(view==='candidate'&&candidate){
    body=showDiff?compareHTML(document,candidate):`<div class="result-meta"><div><h3>${escape(candidate.externalSource)}</h3><p>${date(candidate.createdAt)} · 對應原稿 v1</p></div><span class="badge ${candidate.status}">${candidate.id===document.currentId?'目前採用':labels[candidate.status]}</span></div><div class="reading">${escape(candidate.text)}</div><p class="review-note"><strong>修改理由</strong><br>${escape(candidate.reason)}</p>${candidate.status==='pending'?'<div class="result-actions"><button data-action="reject">退回這份候選</button><button class="primary" data-action="accept">採用此版本</button></div>':`<p class="review-note"><strong>你的審核紀錄</strong><br>${escape(candidate.reviewNote)}<br><small>${date(candidate.reviewedAt)}</small></p>`}`;
  }else{
    body=`<div class="result-meta"><div><h3>原稿 v1</h3><p>${date(document.createdAt)} · 唯讀保存，不會被候選覆蓋</p></div><span class="badge">原稿</span></div><div class="reading">${escape(document.original)}</div>${current?'<div class="result-actions"><button data-view="candidate">查看候選與採用稿</button></div>':''}`;
  }
  return `<section class="reader-card"><div class="reader-head">${tabs}<div class="reader-actions">${candidate&&view==='candidate'?`<button data-action="diff">${showDiff?'關閉差異':'查看差異'}</button>`:''}</div></div><div class="reader-body">${body}</div></section>${versionsHTML(document)}`;
}
function versionsHTML(document){
  return `<details class="versions"><summary>版本紀錄（${document.candidates.length} 份候選）</summary><div class="details-body"><div class="version-row"><div class="details"><strong>原稿 v1</strong><small>${date(document.createdAt)} · 永久保留匯入文字</small></div><button data-view="original">查看</button></div>${document.candidates.length?document.candidates.slice().reverse().map((candidate,index)=>`<div class="version-row"><span class="badge ${candidate.status}">${candidate.id===document.currentId?'目前採用':labels[candidate.status]}</span><div class="details"><strong>候選 ${document.candidates.length-index} · ${escape(candidate.externalSource)}</strong><small>${date(candidate.createdAt)} · 對應原稿 v1</small></div><button data-compare="${escape(candidate.id)}">查看</button></div>`).join(''):'<p class="muted">目前沒有候選。手動帶回後會先進入待審，不會自動採用。</p>'}</div></details>`;
}
function diff(original,candidate){
  const leftParts=original.split(/(?<=[。！？\n])/u),rightParts=candidate.split(/(?<=[。！？\n])/u);
  // ponytail: sentence LCS is bounded; large manuscripts use whole-text comparison.
  if(leftParts.length*rightParts.length>90000)return {left:escape(original),right:escape(candidate),large:true};
  const matrix=Array.from({length:leftParts.length+1},()=>new Uint16Array(rightParts.length+1));
  for(let left=leftParts.length-1;left>=0;left--)for(let right=rightParts.length-1;right>=0;right--)matrix[left][right]=leftParts[left]===rightParts[right]?1+matrix[left+1][right+1]:Math.max(matrix[left+1][right],matrix[left][right+1]);
  let left=0,right=0,leftHTML='',rightHTML='';
  while(left<leftParts.length||right<rightParts.length){
    if(left<leftParts.length&&right<rightParts.length&&leftParts[left]===rightParts[right]){leftHTML+=escape(leftParts[left]);rightHTML+=escape(rightParts[right]);left++;right++;}
    else if(left<leftParts.length&&(right===rightParts.length||matrix[left+1][right]>=matrix[left][right+1]))leftHTML+=`<span class="diff-remove">${escape(leftParts[left++])}</span>`;
    else rightHTML+=`<span class="diff-add">${escape(rightParts[right++])}</span>`;
  }
  return {left:leftHTML,right:rightHTML};
}
function compareHTML(document,candidate){
  const changes=diff(document.original,candidate.text);
  return `<p class="legend"><span class="diff-remove">原稿刪除或改寫</span><span class="diff-add">候選新增或改寫</span>${changes.large?'篇幅較大，以下以全文並排顯示':'依句段標示文字差異，不判斷寫作品質'}</p><div class="compare"><section class="compare-pane"><h3>原稿 v1</h3><div class="reading">${changes.left}</div></section><section class="compare-pane"><h3>候選 · ${escape(candidate.externalSource)}</h3><div class="reading">${changes.right}</div></section></div>`;
}
function render(){
  const document=currentDocument();
  $('#connection').textContent='本機可用';$('#count').textContent=state.documents.length;$('#documents').innerHTML=sidebarHTML();
  $('#title').textContent=document?(document.title||'未命名稿件'):'把原稿放進來，再開始改';$('#rename').hidden=!document;
  if(!document){
    $('#workspace').innerHTML='<section class="empty"><div class="empty-icon">▤</div><h2>先放進一份原稿</h2><p>標題可以稍後再補。保存後會立即顯示原文，所有候選都會另外保存。</p><div class="actions empty-actions"><button class="primary" data-action="new">新增第一份原稿</button><button data-action="restore">從備份還原</button><button data-action="materials">管理改稿依據</button></div><p class="tip">支援貼上文字或 UTF-8 純文字檔。</p></section>';
    return;
  }
  $('#workspace').innerHTML=`<div class="workbench-grid"><div class="reader-column">${readerHTML(document)}</div>${settingsHTML(document)}</div>`;
}

function captureSettings(documentId){
  const form=$('#settings-form');if(!form||currentDocument()?.id!==documentId)return null;
  return {documentId,settings:Object.fromEntries([...form.querySelectorAll('[data-setting]')].map(input=>[input.dataset.setting,input.value]))};
}
function waitForIdle(){return new Promise(resolve=>{const check=()=>busy?setTimeout(check,40):resolve();check();});}
async function saveSettings(captured,sequence,{wait=false}={}){
  if(!captured)return false;
  if(sequence!==settingSequences.get(captured.documentId))return false;
  if(wait)await waitForIdle();
  else if(busy){settingTimers.set(captured.documentId,setTimeout(()=>saveSettings(captured,sequence),250));return false;}
  if(sequence!==settingSequences.get(captured.documentId))return false;
  const saved=await mutate('saveSettings',captured,{quiet:true});
  if(sequence===settingSequences.get(captured.documentId)){
    if(saved){dirtySettings.delete(captured.documentId);settingDrafts.delete(captured.documentId);}else dirtySettings.add(captured.documentId);
    const status=$('#settings-state');
    if(status&&selected===captured.documentId){status.textContent=saved?'設定已保存':'設定尚未保存，請稍後再試';status.style.color=saved?'':'var(--danger)';}
  }
  return saved;
}
function scheduleSettingsSave(){
  const documentId=selected,captured=captureSettings(documentId);if(!captured)return;
  const sequence=(settingSequences.get(documentId)||0)+1;settingSequences.set(documentId,sequence);
  settingDrafts.set(documentId,captured.settings);dirtySettings.add(documentId);clearTimeout(settingTimers.get(documentId));
  const status=$('#settings-state');if(status){status.textContent='尚未保存';status.style.color='';}
  settingTimers.set(documentId,setTimeout(()=>saveSettings(captured,sequence),600));
}
async function saveSettingsNow(documentId=selected){
  clearTimeout(settingTimers.get(documentId));
  const captured=captureSettings(documentId)||{documentId,settings:settingDrafts.get(documentId)||state.documents.find(document=>document.id===documentId)?.settings||{}};
  const sequence=(settingSequences.get(documentId)||0)+1;settingSequences.set(documentId,sequence);
  settingDrafts.set(documentId,captured.settings);dirtySettings.add(documentId);
  return saveSettings(captured,sequence,{wait:true});
}

function newDocument(){
  openDialog('新增原稿',`<form id="document-form"><p class="tip">標題可以留白，工作檯會顯示「未命名稿件」。保存後原稿唯讀。</p><label for="doc-title">稿件標題（選填）</label><input id="doc-title" name="title" maxlength="120" placeholder="稍後也能重新命名"><label for="text-file">載入文字檔（選填）</label><input id="text-file" type="file" accept=".txt,text/plain"><label for="original-text">原稿內容</label><textarea id="original-text" name="original" maxlength="200000" required></textarea><div class="actions"><button class="primary" type="submit">保存原稿</button></div></form>`);
  $('#text-file').onchange=async event=>{const file=event.target.files[0];if(file)try{$('#original-text').value=await readTextFile(file);}catch(error){report(error.message,true);}};
  $('#document-form').onsubmit=async event=>{event.preventDefault();const payload=Object.fromEntries(new FormData(event.target));payload.title=payload.title.trim();if(await mutate('addDocument',payload)){selected=state.documents.at(-1).id;comparison='';view='original';showDiff=false;closeDialog();render();report('原稿已保存並顯示。');}};
}
function renameDocument(){
  const document=currentDocument();openDialog('重新命名',`<form id="rename-form"><p class="tip">只更改清單上的標題，不會更動原稿文字或版本。</p><label for="rename-title">稿件標題（可留白）</label><input id="rename-title" name="title" maxlength="120" value="${escape(document.title==='未命名稿件'?'':document.title)}" placeholder="留白會顯示未命名稿件"><div class="actions"><button class="primary" type="submit">保存名稱</button></div></form>`);
  $('#rename-form').onsubmit=async event=>{event.preventDefault();const title=new FormData(event.target).get('title').trim();if(await mutate('renameDocument',{documentId:document.id,title})){closeDialog();render();report('稿件名稱已更新，原稿沒有變動。');}};
}
function newCandidate(){
  const document=currentDocument();openDialog('手動帶回候選',`<form id="candidate-form"><p class="tip">對應「${escape(document.title)}」原稿 v1。候選會先進入待審，不會自動採用。</p><label for="source-version">材料包上的原稿版本</label><input id="source-version" name="sourceVersion" required maxlength="80" placeholder="貼入改稿材料中的原稿版本識別"><p class="tip">這個欄位必須手動填入，工作檯會核對候選是否屬於這份原稿。</p><label for="external">候選來源</label><input id="external" name="externalSource" required maxlength="120" placeholder="例如 ChatGPT、人工修改"><label for="candidate-file">載入候選文字檔（選填）</label><input id="candidate-file" type="file" accept=".txt,text/plain"><label for="candidate-text">候選全文</label><textarea id="candidate-text" name="text" required maxlength="200000"></textarea><label for="candidate-reason">修改理由／你的紀錄</label><textarea id="candidate-reason" class="short" name="reason" required maxlength="2000"></textarea><div class="actions"><button class="primary" type="submit">保存為待審候選</button></div></form>`);
  $('#candidate-file').onchange=async event=>{const file=event.target.files[0];if(file)try{$('#candidate-text').value=await readTextFile(file);}catch(error){report(error.message,true);}};
  $('#candidate-form').onsubmit=async event=>{event.preventDefault();const payload={...Object.fromEntries(new FormData(event.target)),documentId:document.id};payload.sourceVersion=payload.sourceVersion.trim();if(await mutate('addCandidate',payload)){comparison=state.documents.find(item=>item.id===document.id).candidates.at(-1).id;view='candidate';showDiff=false;closeDialog();render();report('候選已保存，請閱讀後決定是否採用。');}};
}
function materials(){
  openDialog('判準與核准範例',`<div>${state.materials.length?state.materials.map(material=>`<div class="material-item"><strong>${material.kind==='example'?'核准範例':'判準'} · ${escape(material.title)}</strong><div class="material-preview">${escape(material.text)}</div></div>`).join(''):'<p class="muted">尚未加入材料。只放入你確認可使用的判準與範例。</p>'}</div><form id="material-form"><label for="material-kind">新增類型</label><select id="material-kind" name="kind"><option value="criterion">判準</option><option value="example">核准範例</option></select><label for="material-title">名稱</label><input id="material-title" name="title" required maxlength="120"><label for="material-text">內容</label><textarea id="material-text" name="text" required maxlength="200000"></textarea><label class="check"><input type="checkbox" name="approved" required>我確認這份材料已核准可用，並非未驗收候選或失敗稿</label><div class="actions"><button class="primary" type="submit">保存材料</button></div></form>`);
  $('#material-form').onsubmit=async event=>{event.preventDefault();const payload=Object.fromEntries(new FormData(event.target));payload.approved=payload.approved==='on';if(await mutate('addMaterial',payload)){closeDialog();report('材料已保存，可在改稿材料中選取。');render();}};
}
function packet(documentId=selected){
  const document=state.documents.find(item=>item.id===documentId);openDialog('挑選這次帶出的材料',`<p class="tip">改稿材料包含本次設定、原稿版本與全文。帶到外部工具後，仍需先確認全文架構。</p><div id="packet-materials">${state.materials.length?state.materials.map(material=>`<label class="check"><input type="checkbox" value="${escape(material.id)}"><span>${material.kind==='example'?'範例':'判準'} · ${escape(material.title)}</span></label>`).join(''):'<p class="muted">目前沒有額外材料，仍可帶出原稿與本次設定。</p>'}</div><div class="actions"><button id="copy-packet">複製材料</button><button id="download-packet" class="primary">下載材料</button></div><p id="packet-feedback" role="status"></p>`);
  async function getPacket(){const ids=[...$('#packet-materials').querySelectorAll('input:checked')].map(input=>input.value);return (await api('/api/packet?id='+encodeURIComponent(document.id)+'&materials='+encodeURIComponent(ids.join(',')))).text;}
  $('#copy-packet').onclick=async()=>{try{await navigator.clipboard.writeText(await getPacket());$('#packet-feedback').textContent='已複製，請自行貼到外部工具。';}catch{report('無法複製，請改用下載材料。',true);}};
  $('#download-packet').onclick=async()=>{try{download(document.title+'-改稿材料.txt',await getPacket());$('#packet-feedback').textContent='已送交瀏覽器下載。';}catch(error){report(error.message,true);}};
}
function review(status){
  const document=currentDocument(),candidate=document.candidates.find(item=>item.id===comparison);
  openDialog(status==='accepted'?'採用這份候選':'退回這份候選',`<form id="review-form"><p class="tip">${status==='accepted'?'採用後會成為目前版本。原稿與既有候選仍會保留。':'退回後仍保留候選與理由，方便回看。'}</p><label for="review-note">你的理由</label><textarea class="short" id="review-note" name="reviewNote" required maxlength="2000"></textarea><div class="actions"><button type="submit" class="primary">${status==='accepted'?'確認採用':'確認退回'}</button></div></form>`);
  $('#review-form').onsubmit=async event=>{event.preventDefault();if(await mutate('review',{documentId:document.id,candidateId:candidate.id,status,reviewNote:new FormData(event.target).get('reviewNote')})){closeDialog();render();report(status==='accepted'?'已採用，原稿與版本紀錄仍保留。':'已退回，原因已記錄。');}};
}
async function backup(){try{const fresh=await api('/api/state');download('稿件工作檯-備份-'+new Date().toISOString().slice(0,10)+'.json',JSON.stringify(fresh,null,2),'application/json');report('稿件與材料備份已送交瀏覽器下載；任務日誌與待確認架構另外保存在本機。');}catch(error){report(error.message,true);}}

$('#new-document').onclick=newDocument;$('#rename').onclick=renameDocument;
$('#documents').onclick=event=>{const button=event.target.closest('[data-doc]');if(button)setSelectedDocument(button.dataset.doc);};
$('#workspace').addEventListener('input',event=>{if(event.target.matches('[data-setting]'))scheduleSettingsSave();});
$('#workspace').addEventListener('focusout',event=>{
  if(!event.target.matches('[data-setting]'))return;
  setTimeout(()=>{
    const active=document.activeElement;
    if(deferredRender&&!dirtySettings.has(selected)&&!active?.matches?.('[data-setting]')&&!active?.closest?.('button,[data-action]')){deferredRender=false;render();}
  },180);
});
$('#workspace').onclick=async event=>{
  const button=event.target.closest('button');if(!button)return;
  const document=currentDocument();
  if(button.dataset.view){view=button.dataset.view;if(view==='candidate'&&!comparison)comparison=latestCandidate(document)?.id||'';showDiff=false;render();return;}
  if(button.dataset.compare){comparison=button.dataset.compare;view='candidate';showDiff=false;render();return;}
  switch(button.dataset.action){
    case 'new':newDocument();break;
    case 'start':{
      await startAI(document.id);
      break;
    }
    case 'view-plan':viewPlan(button.dataset.job);break;
    case 'read-ai-result':comparison=button.dataset.candidate;view='candidate';showDiff=false;render();$('.reader-card').scrollIntoView({behavior:'smooth',block:'start'});break;
    case 'stop-ai':try{aiState=await api('/api/ai/cancel',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({id:button.dataset.job})});render();report('已要求停止本機任務。');}catch(error){report(error.message,true);}break;
    case 'materials':materials();break;
    case 'candidate':newCandidate();break;
    case 'packet':{const documentId=document.id;if(await saveSettingsNow(documentId)){if(selected===documentId)packet(documentId);else report('已切換稿件，改稿材料沒有開啟。',true);}else report('設定尚未保存，改稿材料沒有開啟。請確認本機工作檯可用後再試。',true);break;}
    case 'diff':showDiff=!showDiff;render();break;
    case 'accept':review('accepted');break;
    case 'reject':review('rejected');break;
    case 'export-current':{const current=document.currentId===document.sourceVersion?document.original:document.candidates.find(candidate=>candidate.id===document.currentId).text;download(document.title+'-目前版本.txt',current);report('目前版本已送交瀏覽器下載。');break;}
    case 'backup':backup();break;
    case 'restore':$('#restore-file').click();break;
  }
};
$('#restore-file').onchange=async event=>{
  const file=event.target.files[0];event.target.value='';if(!file)return;
  try{
    if(file.size>22*1024*1024)throw new Error('備份超過 22MB 限制');
    const backupData=JSON.parse(await file.text());
    if(!confirm('匯入備份會加入未存在的稿件與材料。同一稿件若有不同版本會停止，不會覆蓋。是否繼續？'))return;
    if(await mutate('restore',{backup:backupData})){selected=selected||state.documents[0]?.id||'';comparison=latestCandidate(currentDocument())?.id||'';view=comparison?'candidate':'original';render();report('備份匯入完成，原有資料已保留。');}
  }catch(error){report(error instanceof SyntaxError?'這不是可讀取的 JSON 備份，資料未變更':error.message,true);}
};

async function refreshState(){
  if(!state||busy||dialog.open)return;
  try{
    const revisionAtStart=state.revision,fresh=await api('/api/state');lastRefresh=Date.now();
    if(busy||state.revision!==revisionAtStart)return;
    const editing=dirtySettings.has(selected)||document.activeElement?.matches?.('[data-setting]');
    if(fresh.revision===state.revision){if(deferredRender&&!editing){deferredRender=false;render();}return;}
    state=fresh;
    if(!state.documents.some(document=>document.id===selected))selected=state.documents[0]?.id||'';
    if(!editing){const document=currentDocument();if(comparison&&!document?.candidates.some(candidate=>candidate.id===comparison))comparison=latestCandidate(document)?.id||'';deferredRender=false;render();}
    else deferredRender=true;
    $('#connection').textContent='本機可用';
  }catch{$('#connection').textContent='本機未連線';}
}
window.addEventListener('focus',()=>{if(Date.now()-lastRefresh>1500)refreshState();});
document.addEventListener('visibilitychange',()=>{if(!document.hidden)refreshState();});
setInterval(refreshState,20000);
setInterval(pollAI,1500);
async function load(){
  try{[state,aiState]=await Promise.all([api('/api/state'),api('/api/ai')]);selected=state.documents[0]?.id||'';comparison=latestCandidate(currentDocument())?.id||'';view=comparison?'candidate':'original';lastRefresh=Date.now();render();}
  catch(error){$('#connection').textContent='本機未連線';$('#workspace').innerHTML='<section class="empty"><h2>暫時無法讀取稿件</h2><p>請確認本機工作檯已啟動，再重新整理頁面。現有資料不會被清空。</p><button id="retry">重新讀取</button></section>';report(error.message,true);$('#retry').onclick=()=>location.reload();$('#new-document').disabled=true;}
}
load();
