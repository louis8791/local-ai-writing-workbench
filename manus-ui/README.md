# Manus 介面與本機工作檯整合

這是從 Manus 任務 EhtsIV414XSVAy1dzy5zoh 交付 ZIP 整合的前端。原交付包與 SHA256 保存在 E:/稿件工作檯/evidence/manuscript-workbench-source-20260925.zip；本目錄沿用其版面與CSS，將示範狀態替換為既有後端資料。

正式啟動：在 E:/稿件工作檯/repo 執行 `node server.mjs`，開啟 http://127.0.0.1:4318/。也可使用根目錄的啟動工作檯.vbs。執行時不需要 npm、Manus 或雲端模型。

修改前端後，在本目錄執行 `npm ci --ignore-scripts`、`npm run check`、`npm run build`。正式 Node 服務直接提供 dist；不用另開前端代理服務。`npm start` 也轉交既有後端。前端開發預覽不代表正式API接線驗收。

主流程：貼上/匯入原稿 → 保存用途/讀者/篇幅/要求 → 產生架構 → 檢視、編輯或退回 → 確認架構並開始改寫 → 獨立核對 → 填寫理由後採用或退回。

三個角色使用專案內既有模型檔，本機CLI循序執行。此機完整提示曾發生 Vulkan device lost，因此目前三角色明確採CPU；沒有隱藏GPU重試或改用雲端。每步最長180秒，最多約14000字元的輸入組合，超出會拒絕而非截斷。

所有正式資料位於 E:/稿件工作檯/private-data。原稿唯讀；設定、教材或版本變更會使舊架構與核對失效。核對不自動修改候選，也不保證品質。教材與備份管理仍可由 /legacy 進入。

前端匯出稿件JSON不包含完整AI任務歷史。備份架構、核對與執行紀錄時，另保留整個private-data。真稿不進原始碼庫，也不傳給Manus。
