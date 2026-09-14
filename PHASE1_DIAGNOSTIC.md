# 第一階段能力診斷（2026-09-14）

Scope: project-specific。Evidence: actual local inference + independent semantic review。

12題為6組合成正反開發題，測角色權限、共同必要條件、事前決定、事後處理、未知狀態及確認範圍。材料先獨立QA，再固定同一提示逐題實跑。模型未收到預期答案或示範，沒有生成修正文或全文。這是短題診斷，不是完整架構盲測。

| 指標 | 結果 |
|---|---|
| 保留/修改及核心定位、證據、理由綜合語意通過 | 11/12 |
| 錯誤候選辨認 | 6/6 |
| 正確候選保留 | 5/6 |
| 格式、問題片段及來源原句機械檢查 | 12/12 |
| 本機逐題總時間 | 571.140秒，約9分31秒 |

q08誤改：候選已談永久刪除前由檔案管理員決定，模型卻要求再逐字寫「不可恢復」，把忠實濃縮當成遺漏。精確引用來源不代表其判斷受到來源支持。

q11正確抓到「每次播放前確認」與來源事後處理矛盾，符合本階段核心定位要求。但下階段若只替換這個片段，尾句「由音效員播放」仍可能沒有恢復原本的記錄→修改清單流程；修後必須回查整句，不能把Phase1定位通過當成可直接套用的完整修補。

判斷：第一階段診斷已完成，未達能力畢業。下一輪只針對忠實濃縮的保留，以及修改後整句一致性設對照；不自動增加全篇提示或沿用已失效兩階段關係抽取。既有原稿結尾修復失敗仍成立，完整架構、全文及未見跨題驗收尚未通過。

本機模型：Qwen3.5-27B-Q3_K_M，既有離線llama.cpp Vulkan執行器。這輪沒有權重微調、雲端LLM API或正式頁面模型替換。程式測試4項通過僅證明工程檢查，不代表上述語意能力。

原始輸入/預期答案分開在 `E:/稿件工作檯/private-data/training-v1/phase1-diagnostic-1.sources.json`、`.expected.json`。實際prompt、output、runtime、逐題record、summary、provenance、semantic-review在同級 `phase1-diagnostic-1/`。sources SHA：`6638e87eefe77db9ac78d8781f968682d6f07278d4989e22accb371c170b686e`。

原稿SHA仍`89101ac53f708dba579377782b44a81c1639e370d1925d584b87f62c092b8b85`，候選0，currentId為sourceVersion。fresh-suite-2仍未送本機。

本目錄的 `prepare-phase1-diagnostic.mjs`、`run-phase1-diagnostic.mjs`、`summarize-phase1-diagnostic.mjs`、`local-model-27b.mjs` 為本次隔離診斷的版本保存，不由正式工作檯呼叫。它們與實跑的evidence副本逐字一致；資料根均為唯一專案根目錄下private-data。既有輸出存在即拒絕覆寫，禁止為重跑而刪除失敗證據。
