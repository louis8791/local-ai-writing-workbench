import {randomUUID, createHash} from 'node:crypto';
const fail = message => { throw new Error(message); };
const string = (v, name, max=200000, empty=false) => typeof v === 'string' && v.length <= max && (empty || v.trim()) ? v : fail(`${name}缺漏或超過長度限制`);
const list = (v, max) => Array.isArray(v) && v.length <= max ? v : fail('資料清單格式或數量不正確');
const id = v => string(v, '識別碼', 80);
const stamp = () => new Date().toISOString();
const documentTitle = value => value === undefined || (typeof value === 'string' && !value.trim()) ? '未命名稿件' : string(value,'稿件名稱',120);
const settings = value => {
  if(!value || typeof value !== 'object' || Array.isArray(value)) fail('改稿設定格式不正確');
  return Object.fromEntries(['purpose','audience','length','instructions'].map(key=>[key,string(value[key]??'','改稿設定',key==='instructions'?4000:200,true)]));
};
export const fingerprint = text => createHash('sha256').update(text).digest('hex');
export const emptyState = () => ({format:'manuscript-workbench',version:1,revision:0,documents:[],materials:[]});
export function validateState(input) {
  if (!input || input.format !== 'manuscript-workbench' || input.version !== 1 || !Number.isSafeInteger(input.revision) || input.revision < 0) fail('不是可讀取的工作檯備份');
  const ids = new Set();
  const unique = value => { id(value); if(ids.has(value)) fail('備份識別碼重複'); ids.add(value); return value; };
  const materials = list(input.materials,500).map(m => ({id:unique(m.id),kind:['criterion','example'].includes(m.kind)?m.kind:fail('教材類型不正確'),title:string(m.title,'教材名稱',120),text:string(m.text,'教材內容'),approved:m.approved===true?true:fail('只能保存人工核准的材料'),createdAt:string(m.createdAt,'時間',50)}));
  const documents = list(input.documents,500).map(d => {
    const docId=unique(d.id), sourceVersion=unique(d.sourceVersion), original=string(d.original,'原稿');
    if(d.fingerprint !== fingerprint(original)) fail('備份原稿校驗不符');
    const candidates=list(d.candidates,300).map(c => {
      if(c.sourceVersion!==sourceVersion) fail('候選對應的原稿版本不符');
      return {id:unique(c.id),sourceVersion,text:string(c.text,'候選稿'),externalSource:string(c.externalSource,'外部來源',120),reason:string(c.reason,'修改理由',2000),status:['pending','accepted','rejected'].includes(c.status)?c.status:fail('候選狀態不正確'),createdAt:string(c.createdAt,'時間',50),reviewedAt:string(c.reviewedAt,'審核時間',50,true),reviewNote:string(c.reviewNote,'審核紀錄',2000,true)};
    });
    if(d.currentId!==sourceVersion && !candidates.some(c=>c.id===d.currentId && c.status==='accepted')) fail('目前採用版本不存在');
    return {id:docId,title:string(d.title,'稿件名稱',120),original,sourceVersion,fingerprint:d.fingerprint,createdAt:string(d.createdAt,'時間',50),currentId:d.currentId,candidates,...(d.settings===undefined?{}:{settings:settings(d.settings)})};
  });
  return {format:input.format,version:1,revision:input.revision,documents,materials};
}
export function command(state, type, p={}) {
  const next=structuredClone(state);
  if(type==='addDocument') {
    const sourceVersion=randomUUID(), original=string(p.original,'原稿');
    next.documents.push({id:randomUUID(),title:documentTitle(p.title),original,sourceVersion,fingerprint:fingerprint(original),createdAt:stamp(),currentId:sourceVersion,candidates:[]});
  } else if(type==='renameDocument' || type==='saveSettings') {
    const d=next.documents.find(d=>d.id===p.documentId);
    if(!d) fail('找不到對應稿件');
    if(type==='renameDocument') d.title=documentTitle(p.title);
    else d.settings=settings(p.settings);
  } else if(type==='addMaterial') {
    if(p.approved!==true) fail('請先確認這份材料已由你核准');
    next.materials.push({id:randomUUID(),title:p.title,text:p.text,kind:p.kind,approved:true,createdAt:stamp()});
  } else if(type==='addCandidate' || type==='review') {
    const d=next.documents.find(d=>d.id===p.documentId);
    if(!d) fail('找不到對應稿件');
    if(type==='addCandidate') {
      if(p.sourceVersion!==d.sourceVersion) fail('原稿版本不符，請重新選取稿件');
      d.candidates.push({id:p.id||randomUUID(),sourceVersion:d.sourceVersion,text:p.text,externalSource:p.externalSource,reason:p.reason,status:'pending',createdAt:stamp(),reviewedAt:'',reviewNote:''});
    } else {
      const c=d.candidates.find(c=>c.id===p.candidateId);
      if(!c || c.status!=='pending') fail('只能審核待審候選');
      if(!['accepted','rejected'].includes(p.status)) fail('請選擇採用或退回');
      c.status=p.status; c.reviewNote=string(p.reviewNote,'採用／退回理由',2000); c.reviewedAt=stamp();
      if(c.status==='accepted') d.currentId=c.id;
    }
  } else if(type==='restore') {
    const backup=validateState(p.backup);
    // ponytail: merge-only restore protects existing history; no destructive overwrite workflow.
    for(const key of ['documents','materials']) for(const item of backup[key]) {
      const existing=next[key].find(v=>v.id===item.id);
      if(existing && JSON.stringify(existing)!==JSON.stringify(item)) fail('備份含有同一稿件的不同版本，已停止還原，現有資料未變更');
      if(!existing) next[key].push(item);
    }
  } else fail('不支援的操作');
  next.revision++;
  return validateState(next);
}
export function materialPacket(d, selected) {
  const preferences=d.settings?Object.entries({purpose:'用途',audience:'讀者',length:'篇幅',instructions:'其他要求'}).filter(([key])=>d.settings[key]).map(([key,label])=>label+'：'+d.settings[key]).join('\n'):'';
  return `# 改稿材料\n\n稿件：${d.title}\n原稿版本：${d.sourceVersion}\n原稿校驗：${d.fingerprint}\n\n## 任務\n先判斷哪些內容需要修改、哪些應保留。保持來源事實與限制。若要產出完整稿，先提供整體架構供人工確認。回傳候選與修改理由，並保留上方原稿版本。\n\n## 本次設定\n${preferences || '未指定額外設定。'}\n\n## 判準與人工核准範例\n${selected.length ? selected.map(m=>`### ${m.kind==='example'?'核准範例':'判準'}：${m.title}\n${m.text}`).join('\n\n'):'未選取額外材料。'}\n\n## 原稿\n${d.original}\n`;
}
