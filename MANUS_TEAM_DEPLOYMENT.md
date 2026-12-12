# Manus 三角色工作檯部署紀錄

Scope: project-specific。Evidence: Owner授權 + Manus任務已送出，部署待驗。日期2026-09-25。

唯一根目錄 E:/稿件工作檯。三角色為 Qwen3.5-4B（標準後訓練版，非Base）、Qwen2.5-7B-Instruct、Gemma 3 4B IT。模型最多8B、循序執行，以本機CLI執行，禁止LLM HTTP API與雲端推論。模型能力未驗證，部署不等於教會。

Manus任務：[私人任務連結已移除]
Manus接收製作前端、合成示範、可替換adapter、原始碼ZIP需求；不得公開發布或讀其他專案。只傳產品規格與端點名稱，未傳私人原稿或資料。Manus負責製作，日常改稿不能依賴Manus積分。

流程：原稿唯讀→用途→架構→Owner確認→改稿→獨立核對→人工採用。舊架構在設定/來源/教材改變後失效。核對者不得覆寫稿件。示範與本機模式明確分開，斷線不能自動冒充示範成功。

現有後端server.mjs保留：同源、127.0.0.1、revision、sourceVersion與候選保存。既有ai-jobs.mjs只有plan/rewrite，尚無review角色；因此Manus前端完成也不能宣稱三模型已接線。現有Node後端端點GET /api/state、GET /api/ai、POST /api/ai/start、POST /api/ai/cancel、POST /api/command。

模型候選來源：
- Qwen4B GGUF：unsloth/Qwen3.5-4B-GGUF，revision e87f176479d0855a907a41277aca2f8ee7a09523，Qwen3.5-4B-Q4_K_M.gguf。社群量化，基座為Qwen官方標準後訓練版；尚待下載及checksum/runtime驗收。
- Qwen7B：models/qwen2.5-7b-instruct-q4_k_m.gguf，已存在，部署前再驗證。
- Gemma：google/gemma-3-4b-it-qat-q4_0-gguf，revision 15f73f5eee9c28f53afefef5723e29680c2fc78a，gemma-3-4b-it-q4_0.gguf。官方metadata gated=manual，尚待授權下載，不繞過存取門檻。

收件後先在隔離合成資料驗收，再接真實模式；不把被Owner否決的架構帶入教材或全文。待辦：Manus匯出/前端檢查、模型取得、三角色CLI路由/模板、版本及核對記錄、端到端驗收。
# 三角色本機部署接續

2026-09-25 最新實測：
- Qwen3.5-4B-Q4_K_M.gguf 已下載至 models；SHA256 00fe7986ff5f6b463e62455821146049db6f9313603938a70800d1fb69ef11a4，2,740,937,888 bytes。
- team-models.mjs 已有plan/rewrite/review三角色模板、缺檔檢查與單一執行鎖；local-model.mjs沿用既有CLI，加專案内模型/輸出路徑限制，預設仍是原7B。
- Qwen4B runtime合成短句通過9.398秒，5項新舊行為測試通過。尚未接入ai-jobs，正式4318仍用舊流程。
- Owner已逐步同意Gemma存取/條款並提供姓氏。Google頁面顯示已取得存取權，官方GGUF下載已點擊；檔案儲存位置待使用者回覆，不讀取或保存登入憑證。
- 瀏覽器工具禁止chrome下載管理頁，未繞過。Manus前端仍製作中，尚未取回ZIP。
- 測試腳本曾用URL.pathname造成 E:/%E7%A8%BF%E4%BB%B6%E5%B7%A5%E4%BD%9C%E6%AA%AF/evidence/team-deployment-smoke-20260925/plan 三個測試檔落在錯位目錄。已複製回本案evidence並修正fileURLToPath及加入拒絕專案外輸出測試。自動審核拒絕原搬移/清理指令，錯位副本暫留，不碰另一個專案的百分比編碼目錄。

下一步：取得Manus前端→檢查來源及adapter→補三角色任務接線及持久化核對→取得/校驗Gemma→完整合成流程驗收→正式入口替換。Owner未核可原稿架構，不以真稿執行全文。

## 2026-09-25 Gemma 本機就緒驗證
Scope: project-specific。Evidence: verified download hash + actual local CLI smoke。
使用者下載檔實際位於 models/modelsgemma-3-4b-it-q4_0.gguf/gemma-3-4b-it-q4_0.gguf；保留下載原檔，複製至設定的 models/gemma-3-4b-it-q4_0.gguf。大小3155051328 bytes，SHA256 76aed0a8285b83102f18b5d60e53c70d09eb4e9917a20ce8956bd546452b56e2 與官方頁一致。
Gemma 3 4B IT 經現有本機CLI/Vulkan執行8.887秒完成合成核對，正確指出候選將週六改為週日。證據 evidence/gemma-runtime-20260925/result.json 與同目錄prompt/output/runtime.log。三職責模型檔均可用；僅證明載入與單例生成，不代表教會、長稿品質或三角色正式按鈕整合通過。沒有修改真稿或正式服務。
## 2026-09-25 最新有效狀態：Manus 介面與三角色本機整合

正式入口 http://127.0.0.1:4318/ 已使用Manus交付版面、本機持久化資料與三角色CLI：Qwen3.5 4B架構、Qwen2.5 7B改寫、Gemma3 4B獨立核對。目前均CPU循序執行（此機Vulkan完整提示實測device lost），每步180秒上限；沒有LLM HTTP API或雲端推論。原稿唯讀，架構需人工確認，核對不改正文，採用須理由。舊模型/教材架構過期，Owner否決的架構不沿用。

Manus來源ZIP已校驗，前端型別/建置、6項Node行為測試、真三模型合成整合與瀏覽器完整按鈕流程通過。正式資料部署前後SHA相同。長稿品質及Owner驗收仍未完成，部署不等於教會。詳 repo/MANUS_INTEGRATION_ACCEPTANCE.md（本機repo內直接見同名檔）、MANUS_API_CONTRACT.md；新版來源repo/manus-ui，舊管理功能保留/legacy。下方較早的單模型/未接線狀態僅為歷史。
