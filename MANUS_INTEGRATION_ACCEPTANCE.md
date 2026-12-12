# Manus 介面與本機流程整合驗收（2026-09-25）

Scope: project-specific。Evidence: verified source/build/runtime/browser。Owner 真稿品質驗收未完成。

正式入口：http://127.0.0.1:4318/。Manus任務 EhtsIV414XSVAy1dzy5zoh 的完整ZIP已下載並核對 SHA256：2f4f8b32a5ba7901d3b5aa9d3fc963d9fe9c1483f2ab23562cb31479bd448b8b。原ZIP保存在 evidence/manuscript-workbench-source-20260925.zip；整合原始碼在 repo/manus-ui，正式Node服務提供其dist。保留原Manus視覺布局/CSS，移除示範資料、模擬進度與未接線adapter，改用既有本機資料及三角色任務。

## 已完成與證據
- 前端TypeScript檢查、Vite建置通過；執行只需既有Node、runtime、模型，不需Manus或雲端LLM API。
- 6項Node行為測試通過：教材與模型過期、架構跨分頁確認、人工編輯/退回、三角色路由、核對不覆寫、採用前核對、版本隔離、停止、重啟、原稿/備份保護。
- 真CLI合成HTTP整合通過：Qwen3.5 4B架構58.255秒，Qwen2.5 7B改寫40.578秒，Gemma4B核對40.103秒。result.json位於 evidence/team-integration-20260925。候選正文不再混入架構規劃欄位；這是單例整合證據，不是長稿品質驗收。
- 真瀏覽器（Chrome）從介面匯入無標題40字合成原稿，保存用途/篇幅，按產生架構、編輯完整架構、確認並改寫、獨立核對、填理由採用；重整後選取稿件、採用結果、核對、歷史均保留。另驗未填理由拒採用、停止任務保留已有結果、斷線顯示錯誤並停用生成不回退示範。
- 390px窄版檢查：innerWidth390，document scrollWidth375，無橫向溢位；已恢復桌面尺寸。正式頁面瀏覽器error/warn為空；正式原稿保持唯讀，未執行真稿改寫。
- 部署前後private-data/workbench.json及ai-jobs.json的SHA256保持一致，前值在evidence/manus-deploy-before-hashes.json。部署備份在private-data/deployment-backups/manus-20260925，未放進程式碼庫。
- 舊模型/教材架構標過期，主操作區不顯示為可確認；僅保留任務歷史。使用者先前否決的架構沒有被核准或用於全文。

## 保留限制
- Vulkan在完整提示的架構、改寫步驟出現device lost，減批次仍失敗。沒有停止其他專案的模型程序。本版三角色明確採CPU循序執行，不宣稱GPU問題已根治；CPU較慢，每步180秒上限。沒有隱藏重試或雲端fallback。
- 單次原稿/設定/教材/架構/候選組合最多約14000字元，且受8192上下文與3072輸出token上限；過長或不完整結果拒收，不截成假成功。
- 核對報告可能誤判，完成不代表正確；採用理由與人工判斷不可省略。沒有權重訓練、沒有教會宣稱。
- 原稿不直接修改。新版可匯入、看版本、匯出候選及備份；教材、手動候選及還原維持/legacy入口。
- 本輪沒有commit/push；不把其他既有研究WIP納入交付。

## 維護
修改前端後在repo/manus-ui執行 npm run check、npm run build；正式server直接讀dist。模型與本機路由見MANUS_API_CONTRACT.md。稿件JSON備份不含完整任務/核對/prompt，完整保存須備份private-data。
