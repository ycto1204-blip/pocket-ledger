# 錢包帳本（PocketLedger HK）· 100% 本機離線財務記錄 App

專為香港 iPhone 用戶設計的**零雲端、純本機離線**財務記錄 PWA，整合日常多個電子繳費管道：**八達通、PayMe、AlipayHK、微信支付、支付寶（內地）、淘寶、PPS 繳費靈、銀行戶口、信用卡及現金**。

## 隱私與離線設計

- **零伺服器／零帳戶直連**：不要求登入任何銀行或電子錢包，程式碼內沒有任何外部 API 或統計追蹤，杜絕資料外洩。
- **資料 100% 留在這部手機**：所有交易、錢包餘額、預算與自訂匯率皆儲存在手機本機儲存空間。
- **防漏記「餘額對帳校準」**：每個錢包卡片均內建「對帳」功能，隨時輸入原 App 顯示的實際餘額即可即時檢查差額並補記。
- **完整自主備份**：隨時在「設定」匯出 `.json` 完整備份檔或 `.csv` 試算表（支援 Apple Numbers / Excel），存到 iPhone「檔案」App 或用 AirDrop 備份。

## 如何安裝到 iPhone 主畫面（之後可完全離線使用）

> **關於 iOS Safari 離線快取的技術重點**：iPhone 的 Safari 只在 **HTTPS 網址**（或本機 `localhost`）下才會啟用 Service Worker 永久離線快取。因此建議將這 4 個「純空白程式碼檔案」放到免費靜態託管（如 GitHub Pages、Netlify Drop 或 Cloudflare Pages）：**上面只有空的 App 外殼，無後端伺服器、無資料庫，你的所有個人帳目 100% 只留在這部 iPhone 本機，永遠不會上傳到網上**。

### 推薦方法：透過免費 HTTPS 靜態空間安裝到 iPhone（最穩定、斷網可用、支援捷徑自動彈出）
1. 將本資料夾的 4 個檔案（`index.html`、`manifest.webmanifest`、`sw.js`、`icon.svg`）上傳到免費靜態網頁空間（例如 **Netlify Drop** 直接拖拉資料夾，或 **GitHub Pages**）取得一個 `https://...` 網址。
2. 用 iPhone 的 **Safari**（必須用 Safari）打開該網址。
3. 點擊底部中間的 **「分享」圖示** → 選擇 **「加入主畫面」** → 點「新增」。
4. 回到主畫面打開「錢包帳本」一次完成快取後，**之後就算開飛航模式也能完全離線記帳**，所有資料僅儲存在你的 iPhone。

### 備選方法：完全不上傳任何網站（純 iPhone 本機 `localhost`）
- 若希望連空白程式碼也不放到任何網站，可在 iPhone 透過支援本機 `localhost` 伺服器的 App 載入此資料夾並用 Safari 開啟 `http://localhost:...` 加入主畫面；或配合 Mac 的 Xcode 打包成原生 iOS App 經傳輸線安裝。

## iPhone「捷徑 (Shortcuts)」每次付費自動跳出記帳提示

### 方式 1（真正全自動）：Apple Pay / Apple Wallet 八達通拍卡即跳出
1. 開啟 iPhone「捷徑」App → 底部「自動化」→ 點「＋」→ 選擇「**交易**」。
2. 選擇你的 Apple Wallet 八達通或信用卡，並設為「**立即執行**」。
3. 新增動作「**URL**」，填入（請把網址換成你安裝時的網址）：
   ```
   <你的App網址>?quickadd=1&wallet=octopus&currency=HKD&amount=[交易金額]&merchant=[商戶]
   ```
4. 新增動作「**打開 URL**」。每次拍卡付款即會自動跳出已填好金額與商戶的速記確認視窗，點一下即可入帳。

### 方式 2（覆蓋 PayMe / AlipayHK / 微信 / 支付寶 / 淘寶 / PPS）：離開 App 自動彈出提示
1. 開啟「捷徑」→ 底部「自動化」→ 點「＋」→ 選擇「**App**」。
2. 勾選 `PayMe`（或 `AlipayHK`、`微信`、`支付寶`、`淘寶`、`PPS`），選擇「**已關閉**」與「**立即執行**」。
3. 新增動作「**打開 URL**」（將 `wallet=` 改為 `payme` / `alipayhk` / `wechat` / `alipaycn` / `taobao` / `pps`）：
   ```
   <你的App網址>?prompt=1&wallet=payme
   ```
4. 每次在該 App 付完錢滑回主畫面時，就會自動跳出 3 秒速記彈窗；若只是打開查看沒付款，點「略過」即可。

### 方式 3（SMS 繳費通知／截圖免打字）：離線文字自動解析
- **銀行／PPS 繳費 SMS 自動觸發**：「捷徑 → 自動化 → **訊息**」，設定包含 `HK$` 或 `PPS` 時觸發，將「捷徑輸入」經 **URL 編碼** 後打開 `<你的App網址>?rawtext=[URL編碼後的文字]`。
- **付款完成畫面截圖一鍵辨識**（建議綁定 iPhone「背面輕點兩下」）：① **拍攝截圖** → ② **從影像擷取文字**（iOS 原生離線 OCR）→ ③ **URL 編碼** → ④ **打開 URL** `<你的App網址>?rawtext=[URL編碼後的文字]`。

## 檔案清單

- `index.html` — 完整自包含應用程式（零外部資源）
- `manifest.webmanifest` — iOS / PWA 主畫面清單
- `sw.js` — 離線快取 Service Worker
- `icon.svg` — 向量主畫面圖示
