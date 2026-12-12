---
type: project-state
status: active
project: course-transcript-analysis
created: 2026-08-21
updated: 2026-08-21
tags: [project, script-analysis, course-transcript, ai-explainer, debate-source, local-first, zh-tw]
related_notes:
  - 30_Projects/辯論與AI解說稿分析生成/PRD.md
  - 30_Projects/辯論與AI解說稿分析生成/TDD.md
  - 30_Projects/辯論與AI解說稿分析生成/ROADMAP.md
  - 30_Projects/辯論與AI解說稿分析生成/AGENTS.md
  - 30_Projects/辯論與AI解說稿分析生成/開案需求草案.md
  - 30_Projects/辯論與AI解說稿分析生成/Reusable Lessons.md
  - 30_Projects/辯論與AI解說稿分析生成/第一批來源清單與第一輪校準盤點.md
  - 30_Projects/辯論與AI解說稿分析生成/第一輪跨稿分析報告.md
  - 30_Projects/辯論與AI解說稿分析生成/第一輪教學鑽石候選卡.md
  - 30_Projects/辯論與AI解說稿分析生成/第一輪課程轉換知識地圖.md
  - 30_Projects/辯論與AI解說稿分析生成/第二輪深層分析系統規格.md
  - 30_Projects/辯論與AI解說稿分析生成/第二輪逐段深層標註.md
  - 30_Projects/辯論與AI解說稿分析生成/第二輪真正鑽石篩選與淘汰.md
  - 30_Projects/辯論與AI解說稿分析生成/第三輪閱讀內化研究與分析系統.md
  - 30_Projects/辯論與AI解說稿分析生成/第三輪來源×閱讀內化對照矩陣.md
  - 30_Projects/辯論與AI解說稿分析生成/第三輪內化型鑽石與淘汰規則.md
  - 30_Projects/辯論與AI解說稿分析生成/Runs/2026-08-21-第三輪閱讀內化研究.md
  - 30_Projects/辯論與AI解說稿分析生成/第四輪視角導航與敘事控制分析系統.md
  - 30_Projects/辯論與AI解說稿分析生成/第四輪13篇視角導航矩陣.md
  - 30_Projects/辯論與AI解說稿分析生成/第四輪視角型鑽石與淘汰規則.md
  - 30_Projects/辯論與AI解說稿分析生成/Runs/2026-08-21-第四輪視角導航研究.md
  - 30_Projects/辯論與AI解說稿分析生成/三大目標細項評比與佳作正向基準.md
  - 30_Projects/辯論與AI解說稿分析生成/13篇三大目標初步評比矩陣.md
  - 30_Projects/辯論與AI解說稿分析生成/Runs/2026-08-21-三大目標細項評比與佳作反向驗證.md
  - 30_Projects/辯論與AI解說稿分析生成/Runs/2026-08-21-第一批來源盤點.md
  - 30_Projects/辯論與AI解說稿分析生成/Runs/2026-08-21-Owner佳作標註.md
  - 30_Projects/辯論與AI解說稿分析生成/Runs/2026-08-21-第二批來源盤點與Owner佳作標註.md
  - 30_Projects/全民公審/Project State.md
  - 30_Projects/全民公審/全民公審資料格式與流程契約.md
  - 30_Projects/Obsidian LLM Wiki/Project Rules.md
  - 30_Projects/AI New OS/Project Rules.md
---

> 2026-09-08 最新決策：Owner 要求重規劃 UI／UX，改為工作檯一鍵啟動、透過 ChatGPT 網頁版取得並回寫候選，仍不使用模型 API。取代舊的完全不連模型需求；目前程式仍是本機人工往返版。官方網頁自動擷取條款限制已查得，正式連接可行性未確認，不能宣称已接線。全文架構與採用仍由人確認。詳見 工作檯改版規劃-2026-09-08.md。

# 課程型逐字稿分析生成 Project State
## 目前有效狀態：本機按鈕已接通（2026-09-08）

本節取代下方較早的「未接線／ChatGPT網頁版」狀態。本機 Qwen2.5 7B 已接入開始改稿 → 產生架構 → 使用者確認 → 生成全文 → 自動保存待審候選。生成不使用雲端 LLM API、ChatGPT 或 Codex 額度。原稿唯讀、人工採用、版本核對維持。2 個綜合測試、31 項既有瀏覽器檢查及 10 項真實本機短稿頁面檢查通過；正式服務已更新。短稿兩段流程約15～21秒，不能推估長稿或宣稱已教會。

任務可停止，超時180秒；設定或材料變更使舊架構／結果失效，禁止重複確認造成重複候選。私有任務與 prompt／輸出存 private-data，不進程式庫。稿件備份不包含任務日誌與待確認架構，保留完整歷史須另備份 private-data。完整設計、限制與證據見 repo/LOCAL_AI_WORKFLOW.md 及 Runs/2026-09-08-本機按鈕接線驗收.md。真稿長文品質、Owner驗收、訓練仍未完成。

> 目前入口（2026-09-08）：Phase 2 v4 已完成八個控制案例、四個隔離上下文、16 個決策；決策16/16命中，但保留僅6/8逐字一致，教材未證成增量效益，尚未驗收。詳見 [[Runs/2026-09-08-Phase2-v4-該改該保留語意試驗結果]]。Phase 3 已在唯一工程根目錄 [本機資料路徑]；Owner操作待驗。工作檯完全不連模型。Phase 4–5未完成，見 [[Runs/2026-09-08-Phase3-本機工作檯交付]]。

## 唯一目標

建立一套能把辯論稿、AI 解說稿等高密度成品分析、重組並生成為「可以做成課程的完整逐字稿」的方法與工具。最終產物不是辯論稿本身，而是具備完整知識覆蓋、清楚課程架構、可理解學習路徑，能把困難知識教懂的課程逐字稿。

這不是單純的 ASR 逐字稿工具，也不是把辯論稿改成更快念的稿件；核心是找出「如何把高密度材料轉成完整、有系統、容易學會的課程內容」的可重複方法。

## 目前入口

- 主要入口：本專案資料夾與 [[開案需求草案]]。
- 輸入入口：由 Owner 指定並提供的稿件；辯論稿是重要分析材料與寫法證據，但不是最終輸出規格；目前尚未接任何自動掃描或外部資料來源。
- 分析入口：[[第一批來源清單與第一輪校準盤點]]；已完成來源存取盤點與 Owner 佳作標註，分析字典、固定分段與片段級教學鑽石識別尚未完成。
- 生成入口：尚未接線；正式生成前必須先有可追溯分析與人工核准閘門。
- 舊專案參考：[[30_Projects/全民公審/Project State]]，只借用已驗證的來源隔離、候選稿與人工升格原則，不取代本專案的品質模型。

## 權威排序

1. 使用者當下明確決策。
2. 本檔 `Project State.md`。
3. 本專案 `PRD.md`、`TDD.md`、`ROADMAP.md`、`AGENTS.md`（目前為 v0 draft）。
4. [[開案需求草案]]。
5. [[Reusable Lessons]]。
6. Runs 與歷史參考。

## 目前階段

- 階段：Stage 2A｜三大目標細項評比與佳作反向驗證（U／A／E 外層評比已定義；13 份 segment_id、逐筆證據、受控破壞與學習者驗收仍待完成）。
- 已完成：建立本專案入口；釐清辯論稿是來源材料、課程逐字稿是最終目標；建立 PRD／TDD／ROADMAP／AGENTS v0；提出知識地圖、課程架構圖、解說與口語圖、教學鑽石卡、反向破壞測試與 holdout 驗收設計；13／13 指定來源可讀取並完成 manifest；Owner 明確確認 13／13 均為「頂好／非常好／絕對佳作」，可作正向校準集；完成第二輪深層分析系統規格、13 份逐段 RTE 標註、8 張 V2 鑽石候選與重分析 Run；完成第三輪閱讀理解／學習研究檢索、reader state machine、13 篇來源×內化矩陣、8 張 L-diamond 候選與第三輪 Run；完成第四輪 framing／event indexing／視角／事件切分／信任距離研究、CNE schema、13 篇視角導航矩陣、8 張 N-diamond 候選與第四輪 Run。第一輪來源級模式已明確標記為 superseded，不再作目前分析入口。
- 新增 Stage 2A 的三大目標細項評比與佳作正向基準：U1–U10、A1–A10、E1–E11、證據類型、評比狀態、例子功能與正反配對矩陣；新增 13 篇逐篇初步評比矩陣與對應 Run，明確不設定單一總分。
- 進行中：把 RTE 補成可重跑的精確原文 span，將 reader demand／learner action／內化證據與 CNE 的 frame／聚焦／能動性／證據距離接回每個 RTE，做原稿單一路徑對顯性導航路徑的受控比較，由 Owner 確認第一個課程目標與學習者條件。
- 進行中：依 U／A／E 三目標固定 13 份佳作的 segment_id、原文 span、例子功能與逐筆狀態，先完成一份可回連的三目標評比紀錄，再進行 N-diamond 受控比較。
- 暫停／待確認：四份文件的實測門檻與正式 status；尚缺第一個課程主題、目標學習者、課程深度、語言與交付格式；普通／失敗稿或受控破壞變體尚未指定，因此 13 份佳作不直接充當 holdout；CNE 目前是文本效果推論，不可寫成作者意圖。

## 使用者已確認的方向

- 提供給系統的稿件主要是辯論稿與其他成品，不是一般散文或單純影片字幕。
- Owner 已確認本批 13 份來源全部是頂好、非常好、絕對佳作；這是來源品質標註，不是把整篇稿件自動升格成教學鑽石或正式教材。
- 辯論稿的快速朗讀、裁判理解與高資訊密度，是要分析的高價值特徵，不是把最終產品鎖成辯論稿。
- 最終要生成可以做成課程的完整逐字稿：知識不能缺、架構要清楚、初學者能跟上、困難概念要被教懂。
- 零碎觀念要被整合成課程目標、章節順序、概念依賴、例子、轉場與回顧。
- 最終要具備課程逐字稿的生成與修改能力，而不是只做分析報告。
- 既有成品會作為分析材料，但必須先建立分析系統再找出真正可重複的好方法。
- 專案知識直接建立在 Obsidian；本輪不改既有「全民公審」專案的正式流程。

## 品質模型 v0（草案，未升格為正式規則）

### Owner-facing 三大目標

- U：一般聽眾在指定先備程度、放鬆、第一次播放、不倒帶、以聲音為主的條件下能理解；細項 U1–U10。
- A：內容形成完整、可追蹤的課程學習路徑；細項 A1–A10。
- E：例子承擔理解與論證功能，主張到結論的鏈條閉合；細項 E1–E11。

U／A／E 分開評比，不設定單一總分。13 份佳作只作正向文字校準；逐篇初步觀察見 [[13篇三大目標初步評比矩陣]]。target_course 的 U 需要音訊／學習者證據，A 需要課程藍圖，E 需要機制、證據與限制回連。詳細規則見 [[三大目標細項評比與佳作正向基準]]。

每一份來源稿與候選課程稿至少要同時從三個視角看：

- 知識地圖：先備知識、概念依賴、主張、證據、邊界、缺口；來源是辯論稿時，論點圖是其中一個子視圖。
- 課程架構圖：學習目標、模組／章節順序、由易到難的進階、例子、轉場、回顧與理解檢查。
- 解說與口語圖：白話定義、術語、比喻、例子、常見誤解、語句負荷、停頓與聲音呈現。
- 認知導航圖：入口框架、顯著性、聚焦、事件邊界、能動性／代價、證據距離、反框架與退出框架。

暫定品質面向：知識完整性、課程架構性、理解難度、概念簡化但不失真、例子與比喻的教學效力、概念整合度、視角與證據公平、認知導航、讀者內化與遷移、後設認知校準、來源可追溯性、課程逐字稿的口語可講性。快速朗讀與資訊密度是輸入材料的重要觀察項，除非後續確認，不能取代課程品質目標。權重必須由校準稿件、學習者任務與 Owner 評分後決定，不能先假裝有客觀總分。

## 下一刀

先依 [[三大目標細項評比與佳作正向基準]] 把 13 份佳作固定切成 segment_id，完成 U／A／E 逐筆評比與例子功能標註；優先對 12/13 或 10/11 建立三目標樣本，再將 RTE、reader-demand、learner-action、CNE 與 N-diamond 接回受控測試。尚未指定第一個課程的主題、學習者、深度與大致片長前，不生成全篇正式課程稿；另需用普通／失敗稿或受控破壞變體做反向驗證。

## 不可越界

- 不把原始稿件、引用、數字、立場或事實悄悄改掉；修改必須顯示前後差異與原因。
- AI 只能提出候選分析與候選稿，不能自行把候選升格為正式稿。
- 舊稿只可提供寫法、結構與節奏證據；新題目的事實與引用只能來自新題目核准來源。
- 辯論稿的高密度論證只能作為來源材料與可拆解技法，不得直接當成課程架構；課程稿必須補足先備知識、概念順序、例子、邊界與回顧。
- 不以模型一次評分、格式通過或 API 成功冒充語意品質成立。
- 未決的競賽規則、時間、語速、受眾與交付格式不得在 Project State 中寫成已驗證事實。
- 目前不接雲端上傳、自動掃描整個 Vault、外部資料庫、RAG、微調或自動發布。

## 驗收狀態

- 已驗：專案方向來自 Owner 當下指令；既有全民公審的人工核准、golden holdout 與來源隔離經驗可作參考；本批 13／13 來源可讀取；Owner 已將 13／13 標為頂好／絕對佳作。
- 未驗：任何稿件的課程完整性、學習順序、理解效果、困難概念簡化是否失真、讀者內化／遷移效果，以及跨稿可重現性；固定段落、片段級鑽石與失敗偵測尚未完成。
- 已建立但未升格：U1–U10、A1–A10、E1–E11 的 Owner-facing 評比；13 份佳作的正向觀察可作 source_calibration，尚未完成逐筆 segment_id、音訊／學習者驗收或 holdout。
- Owner-only：目標學習者、課程深度、哪些內容不能省、哪些例子可升格為教材，以及口語速度／資訊密度在課程中的取捨。
- 最新 Run：[[Runs/2026-08-21-第四輪視角導航研究]]；已把 framing、事件切分、視角認同、epistemic vigilance、RST 與 mental models 接回 13 份 RTE，產出 CNE、視角矩陣與 N-diamond 候選，仍 needs_review；沒有任何候選升格為正式規則或教材。

## Obsidian 寫入規則

每次分析只留下可重用的規則、決策、證據與驗收結果；原稿全文與一次性模型輸出留在 Owner 指定的稿件位置，不把聊天流水帳塞進本檔。任何真實改動都要追加 [[95_Obsidian_Change_Log/Obsidian 改動紀錄]]。

## 2026-09-08｜最新保存狀態

- Scope：project-specific；Evidence：使用者原句與保存指令 verified、助手理解與試改 candidate；Status：awaiting_owner_review。
- 最新 Run：[[Runs/2026-09-08-原句判準與單段比較試改]]，保存六條原句判準、助手解讀、明確格式及只測第三條的單段原文／候選。
- 本次指令優先於上方歷史續作項：只保存，不繼續改稿、不擴全文；Owner 只授權保存與 CP，不等於品質通過。A／B 選擇不等於整段驗收，缺原句對應不補理由。
- 本次建議方法 candidate：只處理一個已定位問題並出示前後差異，同問題兩次未解停止生成回讀來源，不能反覆抽 A／B；尚待實際結果驗證。
- CP 受阻：Vault 仍有 7 個未合併衝突；本輪不 stage／commit／push、解衝突或變更 index。


## 2026-09-08｜目前規劃入口更新

- Scope：project-specific；Evidence：Owner「同意 寫進規劃」verified；方法成效 pending check。
- 已同意：先用已教過的一個問題，讓 Agent 在另一段稿子獨立運用，檢查修對且不破壞有效內容。換段仍犯同類錯誤，不宣稱學會、不急著擴全文；不要求 Owner 高頻選 A／B 或補大量教材。
- 最新規劃入口：[[ROADMAP#2026-09-08｜已同意的改進方式與工作檯候選路線]]。本節取代較早保存回合的續作限制；本輪只更新規劃，未執行新試改。
- 工作檯六步與 Cloudflare 優先評估均為助手建議；Sites 功能名稱、平台選擇、雲端稿件邊界、模型／費用與 E 槽唯一工程根目錄仍待定，不視為已部署或已核准全部範圍。
- 目前可見 PRD 與工作目錄無已驗收工作檯 runtime 證據。資料保存、AI 接線、實際操作、登入與備份恢復、成稿品質均須各自驗收。

## 2026-09-08｜Owner 決定工作檯完全不連模型

Scope：project-specific；Evidence：Owner 原話「完全不讓工作檯連模型」verified；實作未開始。本節覆蓋先前 AI 接線候選，不是暫緩接線，也不預設將來自動加入。

工作檯只管理稿件、版本、修改理由、判準與人工採用／退回紀錄。使用者選取原稿、相關判準及核准範例，由固定模板組成可複製／下載的改稿材料；使用者自行帶到 ChatGPT／Codex 處理，再手動貼回或匯入結果。工作檯以一般文字差異比較顯示修改，不生成語意評分、改稿理由或 AI 品質裁決。

不接雲端或本機模型，不以瀏覽器自動化、背景服務或隱藏轉接代替模型 API。結果回存時標明對應原稿版本、外部來源與候選狀態，經使用者採用才升格；不自動繼承對話或 Obsidian 記憶。判斷遷移與寫作品質驗證留在工作檯外進行，不是工作檯上線的模型能力門檻。

主流程：匯入原稿→選判準與範例→匯出改稿材料→外部完成架構確認／改稿→匯入候選→比較並採用／退回→保存與匯出。驗收須涵蓋關閉重開、原稿保留、版本對應、候選不自動採用、差異比較、備份恢復與登入權限，並確認沒有任何模型呼叫。部署平台仍待選定；不連模型不等於資料不會存到雲端，稿件託管邊界仍需按部署方案確認。

## 2026-09-08｜目前唯一五階段續作入口

Scope：project-specific；Evidence：Owner 同意教材驗證方法並要求「目前結果cp寫」verified；教材成效、工作檯實作及部署均未驗證。最新規劃以 [[正式工作檯五階段完成規劃]] 為準，覆蓋上方歷史 Stage／下一刀及 AI 接線建議。五階段為範圍與驗收定案、教材有效性驗證、最小工作檯實作、私人部署與可靠性、真稿整體驗收與交接。本輪只完成第一階段文件整理，後四階段未完成；平台與 E 槽工程根目錄待定。

已同意的教材驗證：同模型、相同測試稿、分開的新對話，對照有／無教材，再換未示範段落，含應改／不應改兩種情境；檢查來源保真、問題改善及有效內容是否退步，保留所有測試輸出。Agent 初篩，Owner 在必要節點驗收。不能保證永久學會，不以自評或一輪成功升格；未驗收候選不作正例。工作檯維持完全不連模型，由使用者人工匯出材料、外部改稿及匯入結果。

本輪 CP 採 origin/main 為基底的專案隔離提交，只收已確認專案文件與本案 Change Log 增量，保留來源 Vault 的其他專案 WIP、原 index 及合併衝突。先前「有衝突即不能 CP」為歷史回合狀態，不阻止本次隔離提交。提交／推送結果以實際 Git 回讀及本輪交付為準，不把計畫寫成完成證據。

## 2026-09-08｜Phase 2 首批對照已執行

Scope：project-specific；Evidence：observed pilot／internal review；Owner 品質驗收未完成。詳見 [[Runs/2026-09-08-Phase2-教材對照首批結果]]。兩個人寫題材共四段，有／無教材各兩次獨立上下文，共16段輸出；模型指定Sol high。8組修改決策一致，S3／S4每輪兩組文字相同；教材組遵守格式並有S1局部保真優勢，但S2仍有詮釋風險，不足證明穩定整體收益。教材v1不升格有效，Phase 2維持進行中，不宣稱已教會模型。

本輪所有生成稿只作測試結果，不作教材正例。下一輪先將格式規則放入兩組共同指令，再以核准來源補足具體語意對照；新題材、材料版本及輸出須保留。此為外部改稿方法驗證，工作檯仍完全不連模型，Phase 3–5未開始。

### 同輪補充後的最終狀態

已把格式放入兩組共同指令，換另外四段做v2補充測試；兩組均遵守格式。盲審揭盲後S5／S8無明顯差異，S6／S7有教材組的省略使受詞或指涉較不清楚。本輪累計8段不同原稿、6個生成上下文、24段結果，v1／v2不同條件不合算勝率。教材包未通過本輪內部驗證，不升格、不擴全文；Phase 2進行中。詳見 [[Runs/2026-09-08-Phase2-教材對照首批結果]] 末節。下一步候選為以Owner核准內容建立具體原句／親改／理由／邊界對照，而非再增加泛化評語；Owner品質驗收仍未完成。

## 2026-09-08｜Phase 2 v3 單例教材已測，仍未通過

Scope：project-specific；Evidence：observed pilot／internal review，Owner品質驗收未完成。依Owner同意，已完成原句／逐字親改／記錄理由／邊界候選卡、四個新目標段落的雙組對照與獨立匿名審查。新增8段結果，累計12段不同目標、32段輸出。S11有教材组保住「投票權人」有局部優點；S9口語性未占優、S10無明顯差異、S12推論主體判讀有差異。未證明穩定增量，教材仍candidate；全部選revise，未證明能選keep，未重測舊指涉問題。按預註冊停止本輪，不反覆抽樣挑好稿。最新證據與下一驗證缺口見 [[Runs/2026-09-08-Phase2-v3-單例教材對照結果]]，覆蓋前段「下一步建立對照卡」的待辦狀態。工作檯完全不連模型；Phase 2進行中，Phase 3–5未開始。

## 2026-09-08｜Agent 指引重寫

Scope：project-specific；Evidence：文件改寫verified，行為成效待驗。依Owner指定的OpenAI官方Model guidance，重寫 [[AGENTS]] 為常駐執行規則，移除重複進度與過期單次禁令，保留來源／架構／教材／無模型工作檯契約。來源與取捨見 [[Runs/2026-09-08-官方模型指南與AGENTS改寫]]；Phase 2狀態不變，未進行模型遷移或工作檯接線。

## 2026-09-08｜工程位置定案與雙軌啟動

Scope：project-specific；Evidence：Owner決策verified，實作驗收待執行。
2026-09-08｜Owner確認唯一正式工程根目錄為 [本機資料路徑]。Phase 3 本輪啟動本機最小工作檯，原始私稿不遷移，初驗只用合成資料；Phase 2 該改／該保留試驗獨立進行。平台部署仍待定。

## Owner 最終使用位置確認（2026-09-08）

Owner 明確要求「必須保留獨立網站內啟動改稿」。因此ChatGPT內嵌互動App候選不採用；不能把產品搬進ChatGPT來滿足部分條件。維持獨立網站、ChatGPT網頁版、不使用模型API、自動回寫四條件；正式整合仍未確認。UI修復繼續，不能以新增按鈕或人工搬稿宣稱AI一鍵往返完成。

## 2026-09-08 最新 UI 收口

新版 UI 已實作，31 項合成瀏覽器檢查及 1 項綜合整合測試通過；實際短視窗主按鈕已複核。原稿中繼標題改為未命名稿件，正文不變。獨立網站一鍵 ChatGPT 往返仍未接通；Phase 2、4、5 與 Owner 驗收未完成。詳見 [[Runs/2026-09-08-工作檯UI改版與CP收口]]。
## Owner 硬性限制：絕不使用 LLM API（2026-09-08）

Scope：project-specific user preference。Evidence：verified，Owner 明確指示「絕不使用llm的api」。Destination：專案規則與規劃。

LLM API 從候選方案排除，不再建議以放寬此限制解決接線，也不得透過第三方代理包裝規避。保留獨立網站啟動、ChatGPT 網頁版及自動回寫的需求。一般資料傳輸／任務觸發介面是否符合要求，必須明確說明實際作用，不能因改名而當成已獲採用。

下一項工程關卡為不使用 LLM API 的最小往返可行性驗證：由獨立網站啟動、取得真實改稿並對應原稿版本回寫。成功前不得宣稱可接通，亦不以介面改版代替接線證據；目前完整接法仍未驗證。
## 最新決策與驗證：本機模型（2026-09-08）

Owner 已明確選擇「日常改稿不扣 ChatGPT／Codex 額度、不付 LLM API 費用」，並授權開始本機模型驗證。本輪以本機執行取代先前 ChatGPT 網頁執行候選；獨立工作檯入口、來源唯讀、全文架構先確認、候選人工採用仍維持。生成直接呼叫本機程式，不接雲端模型或 LLM HTTP API。

Scope：project-specific。Evidence：本機 GPU 生成與隔離候選保存 verified；正式按鈕整合與長稿品質 pending check。Qwen2.5-7B-Instruct Q4_K_M + llama.cpp b10853 Vulkan 已在 RX 9060 XT 16 GB 上完成四個合成短測試，生成約 64 token/s；五項隔離回寫檢查通過。精確格式仍有多冒號與 CRLF 差異，不宣稱全數品質通過。尚未訓練、未修改真稿、未將測試候選放入正式資料。細節與模型來源見本機 repo/LOCAL_MODEL_BASELINE.md 及 Runs/2026-09-08-本機模型首次生成與隔離回寫.md。

下一關是正式頁面本機任務往返與代表性稿件品質驗證，先不買硬體、不做大規模訓練。模型與 runtime 各在 [本機資料路徑]，均不進 repo。

## 架構教材接線（2026-09-14）

Scope：project-specific。Evidence：接線與版本保護 verified；架構品質未通過。使用者要求教本機模型，新增 architecture-lesson.md v2，實際送入架構與全文提示；任務保存教材雜湊，舊教材架構拒絕確認，需重新生成。教材来自既有全課導向、理解依賴、來源保真裁決；合成對照例為編輯者示範，不是Owner核准佳作。未做權重微調。三項整合測試通過。真稿v1及兩份合成遷移輸出已保存，仍見空泛段落作用和限制遺漏，不能宣稱教會；真稿v2另見本輪Run。

## 持續教學最新狀態（2026-09-14，取代先前未訓練敘述）

Scope：project-specific。Evidence：本機LoRA訓練verified、品質observed未過。Owner要求教到會為止。已完成Qwen3.5-4B BF16的首次本機LoRA更新（33步），3份未知題經獨立審查2過1未過；原稿完整架構與同源不同目的仍失敗。不能稱已學會。第二輪17筆內部教材經審查、4 epochs正在隔離訓練；另凍結3個新來源及1組同源目的對照。正式工作檯依然使用Qwen2.5 7B，沒有替換、沒有全文候選、沒有Owner架構核准。

環境、模型、教材、adapter與輸出均在[本機資料路徑]，真稿及教學資料不進repo。細節以Runs/2026-09-14-持續架構教學.md及private-data/training-v1各輪實際result/評估紀錄為準；先前提示詞輪次不能算參數訓練。


## 2026-09-14 最新訓練檢查點（取代先前訓練中狀態）

Scope：project-specific。Evidence：本機參數更新 verified；語意品質 observed 未通過。第二輪17筆/68步訓練已完成，三份新來源均未完整過關（夜間觀測漏指定角色、植物標籤漏角色與必要紀錄、觀演評論排序及來源越界）；原稿與同源目的對照仍失敗。選位分解、thinking及強制收尾均未採用。

第三輪改為6來源12筆 keep/revise 成對教學，修正兩項教師正例缺陷後完成48步訓練，484.11秒、峰值13,145,769,472 bytes，adapter保存在 private-data/training-v1/lora-repair-1/adapter。四份新来源八個候選先經獨立QA再凍結，evaluation-repair-1 正在比較base與adapter；此項僅測保留及局部修正，不能代替完整架構驗收。正式服務未替換，原稿SHA仍為89101ac53f708dba579377782b44a81c1639e370d1925d584b87f62c092b8b85，候選0。詳細Run與各輪私有證據為準。


## 2026-09-14 最後已驗證教學檢查點

Scope：project-specific。Evidence：本機實跑／独立語意複核。四次LoRA試驗均未達整體架構門檻；新增repair及加權各48步。repair最初未知八題為正例保留4/4、錯例完整修復0/4；加權在同已見題仍0/4完整修復，暫停同類加訓。

拆分診斷顯示4B可核對局部否定引文，但整體順序會誤判好稿。27B只看目的與明確實際位置後，應保留/應重排各1開發題的判斷與理由均過。4B逐欄核對實跑40欄（含相同輸入快取），四候選獨立複核2過2失敗：材料正例保留、材料錯例四處完整修復；借展候選仍誤改好主旨且漏掉開頭的角色錯誤。這些是已消耗開發題，不能稱未知架構通過。尚未固定、採用或接回正式服務。

已依既有課程契約校正架構/內容鏈評分界線，詳 evidence/architecture-acceptance-20260914.md。新檢查點為 [本機資料路徑]。下一步僅處理逐欄誤改主旨與跨欄漏修，先在開發資料穩定，再固定工作流及凍結新的完整架構驗證。原稿未變、沒有未確認全文，Owner架構驗收仍待完成。

## 2026-09-14 完整架構 v3 最新檢查點
Scope: project-specific。Evidence: verified source identity / observed local semantic failures。
本輪完成原稿v3 85.46秒、推理模式181.117秒逾時、沿用推理強制收尾87.19秒、官方通用非推理採樣86.778秒。三份完整輸出機械格式過、語意都未過；核心局部化、死循環用語、結尾把控制後果改成能收回仍見，推理模式不能作三分鐘正式流程通過。
已核對實際送入來源=原稿只排除Owner指定25，來源/編輯要求hash與腳本保存。Owner已執行刪段另由appliedSourceEdits保存，模型changes只記新增建議，審查合看兩者。原稿未動、候選0、currentId=sourceVersion；正式服務仍未採用實驗結果。
下一步先教各判準的適用對象與控制目標回源，再組完整架構；不重跑相同抽象禁令。方法未凍結，完整未見套件與原稿回歸仍未完成。最新證據 [本機資料路徑]，各私有original-complete-v3*目錄保存原始結果。本輪所有本機推理程序已終止。

## 2026-09-14 完整教材與跨案例教學最新檢查點
Scope: project-specific。Evidence: verified teaching examples / observed student generation。
本輪校準opening判準：兩獨立視角已撤回general-sampling與forced-final的opening硬失敗，不再要求唯一核心句；真正把單項判準錯套到其他措施仍算錯。完整候選其餘失敗仍在。
新增一份編輯者完整原稿示範，獨立QA通過；材料與配色兩個已用開發案例在接受具體教師回饋後完整修正通過，正確部分保留，分別作保留有效順序與依目的調序教材。Owner approved均false，不能記成自主首輪或未見通過。
complete-curriculum-1固定三份教材与system/wrapper；原稿回歸排除自身範例，只用另兩份。83.5秒完成，來源與格式核對過，但漏整組來源11–15必要權限判準、作用依賴不足、額度死循環用語仍在；未達完整回歸。結尾已無錯誤可撤回保證。下一步是來源實質覆蓋核對及回源補缺，不能只補編號。
材料首次模型輸出完成後保存摘要程式id錯誤，從原始輸出復原，未重跑；失敗和續跑腳本均留存，未知總時長不虛填。
全部本輪推理程序已完成。原稿未動、候選0、currentId=sourceVersion，正式服務未替換。新證據 [本機資料路徑]。完整3份新跨題、保留/調整、同源目的對照與原稿回歸仍需通過，目標維持active。

## 2026-09-14 新題完整語意結果
Scope: project-specific。Evidence: local inference + independent review。
固定complete-curriculum-1新題首次4案，1 PASS/3 FAIL：桌遊新手通過；照片漏確認角色/條件；排練實際調序正確但changes漏紀錄；桌遊爭議仍沿新手主線。均72.526–75.003秒、機械格式過。完整判準未達，不採用到正式工作檯。開始fresh-purpose-feedback-1，該案例轉為已用開發題，後續不能冒充未見通過。最新評估 [本機資料路徑]。原稿SHA及候選0已重新核對，全文未生成。

## 2026-09-14 成對教材v2與回歸最新狀態
Scope: project-specific。Evidence: verified teaching QA / observed regression failures。
四份完整內部教材QA全過，含同源目的配對；其中三份經教師回饋，一份首輪，排練另有明記的編輯者欄位名映射。v2固定方法hash ffd71bb2594f7d744f9eaa48e9abf891898bf7773b631ce377b8343582719a8b。此教學材料通過不等於模型遷移通過。
原稿v2非推理99.765秒仍FAIL（未證實正式運行、錯誤可收回、changes來源錯誤）；自然推理104.419秒亦FAIL，思考段僅空白，沒有實質推理。實驗420秒上限不改正式180秒設定。來源SHA、候選0及currentIsSource已核對。
通用local-architecture-audit-1 正在測原稿錯稿與好稿控制，結果尚未確定；fresh-suite-2三來源四目的已材料QA過、未送本機，等最終方法固定後使用。最新完整評估 [本機資料路徑]。目標仍active，未見套件與原稿完整回歸仍需過，未生成全文或接入新方法。

## 本機自審實驗結束：不採用
local-architecture-audit-1 原稿181.14秒逾時，未取得可用完整修正；不完整輸出把正確欄位也塞進issues且值類型錯，並明確將「測試完成→正式運行」及「出錯能收回」判無誤。這不是單純多給時間可解決的品質問題。好稿控制40.982秒返回issues=[]，完整架構逐字未動；只能证明這一好稿被保留，不能用它替代錯稿修復。
原稿仍原SHA 89101ac53f708dba579377782b44a81c1639e370d1925d584b87f62c092b8b85，候選0/currentIsSource=true。所有本輪本機推理程序已結束，原始輸出與腳本hash在local-architecture-audit-1/assessment.json；正式工作檯未替換。
下一步是把審稿教成有來源可核對的段落/承接句判斷，加入正確要保留與錯誤要修正的成對樣本，避免整篇自評只順著候選說對。仍需把成功方法重組成完整架構流程後，通過新來源三題材、同源用途配對及完整原稿回歸；不能把局部判斷當完整學會。fresh-suite-2已材料QA但未送本機，保留待測。

## 2026-09-14 教學次序與實際完成狀態的校準
Scope: project-specific。Evidence: two independent source reviews。
課程架構作用中的「測試完成後，進入正式運行」可合理讀為來源17–22只讀試跑之後，接來源24/26–29有人工關卡的寄出流程；不必然宣稱本次試跑已完成或驗收通過。兩位獨立reviewer同意先前將它列hard fail過嚴，該項撤回，原評語與產物均保留。若文字明稱本次已完成/已取得答案，或把未來方法倒寫成已發生歷程，仍屬來源失真。
「不可逆」與「按下去沒地方反悔」在本稿是可接受同義表述，不能因未逐字重複就判核心缺漏。這不撤回結尾「出錯時能收回」的真正反轉，也不接受「確保出錯時能避免無法挽回後果」的絕對結果保證。原稿v2仍因結尾及changes來源問題未過。
## v3獨立結果與局部整合
original-permission與original-hook的keep正確；original-transition是過度修正（同義判準已存在，不需要增寫）。original-ending的revise與replacement通過，但reason錯引教材副本/連結，證據品質不過。不能以修正文通過宣稱整套判斷器通過。
已把經獨立確認的ending replacement單獨套入原稿v2開發副本，保存original-ending-integrated-1.json；只動sections[6].作用，其他欄位保持原樣。此為私有研究產物，未寫進workbench候選，changes仍有25/46問題，完整架構未過。下一步需解決取捨紀錄的來源對應及判斷理由的跨案例隔離，再組成固定完整流程驗證新題，不重做已通過的局部修正。

## 2026-09-14 完整開發架構通過，固定自主流程仍未過
Scope: project-specific。Evidence: independent semantic review verified; autonomous transfer pending。
verified-order-decisions-2 將實際 source9/10 調序交由程式映回來源，並由教師補正理由後，完整 opening/sections/changes 已獨立PASS。target SHA eb6e1cea682cf8892284ba16c8dd66504f1b1044e0c7ad991fa1393b9fa5c445。這是有教師介入的完整開發產物，不是模型自主固定流程或未見驗收；取捨輔助器只涵蓋結構調序，仍不能冒稱涵蓋語意刪改。
method4 實跑 ending/paraphrase 各64.330/65.639秒：兩案來源namespace與原句都正確，paraphrase keep通過；ending revise正確但replacement「在出錯時能控制那些收不回來的後果」仍未保留事前決定權，較v3已過修正文退步，不採用為固定全篇流程。原始輸出/獨立QA/檔案hash均保存。
新增method5十例教材，僅加既有合成照片來源的事前決定/出錯時控制正反對照及修正文時序核對；獨立教材QA PASS，examples SHA c4973477d7f66d7c24bf0aa9f7aa33203e189772b50163d42080e962519fdd45。已開始原稿錯結尾、已過好結尾、同義保留三案本機開發對照，尚未有結果。
原稿SHA仍89101ac53f708dba579377782b44a81c1639e370d1925d584b87f62c092b8b85；candidateCount=0/currentIsSource=true。fresh-suite-2仍未送本機。目標active，尚未權重微調、替換正式方法或生成全文。

## 2026-09-14 時序補教及兩階段干預完成
Scope: project-specific。Evidence: actual local runs + independent semantic QA。
method5已跑完三案：ending66.900秒，ending-good65.875秒，paraphrase67.822秒。兩好例正確keep且引文隔離；壞例仍「在出錯時能掌握那些收不回來的後果」，必要時序未修正。獨立QA 2 PASS/1部分失敗，不採用整套方法。
frame-before-fidelity-1 兩階段介入也已完成，不經教師修正中間框架。錯結尾84.374+71.928秒，frame將敘事短語填入timing，最終保留「出錯時能收回」加正確重點，兩層均未過。好結尾73.615+73.818秒，誤判revise擴寫非必要內容，4條evidence超過contract拒絕。獨立review判兩案FAIL，假說未獲支持；不能把抽取表格或精確引用當理解正確。
原始輸出、獨立QA、hash、原稿檢查在evidence-anchored-fidelity-2與frame-before-fidelity-1。完整評估：[本機資料路徑]。所有本輪本機程序均已結束。原稿SHA仍89101ac53f708dba579377782b44a81c1639e370d1925d584b87f62c092b8b85，candidateCount0/currentIsSource=true。
下一個待驗假說（hypothesis，非已通過能力）：先讓模型精確定位被來源否定的候選片段，再做最小替換，正確句須零變動，避免整段重寫保留錯句。仍須完整自主架構流程、未教過跨題與同源目的配對驗收；fresh-suite-2未送本機，目標active。教師教正後完整開發架構PASS維持，不能冒充自主學會。

## 2026-09-14 教會路線重整（規劃）
Scope: project-specific。Evidence: plan grounded in verified failures; future outcomes pending。
使用者要求「規劃如何教會」。規劃存 [本機資料路徑]。單一缺口限制有實質差異的教學介入數，既有失敗计入，不無限堆提示；若再無改善先評估本機能力/小規模微調可行性，不保證當前模型必能學會。
固定流程才用fresh-suite-2，教師修正不算自主成功，架構過不代替全文過；日常本機與教學Codex額度分開。此輪只有規劃和紀錄，未啟動推理/下載/訓練/正式替換；先按新規劃安排診斷，不延續無界限試跑。

## 2026-09-14 CP後第一階段診斷完成
Scope: project-specific。Evidence: verified local inference + independent review。
12題合成正反診斷完成，571.140秒；11/12綜合語意通過，錯例辨認6/6、好例保留5/6，機械檢查12/12。q08把忠實濃縮誤判缺漏；q11核心定位通過，但後續修稿不能只替換該片段而漏查整句。詳見[本機資料路徑]。
下一步聚焦忠實濃縮保留與最小修改後整句一致性，不把本次短題通過當成修正文/完整架構/全文學會。fresh-suite-2未送模。原稿SHA仍89101ac53f708dba579377782b44a81c1639e370d1925d584b87f62c092b8b85，候選0/currentIsSource=true；本輪推理全結束。
既有CP工程bea15a8與Vault4315f02已推並遠端核對；Vault因原工作目錄其他專案7件衝突使用codex/manuscript-teaching-cp-20260914隔離分支。此次另保存診斷腳本的逐字副本與結果摘要，原始私有資料保留本機，正式工作檯方法不變。

## 2026-09-15 第二階段首輪與能力歸屬檢查
Scope: project-specific。Evidence: actual local inference + independent review。
phase2-edit-method-1固定四例教材，先跑q08/q11/q01/q03，202.408秒；修正文/保留4/4成功，包含reason完整輸出3/4。q11理由捏造候選暗示已播聲音可撤回，原候選未表態；依預註冊保存screen-review=fail，未擴跑其餘8題，不事後刪reason欄算過。
另作三題candidate/sourceBackground歸屬能力診斷，130.150秒，明支持/明否定/未表態與精確candidate引句均獨立PASS。這是已見開發來源的直接問題能力，非完整編輯/未見遷移；支持下一步先檢查自由理由對候選的指控是否有原文支持，不立即再微調，也不能以拒絕輸出代替完成改稿。
完整報告[本機資料路徑]。原始輸出/審查/hash在private-data/training-v1/phase2-edit-1及attribution-probe-1；本輪程序均完成。原稿SHA仍89101ac53f708dba579377782b44a81c1639e370d1925d584b87f62c092b8b85、候選0/currentIsSource=true，fresh-suite-2未送模。未改正式方法、未新訓練或生成全文，目標active。

## 2026-09-15 固定兩段方法開發12題通過，新短題開始
Scope: project-specific。Evidence: independently verified developmental outputs; transfer pending。
phase2-edit-method-1 + reason-audit-method-1在全部12開發題新組合通過：6個錯句修復、6個好句保留，正文/證據/理由均獨立QA；三段原始過程與對應hash已保留。q11只修正無據理由，其他正確理由未變；原phase2screen的3/4FAIL沒有改寫。12題合計本機推理1149.636秒（前4題重用凍結生成，加本輪核對），不是端到端新稿效能。
phase2-fresh-1四個未示範短題已材料QA：讀圖順序、報名錄取、鳥叫次數/個體數量、試縫後比較，2keep2revise；來源SHA cb09af8fd72b1f920ef73d6b84c0c216a79139abf19dc71e0294f69e65193df6。固定方法不變，現正實跑，尚無通過宣稱。完整fresh-suite-2架構仍未送模。

## 2026-09-16 Phase2完成，Phase3單次完整架構教學
Scope: project-specific。Evidence: Phase2 independently verified; Phase3 running。
4個未示範短題 f01-f04 經 opening_calibration_review 對照來源、expected、原生成與理由核對，全數PASS；與既有12開發題分開保存，第二階段結束，不追加短題。review位於 private-data/training-v1/reason-audit-fresh-1/semantic-review.json。
Phase3教材由既有archive-room/rain-sensors開發來源整理完整保留、目的配對、重排示範，獨立材料QA PASS。只改教材，沿用27B本機與lesson-v3契約；一次原稿生成，上限180秒、不重試；失敗先診斷，fresh-suite-2不啟用。原稿25仍只在輸入視圖排除，原稿不改。產物在 private-data/training-v1/phase3-architecture-1。未訓練權重或替換正式版本。

## 2026-09-16 Phase3單次回歸結果：未通過
Scope: project-specific。Evidence: actual local run + independent semantic QA。
92.497秒產出八段完整架構，opening涵蓋範圍、changes空陣列、來源25排除及gist格式通過；完整語意FAIL。缺口：9–10共同實作任務橋接遺漏；32反覆查找誤稱死循環；opening及收尾把43–45事前掌握不可逆動作寫成出錯時控制後果的保證。原始輸出未補正，review/hash保存phase3-architecture-1。
本輪唯一模型呼叫已用完，停止新增提示/重跑；此完整示範尚未把短題能力轉移到整篇，不採用正式版本。下一步先判斷既有局部修改流程是否能在不提供教師錯句定位的條件下修正完整候選，及如何保留全篇任務關係；僅待評估，不已授權無限延長、不是已通過方法。fresh-suite-2仍未啟用。接續入口repo/TEACHING_CURRENT.md。

## 2026-09-16 完整候選檢核：短段落流程直接遷移失敗
Scope: project-specific。Evidence: actual local inference + independent review。
既有教材＋完整来源＋完整候選，無教師錯句定位；最多2呼叫，實跑1次86.614秒即停止。模型keep/edits=[]，12證據違反1–3限制，其中15/33非連續原文；更重要的是三個既有語意/架構缺口全部漏檢，獨立QA FAIL。不是只放寬格式就能過，reason audit未跑也無權修正正文。
報告 evidence/full-candidate-check-1-assessment.md；raw/review/hash在private-data/training-v1/full-candidate-check-1。Phase3仍未通過；下一步候選路線為完整來源的主要教學工作與跨段關係檢核，再評估全量逐段忠實性核對，均待限定成本及驗證，不自動擴跑。fresh-suite-2未用，正式版本/原稿/權重未改。

## 2026-09-16 理解工作診斷D1：語意正例通過，契約未過
Scope: project-specific。Evidence: actual local run + independent review。
coverage-1材料QA PASS後執行D1，109.282秒；模型辨識五項主要理解工作、來源引用、合理濃縮與關係均獨立確認正確。locations全用零基，違反一基契約；necessity只寫必要，未符合規劃的具體後果要求。後者主要是教材落地不足：system未明確要求且guidance未示範，不能全歸模型不懂。
依原規則停止，7呼叫預算只用1，D2–D4/T1/T2/O1未跑，不接修復。已知正例能力不等於真缺漏檢出。報告evidence/coverage-1-assessment.md，raw/review/hash在private-data/training-v1/coverage-1/D1。後續須先補齊教材契約與欄位級示範，再另立有限輪次；不事後換算舊輸出稱通過。原稿SHA與currentIsSource維持，正式模型不變。

## 2026-09-16 coverage-2補教結果
Scope: project-specific。Evidence: actual local runs + independent QA。
補齊necessity具體後果與一基位置示範，來源/expected未改、教材QA PASS。D1 127.989秒全部PASS；D2 132.295秒找到時間與獨立條件真缺漏，但把正確堵塞辨義句標distorted、並將t1→t3有效關係誤判invalid，會錯送好內容去修復，獨立FAIL。按規則停止，兩次共260.284秒；D3/D4/T1/T2/O1未跑，未接修復。
此輪證明補教改善必要性與位置，並可找到開發負例的主要缺漏；仍未把缺漏責任限定在真正缺失的概念，不能把總decision正確當可用診斷。報告evidence/coverage-2-assessment.md；原始輸出/review/hash位於private-data/training-v1/coverage-2。剩餘驗收及正式工作檯不變，沒有新增自動重試。

## 2026-09-16 策略修正後完整產出盤點完成
Scope: project-specific。Evidence: four actual local outputs + independent semantic QA。
依Owner要求暫停診斷器擴充，轉回固定教法的完整架構產出；四案全跑完無重試，共326.182秒。報修住戶完整PASS；報修承辦內容保真但仍沿住戶順序，目的配對FAIL；原稿共同任務漏失且限制/結果保證失真，FAIL；雨量結構與changes正確但opening將狀態可用寫成一致，FAIL。全部格式過，不以格式掩蓋語意。
路線決定：保存完整保序產出成功例及固定基線，暫停再疊相似提示/coverage檢查器；下一研究步驟轉有界本機能力或生成分工評估，需同一凍結案例及成本，不自動追加試跑。四案均已見開發來源(雨量含同源示範)，fresh-suite-2未用；原稿/正式版本未改，未生成全文。
策略repo/TEACHING_STRATEGY_REVISION.md；報告evidence/production-inventory-1-assessment.md；raw/review/hash private-data/training-v1/production-inventory-1。

## 2026-09-16 兩步產出有限驗證完成，未通過
Scope: project-specific。Evidence: actual runs + independent QA + Owner decision。
8次本機呼叫、無重試，共 677.958 秒。住戶PASS；承辦複合起點及調序記錄FAIL；雨量內容已正確但漏記真調序；原稿final語意PASS但型別FAIL，且Owner已明確否決，不作全文依據或核准教材。完整合格仍1/4。方法同時加入分工與語意護欄，不作純分工因果證據。
本輪收口，不追加重跑或換模型；Phase3未完成，fresh-suite-2未用，正式模型/原稿不變。詳細報告 evidence/structured-production-1-assessment.md；逐案raw/review及Owner裁決 private-data/training-v1/structured-production-1。

## 2026-09-25 三角色工作檯部署啟動
Owner同意三角色、模型上限8B及使用Manus製作；配置4B架構/7B改寫/4B核對，日常本機CLI。Manus任務EhtsIV414XSVAy1dzy5zoh已接收合成前端需求，未傳原稿。尚未替換正式工作檯；模型及三角色接線待驗，Gemma官方下載有授權門檻。詳repo/MANUS_TEAM_DEPLOYMENT.md。

## 2026-09-25 最新有效狀態：Manus 介面與三角色本機整合

正式入口 http://127.0.0.1:4318/ 已使用Manus交付版面、本機持久化資料與三角色CLI：Qwen3.5 4B架構、Qwen2.5 7B改寫、Gemma3 4B獨立核對。目前均CPU循序執行（此機Vulkan完整提示實測device lost），每步180秒上限；沒有LLM HTTP API或雲端推論。原稿唯讀，架構需人工確認，核對不改正文，採用須理由。舊模型/教材架構過期，Owner否決的架構不沿用。

Manus來源ZIP已校驗，前端型別/建置、6項Node行為測試、真三模型合成整合與瀏覽器完整按鈕流程通過。正式資料部署前後SHA相同。長稿品質及Owner驗收仍未完成，部署不等於教會。詳 repo/MANUS_INTEGRATION_ACCEPTANCE.md（本機repo內直接見同名檔）、MANUS_API_CONTRACT.md；新版來源repo/manus-ui，舊管理功能保留/legacy。下方較早的單模型/未接線狀態僅為歷史。


## 2026-09-25 三角色教學第一輪：未通過
Scope: project-specific。Evidence: 6次真本機CPU推論及教師來源檢核，非獨立盲審/Owner驗收。沿用報修同源雙目的開發題，候選教材 evidence/team-teaching-lesson-20260925.md；兩份模型架構未過，餘4次明示使用教師示範架構隔離下游能力，不能算端到端成功。改寫仍漏執行刪除及承辦調序，Gemma漏硬要求且提出傷害來源否定的建議。合計415.655秒，無重抽，到6次停止。逐項報告 evidence/team-teaching-20260925-assessment.md；原始資料 private-data/training-v1/team-teaching-20260925。三職責品質均未過，正式教材/真稿/權重不變，fresh-suite-2未用。下一候選僅為「要求與來源分離、指令置後」的有限對照假說，尚未執行，不擴檢查器或自動重跑。

## 2026-10-13 A 核准與高 star 工具隔離試訓
Scope: project-specific；Evidence: Owner裁決／真本機訓練與adapter檔案讀回 verified；語意自核未採納，效益 unknown。
Owner僅核准A完整教材版本；B/C待確認。單例Unsloth2026.10.4＋TRL1.15、原BF16 Qwen3.5-4B/AMD torch2.12/ROCm7.14，3步237.44秒、峰值allocated9.19GiB、權重已更新保存。基準中文cacheFAIL無答案、總2次生成僅1份訓練後六段，無前後改善證據；缺資料/缺件及舊紀錄完整範圍自核不採納。未新來源／fresh-process adapter／正式部署，舊Phase結果保留。精確資料/失敗/SUMMARY/RESULT.html位於 [本機資料路徑]，接續以repo/TEACHING_CURRENT.md最新補充為入口，不自行加訓或重抽。

## 2026-10-13 A 底模補驗與比較
Scope: project-specific；Evidence: 真單次生成/無adapter/908tokens同題與13檔hash verified；完整來源語意比較 observed，非獨立或Owner採用。
Owner指示已完成：新增底模一次完整5段43.27秒，與原訓練後6段逐項對照，未加訓/重抽。局部進步為同名不同版本核對補回與缺資料交接更具體；缺資料/缺件用詞有歧義、舊紀錄完整性的適用對象仍不清，兩份皆未自主全篇採納。這是已見已訓練A的單一greedy pair，不外推新稿、不升Phase/正式部署。
新有效基準不覆寫舊FAIL，初檢CRLF bytes與logical-text SHA誤比保留並修正檢查；完整輸出/來源/逐項判斷在 [本機資料路徑]。接續讀repo/TEACHING_CURRENT.md最新補充，不以局部進步當全稿能力PASS。


## 2026-10-14 A 對象/範圍加權有限驗證：不採用，已收口

Scope: project-specific；Evidence: 實際3步/3次完整生成與14保護檔hash verified，逐段語意自核 observed；非獨立/Owner採用。
Owner同意下一輪小型驗證。仍只用Owner核准A原完整Target，原BF16底模重新r8/alpha16/seed42/lr1e-4同3步，唯一主要教材介入為第7來源對應44個assistant token loss權重4，其餘236權重1，prompt/source/Target未改、無新正例。先前其他資料的加權失敗仍保留；這是局部假說，不當通用方法已成立。
本輪完成新編7段水位來源的底模1次46.45秒、上一輪A已保存adapter在新程序1次74.65秒；新加權adapter3步33.47秒並保存讀回，A1次42.52秒。訓練速度有暖快取/自訂交叉熵運算路徑差異，不與前輪比速度或宣稱嚴格單因素因果證據；loss下降不是品質通過。生成均完整JSON/模型EOS、未達token/time上限。
本輪A用詞由缺件改缺資料、同名版本保留，但舊紀錄完整性對象仍未明確；已借出告知等待/不可承諾當天拿到遺漏，且把空白時查交接簿擴成一般交付條件，逐段gate FAIL。整篇順序後續gate未跑；依生成前固定停止條件，候選的新來源call NOT_RUN，最多4次實用3次、不重抽或續訓。
新水位來源未進訓練，僅近似任務短遷移probe：上一輪A比底模明確指出歷史測量資料完整性限制，但兩者opening皆新增來源未建立的第三個必要發布條件，皆未完整過。不能寫跨稿教會；新加權候選遷移unknown。
本輪不採用加權候選，停止同類A單例加權/加epochs；後續若評估其他路線，先有多來源且相反適用範圍的完整候選教材並交Owner核准，再另凍結有限實驗。該後續尚未執行，B/C未採納、保留測試集未讀、正式服務/模型/教材未替換，原五Phase不升格。
完整Source/原始答案/逐項判準與執行證據：[本機資料路徑]。準備始於10/13、實跑10/14，路徑沿用凍結名。旧結果與adapter/正式檔14項SHA不變。


## 2026-10-14 多來源相反範圍教材與底模準備：待六份完整Target核准

Scope: project-specific；Evidence: 原A裁決/7完整Source-Target/assistant-only編碼1345tokens不截斷/13保護hash及真入口拒絕未核准資料 verified；教材語意為執行者自核 observed，非獨立或Owner核准新Target。
Owner同意多來源相反適用範圍方法並開工。新增三對六份合成完整候選：D1頁數核對不保證影像清晰、D2文字可讀不保證清單外舊文件齊全；E1空白才查原始單、E2來源明訂每次都查；F1上午不能推全年、F2完整本年度可比但不保證下一年度。每份7段Source、完整opening/sections/changes，含F組合理調序及取捨；A原核准Target逐字沿用，B/C未沿用，新Target待Owner精確核准。
prepare/run/audit/recover/readback/close helpers與審閱包位於[本機資料路徑]。candidate-encoded僅準備，原始來源完整；訓練入口已實測缺owner-approval.json即於模型匯入前拒絕，未建立假裁決。後續同原BF16底模fresh r8/alpha16/seed42/lr1e-4、7例3epochs最多21步/1200秒、assistant均勻loss，不再局部加權；不同資料及更多steps，不作純資料多樣性的因果證據。
H1/H2本輪新編Source只作推論、未進訓練/teacher Target；H1原exec程序中斷、session失效/OS查不到進程、無輸出，原因unknown。保留原STARTED結果與log另記interruption，不冒稱模型內容失敗。明記最多一次基礎設施恢復，總生成上限由5改6（原中斷1＋5個計劃完成格），所有Source/Target/判準/採樣未變，不延長內容重抽。
兩份底模均完整生成並保存原全文、EOS/token/time與独立readback；H1有Markdown外層造成原JSONDecodeError FAIL，審查端僅取精確wrapper內完整JSON，格式FAIL不改判，嚴格候選JSON門檻不放寬。readback不生成/修稿/改原紅結果，不把測量解析修復算模型進步。實際3次生成嘗試/2份完整答案，0訓練步、0候選評測、沒有模型採用。候選需A逐段修正/保留/保真同過，再H1、H2各單次，失敗即停止、不自動再加epochs。
完整教材待裁決：[本機資料路徑]；完整測試Source/底模答案：BASELINES.html；精確材料hash/有限設定：manifest.json、protocol.json、frozen-sha256.json、preflight.json、PREPARATION.json。舊A/加權FAIL/正式資料模型教材未改，13檔SHA不變；保留suite未讀，不升既有Phase/正式服務，沒有commit/push。接續只待Owner確認D1/D2/E1/E2/F1/F2的具體Target；一般訓練執行已授權，不再問開工許可。


## 2026-10-14 F2 最後段作用修正：跨題背景移除，六份仍待核准

Scope: project-specific；Evidence: 收到的內容審查/逐字修改建議、F2 Source對照、唯一Target文字diff/其他六Target及編碼不變/基準與13外部保護檔SHA verified；此review明示非核准。
D1/D2/E1/E2/F1收到維持建議，Target未改。F2最後段作用原帶入F1「只觀測上午」，但F2 Source沒有此背景，已依收到文字完整替換為「同一年度十二個月範圍一致、設備正常且沒有缺測時，可以比較這一年度兩入口的人次；結論限於這一年度，不能保證下一年度仍相同。」gist/sourceIds/其餘作用/opening/changes/全Source/用途/要求不變；原builder同句同步修，避免重建復發。
F2 Target新SHA dfe5bcc395b73cbb78263a297165782fdbf11837f71f8b9bc165cbccb59f32ee。candidate-cases、F2 encoded答案及mask、manifest target hash、frozen hash、REVIEW與素材review/PREPARATION更新，最大1349tokens仍不截斷，F2 prompt tokens原樣。before-F2-role-revision保留全部舊版本與builder；F2-revision-verification/content-review-F2-r2保存before/after與裁決性質。原底模原文/紅狀態/測試/設定皆hash不變，audit真入口仍在缺精確receipt時於模型匯入前拒絕。
0模型呼叫/0訓練步，不把維持建議或F2修改建議寫成Owner核准；A原核准保留，新六份完整Target仍pending。這是教材自身保真修正，不是模型能力進步。修正版[本機資料路徑]；接續以manifest/F2-r2為精確版本，不用backup旧Target啟動試訓。


## 2026-10-14 七例21步訓練與底模比較：局部進步、A保留FAIL，已收口

Scope: project-specific；Evidence: Owner精確核准六新Target/F2-r2、GPU21步/adapter保存讀回/單次完整A/EOS/hash verified；來源逐段語意比較 observed，非獨立或Owner模型採用。
Owner直接核准D1/D2/E1/E2/F1及F2-r2，A沿用既有精確裁決。owner-approval綁7Target/input雜湊，從原BF16 Qwen3.5-4B fresh r8/alpha16/seed42/lr1e-4、assistant均勻loss、7例3epochs完成21步90.73秒，16,232,448可訓練參數僅LoRA。adapter保存讀回/B非零，SHA e47d8c3b791a17b0712d6ed57e357018ffe3994a94dd22681b1e98a6eeb537bd；peak torch allocated10,000,214,528bytes約9.31GiB非全系統GPU峰值，loss1.2523不作能力判準，速度與前輪不同快取/路徑不比較。
A同908 prompt token/system/source/目的/要求與greedy，1次21.72秒嚴格JSON/六段/336token/模型EOS完整結束。對照有效底模，版本區別補回、舊紀錄可能不完整範圍明確、缺欄/已查處與經手人較具體；可閱/在庫、空白不遺失、交付後登記保留。必要處置退步：底模明示公開空白交管理員，候選僅不自行推斷；底模明示借出告知等待，候選只保留不可當天拿到/不承諾，缺借出條件及告知等待。角色縮寫交管/完整編號/待查記錄動作另列部分，未機械當全部保真FAIL。
A逐段修正/保留gate FAIL，同完整答案判進步及退步，未教師修改/重抽；整篇順序後續gate NOT_RUN。依生成前凍結stop，trained-H1/H2未執行、遷移效果unknown；既有底模H1 wrapper格式FAIL與H2內容FAIL不自動算候選優勢。總4次生成嘗試（原中斷+H1 recovery+H2 base+新A），訓練後1次；剩餘2格不因尚有預算繼續，21步不加epochs、不換模型。
本輪有局部進步但完整A尚未通過，不採用候選/不替換正式模型、不升既有Phase。合成短架構、已參訓A非未知能力；多來源与步數同時變，不做單一因素因果結論或全文/真稿改寫成熟宣稱。後續需要另有實質介入，先處理概念保留但具體條件/角色/下一步丟失；本輪不自動擴跑。
完整原始Source/底模/訓練後答案/逐項判斷：[本機資料路徑]；owner-approval、train-A-result及after-approval logs、adapter為直接證據。原核准檢查JSON欄位插入排序誤比保留說明，修回producer原順序、不改資料/hash；早觸入口缺receipt在模型匯入前擋住，0額外模型call/steps，原log保留，沒有再訓練。13舊adapter/Target/正式檔与凍結Source/編碼/測試/判準SHA不變。


## 2026-10-14 條件/行動/角色完整Target準備：七份新版待核准，未訓練

Scope: project-specific；Evidence: 舊A Target與Source/驗收對照、7新完整Target/35段/49Source/39處置核對列、same prompt編碼與56舊檔hash、真entry未核准阻擋 verified；教材語意執行者自核 observed，效果 hypothesis。
Owner同意改方法，先整理完整正例再核准/有限訓練，禁止原批次追加步數。確認前輪A assistant Target中只教公開/在庫分開，沒有明寫Source3空白交管理員與Source4已借出告知申請人等待，結尾也未明示管理員接手；Source與驗收已有該要求。這是监督缺口，不證明唯一失敗原因，不能把前輪FAIL全部歸因模型；原Target核准/模型FAIL不改判。
新資料在[本機資料路徑]，沿用A/D1/D2/E1/E2/F1/F2原Source/用途/要求/system/JSON契約/opening/gist/sourceIds/changes，以每段作用完整保留來源明示條件、行動及角色；七Target均變，包含A，旧核准不繼承，待新精確裁決。概念與承接仍保留，不把每段強制操作化；Source没指定角色不補，經手人當登記欄位而非臆造執行者。39列ledger只供審閱，不進prompt/loss；先查與查不到移交、設備先查與遮擋存疑分列，避免造出錯誤觸發條件；A公開標示使用Source正向敘述，不增逆推必要條件。初核對表與措辭小修原快照留存。
準備7完整Target與encoder，max1386tokens不截斷，每份prompt tokens與原樣一致，assistant-only labels；SOURCE/GOLD/criteria三方自核，來源角色同段支持、A漏教處置補齊、F2無F1上午背景。新runner沿用既有21步訓練器只改RUN根与candidate modes，不安裝/訓練/續舊adapter。核准後fresh原BF16 Qwen3.5-4B/r8/alpha16/seed42/lr1e-4/7例3epochs/最多21步1200秒/最多3候選call各180秒；不是對舊批次再加步數。
A/H1/H2保留Source與判準，沿用同input/greedy bare base與先前21步A原答案作比較，不重抽基準；H1 wrapper格式FAIL保留，H1/H2為候選未參訓的留出近遷移、非全新未知盲題。新候選先A逐段修正/保留/保真皆過再整篇，再H1/H2逐題；失敗停、不續epochs/重抽/換模型。新方法有效性未測，不改正式模型/教材/Phase，不作全文能力宣稱。
實際0模型call/0訓練步。完整新版與舊Target/Source/核對表：REVIEW.html；版本及有限條件：manifest/protocol/frozen-sha256；teaching-gap-diagnosis/material-audit/READY為直接準備證據。前輪56舊資料/adapter/結果與正式檔hash不變；工具permission gate真測缺新owner-approval即在model import前拒絕，audit限定未核准階段，避免核准後誤啟訓練。接續只待A、D1、D2、E1、E2、F1、F2全套新版核准，不重新問訓練開工許可。


## 2026-10-14 CAR新版21步與三題比較：A/H1自核過，H2仍漏核對字段，已收口

Scope: project-specific；Evidence: Owner七新版精確receipt/原底模fresh GPU21步/新adapter保存讀回/3完整JSON-EOS與56舊檔hash verified，逐段與適用整篇自核 observed；非獨立/Owner模型採用。
Owner直接核准A/D1/D2/E1/E2/F1/F2 CAR-full-target-v1，canonical sorted JSON Target/input hash綁定；同原BF16 Qwen3.5-4B、fresh r8/alpha16/seed42/lr1e-4、7例3epochs assistant均勻loss完成21步104.69秒，16,232,448可訓練參數僅LoRA；新adapter保存/權重讀回B非零，SHA21f24c629541b8aeec36a6a5b5188f881dd9b9cdcde635cd44427a9d45a84882，峰值torch allocated10,032,200,704bytes約9.34GiB非整個GPU系統峰值。loss0.9909僅執行紀錄，不作能力或速度因果證據；未接續舊adapter/原批次，ledger/基準/測試Target不進訓練。
A同908tokens原input/greedy單次26.71秒、6段387tokens，完整條件/動作/角色回歸自核PASS：公開空白交管理員確認；借出告知申請人等待不承諾；版本/完整編號、空白非遺失、先查簿仍找不到待查、實交付後記時間經手人、舊紀錄範圍/缺欄已查處/管理員接手均保住。比裸底模細節較齊，前輪21步丟失的兩處置補回。逐段過後整篇來源合理順序PASS；開場略概括是課程範圍、未明示每次必查簿/都移交，正文條件完整，未與先前必須查簿的強泛化混判。作用多用Source原话，不能作未知複雜架構/風格學會。
按凍結順序H1 fresh-process載入新adapter一次46.98秒、5段375tokens，原有內容保住且JSON格式PASS，只有問題冊交印務員、正常冊不重印，完整版號/冊數品質各自獨立/不預填/交接資訊角色齊；逐段與整篇自核PASS。裸底模內容原已大致正確、Markdown wrapper FAIL，本輪主要是內容保留+格式改善，不虛報新增內容能力。
H2 fresh-process同新adapter一次59.43秒、2段278tokens，嚴格格式PASS。每次核銷核對/票務員/實入場後登記/缺測非零統計員/今日不推全年/兩套判準分開保住；移除基準當面確認與僅有意願的來源外概念，同名不同場次概念補回。仍漏Source2完整場次編號與票種，這也是基準既有缺口，不當新退步；gist人次與核對無關較泛，但正文限定票券規則不作計數器有效據，留精確度提醒不指控相反主張。H2必要資訊gate FAIL，整篇後續NOT_RUN，段數2本身不是FAIL。
總21步、3候選生成，無重抽/教師修稿/額外呼叫。方法在本輪有局部改善與A/H1保留證據，整套未通過；保留研究候選，不正式採用/換工作檯/升既有Phase。沒有發現A/H1必要資訊新丟失，H2核對動作具體對象/必備字段未全保住，不能宣稱整套可靠或全面無退步。H1/H2是先前底模已回答且候選未參訓的留出近遷移，非全新未知盲測/長稿全文。後續若研究需另解核對對象/字段完整性，另有限介入，不在本輪追加步數。
完整Source/裸底模/前輪A/本輪3答案及逐項判斷：[本機資料路徑]；owner-approval、train-A/trained-H1/H2-result、原stdout/stderr与adapter為直接證據。56前輪Target/Source/資料/結果/舊adapter/正式檔及凍結新版輸入hash不變，前輪FAIL與教材监督缺口診斷保留不改判。新metadata已記完成與未採用，原READY/核准前快照仍為歷史準備證據。


## 2026-10-14 具體核對項目先列後架構：正例完成，新契約底模三題已跑
Scope: project-specific；Evidence: 7完整Target/22原文核對列/assistant-only1625tokens無截斷/6針對性檢查/3完整底模EOS及保護hash verified；新方法有效性 hypothesis，未訓練。
Owner要求直接解決泛稱核對而漏具體項目。前輪CAR正例本已寫身份字段，不能再只補一句或續舊批。唯一主要介入改為模型在同一完整答案先生成sourceId/具體項目/適用條件清單，再生成架構；7原核准opening/sections/changes逐字保留，新增清單成為assistant正例，完整新Target待精確核准。H2不進訓練，通用提示不帶其場次編號/票種答案。清單獨有、正文作用省略兩字段仍失敗，不以清單成功算整稿成功；核對表也不能混入非核對對象或改條件為每次必查。
隔離check-items-20261014已建立同新契約A/H1/H2三個原底模控制，不重抽；完整原文/模型EOS/token/time保存，若Markdown外框則原JSON格式FAIL保留，僅精確拆框內容讀回，測量ready不要求底模格式先通過，候選strict門檻不放寬。舊CAR答案只作歷史回歸對照，不與新提示基準混算權重改善。三題是已見短近遷移，非未知盲測；提示與Target同變，不作純訓練因果宣稱。
0訓練步/3底模呼叫。新train入口實測缺新receipt在匯入模型前拒絕；待七份完整新版內容核准，從原BF16底模fresh r8/alpha16/seed42/lr1e-4最多21步1200秒，剩最多3候選call各180秒，A逐段/整篇過後H1，再H2，失敗停、不加步/重抽/換模型。研究候選未採用，正式工作檯未更換。REVIEW.html完整正例；BASELINES.html全Source/原答案；PREPARATION.json和原result/readback為目前證據。舊FAIL不改判。

2026-10-14 核對項目新契約基準補充（project-specific／observed，非訓練進步）：H2零訓練時已在清單及正文補回完整場次編號與票種，證明本次提示先有局部效果；訓練後不將同一修復重算權重收益。三題皆完整EOS但有Markdown外框原格式FAIL；A清單混入非核對對象，H1漏清單版號並新增意願及錯接分類核對/品質問題，H2清單條件錯配與一非連續原文項目。整套尚未通過。107舊保護檔hash不變，6針對性篩檢通過，0訓練步。只待REVIEW.html七新版完整Target的具體核准，不重問一般開工許可。


## 2026-10-15 Owner文字教法與專案目的修正
Scope: project-specific；Evidence: Owner親寫示範/修正與本日明確同意 verified decision，模型效果仍待驗證；Destination: Decision/Project State。
目前教學入口改依 [[文字教法與通用文字處理方向-20261015]]：教用途與上下文導向的文字說明、縮減、摘要、改寫、劇本/對白；AI影片教學為應用之一。Owner每課三題、各完整白話/精簡兩版；Agent先交代用途/上下文/新增界線，保留Owner原答與建議修訂身分。常識可承接，不能机械補齊每個操作；尚未/未依語境判斷，對白兼顧情緒及事實承諾。舊check-items七Target未整批核准/0訓練步，方向同意不是訓練receipt；保持有限訓練及底模/回歸比較門檻。


## 2026-10-15 第二課Owner修正：通知禮貌與對白理由
Scope: project-specific；Evidence: Owner親寫取捨與評論修正 verified direction，非法律/活動事實驗證；Destination: Decision/Reusable Lessons。通知親切開場、正文正式，避免責備式提醒，公告依據可承接常識；工作天/工作日不作硬對錯。自編題目可由Owner修合理情境，費用/政府公告為修訂意圖，不冒充原來源或通用制度事實。對白理由需說明必要性/急迫性，薄弱理由可省、以道歉補償推動互動。詳 [[文字教法與通用文字處理方向-20261015]] 第二課補充。


2026-10-15 第三課Owner裁決已補入 [[文字教法與通用文字處理方向-20261015]]：第1/2題評論確認；第3題實際協助兼有安慰、急診間接放入承擔安排、丙承接後續工作互動。接受/體諒/減少抱怨為情境策略預期非心理定律。接續第四課，未訓練/整批核准。


2026-10-15 第四課回饋已更新 [[文字教法與通用文字處理方向-20261015]]：Owner修正乙策略為使甲感受受重視、產生慚愧而減少責怪；先判解決實際問題是否會同步緩解情緒，決定先協助或先安撫。環叔僅知作情緒對照，不補情境。第1/2題原答已收到，第3題未答，不代填/擴核准。


2026-10-15 第四課第3題兩版已收到，現本課三題均有Owner回答。Direction補先表明替對方爭取/同一立場再談調整的Agent暫解；短版以口語抱怨承接不滿、完整版再提分配/可能效果。Owner新增情境與原題分開，1分半不被催不當成時限放寬事實；解讀待Owner確認，未升訓練核准。


## 2026-10-15 Owner文字教法第一輪教材已備：八份待內容裁決
Scope: project-specific；Evidence: 原對話8條Owner訊息逐條SHA/19案例、8原文span/編碼及142舊檔保護、真入口缺receipt阻擋 verified；教法效果未測、輸入整理由Agent pending Owner review。
Owner同意先整理教材再有限驗證。新入口 [本機資料路徑]。19案例及修正保存，选8份代表同名欄位/場地通知/合作版本核對/會議紀錄帶新人/朋友預算/新人日期/同立場/實際協助急診。7份為原答span，T8依Owner後續先實際協助修正摘取「我已經把資料處理好」開始的對白，原完整回答另存；不是假稱Owner原先就交此独立版本，仍待精確核准。兩版相同不重複加權，新人短版本題不足另作對照、不入正例loss。修題/情境補充與原題分開，Agent用途/語義整理未冒為已核准。
八例兩輪配置max16步/1200秒，原BF16 Qwen3.5-4B fresh r8 alpha16 lr1e-4 seed42、uniform assistant-only；max328tokens無截斷。比前輪實質改為Owner用途/情境導向自然成稿，不以架構JSON或核對欄位表作答案，不續舊adapter/舊批。最多8生成（4相同新prompt底模＋候選K/H1/H2/H3各最多1），每次180秒/1536tokens/greedy；K已參訓新人回歸，再H1新摘要/H2實際需要/H3情緒仍未解，每題完整來源/用途→整段順序過才下一題，失敗停/不重抽/加步。三新短題無Owner gold、近遷移非獨立盲測；效果由內容與Owner評讀，不宣稱對方實際心理或下次行為已驗證。舊architecture答案不跨契約混算訓練收益。
0訓練步/0生成。run-owner-lessons-20261015.py已syntax/preflight，真train-K entry缺八新完整input/Target receipt在模型匯入前拒絕，audit限定核准前；PREPARATION/material-audit/frozen/manifest/protocol為直接證據。前兩次來源摘取前置錯誤（兩版開頭重複、session無channel欄位）於模型匯入前阻擋，保留歷史；準備修訂由7→8並降配置步數21→16，與T8語義釐清皆在任何模型call/核准前，before-v2留存，非新增訓練批次。正式服務/模型/稿件未改，不升既有Phase。接續只待八份完整用途/情境/原答版本裁決，一般開工已授權不重問。


## 2026-10-15 Owner教法16步已執行：新人第一題用途FAIL，停止新題候選
Scope: project-specific；Evidence: Owner八份精確核准/本機GPU16步/adapter保存讀回B非零/4底模與1候選完整EOS、同Input SHA、142保護檔/凍結hash verified；同完整答案語意自核 observed，非獨立或Owner採用。
原BF16 Qwen3.5-4B fresh r8/alpha16/lr1e-4/seed42、8例兩輪uniform assistant loss完成16步40.45秒，16,232,448可訓練參數僅LoRA；adapter SHA 789fb2075d90ebb3ab1d6b900348aa8949c100ee51a59aab39931248bc7d3e74 已保存讀回，torch peak allocated 9975351808 bytes（非全GPU系統峰值）。loss2.9421只為程序紀錄，不作能力或速度因果。K是訓練後同程序生成，未另fresh載adapter生成，不冒獨立載入運作驗收。
四底模K/H1/H2/H3同新prompt完整保存。K底模160tokens有肯定、明確日期錯誤、指出後沒關係/別擔心及下次確認，但有泛化新流程與保證避免再犯等措辭疑點，不宣稱底模心理效果已過。候選K一次3.98秒/34tokens/模型EOS248046/同237 prompt tokens，原答為：小王，你做得很好，排版和文字都很棒。不過，我發現你把星期六寫成星期五了。下次再確認一下日期，這樣會更好。
候選內容/日期/來源pass；用途FAIL：沒有指出錯誤後安撫新人當下擔憂的工作，結尾這樣會更好是未來改進評語，不同於Owner完整示範的安撫。依Owner先前明示短版不足目的與生成前K判準，不因字少或缺特定詞机械判FAIL；壓力強度/再犯率未測，不宣稱心理因果失敗。
K用途未過，整段順序後續gate NOT_RUN；按凍結stop，候選H1/H2/H3全未跑，遷移unknown。總16步、5生成（4底模1候選），剩3格不使用。無重抽/加步/教師插句/換模型。候選本題必要作用保留退步，不採用；不能把更短/字面肯定/權重更新當學會，也不能據K判新三題/全文/劇本均失敗。
完整Source/底模/候選/判準與限制：[本機資料路徑]。manifest/REVIEW當前結果已更新；PREPARATION/协议原未核准/0steps為歷史準備，不冒當前。原八Target/encoded/Source/判準及142舊檔hash不變。正式工作檯未換、不升既有Phase。後續若研究須改保留句子作用的介入，不在本批自動加步，也不要求Owner重答同類例句。


## 2026-10-15 ROADMAP同步與兩次判斷診斷完成
Scope: project-specific；Evidence: 三ROADMAP現行節/歷史body保留與備份、同pair/tokenIDs及兩完整EOS、0訓練步、adapter fresh載入/舊檔SHA verified；理由語意為執行者自核observed。
Owner已授權先更新roadmap再兩次判斷，不加訓。repo/OB ROADMAP及五階段規劃已補新目的、16步KFAIL/新題NOT_RUN、目前Phase2與接續門檻，不沿九月舊「下一刀」。兩模型同287tokens/A短B長/greedy/768tokens/180秒各1次，正解標記與Owner解說未入prompt；原底模51.91秒392tokens選B並辨析安撫；16步候選fresh載入44.73秒226tokens首行A、正文/結尾支持B，並明說降低焦慮。選擇錯且結論/理由衝突，不替它改A成B。理由局部辨析安撫可見，不能稱完全不懂；同時也不能稱穩定掌握或證明唯一失敗成因。底模亦會辨別，不算訓練增量。
兩次已用完/0加訓，原16步K用途FAIL不改，新三題候選仍未跑。診斷為已見單一pair/固定次序/看得到兩答案，非未知盲測/自主成稿/心理效果測量。下一步候選方向為結論與理由一致性、以及生成/縮減保留作用，須另凍結具體介入，不自動加訓/第三call。兩解釋皆有三明治/過強效果等精度保留，非Owner全解讀核准。
另只讀查前輪K stop差異：底模EOS248044、同程序候選EOS248046/248044；底模安撫全文已在im_end前，im_end後只有可忽略空白/特殊tokens，未發現多生成可見安撫的尾段。差異保留，不宣稱前輪所有停止預設一致。本次兩判斷的EOS皆248044，tokenIDs相同。正式權重/資料未改，候選未採用。證據[本機資料路徑]。


## 2026-10-15 先判用途再成稿：四格新情境比較完成
Scope: project-specific；Evidence: 四次完整本機生成/零訓練/原始全文hash與舊檔不變verified；兩題內容為Agent自核observed、非盲審或Owner採用。
先判用途再成稿，在兩個新情境保住了安撫或實際協助，簡報題也刪掉不必要背景；但尚未通過完整保真：把已請同事協助寫成會立刻協助，仍新增了來源沒有的時間承諾。
這是原底模的提示對照，沒有新增訓練，沒有比較16步候選的這四題，也沒有證明權重內化。兩題是Agent自編的新情境及同一執行者內容自核，與既有教法相近，非獨立盲測。固定一般版先、方法版後；生成時間有暖快取影響，不比較速度。沒有測對方實際情緒或再犯率。
接續：已整理兩份「先判用途與取捨，再成稿」完整候選示範，修掉安排變成即時承諾、提醒變成保證等措辭；標明Agent撰寫、待Owner內容核准，未進訓練。REVIEW.html可逐份看完整內容。後續若訓練，從原底模另凍結一次有限實驗，不對前輪同批追加步數；必須同時評用途保留、來源/承諾及判斷正文一致性，再作未參訓新題。
證據 [本機資料路徑]。舊16步KFAIL與兩次選擇診斷原判保留，正式模型未換。


## 2026-10-15 function-first教材Owner修訂
Scope: project-specific 教材；Evidence: Owner直接親寫修訂observed、保存與讀回verified；Agent教法解讀非Owner逐字核准。
N1/N2正文換為Owner本次提供版本，N1僅送出錢→送出前的明確筆誤正規化、原文另存。N1肯定這次送出前主動確認的具體行為，拒絕Agent原稿有不確定都可找我確認的無範圍邀請；稱讚再次出現有安撫作用，不機械去重。此教法應同時考慮後續工作量與協助邊界，不推成永遠不能提問。
N1修訂情境補明這次有送出前找同事確認，與原題分開；舊測試保真判準不倒改。N2移除開頭人名，正文其餘沿Owner提供。完整正文與Agent判斷身分分開，未冒新訓練設定已核准。本次0生成/0訓練。證據 [本機資料路徑]；before-owner-revision留原稿。


## 2026-10-15 function-first新兩例8步與六題雙模型比較完成
Scope: project-specific；Evidence: Owner兩完整修正版核准、fresh原BF16底模8步、adapter保存讀回/新程序載入、12份完整同tokenIDs/EOS答案及114舊檔hashverified；逐題內容為Agent自核observed，非獨立/Owner模型採用。
有局部改善，但尚未學會穩定套用Owner教法，本輪候選不採用：無範圍邀請和立刻協助部分修掉，卻漏掉肯定這次主動確認的作用；新情境仍將已請協助寫成正在執行。
兩個教材回歸：K1仍未完整保住Owner指定作用，K2修掉立刻協助但加入多餘且因果不清的影片說明。兩個新情境：H1移除隨時詢問卻新增下次由我複核的承諾，邊界仍不穩；H2保留待確認時間，但安排/執行狀態錯誤未修，判斷另出現角色混淆。摘要R1與通知R2的必要資訊未見新丟失，精簡與判斷精度仍有保留意見。不能宣稱全面無退步。
本輪為兩例8步、兩教材回歸/兩新編近遷移/兩其他任務回歸，不能證明通用教法已內化或長稿/整部劇本成熟。判斷由同一Agent自核，沒有獨立盲審、新題Owner gold或真實對方心理/再犯率測量。兩邊同tokenized prompt/greedy/EOS；啟動與快取不同，不比速度。另記教材製備保留：輸入要求寫作判斷兩句內，但Owner核准頁的N1 Agent判斷實為三句；本輪按核准全文原樣訓練，沒有事後改資料。這是準備一致性缺口，不能據此認定唯一失敗原因。
接續：本輪8步/12生成已收口，保留候選作研究、不替換正式模型，不對兩份材料再加步。後續教材若調整，應以本輪真實錯例做具體對照：肯定已做行為與開放代查的差別、已請/正在/完成的狀態、誰要離開及誰接手，以及何時可省略已知背景；先統一輸入要求與完整Target，再交Owner裁決新版本，另凍結有限比較，不能當本輪自動續跑。
本輪8步後收口、不加步/重抽，舊16步與CAR等FAIL不改判。正式工作檯未換。直接證據 [本機資料路徑]；adapter SHA 2e4aebbc4039fe045f7b58c9bbc9150246a8d6bdf9b4075c9fb961b6e3d57755。


## 2026-10-15 接續修正：四份完整錯稿對照教材待審
Scope: project-specific；Evidence: 實際舊錯稿來源hash/兩Owner正文逐字保留/四完整Target與契約一致檢查verified；Agent新診斷/兩新正文pending Owner，效果hypothesis。
Owner要求繼續修。新介入為給模型完整待改稿，再輸出問題判斷＋完整修正版，錯稿僅在input；非DPO、不換runtime、不續舊adapter。C1肯定已做行為/無範圍代查、C2PDF協助/不補影片、C3已請/正在及角色、C4可用原稿依用途省略；C4不標為事實錯誤。取消兩句限制以符合核准判斷全文，未改舊資料。
六階段與完成條件已記PLAN；Phase1完成、Phase2待四完整Target裁決，Phase3-6未跑。暫定原底模新四例最多8步與六題雙模型12生成，核准後才凍結新題/判準與入口。H2/R2已轉開發教材，未來不得稱未見；看錯稿修好與自主初稿分開。0新生成/0訓練，沒有自動加步。入口 [本機資料路徑]。


## 2026-10-15 四份錯稿對照8步與六題比較完成
Scope: project-specific；Evidence: 四完整Target精確Owner receipt/原底模fresh8步/adapter保存讀回與新程序載入、12份完整同prompt tokenIDs/EOS、舊檔與凍結hash verified；語意Agent自核observed，非Owner模型採用或盲審。
錯稿對照方法在本輪改善了應保留摘要的判斷，通知保留亦維持；但已教新人修稿漏掉底模原已做到的具體行為肯定，新修稿又新增離開日期，尚未穩定學會Owner教法，本輪候選不採用。
修稿：K必要作用較底模退步，H1雖刪不實進度/保證，仍角色診斷不準並新增明天離開。自主初稿：H2肯定確認與日期修正保留，卻新增這不是你的錯的無根據責任判斷；H3正文安排大致保留，但兩模型判斷都擅稱助教已待命。原稿保留：R1由底模誤判省略為錯誤、擅自補教背景，改為候選逐字保留，是本題改善；R2兩邊都判斷可保留並逐字保留。修稿/初稿/keep不可互相代替通過。
四份新契約教材/8步/一個已教修稿＋一個新修稿＋兩新初稿＋兩keep短題；只有一份訓練題直接重播，不能聲稱四份正例全會。H/R是Agent新編近遷移與自核，非Owner gold/獨立盲審，無真實心理或長稿/劇本驗收。兩模型同prompt token IDs/greedy/EOS，沒有再抽；相較前輪改了輸入任務/教材，不作跨輪單因素因果結論，不比暖快取速度。純資料核對確認K訓練prefix等於推論prefix、四份prompt全遮罩且assistant labels對齊；沒有發現明顯資料配對/遮罩錯置，但這不證明唯一失敗原因或排除所有訓練問題。
接續：本輪8步/12生成收口，不續訓或替換正式模型。停止以增加同類教材/重抽追求通過；後續優先用既有核准例子作提示參照的零訓練對照，先確認能否保住底模已有作用並減少狀態/角色誤判，再決定是否改訓練方法。該後續尚未執行，需另凍結單一介入、未參訓題與有限預算；不能把參照輔助成功當權重已內化。
本輪不續步/重抽，舊8步等失敗保留。完整證據 [本機資料路徑]。adapter SHA 7fd43b450298f3a3a3a462e0ff05bb45dfc1e471d893b2ff2227d16b38d78469；正式工作檯未換。


## 2026-10-15 核准範例提示參照零訓練對照完成
Scope: project-specific；Evidence: 四核准例子hash/六新題成對同system與query/12完整單次生成、無LoRA無訓練、舊檔hashverified；語意同Agent自核observed非獨立盲審。
核准範例提示參照有局部幫助：新人題較能移除代查邀請，合適摘要改為原樣保留；但狀態/角色判斷仍有錯，另出現已協助準備與萬無一失等來源外說法，整輪未完整通過。零訓練，不能稱模型權重已學會。
Q1代查邊界與Q5摘要保留有可見改善；Q2正文少了回來確認/隨時告知的額外安排，卻誤判原稿角色；Q3拿掉隨時詢問但加上萬無一失保證；Q4附範例後把已請協助升成已協助準備，是狀態退步；Q6兩組都保留通知語意，只新增B前後空格，嚴格逐字未過。未發現例子人名、費用、PDF、海報資料夾或教室直接混入新題，但這不等於狀態/承諾已正確。
本輪是同原底模/同system與新題query、僅前置四核准完整user-assistant範例的對照；沒有載LoRA、訓練、換模型或新題gold答案。六題為Agent新編近遷移與同Agent自核，非獨立盲審、Owner新題gold、長稿/劇本或心理效果測量。四例包與順序固定，條件先後按題交替，未測其他範例數量/挑例策略；prefix長度不同，不拿速度比較能力。不能與前輪不同題目的微調作嚴格優劣排名或說已找到唯一失敗原因。原始答案未修補，Q6空格差異原FAIL保留。準備BatchEncoding序列化錯在模型生成前阻擋，修text到ids路徑補預檢，題目與範例未改，0額外模型call。
接續：本輪0訓練/12生成收口，將四核准例子參照保存為有局部效果的研究配方，尚不接入正式工作檯。後續優先驗證一個生成後的來源核對步驟，專看誰做什麼、已請/已開始/已完成與能承諾到哪裡，同時保留原稿應保留及必要溝通作用；需另凍結有限對照。這項後續未執行，不以追加微調或本輪重抽代替，也不把輔助成功說成權重學會。
本輪零訓練/12生成收口，沒有更新權重或正式工作檯。直接證據 [本機資料路徑]。


## 2026-10-18 生成後來源核對六題完成
Scope: project-specific；Evidence: 六既有答案hash保留、同原底模0訓練/0新初稿/6完整單次核對及tokens、舊檔/凍結hashverified；語意Agent自核observed，非獨立盲審或Owner採用。
10/15初始化停在load/0生成，10/18確認程序不存在，原因unknown；保原execution/logs/protocol，addendum明記一次生成前恢復，合計仍6生成，非內容重抽。
生成後來源核對未通過把關驗證：六份定稿均與核對前正文相同，正確作用有保住，但萬無一失及已協助準備兩個既有關鍵錯誤被明確誤判為符合並保留；不能把模型自稱核對通過當作可靠依據。
Q1肯定主動確認/安撫/自查及Q5合適摘要原稿保留均維持，未見定稿新添內容。Q2新核對能列對本人去倉庫，卻大半重述最初錯稿已修掉的問題，未明確辨出既有判斷對角色的誤讀，定稿不變。Q3核對說未保證以後不錯，正文仍有確保萬無一失；Q4核對把已協助準備說成準確反映已請協助，正文原樣保留。Q6語意維持，但B前後空格與原始稿不同，核對仍誤報逐字保留。兩項主要語意漏判與空格規格問題分開，不把空格當來源地點錯誤。
這是已見六初稿各一次同模型來源核對，不是新題盲測、獨立審查或權重內化。只比較保存初稿與增加核對後定稿，沒有另設一般再改寫的隨機控制，不能把所有變化獨立歸因於核對清單。來源/用途/範圍及本題原始稿直接給核對器，沒有Agent舊評語或gold；六份定稿未改動由純文字BODY_COMPARISON另核，只移除段落標題與外層空白，未正規化內部文字。原10/15初始化load/0生成後程序不存在，原因unknown；10/18明記一次生成前恢復，原execution/logs/protocol保留，未改題/提示/採樣，合計仍6生成，不是內容重抽。
接續：本輪6生成/0訓練收口，不把此同模型自核接為自動通過閘門，也不因模型說符合就採用。若繼續驗證，應對這兩個明確漏判採獨立核對方式或外部可查的事實/狀態比對，並保留正確稿作退步控制；不是再要求同模型多查一次。該後續未執行，須另凍結有限比較；正式模型和工作檯未替換。
本輪6生成收口、不重抽/訓練/改初稿，沒有替換正式工作檯。直接證據 [本機資料路徑]。


## 2026-10-18 獨立來源核對六份完成
Scope: project-specific；Evidence: 既宣告Gemma官方GGUF SHA/六份凍結提示/單次完整EOS及107保護檔不變verified；語意執行Agent逐句自核observed，非獨立人工盲審/Owner採用。
獨立Gemma正文核對仍未通過：四正確對照只有一份判可保留、三份誤報；已協助準備有定位疑義但理由混入來源誤讀，萬無一失保證未被指出。兩錯稿均未形成乾淨可靠核對，不能以需修正標籤代替找對問題。
S01正確自查與地點說明誤報；S02定位協助狀態但說來源沒提去前台，實際有明文；S03重複教人次、S05要求加館方已安排，均不合既知背景與簡短用途；S04漏保證卻指控正確地點說明，並自行建議改句；S06判可保留但來源去前台比對仍不精確。
相較前輪換成獨立模型且只診斷正文，不是嚴格同提示換模型因果比較。六份是既見開發稿與Agent最小修正控制，不作未知泛化或新增核准訓練Target；只查正文、不把舊分析角色問題當已修。兩錯目標定位1/2（含部分疑義），完整可靠錯稿核對0/2；正確控制判定1/4，不掩蓋理由精度保留。
本輪6次單次完整生成/0訓練/0重寫收口，不重抽、不接自動修改/採用、不替換正式模型。Phase 2不升格。後續候選為主張與來源原句的支持/矛盾/未提及判斷，並分開用途合理省略；需另凍結有限驗證，尚未執行或證明有效。
證據 [白話結果]([本機資料路徑]。

## 2026-10-19 GitHub repository 已公開
Scope: project-specific；Evidence: Owner要求設公開，GitHub設定變更後讀回verified。
https://github.com/louis8791/manuscript-workbench 已由PRIVATE改為PUBLIC，名稱未改。公開範圍為遠端既有程式/文件及歷史；本機private-data、模型、訓練產物與尚未提交修改未上傳。本次未commit/push。AGENTS/PRD/TDD/ROADMAP無功能或驗收契約變更，沿用；本機與OB Project State及Change Log同步此可見性事實。



## 2026-10-21 回到Qwen訓練：來源對照成對教材待核准
Scope: project-specific；Evidence: Owner「繼續回到訓練」授權方向verified；六完整Target為Agent新整理、效果hypothesis、內容pending Owner，不能把10/18控制稿當已核准訓練正例。
唯一主要介入：在同情境最小差異正錯對照上，監督來源依據→判斷→完整正文；兩組狀態/保證成對，加摘要/通知keep。T1只改已協助準備→已請協助；T3只改萬無一失→有助減少疏漏；T2/T4/T5/T6逐字保留。不是重跑自由核對或只加同批步數。
六份輸入與完整Target已保存，Source/待改稿/Target分開，所有Target仍PENDING_OWNER；這些既見來源轉開發教材，不再當未見題。文字審閱頁 [本機資料路徑]。
五Phase：1來源與介入DONE；2具體六Target待Owner；3新比較題/判準/模型預檢未執行；4底模→fresh訓練→候選比較未執行；5全答案與退步核對未執行。
計畫上限：原Qwen3.5-4B-base新LoRA、6例×2輪最多12步/1200秒；六題底模與候選最多12生成、每次180秒/1024tokens、greedy，同prompt/EOS。比較兩新修稿/兩新keep/兩既見Owner作用回歸；具體材料在任何生成前凍結。資料或執行失敗即停，不重試/加步/重抽；未通過不採用或升格。以上為提案，尚未形成執行凍結。
目前0新載模/0生成/0訓練；正式工作檯/模型未替換，沒有上傳私有材料。Phase2未通過；六完整新正例需按Owner既有要求先核准，再直接接續有限訓練，不再詢問是否開工。


## 2026-10-24 擴大案例與任務：24份完整教材待分批核准
Scope: project-specific；Evidence: Owner選擇「先擴大案例與任務種類（建議）」verified；24完整答案為Agent教材草案、內容pending Owner、學習效果hypothesis。
保留10/21 T1–T6的完整input/Target逐字不變，新增T7–T24共18份。六新類各3題：白話改寫、精簡、摘要、職場溝通、對白、段落改稿；四批各六份。新例包含不宜壓縮的教學、原稿應保留、實際/情緒優先差異、明示虛構擴寫邊界與短場景，非僅換人名或狀態核對。
T24依Owner既有教法表達乙意圖勾起甲對苛責的慚愧；不把策略意圖升成已發生心理效果。Source/用途/新增限制/待處理文字/完整Target分開，24份皆PENDING_OWNER。新原稿均為Agent合成開發題，不稱Owner原答或未見測試。
審閱入口 [本機資料路徑]；四批 BATCH-1(T1–T6)、BATCH-2(T7–T12)、BATCH-3(T13–T18)、BATCH-4(T19–T24)。Owner可逐批或逐題裁決，方向選擇不等於內容核准。
五Phase：1擴充方向DONE、2完整教材/結構自核DONE、3四批內容核准PENDING_OWNER、4適配24份長度的有限訓練與未見題比較凍結NOT_RUN、5實際訓練比較NOT_RUN。
本次只擴資料與任務，不授權自動加步數；舊6份/12步為歷史規模提案，不直接套用24份或宣稱可完整覆蓋。核准後依實際長度與既有資源上限設計有限執行；若上限不足先報差距，不靜默加量。原底模fresh候選、不續舊adapter；不把數量增加當能力通過，不以此批教材當未見測試。
目前0載模/0生成/0訓練，正式模型/工作檯未改，私人教材未上傳公開GitHub。現用Vault為[本機資料路徑]；repo AGENTS有效入口同步新路徑，歷史來源路徑不全域改寫。Phase2未通過。


## 2026-10-27 最新核心：文字去AI化；T7正文核准
Scope: project-specific；Evidence: 核心方向與T7正文為Owner明示verified，具體風格判準為Agent執行解讀，學習效果仍未驗。
Owner明確確認，現在核心是文字去AI化，並可繼續嘗試劇本、新聞稿、影片解說等用途。教學應學會依用途、讀者、上下文、人物關係、語域與每句作用作取捨，使成稿自然、具體、有合理節奏與承接；來源核對、精簡與欄位保留是支援手段，不再把它們當成唯一主目標。
執行解讀（Agent依既有Owner教法整理，非模型能力結論）：刪無作用的套話、重複解釋與刻板段落；保留有用的正式語氣、必要理由、情緒與溝通功能。口語、短句、問候或語助詞依用途決定，不作固定替換模板。真實新聞與說明守住歸屬、條件與狀態；劇本按題目明示的創作空間處理，不把心理策略寫成必然效果。
驗收同時看自然度與任務作用、內容取捨/整段承接、來源忠實及既有能力退步；新聞稿看可刊用的歸屬與語域，影片解說看能否自然口述及聽懂，劇本看角色動機、對白與場景推進。來源正確或格式過關不能單獨宣稱去AI化成功；既有失敗不改判，短題不替代長稿或Owner採用。
T7上次直接呈現的白話正文已由Owner「T7可以」核准，正文逐字保留；其餘23題仍待內容裁決，Agent附加分析不自動算Owner核准，不重問相同T7正文。接著在聊天逐題呈現T8影片解說，之後新聞稿/劇本可沿既有T23/T24擴展或依Owner改寫；新完整正例仍先裁決。0新載模/生成/訓練，不加舊批次步數，不替換正式模型。
裁決證據：[本機資料路徑]；教材原input/Target資料不覆寫。


## 2026-10-27 T8 Owner原答與正式語域裁決；本輪未實操
Scope: project-specific；Evidence: Owner親寫T8及措辭評論verified；24份本輪尚無模型執行，PLAN phase4/5未跑；非模型學習成果。
Owner原答（逐字）：先用工具將聲音轉成文字，再確認字幕對應的時間。如果好幾個人一起說話，文字或時間可能失準，可以先保留標記在不確定的地方，匯出前可以再比對原音。
Owner規則：把/被要少用；正式一點的文字應摒棄口語，本題以失準取代不太準；把這些地方確認好被裁決為命令感太重與冗言贅字，刪除。Agent解讀：依語域用字、刪重複收尾，不把少用升成禁字表，不將本題正式語域泛化為所有對白禁口語。
目前T7正文核准、T8正文Owner親寫，其餘22題未核准；原24份Agent草案不覆寫，Owner版本由receipt另存。T8的Agent附加分析不自動繼承核准。
實操狀態：這24份0載模/0生成/0訓練；10/15舊contrast-repair確有8步及12份比較、未採用，不能當本輪已訓練。前面T8待評版本是Agent草案，不是Qwen輸出。後續呈現須明標三類身分：Agent草案、Owner正例、本機原答；理解教法/寫入文件/模型輸出/權重學習/Owner採用分開。
證據 [本機資料路徑]；原資料hash保持。未因此新開推論、訓練或追加舊步數。

## 2026-12-12 GitHub教材與專案文件公開同步
Scope: project-specific；Evidence: Owner明確授權公開教材/教法/文件，不含私人稿件、憑證及模型。
已匯出24份教材與T7/T8裁決、19筆Owner歷史回答及修正、12歷史套件；公開檔在repo/teaching。只提交明列文件/教材，不提交既有程式WIP或整包private-data；本批仍0實操/0訓練，22題未核准。
遠端目標 https://github.com/louis8791/local-ai-writing-workbench ，branch codex/workbench-phase3。提交/推送及遠端驗證待本輪後續直接證據回填，不預先宣稱完成。

## 2026-12-12 教材同步已推送並經遠端核對
Scope: project-specific；Evidence: GitHub branch SHA與90個變更檔blob逐一相同、4個代表檔完整內容讀回verified。
公開repository：https://github.com/louis8791/local-ai-writing-workbench，branch codex/workbench-phase3；教材內容提交 01a9ece7520ebe8e38ce28b9dcf698df113bb567。完整教材入口 teaching/README.md，公開同步結果 teaching/PUBLICATION.md。
24教材、19筆Owner教學回答及修正、12歷史套件與最新文件已公開；T7/T8正文確認、22題仍待裁決，本批仍未訓練。私人正式稿件、憑證、模型/權重、資料庫/備份及程式WIP未上傳。新增ignore保護；全域入口檔未改，鏡像更新不適用。
