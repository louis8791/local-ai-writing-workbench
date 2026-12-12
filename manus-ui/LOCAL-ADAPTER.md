# 本機 adapter

本目錄的 client/src/lib/localAdapter.ts 已接上同源後端，實際契約見 ../MANUS_API_CONTRACT.md。

沒有示範切換與備援假資料。讀取 /api/state、/api/ai；提交 /api/command、/api/ai/start、/api/ai/plan、/api/ai/cancel。所有POST受同源Origin、JSON型別與版本檢查保護。瀏覽器不能直接啟動模型；伺服器依plan/rewrite/review職責執行本機CLI。

原Manus交付server.mjs不再用作獨立代理；正式啟動使用上一層server.mjs，同一服務提供dist與資料路由。原始交付留存於evidence ZIP。
