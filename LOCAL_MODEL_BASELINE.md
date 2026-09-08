# 本機改稿模型首次驗證

日期：2026-09-08。Scope：project-specific。Evidence：下列硬體、執行、候選保存為 verified；長稿品質、正式按鈕整合、訓練效益為 pending check。

## 結論

這台電腦已能完全在本機執行 Qwen2.5-7B-Instruct Q4_K_M，並將真實生成結果透過工作檯既有資料流程保存成待審候選。此次使用合成短稿與隔離資料，不修改正式原稿。

模型由本機程序啟動，明確指定 Vulkan0 與 --offline；沒有使用 ChatGPT、Codex 或雲端 LLM API，也沒有啟動本機模型 HTTP API。工作檯資料保存仍使用其本機 HTTP 路由。工具下載有連線 GitHub，生成階段只使用已落地模型。

此輪是可行性基準，不是訓練、不代表已教會，也不是正式網站按鈕的端到端驗收。

## 硬體與模型

- CPU：AMD Ryzen 5 7500F；RAM：15.70 GiB。
- GPU：AMD Radeon RX 9060 XT，Vulkan 回報 16304 MiB 顯示記憶體，驅動狀態碼 0。
- 模型：Qwen2.5-7B-Instruct，7.6B，Q4_K_M，4683073952 bytes。它是既有模型的獨立專案副本，不是「最新／最佳」模型選型結論。
- 模型 SHA256：2bada8a7450677000f678be90653b85d364de7db25eb5ea54136ada5f3933730。
- 原始副本來源：E:\ollama_models\blobs\sha256-2bada8a7450677000f678be90653b85d364de7db25eb5ea54136ada5f3933730；依本機 Ollama manifest／config 核對身分及 hash。
- 本案唯一執行副本：E:\稿件工作檯\models\qwen2.5-7b-instruct-q4_k_m.gguf。
- 執行器：llama.cpp b10853，官方 Windows Vulkan ZIP；下載 SHA256 e4c1a9d47a79e9352ec0d9085840bed1ac5ebea0ef134f263be2cc90434a60ed，已核對 GitHub release digest。
- 29/29 層已載入 GPU。日誌中的模型／KV／計算 buffer 分別約 4168／224／311 MiB，合計約 4.59 GiB；這是 buffer 配置量，不是系統總顯示記憶體峰值。
- 測試上下文 4096 token、輸出上限 384、temperature 0、seed 42。此設定僅供短稿基準。
- 模型與 runtime 在 repo 外，未納入 Git；不將其視為已完成的可攜交付包。

## 實測

最初冷啟動含載入 15.06 秒；後續明確指定離線與 GPU 的驗證如下。每次各自啟動模型，作業耗時包含載入，不能直接推估長稿時間。

| 測試 | 含載入秒數 | 生成 token/s | 結果 |
|---|---:|---:|---|
| 清楚文字逐字保留 | 6.06 | 63.89 | 逐字一致 |
| 正式文字改成口語 | 4.52 | 64.40 | 主代理檢查保留七日、食品拆封例外與訂單編號；未經 Owner 品質驗收 |
| 不知道時不補事實 | 3.71 | 63.61 | 未捏造模型名稱，但多出冒號，精確格式不通過 |
| 數字、標點與換行保留 | 4.04 | 64.57 | 原始字串比對不通過；只有 CRLF/LF 差異，換行正規化後一致 |

未知題實際輸出為「：原文未提供」，沒有事後刪掉冒號冒充通過。原始 stdout/stderr 與兩輪結果均保留。

合成退貨文字實際改稿：

> 本店的商品退貨，必須在收到後的七天內申請。但是，已經拆封的食品不適用這個退貨方式。申請時需要提供訂單編號。

以上退貨文字只作合成測試素材，不作法律或商店政策建議。

## 工作檯回寫

local-model-roundtrip.mjs 讀取真實模型結果，啟動隔離工作檯服務，從 HTTP command 寫入候選，重新讀取磁碟驗證。五項通過：真實結果保存、錯誤來源版本拒絕、原稿不變、候選 pending、目前採用版本不變。

這個測試沒有點擊正式「開始改稿」，正式使用者按鈕仍未接上模型。現有 node --test test.mjs 綜合整合測試另為 1/1 通過。

## 下一個關卡

1. 接入本機任務執行與真實狀態，再從頁面完成一次合成稿往返；全文仍先給架構確認，再生成完整候選。
2. 擴大成 Owner 核准的代表性稿件基準，分別檢查內容保留、必要修改、不補事實與長文品質。
3. 有固定且可教的錯誤再評估微調；本輪不建立訓練資料集、不訓練、不宣稱目前硬體已驗證可微調。

教訓：此 Windows 執行器無法以中文絕對路徑開啟 prompt，改用專案根目錄作工作目錄與 ASCII 相對路徑即可，沒有搬出正式根目錄或建立連結。文字保留驗收須分辨模型內容變動與程序輸出的換行轉換，兩者不能混為同一品質指標。

證據目錄：E:\稿件工作檯\evidence\local-model。results.json 為明確離線驗證，initial-results.json 為初次基準，roundtrip.json 為隔離回寫，hardware.json 為硬體狀態。

來源：[Qwen 官方模型卡](https://huggingface.co/Qwen/Qwen2.5-7B-Instruct)、[llama.cpp 官方專案](https://github.com/ggml-org/llama.cpp)、[固定版本下載](https://github.com/ggml-org/llama.cpp/releases/tag/b10853)。
