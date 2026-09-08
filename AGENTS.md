# 稿件工作檯工程入口

唯一根目錄 E:\稿件工作檯。repo 放程式，private-data 放本機資料，evidence 放合成驗收資料。不要建立根外專案產物或外部字型/CDN。Owner已要求ChatGPT網頁版無API一鍵改稿，正式連接可行性未確認；按《工作檯改版規劃-2026-09-08.md》執行，不以舊零模型限制否定新需求，也不擅自換成API。

先讀 C:\Users\user\OneDrive\문서\Obsidian Vault\00_Index\Agent Skill Router Index.md，再依本案 Obsidian 的 30_Projects\辯論與AI解說稿分析生成\AGENTS.md 與 Project State.md 執行。Obsidian 為知識權威，本目錄 PRD/TDD/ROADMAP 是本機入口。

原稿唯讀，候選需對應 sourceVersion，人工採用才更新 currentId。不得將 private-data 或含真稿的備份納入版本控制。程式只有 Node 內建模組，不新增相依套件處理已有功能。測試使用合成文字，node --test test.mjs。

每次變更在 Obsidian Change Log 記錄；純執行檢查不另寫流水帳。

## Owner 最終使用位置確認（2026-09-08）

Owner 明確要求「必須保留獨立網站內啟動改稿」。因此ChatGPT內嵌互動App候選不採用；不能把產品搬進ChatGPT來滿足部分條件。維持獨立網站、ChatGPT網頁版、不使用模型API、自動回寫四條件；正式整合仍未確認。UI修復繼續，不能以新增按鈕或人工搬稿宣稱AI一鍵往返完成。
