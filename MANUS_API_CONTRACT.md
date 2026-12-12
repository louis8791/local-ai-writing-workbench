# 本機工作檯現有介面契約

僅記程式已實作介面；沒有私人資料。所有POST只接受同源Origin及Content-Type: application/json，請由同一Node服務提供前端，不能從Manus雲端頁直接跨站操作本機服務。

GET /api/state → {format:'manuscript-workbench',version:1,revision,documents,materials}。
Document: {id,title,original,sourceVersion,fingerprint,createdAt,currentId,candidates,settings?}。
settings: {purpose,audience,length,instructions}；原稿不可修改。
Candidate: {id,sourceVersion,text,externalSource,reason,status:'pending'|'accepted'|'rejected',createdAt,reviewedAt,reviewNote}。

POST /api/command → {revision,type,payload}，成功回傳完整state。
- addDocument: {title?,original}
- saveSettings: {documentId,settings}
- renameDocument: {documentId,title}
- review: {documentId,candidateId,status:'accepted'|'rejected',reviewNote}，理由必填。
原稿更新應匯入為新document，不冒充修改原稿。

GET /api/ai → {available,model,models,jobs}。models 按 plan/rewrite/review 提供 name/available/device/quality；quality 未驗收，不代表已教會。
Job: {id,documentId,kind:'plan'|'rewrite'|'review',model,planId,inputHash,lessonHash,status,text,error,createdAt,updatedAt,history,stale,candidateId?,confirmedPlan?,confirmedAt?}。
status: queued/running/awaiting_confirmation/completed/failed/cancelled/rejected。
POST /api/ai/start → {documentId,sourceVersion,revision,planId?,expectedPlanText?,candidateId?}。
不帶planId產生架構；帶planId代表Owner確認該架構並生成全文。已變更設定/材料/教材會拒絕舊架構。
POST /api/ai/cancel → {id}。

帶 candidateId 啟動 Gemma 獨立核對；不可同時帶 planId。結果保存在 review job，不改寫候選或自動採用。相同候選/輸入版本不重複核對；設定變動後需重新核對。新三角色候選需有未過期 completed 核對才允許 accepted；核對完成不等於模型保證正確。

POST /api/ai/plan → {id,revision,expectedText,decision:'save'|'reject',text?}，成功回傳完整ai狀態。save 保留originalText；reject持久化退回；過期或已送出改寫的架構不可修改。確認時前端提交expectedPlanText，避免跨分頁確認錯版。

三角色依序啟動本機CLI，三角色均採CPU（此機Vulkan完整提示實測於架構及改寫出現device lost）。無雲端推論或LLM HTTP端點。正式接線必須同源，不使用Manus雲端預覽直接連本機。
