# 稿件工作檯工程入口
## 目前有效狀態：本機按鈕已接通（2026-09-08）

本節取代下方較早的「未接線／ChatGPT網頁版」狀態。本機 Qwen2.5 7B 已接入開始改稿 → 產生架構 → 使用者確認 → 生成全文 → 自動保存待審候選。生成不使用雲端 LLM API、ChatGPT 或 Codex 額度。原稿唯讀、人工採用、版本核對維持。2 個綜合測試、31 項既有瀏覽器檢查及 10 項真實本機短稿頁面檢查通過；正式服務已更新。短稿兩段流程約15～21秒，不能推估長稿或宣稱已教會。

任務可停止，超時180秒；設定或材料變更使舊架構／結果失效，禁止重複確認造成重複候選。私有任務與 prompt／輸出存 private-data，不進程式庫。稿件備份不包含任務日誌與待確認架構，保留完整歷史須另備份 private-data。完整設計、限制與證據見 repo/LOCAL_AI_WORKFLOW.md 及 Runs/2026-09-08-本機按鈕接線驗收.md。真稿長文品質、Owner驗收、訓練仍未完成。

唯一根目錄 E:\稿件工作檯。repo 放程式，private-data 放本機資料，evidence 放合成驗收資料。不要建立根外專案產物或外部字型/CDN。Owner已要求ChatGPT網頁版無API一鍵改稿，正式連接可行性未確認；按《工作檯改版規劃-2026-09-08.md》執行，不以舊零模型限制否定新需求，也不擅自換成API。

先讀 C:\Users\user\OneDrive\문서\Obsidian Vault\00_Index\Agent Skill Router Index.md，再依本案 Obsidian 的 30_Projects\辯論與AI解說稿分析生成\AGENTS.md 與 Project State.md 執行。Obsidian 為知識權威，本目錄 PRD/TDD/ROADMAP 是本機入口。

原稿唯讀，候選需對應 sourceVersion，人工採用才更新 currentId。不得將 private-data 或含真稿的備份納入版本控制。程式只有 Node 內建模組，不新增相依套件處理已有功能。測試使用合成文字，node --test test.mjs。

每次變更在 Obsidian Change Log 記錄；純執行檢查不另寫流水帳。

## Owner 最終使用位置確認（2026-09-08）

Owner 明確要求「必須保留獨立網站內啟動改稿」。因此ChatGPT內嵌互動App候選不採用；不能把產品搬進ChatGPT來滿足部分條件。維持獨立網站、ChatGPT網頁版、不使用模型API、自動回寫四條件；正式整合仍未確認。UI修復繼續，不能以新增按鈕或人工搬稿宣稱AI一鍵往返完成。
## Owner 硬性限制：絕不使用 LLM API（2026-09-08）

Scope：project-specific user preference。Evidence：verified，Owner 明確指示「絕不使用llm的api」。Destination：專案規則與規劃。

LLM API 從候選方案排除，不再建議以放寬此限制解決接線，也不得透過第三方代理包裝規避。保留獨立網站啟動、ChatGPT 網頁版及自動回寫的需求。一般資料傳輸／任務觸發介面是否符合要求，必須明確說明實際作用，不能因改名而當成已獲採用。

下一項工程關卡為不使用 LLM API 的最小往返可行性驗證：由獨立網站啟動、取得真實改稿並對應原稿版本回寫。成功前不得宣稱可接通，亦不以介面改版代替接線證據；目前完整接法仍未驗證。
## 最新決策與驗證：本機模型（2026-09-08）

Owner 已明確選擇「日常改稿不扣 ChatGPT／Codex 額度、不付 LLM API 費用」，並授權開始本機模型驗證。本輪以本機執行取代先前 ChatGPT 網頁執行候選；獨立工作檯入口、來源唯讀、全文架構先確認、候選人工採用仍維持。生成直接呼叫本機程式，不接雲端模型或 LLM HTTP API。

Scope：project-specific。Evidence：本機 GPU 生成與隔離候選保存 verified；正式按鈕整合與長稿品質 pending check。Qwen2.5-7B-Instruct Q4_K_M + llama.cpp b10853 Vulkan 已在 RX 9060 XT 16 GB 上完成四個合成短測試，生成約 64 token/s；五項隔離回寫檢查通過。精確格式仍有多冒號與 CRLF 差異，不宣稱全數品質通過。尚未訓練、未修改真稿、未將測試候選放入正式資料。細節與模型來源見本機 repo/LOCAL_MODEL_BASELINE.md 及 Runs/2026-09-08-本機模型首次生成與隔離回寫.md。

下一關是正式頁面本機任務往返與代表性稿件品質驗證，先不買硬體、不做大規模訓練。模型與 runtime 各在 E:\稿件工作檯\models、runtime，均不進 repo。

## 架構教材接線（2026-09-14）

Scope：project-specific。Evidence：接線與版本保護 verified；架構品質未通過。使用者要求教本機模型，新增 architecture-lesson.md v2，實際送入架構與全文提示；任務保存教材雜湊，舊教材架構拒絕確認，需重新生成。教材来自既有全課導向、理解依賴、來源保真裁決；合成對照例為編輯者示範，不是Owner核准佳作。未做權重微調。三項整合測試通過。真稿v1及兩份合成遷移輸出已保存，仍見空泛段落作用和限制遺漏，不能宣稱教會；真稿v2另見本輪Run。
