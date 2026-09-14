# 稿件工作檯目前狀態
## 目前有效狀態：本機按鈕已接通（2026-09-08）

本節取代下方較早的「未接線／ChatGPT網頁版」狀態。本機 Qwen2.5 7B 已接入開始改稿 → 產生架構 → 使用者確認 → 生成全文 → 自動保存待審候選。生成不使用雲端 LLM API、ChatGPT 或 Codex 額度。原稿唯讀、人工採用、版本核對維持。2 個綜合測試、31 項既有瀏覽器檢查及 10 項真實本機短稿頁面檢查通過；正式服務已更新。短稿兩段流程約15～21秒，不能推估長稿或宣稱已教會。

任務可停止，超時180秒；設定或材料變更使舊架構／結果失效，禁止重複確認造成重複候選。私有任務與 prompt／輸出存 private-data，不進程式庫。稿件備份不包含任務日誌與待確認架構，保留完整歷史須另備份 private-data。完整設計、限制與證據見 repo/LOCAL_AI_WORKFLOW.md 及 Runs/2026-09-08-本機按鈕接線驗收.md。真稿長文品質、Owner驗收、訓練仍未完成。

唯一根目錄 E:\稿件工作檯，主服務 http://127.0.0.1:4318 。private-data保存真稿，evidence保存合成測試與核對紀錄，repo保存程式。

私人程式儲存庫 https://github.com/louis8791/manuscript-workbench ，分支 codex/workbench-phase3。改版前CP為75f323a。本輪新版 UI 已實作並完成 31 項合成瀏覽器檢查及 1 項綜合整合測試；主代理已複核實際 370×571 使用者視窗，開始改稿完整可見。Owner 操作驗收待完成。

目前已匯入一份Owner重新貼上的原稿，正文校驗89101ac53f708dba579377782b44a81c1639e370d1925d584b87f62c092b8b85；不得將正文放進repo。先前由執行者額外填入的稿名已移除，改為「未命名稿件」；只改中繼資料，原稿正文與來源版本不變。

Owner最新要求為ChatGPT網頁版無API一鍵改稿，取代舊零模型產品限制。現有服務仍未接模型，架構與全文自動生成／回寫未實作，正式整合可行性未確認。Phase2、4、5及Owner操作驗收未完成。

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

## 持續教學目前狀態（2026-09-14）

Scope：project-specific。Evidence：隔離實跑與独立審查observed；獨立架構能力未通過。

Owner要求「教到會為止」，目前持續進行本機課程架構教學。正式服務仍用Qwen2.5 7B與v2教材；Qwen3.5 9B、27B均是隔離對照，未升格正式模型，未做權重微調。27B r9取得教師具體指出兩處語意錯誤後可修出完整內部架構候選，原稿47段對應與13字大意檢查通過，獨立審查確認兩錯已修；但通用自審漏錯、r11重新生成仍退步，不能稱獨立學會。

目前最重要的未過項是：局部判準不可擴為全課通則；問題名稱須與原稿處置一致；局部裁決不可擴散或換形式保留已刪比較。已校準評分：原稿21有意圖、44有四項控制與不可逆後果關係，不用詞彙機械判錯。完整過程見Obsidian Runs/2026-09-14-持續架構教學.md；所有真稿及模型輸出只在private-data/curriculum-20260914。獨立新題、不同目的及正式服務回歸均未完成；尚無全文候選或Owner架構確認。

## 2026-09-14 本機參數訓練 pilot 啟動

Scope：project-specific。Evidence：環境與資料 verified；LLM 訓練結果 pending check。持續提示詞 r12 與原文分組仍未解決重複段落／必要證據／局部判準問題，停止同類重試，轉為小型本機 LoRA 試驗。正式服務仍為 Qwen2.5 7B，未替換。

在唯一根目錄內新增 runtime/training-env：Python 3.13、torch 2.12.0+rocm7.14.0、transformers 5.17.0、peft 0.20.0。RX 9060 XT GPU 微型反向傳播實測通過（僅證明訓練環境）；官方 Qwen/Qwen3.5-4B，revision 851bf6e806efd8d0a36b00ddf55e13ccb7b8cd0a，下載 LFS SHA 已核對，BF16 載入與一次來源判斷通過，仍非能力驗收。

private-data/training-v1 保存 11 份內部 pilot 教材：3 份過往內部候選與 8 份編輯者合成教材；後者經獨立複核三項修正後通過。Owner 核准 Target 數為 0，不能宣稱正式佳作。3 份 heldout 先凍結，來源雜湊無交集；種子案例從此不再算未知題。訓練固定 rank 8、alpha 16、3 epochs、lr 0.0001、seed 42，只計 assistant target loss，完整保留來源不截斷。實際模型參數更新及品質需查 lora-pilot-1/result.json，不以啟動、loss 下降或跑完當作學會。私稿／模型／訓練輸出不進程式庫。

### 第一輪 LoRA 參數更新完成（非品質通過）

Scope：project-specific。Evidence：verified local training。lora-pilot-1/result.json：33 steps、186.72 秒、峰值 12,316,596,224 bytes、LoRA B 非零，完整原稿3039 tokens無截斷。adapter已保存於private-data/training-v1/lora-pilot-1/adapter；訓練底模沒有覆寫，正式服務沒有替換。這是首次實際LLM參數訓練完成，與先前提示詞教學不同。evaluation-1按事前規格開始base/adapter相同條件比較，結果尚待獨立語意審查。


## 2026-09-14 最新訓練檢查點（取代先前訓練中狀態）

Scope：project-specific。Evidence：本機參數更新 verified；語意品質 observed 未通過。第二輪17筆/68步訓練已完成，三份新來源均未完整過關（夜間觀測漏指定角色、植物標籤漏角色與必要紀錄、觀演評論排序及來源越界）；原稿與同源目的對照仍失敗。選位分解、thinking及強制收尾均未採用。

第三輪改為6來源12筆 keep/revise 成對教學，修正兩項教師正例缺陷後完成48步訓練，484.11秒、峰值13,145,769,472 bytes，adapter保存在 private-data/training-v1/lora-repair-1/adapter。四份新来源八個候選先經獨立QA再凍結，evaluation-repair-1 正在比較base與adapter；此項僅測保留及局部修正，不能代替完整架構驗收。正式服務未替換，原稿SHA仍為89101ac53f708dba579377782b44a81c1639e370d1925d584b87f62c092b8b85，候選0。詳細Run與各輪私有證據為準。


## 2026-09-14 最後已驗證教學檢查點

Scope：project-specific。Evidence：本機實跑／独立語意複核。四次LoRA試驗均未達整體架構門檻；新增repair及加權各48步。repair最初未知八題為正例保留4/4、錯例完整修復0/4；加權在同已見題仍0/4完整修復，暫停同類加訓。

拆分診斷顯示4B可核對局部否定引文，但整體順序會誤判好稿。27B只看目的與明確實際位置後，應保留/應重排各1開發題的判斷與理由均過。4B逐欄核對實跑40欄（含相同輸入快取），四候選獨立複核2過2失敗：材料正例保留、材料錯例四處完整修復；借展候選仍誤改好主旨且漏掉開頭的角色錯誤。這些是已消耗開發題，不能稱未知架構通過。尚未固定、採用或接回正式服務。

已依既有課程契約校正架構/內容鏈評分界線，詳 evidence/architecture-acceptance-20260914.md。新檢查點為 E:/稿件工作檯/evidence/teaching-checkpoint-20260914.md。下一步僅處理逐欄誤改主旨與跨欄漏修，先在開發資料穩定，再固定工作流及凍結新的完整架構驗證。原稿未變、沒有未確認全文，Owner架構驗收仍待完成。

## 2026-09-14 完整架構 v3 最新檢查點
Scope: project-specific。Evidence: verified source identity / observed local semantic failures。
本輪完成原稿v3 85.46秒、推理模式181.117秒逾時、沿用推理強制收尾87.19秒、官方通用非推理採樣86.778秒。三份完整輸出機械格式過、語意都未過；核心局部化、死循環用語、結尾把控制後果改成能收回仍見，推理模式不能作三分鐘正式流程通過。
已核對實際送入來源=原稿只排除Owner指定25，來源/編輯要求hash與腳本保存。Owner已執行刪段另由appliedSourceEdits保存，模型changes只記新增建議，審查合看兩者。原稿未動、候選0、currentId=sourceVersion；正式服務仍未採用實驗結果。
下一步先教各判準的適用對象與控制目標回源，再組完整架構；不重跑相同抽象禁令。方法未凍結，完整未見套件與原稿回歸仍未完成。最新證據 E:/稿件工作檯/evidence/complete-v3-assessment.md，各私有original-complete-v3*目錄保存原始結果。本輪所有本機推理程序已終止。

## 2026-09-14 完整教材與跨案例教學最新檢查點
Scope: project-specific。Evidence: verified teaching examples / observed student generation。
本輪校準opening判準：兩獨立視角已撤回general-sampling與forced-final的opening硬失敗，不再要求唯一核心句；真正把單項判準錯套到其他措施仍算錯。完整候選其餘失敗仍在。
新增一份編輯者完整原稿示範，獨立QA通過；材料與配色兩個已用開發案例在接受具體教師回饋後完整修正通過，正確部分保留，分別作保留有效順序與依目的調序教材。Owner approved均false，不能記成自主首輪或未見通過。
complete-curriculum-1固定三份教材与system/wrapper；原稿回歸排除自身範例，只用另兩份。83.5秒完成，來源與格式核對過，但漏整組來源11–15必要權限判準、作用依賴不足、額度死循環用語仍在；未達完整回歸。結尾已無錯誤可撤回保證。下一步是來源實質覆蓋核對及回源補缺，不能只補編號。
材料首次模型輸出完成後保存摘要程式id錯誤，從原始輸出復原，未重跑；失敗和續跑腳本均留存，未知總時長不虛填。
全部本輪推理程序已完成。原稿未動、候選0、currentId=sourceVersion，正式服務未替換。新證據 E:/稿件工作檯/evidence/curriculum-teaching-assessment-1.md 。完整3份新跨題、保留/調整、同源目的對照與原稿回歸仍需通過，目標維持active。

## 2026-09-14 新題完整語意結果
Scope: project-specific。Evidence: local inference + independent review。
固定complete-curriculum-1新題首次4案，1 PASS/3 FAIL：桌遊新手通過；照片漏確認角色/條件；排練實際調序正確但changes漏紀錄；桌遊爭議仍沿新手主線。均72.526–75.003秒、機械格式過。完整判準未達，不採用到正式工作檯。開始fresh-purpose-feedback-1，該案例轉為已用開發題，後續不能冒充未見通過。最新評估 E:/稿件工作檯/evidence/fresh-curriculum-assessment-1.md。原稿SHA及候選0已重新核對，全文未生成。

## 2026-09-14 成對教材v2與回歸最新狀態
Scope: project-specific。Evidence: verified teaching QA / observed regression failures。
四份完整內部教材QA全過，含同源目的配對；其中三份經教師回饋，一份首輪，排練另有明記的編輯者欄位名映射。v2固定方法hash ffd71bb2594f7d744f9eaa48e9abf891898bf7773b631ce377b8343582719a8b。此教學材料通過不等於模型遷移通過。
原稿v2非推理99.765秒仍FAIL（未證實正式運行、錯誤可收回、changes來源錯誤）；自然推理104.419秒亦FAIL，思考段僅空白，沒有實質推理。實驗420秒上限不改正式180秒設定。來源SHA、候選0及currentIsSource已核對。
通用local-architecture-audit-1 正在測原稿錯稿與好稿控制，結果尚未確定；fresh-suite-2三來源四目的已材料QA過、未送本機，等最終方法固定後使用。最新完整評估 E:/稿件工作檯/evidence/paired-curriculum-assessment-2.md。目標仍active，未見套件與原稿完整回歸仍需過，未生成全文或接入新方法。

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
原始輸出、獨立QA、hash、原稿檢查在evidence-anchored-fidelity-2與frame-before-fidelity-1。完整評估：E:/稿件工作檯/evidence/full-development-architecture-assessment-1.md。所有本輪本機程序均已結束。原稿SHA仍89101ac53f708dba579377782b44a81c1639e370d1925d584b87f62c092b8b85，candidateCount0/currentIsSource=true。
下一個待驗假說（hypothesis，非已通過能力）：先讓模型精確定位被來源否定的候選片段，再做最小替換，正確句須零變動，避免整段重寫保留錯句。仍須完整自主架構流程、未教過跨題與同源目的配對驗收；fresh-suite-2未送本機，目標active。教師教正後完整開發架構PASS維持，不能冒充自主學會。

## 2026-09-14 教會路線重整（規劃）
Scope: project-specific。Evidence: plan grounded in verified failures; future outcomes pending。
使用者要求「規劃如何教會」。規劃存 E:/稿件工作檯/evidence/teaching-plan-20260914.md：六階段為能力診斷、必要修改/正確保留、完整架構、自主新稿盲測、確認架構後全文、正式工作檯整合。單一缺口限制有實質差異的教學介入數，既有失敗计入，不無限堆提示；若再無改善先評估本機能力/小規模微調可行性，不保證當前模型必能學會。
固定流程才用fresh-suite-2，教師修正不算自主成功，架構過不代替全文過；日常本機與教學Codex額度分開。此輪只有規劃和紀錄，未啟動推理/下載/訓練/正式替換；先按新規劃安排診斷，不延續無界限試跑。

## 2026-09-14 CP後第一階段診斷完成
Scope: project-specific。Evidence: verified local inference + independent review。
12題合成正反診斷完成，571.140秒；11/12綜合語意通過，錯例辨認6/6、好例保留5/6，機械檢查12/12。q08把忠實濃縮誤判缺漏；q11核心定位通過，但後續修稿不能只替換該片段而漏查整句。詳見E:/稿件工作檯/repo/PHASE1_DIAGNOSTIC.md及private-data/training-v1/phase1-diagnostic-1/semantic-review.json。
下一步聚焦忠實濃縮保留與最小修改後整句一致性，不把本次短題通過當成修正文/完整架構/全文學會。fresh-suite-2未送模。原稿SHA仍89101ac53f708dba579377782b44a81c1639e370d1925d584b87f62c092b8b85，候選0/currentIsSource=true；本輪推理全結束。
既有CP工程bea15a8與Vault4315f02已推並遠端核對；Vault因原工作目錄其他專案7件衝突使用codex/manuscript-teaching-cp-20260914隔離分支。此次另保存診斷腳本的逐字副本與結果摘要，原始私有資料保留本機，正式工作檯方法不變。
