## 2026-12-19｜教學分層與後續評閱

五筆既有教法及一次後續修正整理成六條編者歸納，個案與適用界線另存。歷史十九筆與現行二十四題分開追溯；舊八個指定版本的有限核准不延伸到現行同號題。現行兩題正文狀態不變，其餘二十二題仍待裁決。
本輪固定取三個來源，未加入另列的精簡指導。不可將篇幅縮短歸功於未提供的指導。自然排名仍漏選關鍵教法，單次對照不足以證明泛化。三階段原答僅供研究。詳見 [檢驗方法](TDD.md)。

## 2026-12-19｜同題提示的效果與限制

兩個模型各測有無檢索一次。Qwen 4 加入教學後較能依指定順序表達，但仍有額外推斷與篇幅問題。較小模型加入教學後出現計算錯誤。一次同題測試不足以證明習得作者風格。四篇未經使用者認證，沒有轉入教學正例。舊教材裁決、五筆有效檢索資料與模型權重不變。詳見 [實驗條件](TDD.md)。

## 2026-12-18｜最新接續

教學原始資料、裁決及實驗證據分層保存在本機。兩次基準比較與一次檢索生成均沒有訓練。舊教材核准範圍維持，助理示範及已撤回內容不作訓練正例。五筆可用裁決經中文向量檢索後，小樣本首位命中 3/5、前二命中 5/5。已完成還原及新環境提示核對。生成品質只部分達標，Qwen 4 僅分詞通過。

查看[工具、測試與後續計畫](LESSON_STORE.md)。先按版本核對資料與適用性，後續優先測無關題及未見題。下方保留歷史驗收及當時的公開範圍。

## 2026-12-12 GitHub教材與專案文件公開同步

Owner已授權將完整教學教材、教法與最新專案文件同步至公開repository [louis8791/local-ai-writing-workbench](https://github.com/louis8791/local-ai-writing-workbench)。[教材總入口](teaching/README.md)保存24份完整草案、T7/T8獨立Owner正文、較早教學回答/修正及歷史教材。T7正文核准、T8正文Owner親寫，其餘22題仍待裁決；本批24份0生成/0訓練，歷史失敗不改判。

公開範圍為教材與文件，禁止整包提交private-data；私人正式稿件、工作檯資料庫/備份、憑證、私人任務連結、模型與權重、runtime及快取不納入。既有本機程式WIP未隨本次提交，文件的本機工程狀態不等於GitHub程式或長稿品質已驗收。本次不修改全域入口檔，故不涉及全域鏡像更新。

# 教學接續入口
## 2026-09-29 Phase 2 改善準備包（已交付，未試跑）

Scope: project-specific；Evidence: verified static diff＋direct semantic self-review；修法效果未驗。
移除舊格式的實送提示保留為**「格式改善候選，內容未通過」**比較基線，正式教材與原始紀錄不變，不升格教法。唯一新候選只把同一句編輯要求拆成「適用來源、刪除對象、保留概念、裁決理由」，system／來源／用途／其他提示與模型設定不變；不提供段序或完成稿。
[候選輸入](../private-data/contract-only-20260929/candidate-structured-requirement.json)；[差異、逐項語意核對與驗證條件](../private-data/contract-only-20260929/改善準備包-差異與驗證條件.md)；[完整性紀錄](../private-data/contract-only-20260929/改善準備包-完整性.json)。
本包0模型呼叫、無子Agent、未啟動H0／Phase3或新批次，交付後停止。未來若測，必須同一完整答案同時通過刪除正確、必要資訊完整及取捨符合正文，並維持既有格式／用途／來源保真；不能只因欄位填對就通過。Phase 2能力未通過，這份準備包不授權自動試跑。


## 2026-09-29 單一輸出規格候選一次驗證（已收尾）

Scope: project-specific；Evidence: verified one-block diff＋actual local generation＋direct review。
Owner授權原樣測candidate-contract-only，僅移除225字元舊交付規格，user／來源／用途／要求／H1提示／模型設定不變。1次110.056秒完整結束，格式基本改善（不再舊分欄，有來源段號與取捨），內容仍FAIL：掛號信比較未刪、預約另發遺漏、取捨聲稱相反，另有「確保資訊準確」無據保證。此修正不足以解核心問題，不再以同一理由重跑；不接Phase、不改正式教材或舊結果。
紀錄：[單一格式候選檢核](../private-data/contract-only-20260929/簡短檢核.md)。


## 2026-09-29 有限批次最新結果（本批已收尾）

Scope: project-specific；Evidence: frozen criteria/material review＋actual local generation。
依Owner最多3次指令，統一判準後執行H1方向提示1次132.159秒，完整生成但指定掛號信比較仍在、預約另發遺漏、取捨聲稱與內容不符，FAIL即停止。H0及Phase3未執行，無補教重試。本案例撤除協助未過，不外推新來源或全Phase3。
正式architecture-lesson v2無本題答案；Phase1本題教師示範只在審查端。凍結精簡契約不強制7＋6首段或獨立導向；判準差異另記，不覆寫歷史或視為進步。9/27edit2保持補教後內容合格，缺明示取捨理由及工具保留身分不能作本批完整自主交付證據。
完整紀錄：[有限批次結果](../private-data/phase23-bounded-20260929/批次結果.md)。本批正式教材／資料未改，未開下一批。
## 前次整理狀態（2026-09-29，保留原文）

本節是目前接續入口；下方保留各次歷史方案與結果，不以舊階段編號或當時的「下一步」直接啟動新工作。教學實驗規則見 [AGENTS.md](AGENTS.md)。

- **目前五個 Phase：** 1 教材與判準；2 整篇帶做及撤除協助；3 自主架構；4 新來源驗證；5 真稿與實際使用。下方舊六階段的第二／第三階段不等於本方案的 Phase 2／3。
- **Phase 1：** 新教學包已整理並自核，新增教師安排尚未完成獨立審查；先前 11 張教法卡的審查不自動涵蓋新安排。
- **Phase 2：** 高協助下有局部修正及整合進展，能力驗收未通過；H1 方向提示、H0 讀者問題尚未正式執行。工具原字保留不算模型自主保留。
- **Phase 3：** 一次自主生成未通過。後續三步檢查為「確認題目 → 逐段檢查 → 整篇關係檢查」；題目已確認並固定，第 1 段經補教修正、其他段落由工具原字保留後，整份架構檢查通過。這是補教後稿件通過，不是自主能力通過，也不等於完成 Phase 2 的三個協助等級。
- **Phase 4／5：** 本五階段方案尚未進入；不得把提前測試或補教後稿件合格寫成前階段能力通過。
- **本次變更：** 僅整理入口與寫入教學實驗規則，沒有新增模型呼叫、改判舊結果或啟動新試驗。判準曾調整之處仍須一致核對；不得直接把評分差異歸為模型進步。

接續只按問題讀必要證據：Phase 2 見 `../private-data/phase2-v2-contract-20260926/補教批次結果.md` 與 `../private-data/phase2-local-edit-20260927/結果與檢核.md`；Phase 3 見 `../private-data/phase3-single-20260927/三步順序檢核.md`、`../private-data/phase3-single-20260927/edit2/簡短檢核.md`。不因讀到歷史待辦而重新開批次。

## 歷史方案與執行紀錄（保留原文，非目前接續指令）

以下從 2026-09-16 舊六階段方案開始，後續日期記錄包含改採五個 Phase 後的實驗。各項判斷保留其當時條件；不同方案的階段編號、稿件合格與能力合格不得混用。

歷史入口更新：2026-09-16。只以實際Run與審查結果判斷能力；日常模型與候選方法分開。

- 規劃：TEACHING_PLAN.md + TEACHING_PLAN_V2.md。六階段不增加。
- 正式教材：architecture-lesson.md v2；本輪未替換正式模型或教材。
- 第二階段：12開發題獨立通過，4個新短題f01-f04獨立通過，已結束。證據：private-data/training-v1/reason-audit-1、reason-audit-2、reason-audit-fresh-1 的 semantic-review.json。不可當完整架構證據。
- 第三階段候選教材：evidence/architecture-learning-lesson-v3.md + evidence/phase3-architecture-teaching-1.md，後者材料獨立QA通過。採用既有開發來源示範，archive-room/rain-sensors不再作未見題。
- 本輪：private-data/training-v1/phase3-architecture-1。原稿自主完整架構生成1次，92.497秒；八段、來源編號及13漢字格式檢查通過，語意審查另存。只有一次生成，不選好答案、不教師補正。
- 完整新稿fresh-suite-2未啟用。原稿只在模型輸入視圖排除使用者指定25；原稿唯讀。未產生全文候選。
- 持續學習原則：教材QA與輸出QA分開，錯誤和有效保留同時累積；新教材先候選、不自行升版。來源忠實失敗時先做能力路線判斷，不加提示重跑。

路徑以上均相對唯一專案根目錄 E:/稿件工作檯，repo內文件除外。本入口是接續索引，不取代來源、原始輸出及review。

## 2026-09-16 Phase3單次回歸結果：未通過
Scope: project-specific。Evidence: actual local run + independent semantic QA。
92.497秒產出八段完整架構，opening涵蓋範圍、changes空陣列、來源25排除及gist格式通過；完整語意FAIL。缺口：9–10共同實作任務橋接遺漏；32反覆查找誤稱死循環；opening及收尾把43–45事前掌握不可逆動作寫成出錯時控制後果的保證。原始輸出未補正，review/hash保存phase3-architecture-1。
本輪唯一模型呼叫已用完，停止新增提示/重跑；此完整示範尚未把短題能力轉移到整篇，不採用正式版本。下一步先判斷既有局部修改流程是否能在不提供教師錯句定位的條件下修正完整候選，及如何保留全篇任務關係；僅待評估，不已授權無限延長、不是已通過方法。fresh-suite-2仍未啟用。接續入口repo/TEACHING_CURRENT.md。

## 2026-09-16 完整候選檢核：短段落流程直接遷移失敗
Scope: project-specific。Evidence: actual local inference + independent review。
既有教材＋完整来源＋完整候選，無教師錯句定位；最多2呼叫，實跑1次86.614秒即停止。模型keep/edits=[]，12證據違反1–3限制，其中15/33非連續原文；更重要的是三個既有語意/架構缺口全部漏檢，獨立QA FAIL。不是只放寬格式就能過，reason audit未跑也無權修正正文。
報告 evidence/full-candidate-check-1-assessment.md；raw/review/hash在private-data/training-v1/full-candidate-check-1。Phase3仍未通過；下一步候選路線為完整來源的主要教學工作與跨段關係檢核，再評估全量逐段忠實性核對，均待限定成本及驗證，不自動擴跑。fresh-suite-2未用，正式版本/原稿/權重未改。

## 2026-09-16 整篇理解關係檢核設計
新設計見 ARCHITECTURE_COVERAGE_PLAN.md：來源主要理解工作→候選承擔→必要關係；最多7次診斷，分段停止，不含後續修復。這輪只設計，具體候選凍結及材料QA待辦，尚未送模；原Phase3失敗維持。


## 2026-09-16 理解工作診斷D1：語意正例通過，契約未過
Scope: project-specific。Evidence: actual local run + independent review。
coverage-1材料QA PASS後執行D1，109.282秒；模型辨識五項主要理解工作、來源引用、合理濃縮與關係均獨立確認正確。locations全用零基，違反一基契約；necessity只寫必要，未符合規劃的具體後果要求。後者主要是教材落地不足：system未明確要求且guidance未示範，不能全歸模型不懂。
依原規則停止，7呼叫預算只用1，D2–D4/T1/T2/O1未跑，不接修復。已知正例能力不等於真缺漏檢出。報告evidence/coverage-1-assessment.md，raw/review/hash在private-data/training-v1/coverage-1/D1。後續須先補齊教材契約與欄位級示範，再另立有限輪次；不事後換算舊輸出稱通過。原稿SHA與currentIsSource維持，正式模型不變。

## 2026-09-16 coverage-2補教結果
Scope: project-specific。Evidence: actual local runs + independent QA。
補齊necessity具體後果與一基位置示範，來源/expected未改、教材QA PASS。D1 127.989秒全部PASS；D2 132.295秒找到時間與獨立條件真缺漏，但把正確堵塞辨義句標distorted、並將t1→t3有效關係誤判invalid，會錯送好內容去修復，獨立FAIL。按規則停止，兩次共260.284秒；D3/D4/T1/T2/O1未跑，未接修復。
此輪證明補教改善必要性與位置，並可找到開發負例的主要缺漏；仍未把缺漏責任限定在真正缺失的概念，不能把總decision正確當可用診斷。報告evidence/coverage-2-assessment.md；原始輸出/review/hash位於private-data/training-v1/coverage-2。剩餘驗收及正式工作檯不變，沒有新增自動重試。

## 2026-09-16 改正教學主線
Owner授權TEACHING_STRATEGY_REVISION.md：暫停coverage擴充與接修復，完整產出盤點固定4案，品質失敗照錄但不中斷診斷；部署標準不降低。production-inventory-1材料待QA。本輪不改正式模型、不用fresh-suite-2。


## 2026-09-16 策略修正後完整產出盤點完成
Scope: project-specific。Evidence: four actual local outputs + independent semantic QA。
依Owner要求暫停診斷器擴充，轉回固定教法的完整架構產出；四案全跑完無重試，共326.182秒。報修住戶完整PASS；報修承辦內容保真但仍沿住戶順序，目的配對FAIL；原稿共同任務漏失且限制/結果保證失真，FAIL；雨量結構與changes正確但opening將狀態可用寫成一致，FAIL。全部格式過，不以格式掩蓋語意。
路線決定：保存完整保序產出成功例及固定基線，暫停再疊相似提示/coverage檢查器；下一研究步驟轉有界本機能力或生成分工評估，需同一凍結案例及成本，不自動追加試跑。四案均已見開發來源(雨量含同源示範)，fresh-suite-2未用；原稿/正式版本未改，未生成全文。
策略repo/TEACHING_STRATEGY_REVISION.md；報告evidence/production-inventory-1-assessment.md；raw/review/hash private-data/training-v1/production-inventory-1。

## Owner裁決：不採用本輪原稿架構
structured-production-1/original的展示架構已被Owner明確否決（這不是我核可的架構，忽略）。不得用於全文或Owner核准教材；內部語意PASS不等於核可。其餘方法驗證繼續。


## 2026-09-16 兩步產出有限驗證完成，未通過
Scope: project-specific。Evidence: actual runs + independent QA + Owner decision。
8次本機呼叫、無重試，共 677.958 秒。住戶PASS；承辦複合起點及調序記錄FAIL；雨量內容已正確但漏記真調序；原稿final語意PASS但型別FAIL，且Owner已明確否決，不作全文依據或核准教材。完整合格仍1/4。方法同時加入分工與語意護欄，不作純分工因果證據。
本輪收口，不追加重跑或換模型；Phase3未完成，fresh-suite-2未用，正式模型/原稿不變。詳細報告 evidence/structured-production-1-assessment.md；逐案raw/review及Owner裁決 private-data/training-v1/structured-production-1。

## 2026-09-25 三角色教學第一輪：未通過
Scope: project-specific。Evidence: 6次真本機CPU推論及教師來源檢核，非獨立盲審/Owner驗收。沿用報修同源雙目的開發題，候選教材 evidence/team-teaching-lesson-20260925.md；兩份模型架構未過，餘4次明示使用教師示範架構隔離下游能力，不能算端到端成功。改寫仍漏執行刪除及承辦調序，Gemma漏硬要求且提出傷害來源否定的建議。合計415.655秒，無重抽，到6次停止。逐項報告 evidence/team-teaching-20260925-assessment.md；原始資料 private-data/training-v1/team-teaching-20260925。三職責品質均未過，正式教材/真稿/權重不變，fresh-suite-2未用。下一候選僅為「要求與來源分離、指令置後」的有限對照假說，尚未執行，不擴檢查器或自動重跑。

## 2026-09-25 整篇架構單項補教對照：未通過
Scope: project-specific。Evidence: 6次真本機CPU推論＋材料獨立QA＋另一位審者匿名語意審查。
Qwen3.5 4B，固定3案（2個既見題材）各補教前後一次，只追加來源讀者/本次用途分流教法；seed42/temp0.2/來源/格式均凍結。536.988秒，無重抽或教師補正；兩組各0/3自主完整通過，同源目的配對均FAIL。承辦實際段序未轉，補教後住戶錯把照片當修復證據且刪回報流程，雨量缺測回到首段並錯引來源。只有補教後雨量通過自動結構/13字檢查，不抵銷語意失敗。
教材不升版，第二步仍未教會，不再以同類提示追加重抽；模型/正式教材/workbench及ai-jobs資料未變，未使用保留集。完整報告 private-data/training-v1/architecture-purpose-ab-20260925/補教前後比較報告.md，模型自主架構與來源對照、匿名審查及hash同目錄；簡要入口 evidence/architecture-purpose-ab-20260925-assessment.md。先前「要求與來源分離、指令置後」假說本輪未測，不得當成本次已驗方法。

## 2026-09-25 Phase 1 教材準備：用途、理解起點與段序
Scope: project-specific。Evidence: verified source comparison + material self-review；教法效果 hypothesis／未實跑。
依Owner本輪Phase 1指令，沿用11卡，以A09為唯一主缺口，完成 private-data/phase1-purpose-teaching-20260925/Phase1教學包.md；兩用途完整來源逐物件與既有來源一致，10份歷史快照SHA一致，manifest凍結教材及判準。核對舊單步、兩步、教師整份架構、單項補教，改以起點對比選擇→教師局部回饋→後續理解關係帶做；差異可確認，有效性未驗。教师参考為合成T，非Owner核准；本輪0模型呼叫，未進全文或正式教材升版。完成範圍是Phase 1材料準備與整理者自核，沒有新增獨立審查或能力通過；後續按包內L1–L7評判並另凍結執行成本。
## 2026-09-25 Phase 2整篇帶做：高協助未過，撤除未執行
Scope: project-specific。Evidence: 2 actual local CLI calls + teacher review；非獨立盲審。
依Owner要求，每次都輸出整篇架構，取代Phase 1局部作答；沿用完整七段已見報修稿，purpose内起點答案移至H2教師提示並明記。Qwen3.5 4B CPU固定最多6次／每次180秒，實際2次358.456秒：H2初答完整但用途順序及指定刪除FAIL；只糾正用途段序後，H2+F修訂180秒逾時未完。可見起點已移前、必要細節保留，但指定比較仍在且新增住戶誤解的無據因果；不算完整帶做有效。依事前停止條件未跑H1/H0，不重抽／換模型；正式workbench、ai-jobs、教材前後SHA一致，無殘留模型程序。交付 private-data/phase2-guided-whole-20260925/Phase2結果.md、帶做完整紀錄.md、逐次檢核.md、protocol/manifest/integrity。Phase 2未通過；後續若續教，先限定要求與素材混淆及完整輸出篇幅的處理，不自行重開本輪。
## 2026-09-25 Owner修正Phase 2接續方式（目前有效接續規格）
Scope: project-specific。Evidence: verified Owner decision；next run pending。
接續規格改見private-data/phase2-guided-whole-20260925/接續協定v2.md：先只改精簡輸出契約，來源／輸入排列／H2起點／模型參數維持，1次確認完整交付；不混算補教效果。其後在同一契約下保持H2，最多4次修訂，每次只教一項、每次交整篇、每次檢查其他部分退步；批次最多5呼叫／15分鐘，尚未執行。一次一項不等於整個階段只許一次修訂。編輯對象做錯為已觀察，要求／素材混淆等原因仍未分辨；無據住戶誤解因果繼續列未解。舊起點移動只證明依來源7/6具體指示修訂。整篇核心條件全過才有資格另測H1/H0。此條取代前一接續建議，保留舊輪凍結及失敗證據。
## 2026-09-26 Phase 2 v2單次精簡契約：正常結束，交付與內容未過
Scope: project-specific。Evidence: one actual local CLI call + teacher review，非獨立盲審。
依Owner只執行v2 A段一次；僅替換指定system交付句，完整來源與H2 request逐位元不變。Qwen3.5 4B CPU 160.872秒正常結束，六段751字元；但缺有內容的全篇導向及真取捨說明，精簡契約仍未完整交付。內容另FAIL：第一段只有原單號回報與泛稱核對，處理紀錄／當次測試仍在最後；漏預約另發，掛號信比較仍在且新增信件已寄未收命題。必要限制多數保留；舊「住戶誤解所以核對」因果及「聲稱刪掉要求評價句」未重現，不套用舊錯指控。按v2停止，未接B段、修訂或H1/H0，未追加規劃。正式資料／教材hash一致。報告private-data/phase2-v2-contract-20260926/單次結果與內容檢核.md；原答案／prompt／runtime／契約diff／integrity同目錄。Phase 2仍未過。
## 2026-09-26 Phase2 v2高協助逐項補教：3次，尚未過
Scope: project-specific。Evidence: actual local CLI＋teacher review，非獨立盲審。
依Owner接續授權，在同契約/H2下最多4次修訂，實際3次519.057秒。B1刪比較正確；B2起點接來源7/6成功，但比較復發；B3可見片段再刪比較且保住起點，卻新增來源2內容只標3的錨點問題，180秒中斷未完成。預約另發、導向及取捨仍未完整成立；依runtime停止條件未跑B4，不用中斷稿接續。H2未過，因此H1/H0/Phase3均未跑；不新增提示規則或改模型。正式資料與教材hash一致。原答案／每次回饋／退步表／完整性見private-data/phase2-v2-contract-20260926/補教批次結果.md及同目錄紀錄；Phase2仍未通過。

## 2026-09-27 補記9月26日保留決定新介入結果
Scope: project-specific；Evidence: actual local run＋teacher review。固定B1底稿/B2回饋/v2契約，只追加模型自列保留決定及位置核對；單次180.417秒逾時，未先交保留清單，起點及刪比較局部保住，但不重填限制從首段消失，預約仍缺。Phase2未過，H1/H0/Phase3未跑，不原樣追加重試。原輸出與結果在private-data/phase2-retention-20260926/結果.md；正式資料教材hash回驗一致。前次紀錄命令失敗，本次補記。

## 2026-09-27 換方法：局部替換後模型整篇輸出
Scope: project-specific。Evidence: 5 actual local calls＋teacher review。
依Owner要求換方法，局部候選由模型生成、工具只替換指定位置，再由模型自行交整篇。2次局部修改採入（刪比較／補預約），導向及取捨候選各有無據概括／假合併而拒絕；最後完整生成98.255秒，保住刪比較／預約／核對起點／不重填，真取捨也成立，未再比較復發。仍缺篇首導向、局部承接不精確及效果概括，整篇FAIL。共5次221.055秒，工具保留不算自主。原始輸出／拒絕證據／prefix-suffix比對／integrity在private-data/phase2-local-edit-20260927/結果與檢核.md。未進H1/H0/Phase3，正式資料教材hash一致，不以工具拼稿計成功。

## 2026-09-27 固定2呼叫關係修正：第一次不成立即停止
Scope: project-specific；Evidence: actual local call＋direct source review。依Owner縮限，從phase2-local-edit最後稿只修段落關係，不補導向、不重做已通過修改。1次51.928秒提出4筆替換，第一筆old僅存在來源不在草稿，受理重複／承接未修，其他刪除也未重建關係，整組不採入；未第二次完整生成、不撤除協助。舊範圍導向26.9秒另列未採用，合計無第三次。原稿正式資料教材hash一致。交付private-data/phase2-relations-20260927/簡短檢核.md及edit1原輸出。本次執行判斷完成，仍不適合開始減少協助。


## 2026-09-27 Phase3單案例自主probe：本案例未通過
Scope: project-specific；Evidence: 1 actual local generation＋executor source review。依Owner明確指示，以完整七段報修來源／承辦用途／原要求，新CLI不給教師起點、段序、舊答案或錯誤提示。77.819秒正常結束；保留必要限制，但掛號信比較明示保留、將要求評價誤當刪除對象、法律效力無據，實際主要沿住戶進度，取捨不符要求。不以固定導向缺失判錯。僅1呼叫不重試，正式教材資料hash一致，Phase2FAIL不變。紀錄private-data/phase3-single-20260927/簡短檢核.md；本案例未過不外推整Phase3。

## 2026-09-27 Phase3改依三步順序檢核
Scope: project-specific；Evidence: verified input comparison＋direct paragraph review。第1步題目通過並固定，僅具體題目缺陷可重開。沿用相同題目既有77.819秒完整原答案，不新增生成；第2步逐段四項檢核未過（第1段指定刪比較卻保留、法律效力無據），有效部分保留，第3步未執行。前次整體評論保留為歷史，不計本次第3步已執行。詳private-data/phase3-single-20260927/三步順序檢核.md及三步檢核凍結.json。Phase2未過紀錄不變。

## 2026-09-27 第1段一次補教未成立
Scope: project-specific；Evidence: actual local call＋direct review。1次38.911秒，模型第1段與原文完全相同（僅正規化換行及頭尾空白比較），掛號信比較、無據法律效力及錯誤刪除說明皆未修。不套用，其他段落原樣；停第2步，第3步未執行，不改題或重試。原Phase3自主未過與Phase2未過紀錄不變。證據private-data/phase3-single-20260927/edit1/簡短檢核.md。

## 2026-09-27 再次授權第1段一次補教：局部及整篇檢查通過
Scope: project-specific；Evidence: 1 actual local call＋direct review。edit2本次1次21.701秒，刪比較／法律效力／錯誤取捨並保留受理預約限制。僅替換第1段，第2–5段逐字保留，完成第3步整篇關係檢查。此為補教後工具組合稿通過，不是自主能力通過；原Phase3自主FAIL、edit1FAIL及Phase2FAIL不變。詳private-data/phase3-single-20260927/edit2/簡短檢核.md。

## 2026-10-13 接續補充：A 已核准，單例 Unsloth 訓練完成但能力未採納
Owner 只核准 A 完整教材，B/C 仍待確認。唯一新試訓以同專案既有 BF16 Qwen3.5-4B、A 已見來源1正例、assistant-only loss、rank8/alpha16/lr1e-4，Unsloth 2026.10.4＋TRL 1.15.0 完成3步，adapter保存與檔案讀回。原基準輸出中文cache錯誤FAIL保留；總2次生成只產出1份訓練後完整六段，不能判定前後進步。
主控語意自核不採納自主架構：缺資料被稱缺件、舊紀錄完整的範圍不清；不是獨立審查或Owner採用。0新來源／0正式部署，既有五Phase不升格、不自動補教重抽。接續先讀 ../private-data/unsloth-A-20261013/SUMMARY.json、semantic-review.json、RESULT.html；Owner精確教材核准與剩餘預算見同目錄owner-approval/protocol/runtime-continuation。第一版import與兩個load/base失敗不覆寫。

## 2026-10-13 A 有效底模補驗與前後比較
Scope: project-specific；Evidence: 真底模單次完整生成與13檔hash verified；完整来源主控語意比較 observed，非獨立/Owner採用。
Owner要求先補有效baseline再比較。固定原A来源/用途/要求/system/908 prompt tokens/BF16/相同套件與greedy上限，底模無adapter；僅新增1次生成43.27秒，完整5段JSON，未加訓或重抽舊訓練後6段。新基準有效但來源2/版本核對本身缺漏，不能把基準有效當內容PASS。
比較結論：有局部進步，整體架構尚未通過。訓練後補回同名不同版本、缺欄/已查處/管理員交接更具體；缺資料被稱缺件有歧義、舊紀錄完整性的適用對象仍不清，公開空白說法較抽象但無新造允許/禁止結論。兩份皆未採纳自主全篇；五段/六段本身不判錯，格式/sourceIds與實際語意分評。A為已訓練已見source1，不能外推新稿或穩定遷移，不升Phase/部署。
前次baseline FAIL、A核准及3步原結果均保留；本次初檢CRLF bytes/logical text SHA混用反例保留後修檢查，未重生成舊答案。對照完整來源、兩份全文與逐項判斷見 ../private-data/unsloth-A-20261013/baseline-comparison-20261013/COMPARISON.html、comparison.json與result.json；新helpers為evidence/baseline-A-comparison-20261013.py及report-A-baseline-comparison-20261013.py。13個原prompt/target/adapter/正式資料與教材檔hash不變，本輪收口。


## 2026-10-14 A 對象/範圍加權有限驗證：不採用，已收口

Scope: project-specific；Evidence: 實際3步/3次完整生成與14保護檔hash verified，逐段語意自核 observed；非獨立/Owner採用。
Owner同意下一輪小型驗證。仍只用Owner核准A原完整Target，原BF16底模重新r8/alpha16/seed42/lr1e-4同3步，唯一主要教材介入為第7來源對應44個assistant token loss權重4，其餘236權重1，prompt/source/Target未改、無新正例。先前其他資料的加權失敗仍保留；這是局部假說，不當通用方法已成立。
本輪完成新編7段水位來源的底模1次46.45秒、上一輪A已保存adapter在新程序1次74.65秒；新加權adapter3步33.47秒並保存讀回，A1次42.52秒。訓練速度有暖快取/自訂交叉熵運算路徑差異，不與前輪比速度或宣稱嚴格單因素因果證據；loss下降不是品質通過。生成均完整JSON/模型EOS、未達token/time上限。
本輪A用詞由缺件改缺資料、同名版本保留，但舊紀錄完整性對象仍未明確；已借出告知等待/不可承諾當天拿到遺漏，且把空白時查交接簿擴成一般交付條件，逐段gate FAIL。整篇順序後續gate未跑；依生成前固定停止條件，候選的新來源call NOT_RUN，最多4次實用3次、不重抽或續訓。
新水位來源未進訓練，僅近似任務短遷移probe：上一輪A比底模明確指出歷史測量資料完整性限制，但兩者opening皆新增來源未建立的第三個必要發布條件，皆未完整過。不能寫跨稿教會；新加權候選遷移unknown。
本輪不採用加權候選，停止同類A單例加權/加epochs；後續若評估其他路線，先有多來源且相反適用範圍的完整候選教材並交Owner核准，再另凍結有限實驗。該後續尚未執行，B/C未採納、保留測試集未讀、正式服務/模型/教材未替換，原五Phase不升格。
完整Source/原始答案/逐項判準與執行證據：E:/稿件工作檯/private-data/unsloth-A-20261013/scope-weight-20261013/RESULT.html、SUMMARY.json、A-gate.json、new-source-review.json、semantic-review.json、protocol.json。準備始於10/13、實跑10/14，路徑沿用凍結名。旧結果與adapter/正式檔14項SHA不變。


## 2026-10-14 多來源相反範圍教材與底模準備：待六份完整Target核准

Scope: project-specific；Evidence: 原A裁決/7完整Source-Target/assistant-only編碼1345tokens不截斷/13保護hash及真入口拒絕未核准資料 verified；教材語意為執行者自核 observed，非獨立或Owner核准新Target。
Owner同意多來源相反適用範圍方法並開工。新增三對六份合成完整候選：D1頁數核對不保證影像清晰、D2文字可讀不保證清單外舊文件齊全；E1空白才查原始單、E2來源明訂每次都查；F1上午不能推全年、F2完整本年度可比但不保證下一年度。每份7段Source、完整opening/sections/changes，含F組合理調序及取捨；A原核准Target逐字沿用，B/C未沿用，新Target待Owner精確核准。
prepare/run/audit/recover/readback/close helpers與審閱包位於E:/稿件工作檯/private-data/multiscope-20261014。candidate-encoded僅準備，原始來源完整；訓練入口已實測缺owner-approval.json即於模型匯入前拒絕，未建立假裁決。後續同原BF16底模fresh r8/alpha16/seed42/lr1e-4、7例3epochs最多21步/1200秒、assistant均勻loss，不再局部加權；不同資料及更多steps，不作純資料多樣性的因果證據。
H1/H2本輪新編Source只作推論、未進訓練/teacher Target；H1原exec程序中斷、session失效/OS查不到進程、無輸出，原因unknown。保留原STARTED結果與log另記interruption，不冒稱模型內容失敗。明記最多一次基礎設施恢復，總生成上限由5改6（原中斷1＋5個計劃完成格），所有Source/Target/判準/採樣未變，不延長內容重抽。
兩份底模均完整生成並保存原全文、EOS/token/time與独立readback；H1有Markdown外層造成原JSONDecodeError FAIL，審查端僅取精確wrapper內完整JSON，格式FAIL不改判，嚴格候選JSON門檻不放寬。readback不生成/修稿/改原紅結果，不把測量解析修復算模型進步。實際3次生成嘗試/2份完整答案，0訓練步、0候選評測、沒有模型採用。候選需A逐段修正/保留/保真同過，再H1、H2各單次，失敗即停止、不自動再加epochs。
完整教材待裁決：E:/稿件工作檯/private-data/multiscope-20261014/REVIEW.html；完整測試Source/底模答案：BASELINES.html；精確材料hash/有限設定：manifest.json、protocol.json、frozen-sha256.json、preflight.json、PREPARATION.json。舊A/加權FAIL/正式資料模型教材未改，13檔SHA不變；保留suite未讀，不升既有Phase/正式服務，沒有commit/push。接續只待Owner確認D1/D2/E1/E2/F1/F2的具體Target；一般訓練執行已授權，不再問開工許可。


## 2026-10-14 F2 最後段作用修正：跨題背景移除，六份仍待核准

Scope: project-specific；Evidence: 收到的內容審查/逐字修改建議、F2 Source對照、唯一Target文字diff/其他六Target及編碼不變/基準與13外部保護檔SHA verified；此review明示非核准。
D1/D2/E1/E2/F1收到維持建議，Target未改。F2最後段作用原帶入F1「只觀測上午」，但F2 Source沒有此背景，已依收到文字完整替換為「同一年度十二個月範圍一致、設備正常且沒有缺測時，可以比較這一年度兩入口的人次；結論限於這一年度，不能保證下一年度仍相同。」gist/sourceIds/其餘作用/opening/changes/全Source/用途/要求不變；原builder同句同步修，避免重建復發。
F2 Target新SHA dfe5bcc395b73cbb78263a297165782fdbf11837f71f8b9bc165cbccb59f32ee。candidate-cases、F2 encoded答案及mask、manifest target hash、frozen hash、REVIEW與素材review/PREPARATION更新，最大1349tokens仍不截斷，F2 prompt tokens原樣。before-F2-role-revision保留全部舊版本與builder；F2-revision-verification/content-review-F2-r2保存before/after與裁決性質。原底模原文/紅狀態/測試/設定皆hash不變，audit真入口仍在缺精確receipt時於模型匯入前拒絕。
0模型呼叫/0訓練步，不把維持建議或F2修改建議寫成Owner核准；A原核准保留，新六份完整Target仍pending。這是教材自身保真修正，不是模型能力進步。修正版E:/稿件工作檯/private-data/multiscope-20261014/REVIEW.html#F2；接續以manifest/F2-r2為精確版本，不用backup旧Target啟動試訓。


## 2026-10-14 七例21步訓練與底模比較：局部進步、A保留FAIL，已收口

Scope: project-specific；Evidence: Owner精確核准六新Target/F2-r2、GPU21步/adapter保存讀回/單次完整A/EOS/hash verified；來源逐段語意比較 observed，非獨立或Owner模型採用。
Owner直接核准D1/D2/E1/E2/F1及F2-r2，A沿用既有精確裁決。owner-approval綁7Target/input雜湊，從原BF16 Qwen3.5-4B fresh r8/alpha16/seed42/lr1e-4、assistant均勻loss、7例3epochs完成21步90.73秒，16,232,448可訓練參數僅LoRA。adapter保存讀回/B非零，SHA e47d8c3b791a17b0712d6ed57e357018ffe3994a94dd22681b1e98a6eeb537bd；peak torch allocated10,000,214,528bytes約9.31GiB非全系統GPU峰值，loss1.2523不作能力判準，速度與前輪不同快取/路徑不比較。
A同908 prompt token/system/source/目的/要求與greedy，1次21.72秒嚴格JSON/六段/336token/模型EOS完整結束。對照有效底模，版本區別補回、舊紀錄可能不完整範圍明確、缺欄/已查處與經手人較具體；可閱/在庫、空白不遺失、交付後登記保留。必要處置退步：底模明示公開空白交管理員，候選僅不自行推斷；底模明示借出告知等待，候選只保留不可當天拿到/不承諾，缺借出條件及告知等待。角色縮寫交管/完整編號/待查記錄動作另列部分，未機械當全部保真FAIL。
A逐段修正/保留gate FAIL，同完整答案判進步及退步，未教師修改/重抽；整篇順序後續gate NOT_RUN。依生成前凍結stop，trained-H1/H2未執行、遷移效果unknown；既有底模H1 wrapper格式FAIL與H2內容FAIL不自動算候選優勢。總4次生成嘗試（原中斷+H1 recovery+H2 base+新A），訓練後1次；剩餘2格不因尚有預算繼續，21步不加epochs、不換模型。
本輪有局部進步但完整A尚未通過，不採用候選/不替換正式模型、不升既有Phase。合成短架構、已參訓A非未知能力；多來源与步數同時變，不做單一因素因果結論或全文/真稿改寫成熟宣稱。後續需要另有實質介入，先處理概念保留但具體條件/角色/下一步丟失；本輪不自動擴跑。
完整原始Source/底模/訓練後答案/逐項判斷：E:/稿件工作檯/private-data/multiscope-20261014/RESULT.html、SUMMARY.json、A-gate.json、semantic-review.json；owner-approval、train-A-result及after-approval logs、adapter為直接證據。原核准檢查JSON欄位插入排序誤比保留說明，修回producer原順序、不改資料/hash；早觸入口缺receipt在模型匯入前擋住，0額外模型call/steps，原log保留，沒有再訓練。13舊adapter/Target/正式檔与凍結Source/編碼/測試/判準SHA不變。


## 2026-10-14 條件/行動/角色完整Target準備：七份新版待核准，未訓練

Scope: project-specific；Evidence: 舊A Target與Source/驗收對照、7新完整Target/35段/49Source/39處置核對列、same prompt編碼與56舊檔hash、真entry未核准阻擋 verified；教材語意執行者自核 observed，效果 hypothesis。
Owner同意改方法，先整理完整正例再核准/有限訓練，禁止原批次追加步數。確認前輪A assistant Target中只教公開/在庫分開，沒有明寫Source3空白交管理員與Source4已借出告知申請人等待，結尾也未明示管理員接手；Source與驗收已有該要求。這是监督缺口，不證明唯一失敗原因，不能把前輪FAIL全部歸因模型；原Target核准/模型FAIL不改判。
新資料在E:/稿件工作檯/private-data/condition-action-role-20261014，沿用A/D1/D2/E1/E2/F1/F2原Source/用途/要求/system/JSON契約/opening/gist/sourceIds/changes，以每段作用完整保留來源明示條件、行動及角色；七Target均變，包含A，旧核准不繼承，待新精確裁決。概念與承接仍保留，不把每段強制操作化；Source没指定角色不補，經手人當登記欄位而非臆造執行者。39列ledger只供審閱，不進prompt/loss；先查與查不到移交、設備先查與遮擋存疑分列，避免造出錯誤觸發條件；A公開標示使用Source正向敘述，不增逆推必要條件。初核對表與措辭小修原快照留存。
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
完整Source/裸底模/前輪A/本輪3答案及逐項判斷：E:/稿件工作檯/private-data/condition-action-role-20261014/RESULT.html、SUMMARY.json、semantic-review.json、A-gate/H1-gate/H2-gate；owner-approval、train-A/trained-H1/H2-result、原stdout/stderr与adapter為直接證據。56前輪Target/Source/資料/結果/舊adapter/正式檔及凍結新版輸入hash不變，前輪FAIL與教材监督缺口診斷保留不改判。新metadata已記完成與未採用，原READY/核准前快照仍為歷史準備證據。


## 2026-10-14 具體核對項目先列後架構：正例完成，新契約底模三題已跑
Scope: project-specific；Evidence: 7完整Target/22原文核對列/assistant-only1625tokens無截斷/6針對性檢查/3完整底模EOS及保護hash verified；新方法有效性 hypothesis，未訓練。
Owner要求直接解決泛稱核對而漏具體項目。前輪CAR正例本已寫身份字段，不能再只補一句或續舊批。唯一主要介入改為模型在同一完整答案先生成sourceId/具體項目/適用條件清單，再生成架構；7原核准opening/sections/changes逐字保留，新增清單成為assistant正例，完整新Target待精確核准。H2不進訓練，通用提示不帶其場次編號/票種答案。清單獨有、正文作用省略兩字段仍失敗，不以清單成功算整稿成功；核對表也不能混入非核對對象或改條件為每次必查。
隔離check-items-20261014已建立同新契約A/H1/H2三個原底模控制，不重抽；完整原文/模型EOS/token/time保存，若Markdown外框則原JSON格式FAIL保留，僅精確拆框內容讀回，測量ready不要求底模格式先通過，候選strict門檻不放寬。舊CAR答案只作歷史回歸對照，不與新提示基準混算權重改善。三題是已見短近遷移，非未知盲測；提示與Target同變，不作純訓練因果宣稱。
0訓練步/3底模呼叫。新train入口實測缺新receipt在匯入模型前拒絕；待七份完整新版內容核准，從原BF16底模fresh r8/alpha16/seed42/lr1e-4最多21步1200秒，剩最多3候選call各180秒，A逐段/整篇過後H1，再H2，失敗停、不加步/重抽/換模型。研究候選未採用，正式工作檯未更換。REVIEW.html完整正例；BASELINES.html全Source/原答案；PREPARATION.json和原result/readback為目前證據。舊FAIL不改判。

2026-10-14 核對項目新契約基準補充（project-specific／observed，非訓練進步）：H2零訓練時已在清單及正文補回完整場次編號與票種，證明本次提示先有局部效果；訓練後不將同一修復重算權重收益。三題皆完整EOS但有Markdown外框原格式FAIL；A清單混入非核對對象，H1漏清單版號並新增意願及錯接分類核對/品質問題，H2清單條件錯配與一非連續原文項目。整套尚未通過。107舊保護檔hash不變，6針對性篩檢通過，0訓練步。只待REVIEW.html七新版完整Target的具體核准，不重問一般開工許可。


## 2026-10-15 Owner修正教法與研究目的：先收集每課三題兩版
Owner同意並要求寫入Obsidian，權威見 C:/Users/user/OneDrive/문서/Obsidian Vault/30_Projects/辯論與AI解說稿分析生成/文字教法與通用文字處理方向-20261015.md。目標擴為依用途/上下文的說明、縮減、摘要、改寫、劇本及對白；不把欄位逐項重述當通用佳作標準，常識可承接，特殊限制仍保真，尚未/未不机械互換。每課三題說清用途/上下文/新增界線，Owner兩版示範與Agent修訂分開。接續教法收集，不自動啟动舊check-items：七新版尚未整批核准，0訓練步/3底模，舊FAIL不改判；未更换正式模型或功能。


## 2026-10-15 Owner文字教法第一輪教材已備：八份待內容裁決
Scope: project-specific；Evidence: 原對話8條Owner訊息逐條SHA/19案例、8原文span/編碼及142舊檔保護、真入口缺receipt阻擋 verified；教法效果未測、輸入整理由Agent pending Owner review。
Owner同意先整理教材再有限驗證。新入口 E:/稿件工作檯/private-data/owner-lessons-20261015/REVIEW.html（白話、不列程式碼）：原答、用途/上下文/新增範圍、教法整理分開。19案例及修正保存，选8份代表同名欄位/場地通知/合作版本核對/會議紀錄帶新人/朋友預算/新人日期/同立場/實際協助急診。7份為原答span，T8依Owner後續先實際協助修正摘取「我已經把資料處理好」開始的對白，原完整回答另存；不是假稱Owner原先就交此独立版本，仍待精確核准。兩版相同不重複加權，新人短版本題不足另作對照、不入正例loss。修題/情境補充與原題分開，Agent用途/語義整理未冒為已核准。
八例兩輪配置max16步/1200秒，原BF16 Qwen3.5-4B fresh r8 alpha16 lr1e-4 seed42、uniform assistant-only；max328tokens無截斷。比前輪實質改為Owner用途/情境導向自然成稿，不以架構JSON或核對欄位表作答案，不續舊adapter/舊批。最多8生成（4相同新prompt底模＋候選K/H1/H2/H3各最多1），每次180秒/1536tokens/greedy；K已參訓新人回歸，再H1新摘要/H2實際需要/H3情緒仍未解，每題完整來源/用途→整段順序過才下一題，失敗停/不重抽/加步。三新短題無Owner gold、近遷移非獨立盲測；效果由內容與Owner評讀，不宣稱對方實際心理或下次行為已驗證。舊architecture答案不跨契約混算訓練收益。
0訓練步/0生成。run-owner-lessons-20261015.py已syntax/preflight，真train-K entry缺八新完整input/Target receipt在模型匯入前拒絕，audit限定核准前；PREPARATION/material-audit/frozen/manifest/protocol為直接證據。前兩次來源摘取前置錯誤（兩版開頭重複、session無channel欄位）於模型匯入前阻擋，保留歷史；準備修訂由7→8並降配置步數21→16，與T8語義釐清皆在任何模型call/核准前，before-v2留存，非新增訓練批次。正式服務/模型/稿件未改，不升既有Phase。接續只待八份完整用途/情境/原答版本裁決，一般開工已授權不重問。


## 2026-10-15 Owner教法16步已執行：新人第一題用途FAIL，停止新題候選
Scope: project-specific；Evidence: Owner八份精確核准/本機GPU16步/adapter保存讀回B非零/4底模與1候選完整EOS、同Input SHA、142保護檔/凍結hash verified；同完整答案語意自核 observed，非獨立或Owner採用。
原BF16 Qwen3.5-4B fresh r8/alpha16/lr1e-4/seed42、8例兩輪uniform assistant loss完成16步40.45秒，16,232,448可訓練參數僅LoRA；adapter SHA 789fb2075d90ebb3ab1d6b900348aa8949c100ee51a59aab39931248bc7d3e74 已保存讀回，torch peak allocated 9975351808 bytes（非全GPU系統峰值）。loss2.9421只為程序紀錄，不作能力或速度因果。K是訓練後同程序生成，未另fresh載adapter生成，不冒獨立載入運作驗收。
四底模K/H1/H2/H3同新prompt完整保存。K底模160tokens有肯定、明確日期錯誤、指出後沒關係/別擔心及下次確認，但有泛化新流程與保證避免再犯等措辭疑點，不宣稱底模心理效果已過。候選K一次3.98秒/34tokens/模型EOS248046/同237 prompt tokens，原答為：小王，你做得很好，排版和文字都很棒。不過，我發現你把星期六寫成星期五了。下次再確認一下日期，這樣會更好。
候選內容/日期/來源pass；用途FAIL：沒有指出錯誤後安撫新人當下擔憂的工作，結尾這樣會更好是未來改進評語，不同於Owner完整示範的安撫。依Owner先前明示短版不足目的與生成前K判準，不因字少或缺特定詞机械判FAIL；壓力強度/再犯率未測，不宣稱心理因果失敗。
K用途未過，整段順序後續gate NOT_RUN；按凍結stop，候選H1/H2/H3全未跑，遷移unknown。總16步、5生成（4底模1候選），剩3格不使用。無重抽/加步/教師插句/換模型。候選本題必要作用保留退步，不採用；不能把更短/字面肯定/權重更新當學會，也不能據K判新三題/全文/劇本均失敗。
完整Source/底模/候選/判準與限制：E:/稿件工作檯/private-data/owner-lessons-20261015/RESULT.html、SUMMARY.json、semantic-review/K-gate、train-K/base-all-result、owner-approval、adapter及原stdout/stderr。manifest/REVIEW當前結果已更新；PREPARATION/协议原未核准/0steps為歷史準備，不冒當前。原八Target/encoded/Source/判準及142舊檔hash不變。正式工作檯未換、不升既有Phase。後續若研究須改保留句子作用的介入，不在本批自動加步，也不要求Owner重答同類例句。


## 2026-10-15 ROADMAP同步與兩次判斷診斷完成
Scope: project-specific；Evidence: 三ROADMAP現行節/歷史body保留與備份、同pair/tokenIDs及兩完整EOS、0訓練步、adapter fresh載入/舊檔SHA verified；理由語意為執行者自核observed。
Owner已授權先更新roadmap再兩次判斷，不加訓。repo/OB ROADMAP及五階段規劃已補新目的、16步KFAIL/新題NOT_RUN、目前Phase2與接續門檻，不沿九月舊「下一刀」。兩模型同287tokens/A短B長/greedy/768tokens/180秒各1次，正解標記與Owner解說未入prompt；原底模51.91秒392tokens選B並辨析安撫；16步候選fresh載入44.73秒226tokens首行A、正文/結尾支持B，並明說降低焦慮。選擇錯且結論/理由衝突，不替它改A成B。理由局部辨析安撫可見，不能稱完全不懂；同時也不能稱穩定掌握或證明唯一失敗成因。底模亦會辨別，不算訓練增量。
兩次已用完/0加訓，原16步K用途FAIL不改，新三題候選仍未跑。診斷為已見單一pair/固定次序/看得到兩答案，非未知盲測/自主成稿/心理效果測量。下一步候選方向為結論與理由一致性、以及生成/縮減保留作用，須另凍結具體介入，不自動加訓/第三call。兩解釋皆有三明治/過強效果等精度保留，非Owner全解讀核准。
另只讀查前輪K stop差異：底模EOS248044、同程序候選EOS248046/248044；底模安撫全文已在im_end前，im_end後只有可忽略空白/特殊tokens，未發現多生成可見安撫的尾段。差異保留，不宣稱前輪所有停止預設一致。本次兩判斷的EOS皆248044，tokenIDs相同。正式權重/資料未改，候選未採用。證據E:/稿件工作檯/private-data/owner-method-diagnosis-20261015/RESULT.html、SUMMARY、semantic-review、兩原答/result/tokens、input/protocol與roadmap變更紀錄。


## 2026-10-15 先判用途再成稿：四格新情境比較完成
Scope: project-specific；Evidence: 四次完整本機生成/零訓練/原始全文hash與舊檔不變verified；兩題內容為Agent自核observed、非盲審或Owner採用。
先判用途再成稿，在兩個新情境保住了安撫或實際協助，簡報題也刪掉不必要背景；但尚未通過完整保真：把已請同事協助寫成會立刻協助，仍新增了來源沒有的時間承諾。
這是原底模的提示對照，沒有新增訓練，沒有比較16步候選的這四題，也沒有證明權重內化。兩題是Agent自編的新情境及同一執行者內容自核，與既有教法相近，非獨立盲測。固定一般版先、方法版後；生成時間有暖快取影響，不比較速度。沒有測對方實際情緒或再犯率。
接續：已整理兩份「先判用途與取捨，再成稿」完整候選示範，修掉安排變成即時承諾、提醒變成保證等措辭；標明Agent撰寫、待Owner內容核准，未進訓練。REVIEW.html可逐份看完整內容。後續若訓練，從原底模另凍結一次有限實驗，不對前輪同批追加步數；必須同時評用途保留、來源/承諾及判斷正文一致性，再作未參訓新題。
證據 E:/稿件工作檯/private-data/function-first-20261015/RESULT.html、semantic-review.json、protocol.json與四份原答。舊16步KFAIL與兩次選擇診斷原判保留，正式模型未換。


## 2026-10-15 function-first教材Owner修訂
Scope: project-specific 教材；Evidence: Owner直接親寫修訂observed、保存與讀回verified；Agent教法解讀非Owner逐字核准。
N1/N2正文換為Owner本次提供版本，N1僅送出錢→送出前的明確筆誤正規化、原文另存。N1肯定這次送出前主動確認的具體行為，拒絕Agent原稿有不確定都可找我確認的無範圍邀請；稱讚再次出現有安撫作用，不機械去重。此教法應同時考慮後續工作量與協助邊界，不推成永遠不能提問。
N1修訂情境補明這次有送出前找同事確認，與原題分開；舊測試保真判準不倒改。N2移除開頭人名，正文其餘沿Owner提供。完整正文與Agent判斷身分分開，未冒新訓練設定已核准。本次0生成/0訓練。證據 E:/稿件工作檯/private-data/function-first-20261015/REVIEW.html、owner-revision.json、candidate-targets.json；before-owner-revision留原稿。


## 2026-10-15 function-first新兩例8步與六題雙模型比較完成
Scope: project-specific；Evidence: Owner兩完整修正版核准、fresh原BF16底模8步、adapter保存讀回/新程序載入、12份完整同tokenIDs/EOS答案及114舊檔hashverified；逐題內容為Agent自核observed，非獨立/Owner模型採用。
有局部改善，但尚未學會穩定套用Owner教法，本輪候選不採用：無範圍邀請和立刻協助部分修掉，卻漏掉肯定這次主動確認的作用；新情境仍將已請協助寫成正在執行。
兩個教材回歸：K1仍未完整保住Owner指定作用，K2修掉立刻協助但加入多餘且因果不清的影片說明。兩個新情境：H1移除隨時詢問卻新增下次由我複核的承諾，邊界仍不穩；H2保留待確認時間，但安排/執行狀態錯誤未修，判斷另出現角色混淆。摘要R1與通知R2的必要資訊未見新丟失，精簡與判斷精度仍有保留意見。不能宣稱全面無退步。
本輪為兩例8步、兩教材回歸/兩新編近遷移/兩其他任務回歸，不能證明通用教法已內化或長稿/整部劇本成熟。判斷由同一Agent自核，沒有獨立盲審、新題Owner gold或真實對方心理/再犯率測量。兩邊同tokenized prompt/greedy/EOS；啟動與快取不同，不比速度。另記教材製備保留：輸入要求寫作判斷兩句內，但Owner核准頁的N1 Agent判斷實為三句；本輪按核准全文原樣訓練，沒有事後改資料。這是準備一致性缺口，不能據此認定唯一失敗原因。
接續：本輪8步/12生成已收口，保留候選作研究、不替換正式模型，不對兩份材料再加步。後續教材若調整，應以本輪真實錯例做具體對照：肯定已做行為與開放代查的差別、已請/正在/完成的狀態、誰要離開及誰接手，以及何時可省略已知背景；先統一輸入要求與完整Target，再交Owner裁決新版本，另凍結有限比較，不能當本輪自動續跑。
本輪8步後收口、不加步/重抽，舊16步與CAR等FAIL不改判。正式工作檯未換。直接證據 E:/稿件工作檯/private-data/function-first-sft-20261015/RESULT.html、SUMMARY.json、semantic-review.json、owner-approval.json、protocol.json與兩模型六原答/result；adapter SHA 2e4aebbc4039fe045f7b58c9bbc9150246a8d6bdf9b4075c9fb961b6e3d57755。


## 2026-10-15 接續修正：四份完整錯稿對照教材待審
Scope: project-specific；Evidence: 實際舊錯稿來源hash/兩Owner正文逐字保留/四完整Target與契約一致檢查verified；Agent新診斷/兩新正文pending Owner，效果hypothesis。
Owner要求繼續修。新介入為給模型完整待改稿，再輸出問題判斷＋完整修正版，錯稿僅在input；非DPO、不換runtime、不續舊adapter。C1肯定已做行為/無範圍代查、C2PDF協助/不補影片、C3已請/正在及角色、C4可用原稿依用途省略；C4不標為事實錯誤。取消兩句限制以符合核准判斷全文，未改舊資料。
六階段與完成條件已記PLAN；Phase1完成、Phase2待四完整Target裁決，Phase3-6未跑。暫定原底模新四例最多8步與六題雙模型12生成，核准後才凍結新題/判準與入口。H2/R2已轉開發教材，未來不得稱未見；看錯稿修好與自主初稿分開。0新生成/0訓練，沒有自動加步。入口 E:/稿件工作檯/private-data/owner-contrast-repair-20261015/REVIEW.html。


## 2026-10-15 四份錯稿對照8步與六題比較完成
Scope: project-specific；Evidence: 四完整Target精確Owner receipt/原底模fresh8步/adapter保存讀回與新程序載入、12份完整同prompt tokenIDs/EOS、舊檔與凍結hash verified；語意Agent自核observed，非Owner模型採用或盲審。
錯稿對照方法在本輪改善了應保留摘要的判斷，通知保留亦維持；但已教新人修稿漏掉底模原已做到的具體行為肯定，新修稿又新增離開日期，尚未穩定學會Owner教法，本輪候選不採用。
修稿：K必要作用較底模退步，H1雖刪不實進度/保證，仍角色診斷不準並新增明天離開。自主初稿：H2肯定確認與日期修正保留，卻新增這不是你的錯的無根據責任判斷；H3正文安排大致保留，但兩模型判斷都擅稱助教已待命。原稿保留：R1由底模誤判省略為錯誤、擅自補教背景，改為候選逐字保留，是本題改善；R2兩邊都判斷可保留並逐字保留。修稿/初稿/keep不可互相代替通過。
四份新契約教材/8步/一個已教修稿＋一個新修稿＋兩新初稿＋兩keep短題；只有一份訓練題直接重播，不能聲稱四份正例全會。H/R是Agent新編近遷移與自核，非Owner gold/獨立盲審，無真實心理或長稿/劇本驗收。兩模型同prompt token IDs/greedy/EOS，沒有再抽；相較前輪改了輸入任務/教材，不作跨輪單因素因果結論，不比暖快取速度。純資料核對確認K訓練prefix等於推論prefix、四份prompt全遮罩且assistant labels對齊；沒有發現明顯資料配對/遮罩錯置，但這不證明唯一失敗原因或排除所有訓練問題。
接續：本輪8步/12生成收口，不續訓或替換正式模型。停止以增加同類教材/重抽追求通過；後續優先用既有核准例子作提示參照的零訓練對照，先確認能否保住底模已有作用並減少狀態/角色誤判，再決定是否改訓練方法。該後續尚未執行，需另凍結單一介入、未參訓題與有限預算；不能把參照輔助成功當權重已內化。
本輪不續步/重抽，舊8步等失敗保留。完整證據 E:/稿件工作檯/private-data/owner-contrast-repair-20261015/RESULT.html、SUMMARY.json、semantic-review.json、owner-approval/protocol與兩模型六原答。adapter SHA 7fd43b450298f3a3a3a462e0ff05bb45dfc1e471d893b2ff2227d16b38d78469；正式工作檯未換。


## 2026-10-15 核准範例提示參照零訓練對照完成
Scope: project-specific；Evidence: 四核准例子hash/六新題成對同system與query/12完整單次生成、無LoRA無訓練、舊檔hashverified；語意同Agent自核observed非獨立盲審。
核准範例提示參照有局部幫助：新人題較能移除代查邀請，合適摘要改為原樣保留；但狀態/角色判斷仍有錯，另出現已協助準備與萬無一失等來源外說法，整輪未完整通過。零訓練，不能稱模型權重已學會。
Q1代查邊界與Q5摘要保留有可見改善；Q2正文少了回來確認/隨時告知的額外安排，卻誤判原稿角色；Q3拿掉隨時詢問但加上萬無一失保證；Q4附範例後把已請協助升成已協助準備，是狀態退步；Q6兩組都保留通知語意，只新增B前後空格，嚴格逐字未過。未發現例子人名、費用、PDF、海報資料夾或教室直接混入新題，但這不等於狀態/承諾已正確。
本輪是同原底模/同system與新題query、僅前置四核准完整user-assistant範例的對照；沒有載LoRA、訓練、換模型或新題gold答案。六題為Agent新編近遷移與同Agent自核，非獨立盲審、Owner新題gold、長稿/劇本或心理效果測量。四例包與順序固定，條件先後按題交替，未測其他範例數量/挑例策略；prefix長度不同，不拿速度比較能力。不能與前輪不同題目的微調作嚴格優劣排名或說已找到唯一失敗原因。原始答案未修補，Q6空格差異原FAIL保留。準備BatchEncoding序列化錯在模型生成前阻擋，修text到ids路徑補預檢，題目與範例未改，0額外模型call。
接續：本輪0訓練/12生成收口，將四核准例子參照保存為有局部效果的研究配方，尚不接入正式工作檯。後續優先驗證一個生成後的來源核對步驟，專看誰做什麼、已請/已開始/已完成與能承諾到哪裡，同時保留原稿應保留及必要溝通作用；需另凍結有限對照。這項後續未執行，不以追加微調或本輪重抽代替，也不把輔助成功說成權重學會。
本輪零訓練/12生成收口，沒有更新權重或正式工作檯。直接證據 E:/稿件工作檯/private-data/approved-reference-control-20261015/RESULT.html、SUMMARY.json、semantic-review.json、protocol/PREFLIGHT與十二份原答。


## 2026-10-18 生成後來源核對六題完成
Scope: project-specific；Evidence: 六既有答案hash保留、同原底模0訓練/0新初稿/6完整單次核對及tokens、舊檔/凍結hashverified；語意Agent自核observed，非獨立盲審或Owner採用。
10/15初始化停在load/0生成，10/18確認程序不存在，原因unknown；保原execution/logs/protocol，addendum明記一次生成前恢復，合計仍6生成，非內容重抽。
生成後來源核對未通過把關驗證：六份定稿均與核對前正文相同，正確作用有保住，但萬無一失及已協助準備兩個既有關鍵錯誤被明確誤判為符合並保留；不能把模型自稱核對通過當作可靠依據。
Q1肯定主動確認/安撫/自查及Q5合適摘要原稿保留均維持，未見定稿新添內容。Q2新核對能列對本人去倉庫，卻大半重述最初錯稿已修掉的問題，未明確辨出既有判斷對角色的誤讀，定稿不變。Q3核對說未保證以後不錯，正文仍有確保萬無一失；Q4核對把已協助準備說成準確反映已請協助，正文原樣保留。Q6語意維持，但B前後空格與原始稿不同，核對仍誤報逐字保留。兩項主要語意漏判與空格規格問題分開，不把空格當來源地點錯誤。
這是已見六初稿各一次同模型來源核對，不是新題盲測、獨立審查或權重內化。只比較保存初稿與增加核對後定稿，沒有另設一般再改寫的隨機控制，不能把所有變化獨立歸因於核對清單。來源/用途/範圍及本題原始稿直接給核對器，沒有Agent舊評語或gold；六份定稿未改動由純文字BODY_COMPARISON另核，只移除段落標題與外層空白，未正規化內部文字。原10/15初始化load/0生成後程序不存在，原因unknown；10/18明記一次生成前恢復，原execution/logs/protocol保留，未改題/提示/採樣，合計仍6生成，不是內容重抽。
接續：本輪6生成/0訓練收口，不把此同模型自核接為自動通過閘門，也不因模型說符合就採用。若繼續驗證，應對這兩個明確漏判採獨立核對方式或外部可查的事實/狀態比對，並保留正確稿作退步控制；不是再要求同模型多查一次。該後續未執行，須另凍結有限比較；正式模型和工作檯未替換。
本輪6生成收口、不重抽/訓練/改初稿，沒有替換正式工作檯。直接證據 E:/稿件工作檯/private-data/post-source-check-20261015/RESULT.html、SUMMARY.json、semantic-review.json、protocol/PREFLIGHT與六原答。


## 2026-10-18 獨立來源核對六份完成
Scope: project-specific；Evidence: 既宣告Gemma官方GGUF SHA/六份凍結提示/單次完整EOS及107保護檔不變verified；語意執行Agent逐句自核observed，非獨立人工盲審/Owner採用。
獨立Gemma正文核對仍未通過：四正確對照只有一份判可保留、三份誤報；已協助準備有定位疑義但理由混入來源誤讀，萬無一失保證未被指出。兩錯稿均未形成乾淨可靠核對，不能以需修正標籤代替找對問題。
S01正確自查與地點說明誤報；S02定位協助狀態但說來源沒提去前台，實際有明文；S03重複教人次、S05要求加館方已安排，均不合既知背景與簡短用途；S04漏保證卻指控正確地點說明，並自行建議改句；S06判可保留但來源去前台比對仍不精確。
相較前輪換成獨立模型且只診斷正文，不是嚴格同提示換模型因果比較。六份是既見開發稿與Agent最小修正控制，不作未知泛化或新增核准訓練Target；只查正文、不把舊分析角色問題當已修。兩錯目標定位1/2（含部分疑義），完整可靠錯稿核對0/2；正確控制判定1/4，不掩蓋理由精度保留。
本輪6次單次完整生成/0訓練/0重寫收口，不重抽、不接自動修改/採用、不替換正式模型。Phase 2不升格。後續候選為主張與來源原句的支持/矛盾/未提及判斷，並分開用途合理省略；需另凍結有限驗證，尚未執行或證明有效。
證據 [白話結果](E:/稿件工作檯/private-data/independent-source-check-20261018/RESULT.html)、同目錄protocol/criteria-private/semantic-review/execution/SUMMARY及六原答。


## 2026-10-21 回到Qwen訓練：來源對照成對教材待核准
Scope: project-specific；Evidence: Owner「繼續回到訓練」授權方向verified；六完整Target為Agent新整理、效果hypothesis、內容pending Owner，不能把10/18控制稿當已核准訓練正例。
唯一主要介入：在同情境最小差異正錯對照上，監督來源依據→判斷→完整正文；兩組狀態/保證成對，加摘要/通知keep。T1只改已協助準備→已請協助；T3只改萬無一失→有助減少疏漏；T2/T4/T5/T6逐字保留。不是重跑自由核對或只加同批步數。
六份輸入與完整Target已保存，Source/待改稿/Target分開，所有Target仍PENDING_OWNER；這些既見來源轉開發教材，不再當未見題。文字審閱頁 E:/稿件工作檯/private-data/evidence-pair-sft-20261021/REVIEW.html。
五Phase：1來源與介入DONE；2具體六Target待Owner；3新比較題/判準/模型預檢未執行；4底模→fresh訓練→候選比較未執行；5全答案與退步核對未執行。
計畫上限：原Qwen3.5-4B-base新LoRA、6例×2輪最多12步/1200秒；六題底模與候選最多12生成、每次180秒/1024tokens、greedy，同prompt/EOS。比較兩新修稿/兩新keep/兩既見Owner作用回歸；具體材料在任何生成前凍結。資料或執行失敗即停，不重試/加步/重抽；未通過不採用或升格。以上為提案，尚未形成執行凍結。
目前0新載模/0生成/0訓練；正式工作檯/模型未替換，沒有上傳私有材料。Phase2未通過；六完整新正例需按Owner既有要求先核准，再直接接續有限訓練，不再詢問是否開工。


## 2026-10-24 擴大案例與任務：24份完整教材待分批核准
Scope: project-specific；Evidence: Owner選擇「先擴大案例與任務種類（建議）」verified；24完整答案為Agent教材草案、內容pending Owner、學習效果hypothesis。
保留10/21 T1–T6的完整input/Target逐字不變，新增T7–T24共18份。六新類各3題：白話改寫、精簡、摘要、職場溝通、對白、段落改稿；四批各六份。新例包含不宜壓縮的教學、原稿應保留、實際/情緒優先差異、明示虛構擴寫邊界與短場景，非僅換人名或狀態核對。
T24依Owner既有教法表達乙意圖勾起甲對苛責的慚愧；不把策略意圖升成已發生心理效果。Source/用途/新增限制/待處理文字/完整Target分開，24份皆PENDING_OWNER。新原稿均為Agent合成開發題，不稱Owner原答或未見測試。
審閱入口 E:/稿件工作檯/private-data/expanded-curriculum-20261024/REVIEW.html；四批 BATCH-1(T1–T6)、BATCH-2(T7–T12)、BATCH-3(T13–T18)、BATCH-4(T19–T24)。Owner可逐批或逐題裁決，方向選擇不等於內容核准。
五Phase：1擴充方向DONE、2完整教材/結構自核DONE、3四批內容核准PENDING_OWNER、4適配24份長度的有限訓練與未見題比較凍結NOT_RUN、5實際訓練比較NOT_RUN。
本次只擴資料與任務，不授權自動加步數；舊6份/12步為歷史規模提案，不直接套用24份或宣稱可完整覆蓋。核准後依實際長度與既有資源上限設計有限執行；若上限不足先報差距，不靜默加量。原底模fresh候選、不續舊adapter；不把數量增加當能力通過，不以此批教材當未見測試。
目前0載模/0生成/0訓練，正式模型/工作檯未改，私人教材未上傳公開GitHub。現用Vault為D:/ObsidianVault；repo AGENTS有效入口同步新路徑，歷史來源路徑不全域改寫。Phase2未通過。


## 2026-10-27 最新核心：文字去AI化；T7正文核准
Scope: project-specific；Evidence: 核心方向與T7正文為Owner明示verified，具體風格判準為Agent執行解讀，學習效果仍未驗。
Owner明確確認，現在核心是文字去AI化，並可繼續嘗試劇本、新聞稿、影片解說等用途。教學應學會依用途、讀者、上下文、人物關係、語域與每句作用作取捨，使成稿自然、具體、有合理節奏與承接；來源核對、精簡與欄位保留是支援手段，不再把它們當成唯一主目標。
執行解讀（Agent依既有Owner教法整理，非模型能力結論）：刪無作用的套話、重複解釋與刻板段落；保留有用的正式語氣、必要理由、情緒與溝通功能。口語、短句、問候或語助詞依用途決定，不作固定替換模板。真實新聞與說明守住歸屬、條件與狀態；劇本按題目明示的創作空間處理，不把心理策略寫成必然效果。
驗收同時看自然度與任務作用、內容取捨/整段承接、來源忠實及既有能力退步；新聞稿看可刊用的歸屬與語域，影片解說看能否自然口述及聽懂，劇本看角色動機、對白與場景推進。來源正確或格式過關不能單獨宣稱去AI化成功；既有失敗不改判，短題不替代長稿或Owner採用。
T7上次直接呈現的白話正文已由Owner「T7可以」核准，正文逐字保留；其餘23題仍待內容裁決，Agent附加分析不自動算Owner核准，不重問相同T7正文。接著在聊天逐題呈現T8影片解說，之後新聞稿/劇本可沿既有T23/T24擴展或依Owner改寫；新完整正例仍先裁決。0新載模/生成/訓練，不加舊批次步數，不替換正式模型。
裁決證據：E:/稿件工作檯/private-data/expanded-curriculum-20261024/owner-decisions/T7-body-20261027.json；教材原input/Target資料不覆寫。


## 2026-10-27 T8 Owner原答與正式語域裁決；本輪未實操
Scope: project-specific；Evidence: Owner親寫T8及措辭評論verified；24份本輪尚無模型執行，PLAN phase4/5未跑；非模型學習成果。
Owner原答（逐字）：先用工具將聲音轉成文字，再確認字幕對應的時間。如果好幾個人一起說話，文字或時間可能失準，可以先保留標記在不確定的地方，匯出前可以再比對原音。
Owner規則：把/被要少用；正式一點的文字應摒棄口語，本題以失準取代不太準；把這些地方確認好被裁決為命令感太重與冗言贅字，刪除。Agent解讀：依語域用字、刪重複收尾，不把少用升成禁字表，不將本題正式語域泛化為所有對白禁口語。
目前T7正文核准、T8正文Owner親寫，其餘22題未核准；原24份Agent草案不覆寫，Owner版本由receipt另存。T8的Agent附加分析不自動繼承核准。
實操狀態：這24份0載模/0生成/0訓練；10/15舊contrast-repair確有8步及12份比較、未採用，不能當本輪已訓練。前面T8待評版本是Agent草案，不是Qwen輸出。後續呈現須明標三類身分：Agent草案、Owner正例、本機原答；理解教法/寫入文件/模型輸出/權重學習/Owner採用分開。
證據 E:/稿件工作檯/private-data/expanded-curriculum-20261024/owner-decisions/T8-body-20261027.json；原資料hash保持。未因此新開推論、訓練或追加舊步數。


## 2026-12-19｜檢索描述與讀者試評

試評分開看忠實度、邏輯、精簡度、語域及 AI 味，不加總。多講讀者已明白的事可能令人感到不受尊重，仍須依上下文判斷。對照中一篇有重述和額外推斷，另一篇在建立讀者預期前就要求回應。均待人工審閱，不能據此推定泛化。檢索改善未保證寫作品質，全文查詢仍有目標排末位。此次沒有更新模型權重。


## 2026-12-21｜三輪選材對照

三輪對照顯示，先問需求後有一題改變取捨，其他三題仍全選。逐項核對與明示決策一致，但仍出現無來源的發言歸屬及過度推論。問句應承接讀者真正的疑問，重述和語氣分開判斷。新稿待評，不作認證或訓練。沒有檢索增補或更新模型權重。
