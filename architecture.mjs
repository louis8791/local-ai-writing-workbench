export function sourceParagraphs(input){
  return input.original.split(/\n\s*\n/).map(text=>text.trim()).filter(Boolean).map((text,index)=>({id:index+1,text}));
}

export function planPrompt(input,lesson){
  const data={requirements:input.settings||{},paragraphs:sourceParagraphs(input),referenceMaterials:input.materials||[]};
  return '<|im_start|>system\n'+lesson+'\n本次requirements是使用者的改稿要求；paragraphs是唯一事實來源，referenceMaterials僅供分析寫法，不能移入其中的事實。<|im_end|>\n<|im_start|>user\n'+JSON.stringify(data)+'<|im_end|>\n<|im_start|>assistant\n';
}

// These checks verify structure and source references, not semantic quality.
export function readPlan(raw,input){
  let plan;
  try{plan=JSON.parse(raw.trim().replace(/^```(?:json)?\s*/i,'').replace(/\s*```$/,''));}
  catch{throw Error('模型沒有產生可核對的架構，請重新產生');}
  if(!plan||typeof plan.opening!=='string'||!plan.opening.trim()||!Array.isArray(plan.sections)||!plan.sections.length||plan.sections.length>60)throw Error('架構缺少全課導向或段落');
  const paragraphs=sourceParagraphs(input),known=new Set(paragraphs.map(p=>p.id)),covered=new Set();
  for(const [index,s] of plan.sections.entries()){
    if(!s||['gist','question','whyHere','reason'].some(k=>typeof s[k]!=='string'||!s[k].trim()))throw Error(`架構第${index+1}段缺少理解關係或理由`);
    if((s.gist.match(/\p{Script=Han}/gu)||[]).length>13)throw Error(`架構第${index+1}段大意超過13個中文字`);
    if(!['keep','adjust'].includes(s.decision)||!Array.isArray(s.sourceIds)||!s.sourceIds.length||s.sourceIds.some(id=>!Number.isInteger(id)||!known.has(id)))throw Error(`架構第${index+1}段無法對應原稿`);
    s.sourceIds.forEach(id=>covered.add(id));
  }
  if(paragraphs.some(p=>!covered.has(p.id)))throw Error('架構有未交代的原稿段落，請重新產生');
  return plan;
}

export function formatPlan(plan,input){
  const paragraphs=sourceParagraphs(input);
  const parts=['全課導向\n'+plan.opening.trim()];
  for(const [index,s] of plan.sections.entries()){
    const source=s.sourceIds.map(id=>paragraphs.find(p=>p.id===id).text).find(text=>!/^#{1,6}\s/.test(text));
    const excerpt=source?source.slice(0,70):'';
    parts.push(`${index+1}. ${s.gist}\n要回答：${s.question}\n承接理由：${s.whyHere}\n${s.decision==='keep'?'保留':'調整'}：${s.reason}`+(excerpt?`\n原文節錄：「${excerpt}」${source.length>70?'（後略）':''}`:''));
  }
  return parts.join('\n\n');
}
