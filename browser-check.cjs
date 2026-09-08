const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');

(async()=>{
  const {createWorkbench}=await import('./server.mjs');
  const evidence=path.resolve(__dirname,'../evidence');
  const dir=fs.mkdtempSync(path.join(evidence,'browser-redesign-'));
  const browser=await chromium.launch({headless:true,channel:'msedge'});
  const server=createWorkbench(path.join(dir,'data'),{available:()=>true,run:async()=>{throw Error('合成測試：模型無法執行');}});
  await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
  const base='http://127.0.0.1:'+server.address().port;
  const context=await browser.newContext({viewport:{width:1280,height:900},acceptDownloads:true});
  const page=await context.newPage(),errors=[],requests=[];
  page.on('pageerror',error=>errors.push(error.message));
  page.on('request',request=>requests.push(request.url()));
  page.on('dialog',dialog=>dialog.accept());
  const waitNotice=text=>page.getByRole('status').filter({hasText:text}).first().waitFor();
  const openTools=async()=>{const details=page.locator('.secondary-tools');if(!(await details.evaluate(element=>element.open)))await details.getByText('改稿依據與其他操作',{exact:true}).click();};
  let second;
  try{
    await page.goto(base);
    await page.getByRole('heading',{name:'先放進一份原稿'}).waitFor();
    await page.getByRole('button',{name:'從備份還原',exact:true}).waitFor();
    await page.screenshot({path:path.join(evidence,'workbench-redesign-empty-1280.png'),fullPage:true});

    await page.getByRole('button',{name:'＋ 新增原稿',exact:true}).click();
    const original='甲先核對資料。乙再確認。\n只有查到來源，才能採用結論。\n<img src=x onerror=alert(1)> 是測試文字。';
    const invalidText=path.join(dir,'invalid-encoding.txt');fs.writeFileSync(invalidText,Buffer.from([0xff,0xfe,0x41,0x00]));
    await page.locator('#text-file').setInputFiles(invalidText);
    await page.locator('#dialog-error').filter({hasText:'UTF-8'}).waitFor();
    assert.equal(await page.getByLabel('原稿內容',{exact:true}).inputValue(),'');
    const originalFile=path.join(dir,'original.txt');fs.writeFileSync(originalFile,original,'utf8');
    await page.locator('#text-file').setInputFiles(originalFile);
    await page.waitForFunction(text=>document.querySelector('#original-text').value===text,original);
    assert.equal(await page.getByLabel('稿件標題（選填）',{exact:true}).inputValue(),'');
    await page.getByRole('button',{name:'保存原稿',exact:true}).click();await waitNotice('原稿已保存並顯示');
    await page.getByRole('heading',{name:'未命名稿件',exact:true}).waitFor();
    assert.equal(await page.locator('.reader-body .reading').textContent(),original);

    await page.getByRole('button',{name:'＋ 新增原稿',exact:true}).click();
    await page.getByLabel('稿件標題（選填）',{exact:true}).fill('第二份合成稿');
    await page.getByLabel('原稿內容',{exact:true}).fill('第二份原稿只用來驗證快速切換。');
    await page.getByRole('button',{name:'保存原稿',exact:true}).click();await waitNotice('原稿已保存並顯示');
    const documentButtons=page.locator('#documents [data-doc]');
    await documentButtons.first().click();
    await page.getByLabel('用途',{exact:true}).fill('切換後仍要保存');
    const beforeUnloadProtected=await page.evaluate(()=>{const event=new Event('beforeunload',{cancelable:true});window.dispatchEvent(event);return event.defaultPrevented;});
    assert.equal(beforeUnloadProtected,true);
    await documentButtons.nth(1).click();
    await page.waitForTimeout(1000);
    let stored=JSON.parse(fs.readFileSync(path.join(dir,'data/workbench.json'),'utf8'));
    assert.equal(stored.documents[0].settings.purpose,'切換後仍要保存');
    await documentButtons.first().click();
    assert.equal(await page.getByLabel('用途',{exact:true}).inputValue(),'切換後仍要保存');

    await page.getByRole('button',{name:'重新命名',exact:true}).click();
    await page.getByLabel('稿件標題（可留白）',{exact:true}).fill('合成示範｜一次清楚的交接');
    await page.getByRole('button',{name:'保存名稱',exact:true}).click();await waitNotice('稿件名稱已更新');
    assert.equal(await page.getByRole('heading',{name:'合成示範｜一次清楚的交接',exact:true}).textContent(),'合成示範｜一次清楚的交接');

    await page.evaluate(()=>{window.__workbenchFetch=window.fetch;window.fetch=(url,options)=>{if(String(url).endsWith('/api/command')&&options?.body&&JSON.parse(options.body).type==='saveSettings')return Promise.resolve(new Response(JSON.stringify({error:'合成保存失敗'}),{status:400,headers:{'Content-Type':'application/json'}}));return window.__workbenchFetch(url,options);};});
    await page.getByLabel('讀者',{exact:true}).fill('第一次接觸主題的一般聽眾');
    await page.getByRole('button',{name:/^(開始改稿|重新產生架構)$/}).click();
    await page.locator('#error').filter({hasText:'設定尚未保存，因此沒有送出任務'}).waitFor();
    assert.equal(await page.getByLabel('讀者',{exact:true}).inputValue(),'第一次接觸主題的一般聽眾');
    await openTools();await page.getByRole('button',{name:'下載／複製改稿材料',exact:true}).click();
    await page.getByRole('alert').filter({hasText:'改稿材料沒有開啟'}).waitFor();
    assert.equal(await page.locator('dialog[open]').count(),0);
    await page.evaluate(()=>{window.fetch=window.__workbenchFetch;delete window.__workbenchFetch;});
    await page.getByLabel('篇幅偏好',{exact:true}).selectOption('維持目前篇幅');
    await page.getByLabel('其他要求',{exact:true}).fill('保留角色、順序與必要條件，不新增來源沒有的內容。');
    await page.getByRole('button',{name:/^(開始改稿|重新產生架構)$/}).click();
    await page.locator('#ai-progress').filter({hasText:'合成測試：模型無法執行'}).waitFor();
    await page.getByLabel('用途',{exact:true}).focus();
    await page.getByRole('button',{name:/^(開始改稿|重新產生架構)$/}).click();
    await page.locator('#ai-progress').filter({hasText:'合成測試：模型無法執行'}).waitFor();
    stored=JSON.parse(fs.readFileSync(path.join(dir,'data/workbench.json'),'utf8'));
    assert.equal(stored.documents[0].candidates.length,0);
    assert.equal(stored.documents[0].settings.instructions,'保留角色、順序與必要條件，不新增來源沒有的內容。');

    await openTools();await page.getByRole('button',{name:'判準與核准範例',exact:true}).click();
    await page.getByLabel('名稱',{exact:true}).fill('合成判準｜角色與條件');
    await page.getByLabel('內容',{exact:true}).fill('不要改掉原文的行動者、順序與必要條件。');
    await page.getByRole('checkbox').check();await page.getByRole('button',{name:'保存材料',exact:true}).click();await waitNotice('材料已保存');
    await openTools();await page.getByRole('button',{name:'下載／複製改稿材料',exact:true}).click();await page.getByRole('checkbox').check();
    let event=page.waitForEvent('download');await page.getByRole('button',{name:'下載材料',exact:true}).click();let download=await event;
    const packetPath=path.join(dir,'packet.txt');await download.saveAs(packetPath);const packet=fs.readFileSync(packetPath,'utf8');
    assert.ok(packet.includes(original));assert.ok(packet.includes('合成判準'));assert.ok(packet.includes('原稿版本：'));assert.ok(packet.includes('第一次接觸主題的一般聽眾'));
    await page.getByRole('button',{name:'關閉視窗',exact:true}).click();

    const candidate='甲先核對資料，再由乙確認。\n只有查到來源，才能採用結論。\n<img src=x onerror=alert(1)> 是測試文字。';
    await openTools();await page.getByRole('button',{name:'手動帶回候選',exact:true}).click();
    await page.getByLabel('候選來源',{exact:true}).fill('人工合成驗收');
    await page.getByLabel('候選全文',{exact:true}).fill(candidate);
    await page.getByLabel('修改理由／你的紀錄',{exact:true}).fill('只合併首句，保留角色、順序與條件。');
    assert.equal(await page.getByLabel('材料包上的原稿版本',{exact:true}).inputValue(),'');
    await page.getByLabel('材料包上的原稿版本',{exact:true}).fill('from-a-different-document');
    await page.getByRole('button',{name:'保存為待審候選',exact:true}).click();await page.locator('#dialog-error').filter({hasText:'原稿版本不符'}).waitFor();
    assert.equal(JSON.parse(fs.readFileSync(path.join(dir,'data/workbench.json'),'utf8')).documents[0].candidates.length,0);
    await page.getByLabel('材料包上的原稿版本',{exact:true}).fill(packet.match(/原稿版本：([^\n]+)/)[1]);
    await page.getByRole('button',{name:'保存為待審候選',exact:true}).click();await waitNotice('候選已保存');
    assert.equal(await page.locator('.reader-body .reading').textContent(),candidate);
    assert.equal(await page.locator('.diff-add').count(),0);
    assert.equal(await page.locator('img').count(),0);
    stored=JSON.parse(fs.readFileSync(path.join(dir,'data/workbench.json'),'utf8'));
    assert.equal(stored.documents[0].currentId,stored.documents[0].sourceVersion);

    const contrast=await page.evaluate(()=>{
      const rgb=value=>value.match(/[\d.]+/g).slice(0,3).map(Number),lum=color=>{const values=rgb(color).map(value=>{value/=255;return value<=.03928?value/12.92:((value+.055)/1.055)**2.4;});return .2126*values[0]+.7152*values[1]+.0722*values[2];},ratio=(a,b)=>{const x=lum(a),y=lum(b);return (Math.max(x,y)+.05)/(Math.min(x,y)+.05);};
      const body=getComputedStyle(document.body),muted=document.querySelector('.panel-intro'),mutedStyle=getComputedStyle(muted),panel=getComputedStyle(muted.parentElement);
      return {body:ratio(body.color,body.backgroundColor),muted:ratio(mutedStyle.color,panel.backgroundColor)};
    });
    assert.ok(contrast.body>=4.5);assert.ok(contrast.muted>=4.5);
    await page.screenshot({path:path.join(evidence,'workbench-redesign-1280.png'),fullPage:true});
    await page.setViewportSize({width:390,height:571});
    await page.evaluate(()=>window.scrollTo(0,0));
    await page.screenshot({path:path.join(evidence,'workbench-redesign-390.png'),fullPage:true});
    assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth));
    const startBox=await page.getByRole('button',{name:/^(開始改稿|重新產生架構)$/}).boundingBox();assert.ok(startBox&&startBox.y+startBox.height<=571);
    const smallButtons=await page.locator('button:visible').evaluateAll(buttons=>buttons.map(button=>({name:button.textContent.trim(),height:button.getBoundingClientRect().height,width:button.getBoundingClientRect().width})).filter(button=>button.height<44||button.width<44));
    assert.deepEqual(smallButtons,[]);
    await page.setViewportSize({width:370,height:571});await page.evaluate(()=>window.scrollTo(0,0));
    await page.screenshot({path:path.join(evidence,'workbench-redesign-370x571.png'),fullPage:true});
    assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth));
    const shortWindowStart=await page.getByRole('button',{name:/^(開始改稿|重新產生架構)$/}).boundingBox();assert.ok(shortWindowStart&&shortWindowStart.y+shortWindowStart.height<=571);
    await page.setViewportSize({width:1280,height:900});

    await page.getByRole('button',{name:'查看差異',exact:true}).click();assert.ok(await page.locator('.diff-add').count()>0);
    await page.getByRole('button',{name:'關閉差異',exact:true}).click();assert.equal(await page.locator('.diff-add').count(),0);
    await page.getByRole('button',{name:'採用此版本',exact:true}).click();
    await page.getByLabel('你的理由',{exact:true}).fill('核對後保留原意，採用此合成版本。');
    await page.getByRole('button',{name:'確認採用',exact:true}).click();await waitNotice('已採用');
    await page.reload();await page.getByText('目前採用',{exact:true}).first().waitFor();
    assert.equal(await page.locator('.reader-body .reading').textContent(),candidate);
    assert.equal(await page.getByLabel('讀者',{exact:true}).inputValue(),'第一次接觸主題的一般聽眾');

    await openTools();event=page.waitForEvent('download');await page.getByRole('button',{name:'匯出目前版本',exact:true}).click();download=await event;
    const currentPath=path.join(dir,'current.txt');await download.saveAs(currentPath);assert.equal(fs.readFileSync(currentPath,'utf8'),candidate);
    await openTools();event=page.waitForEvent('download');await page.getByRole('button',{name:'匯出稿件與材料備份',exact:true}).click();download=await event;
    const backupPath=path.join(dir,'backup.json');await download.saveAs(backupPath);const backup=JSON.parse(fs.readFileSync(backupPath,'utf8'));assert.equal(backup.documents[0].original,original);

    second=createWorkbench(path.join(dir,'restored'));await new Promise(resolve=>second.listen(0,'127.0.0.1',resolve));const base2='http://127.0.0.1:'+second.address().port;
    await page.goto(base2);await page.getByRole('heading',{name:'先放進一份原稿'}).waitFor();
    await page.locator('#restore-file').setInputFiles(backupPath);await waitNotice('備份匯入完成');assert.equal(await page.locator('.reader-body .reading').textContent(),candidate);
    const bad=path.join(dir,'bad.json');fs.writeFileSync(bad,'not json');await page.locator('#restore-file').setInputFiles(bad);await page.getByRole('alert').filter({hasText:'不是可讀取'}).waitFor();assert.equal(await page.locator('.reader-body .reading').textContent(),candidate);

    const external=requests.filter(url=>!url.startsWith(base+'/')&&!url.startsWith(base2+'/'));
    assert.deepEqual(external,[]);assert.deepEqual(errors,[]);
    const checks=['empty restore entry','optional title default','immediate original display','UTF8 file import','invalid encoding rejected','fast document switch preserves settings','dirty settings beforeunload guard','rename leaves manuscript intact','failed settings save blocks start and packet','start after focused clean field','model failure reported honestly','no fake candidate or progress','settings persistence','approved material','packet includes version and settings','source version remains manual','wrong source rejected without saving','clean candidate default','diff toggle','HTML text escaping','pending candidate preserves current','computed text contrast','1280 layout','390 layout and 44px targets','370x571 start visible from page top','manual adoption','reload persistence','current export','backup download','fresh-store restore','invalid backup leaves data'];
    fs.writeFileSync(path.join(evidence,'browser-check.json'),JSON.stringify({status:'passed',syntheticOnly:true,viewports:[1280,390,{width:370,height:571}],contrast,externalRequests:external,pageErrors:errors,checks,testDirectory:dir},null,2));
    console.log(`Browser workflow passed; ${checks.length} checks, 3 viewports, zero external requests.`);
  }finally{
    await browser.close();await new Promise(resolve=>server.close(resolve));if(second)await new Promise(resolve=>second.close(resolve));
  }
})().catch(error=>{console.error(error);process.exitCode=1;});
