import test from 'node:test';
import assert from 'node:assert/strict';
import {sourceParagraphs,planPrompt,readPlan,formatPlan} from './architecture.mjs';

test('架構拒絕無來源、漏段與過長大意，引用由原稿取出',()=>{
  const input={original:'收到通知不代表成功。\n\n確認信才代表取得名額。',settings:{purpose:'教初次報名者'},materials:[]};
  const plan={opening:'這堂課分清收到通知與取得名額。',sections:[{gist:'確認信才算成功',question:'收到通知就成功了嗎？',whyHere:'先分清通知作用才能判斷取得名額。',sourceIds:[1,2],decision:'keep',reason:'先說誤解再給判準。'}]};
  assert.equal(sourceParagraphs(input).length,2);
  assert.match(planPrompt(input,'架構教材'),/教初次報名者/);
  assert.deepEqual(readPlan(JSON.stringify(plan),input),plan);
  assert.match(formatPlan(plan,input),/原文節錄：「收到通知不代表成功。」/);
  const bad=structuredClone(plan);bad.sections[0].sourceIds=[99];
  assert.throws(()=>readPlan(JSON.stringify(bad),input),/無法對應原稿/);
  bad.sections[0].sourceIds=[1];assert.throws(()=>readPlan(JSON.stringify(bad),input),/未交代/);
  bad.sections[0].sourceIds=[1,2];bad.sections[0].gist='這是一句超過十三個中文字的段落大意';
  assert.throws(()=>readPlan(JSON.stringify(bad),input),/超過13/);
  assert.throws(()=>readPlan('完成',input),/可核對/);
});
