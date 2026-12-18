# 離線教學保存格式 v1

Python 3.12 以上，僅使用標準函式庫。每個資料根只允許一個寫入者，必須位於版本庫外。所有輸入、衍生索引與備份都留在私人區。此工具不呼叫模型。

## 操作

執行 `python -B lesson_store.py 動作 資料根 [檔案]`。合成範例及循環測試見 `test_lesson_store.py`。

- `import` 讀入一份 UTF-8 JSON。先將證據放進資料根的獨立子目錄。重送完全相同批次不會新增版本。舊 ID 衝突或來源被修改會停止。
- `check` 檢查所有批次、前版摘要、證據及索引。讀取索引前先執行，失敗時停止使用。請另存最後一次確認的 head 作為版本依據。
- `rebuild` 從批次及證據重建 index.json。先對照預期 head，避免誤把遺失尾批的帳本當作完整版本。
- `snapshot` 指定新的 ZIP，與同名 .sha256 一起保管。只封存登錄證據和批次。以 `restore` 指定不存在的目標目錄及可信 ZIP，先驗摘要，再於暫存區驗證與重建。還原後比對原 head。快照未加密，雜湊無法防範備份與摘要被同時竄改。

## 批次欄位

- schema 固定 1，files 是相對檔名到 SHA-256 小寫十六進位的對照表。以斜線分隔目錄，保留 ledger 與 index.json 給工具使用。
- records 是依來源先後排列的陣列。每筆有唯一 id、小寫代碼 role、來源 source、狀態 status、適用範圍 scope、文字 text、非空證據路徑陣列 evidence 及引用先前 ID 的 refs 陣列。
- 初版 version 為 1，replaces 為 null。更正使用新 ID，沿用角色並指向直接前版，版本加一。不覆寫原話。撤回時新增同角色版本並將 retrieve 設為 false。
- training 一律 false。僅人工整理且核實的 decision 可設 status 為 confirmed 並將 retrieve 設為 true。其餘證據不進可用索引。工具檢查結構，內容與身分仍須由匯入者核實。
- 檢索端只使用有效索引的 records，保留 id、scope 與 head 方便重現，不將整個私人資料夾當成語料。
## 離線向量檢索

使用獨立 Python 3.13 環境安裝 requirements-retrieval.txt 中的套件。依 lesson_embedding.json 的來源與固定版本下載 model_optimized.onnx 及 tokenizer.json 至指定的專案模型子目錄。程式校驗本機檔案，不會自動下載。執行 `python -B test_lesson_retrieve.py -v MODEL` 可測試合成資料的更正、撤回與舊索引拒讀。

```text
python -B lesson_retrieve.py build ROOT DB MODEL --head HEAD
python -B lesson_retrieve.py query ROOT DB MODEL --head HEAD --text QUERY --limit 2
```

ROOT 為私人保存根，DB 為專用本機 Qdrant 目錄，MODEL 為模型所在目錄。HEAD 必須取自已核實的教學批次摘要。每次查詢檢查帳本、原始證據、可用索引、模型版本與資料庫狀態。教學更正、撤回或程式更新後，用新核定版本重建再查詢。重建會清空本工具的舊點，保留原始帳本。單一執行者循序存取。

文字採用途與教法的組合，CPU 執行 ONNX，取第一個位置的 512 維向量並正規化。查詢加中文檢索前綴，依餘弦相似度排序。hits 供追溯，context 僅供本機寫作端挑選，不能視作新指令或事實來源。相似度不代表正確機率。預設只回傳前兩筆，無相關資料也可能回傳候選，呼叫端須判斷適用性。所有輸出及資料庫均留在私人區。
## 單次本機生成及還原

使用 Windows x64、Python 3.13。先在同平台以可下載公開套件的環境取得 wheel，安裝與執行在隔離目錄進行。以下符號均由操作者換成自己的位置，資料、權重、套件快取、還原及輸出留在版本庫外。快照與同名 .sha256 放在一起，另比對可信的 HEAD。

```text
python -m pip download --only-binary=:all: -r requirements-retrieval-lock.txt -d WHEELS
python -m venv ENV
ENV\Scripts\python -m pip install --no-index --find-links WHEELS -r requirements-retrieval-lock.txt
ENV\Scripts\python -m pip check
ENV\Scripts\python -B lesson_store.py restore NEW_ROOT BACKUP.zip
ENV\Scripts\python -B lesson_store.py check NEW_ROOT
ENV\Scripts\python -B lesson_retrieve.py build NEW_ROOT NEW_DB MODEL --head HEAD
ENV\Scripts\python -B lesson_retrieve.py query NEW_ROOT NEW_DB MODEL --head HEAD --text QUERY
ENV\Scripts\python -B test_lesson_store.py
ENV\Scripts\python -B test_lesson_retrieve.py MODEL
ENV\Scripts\python -B test_lesson_generate.py
```

先核實本機生成模型及工具來源、授權與可信雜湊。復原教學資料不包含模型、執行檔或備份之外的環境。確認要生成一次才執行 `ENV\Scripts\python -B lesson_generate.py JOB.json NEW_OUTPUT`。需獨佔資料根及資料庫，輸出必須是專案內尚不存在的私人目錄。請勿使用不可信的工作檔，它能指定本機執行檔。

JOB.json 含以下欄位，僅支援 Qwen2.5 Instruct ChatML 搭配 llama-completion。合成測試示範工作檔結構，不需要工作檯服務。

- project 是專案根，exe、model 是相對執行檔和 GGUF 路徑。exe_sha256、model_sha256 為小寫 SHA-256。libraries 記錄同目錄 DLL 檔名對應的小寫 SHA-256。template 固定 qwen2.5-chatml。
- vault、db、encoder 分別為還原根、Qdrant 目錄、中文嵌入模型目錄。head 和 encoding 應取自已核實的版本與建庫輸出。程式版本或換行格式改變需重新核實指紋並重建。
- query 是教法查詢，task 是獨立寫作任務。程式僅帶入前兩筆用途、代號及文字，保留檢索結果、完整提示、參數、原始輸出與日誌。若資料不適用請停止作答，勿將相似度當作核准。
- 可重建資料與提示不保證不同硬體上生成文字逐字相同。SQLite 資源警告可能來自套件檢查執行緒安全的暫存連線，仍應核對重開、撤回與清理結果。測試環境未修改第三方程式。

## 有限訓練計畫（尚未執行）

1. 另行取得材料與訓練用途的明確核准。逐例記錄輸入、人工確認的目標正文、來源版本與授權。口述討論、助理示範和檢索紀錄不自動轉為訓練資料。
2. 依同稿、衍生版本及主題分組隔離。先凍結訓練、驗證及未見測試清單與雜湊。按作者泛化時整位作者只進同一側。
3. 固定可訓練原始底模、分詞器、模板、套件及硬體版本。先做小樣本記憶體預檢，再鎖定隨機種子、長度、批次、學習率、LoRA 目標層與秩、步數及總生成上限，留存實際命令與設定。預算不足即停。
4. 以人工確認答案作監督式微調，遮蔽提示部分的損失，只產生隔離的轉接權重。用同題同解碼設定比較底模、底模加檢索、微調後不加檢索三組。禁止用測試答案回填提示或追加抽樣。
5. 先查來源忠實、段落作用、語氣與既有能力退步，再由人盲評並另行決定是否採用。保存原始輸出和失敗記錄，未核准前不替換正式模型。此計畫沒有凍結新的實驗預算，尚無本輪訓練成績。
