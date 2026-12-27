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

## iPhone「捷徑 (Shortcuts)」每次付費自動跳出／截圖自動入帳

### 🌟 最推薦：手機背後輕點兩下 → 自動截圖 → 自動分析直接入帳（全電子錢包適用）
支援 **PayMe、AlipayHK、微信支付、支付寶、淘寶、PPS、八達通** 付款完成畫面，全程在 iPhone 本機離線辨識，自動略過「剩餘餘額」並精準抓出消費金額、商戶與錢包直接入帳：

1. 打開 iPhone「**捷徑**」App → 右上角點「**＋**」建立新捷徑，命名為「**截圖記帳**」。
2. 依序加入以下 4 個系統原生動作：
   - ① **拍攝截圖**（Take Screenshot）
   - ② **從影像擷取文字**（Extract Text from Image，自動接上一步的「截圖」）
   - ③ **URL 編碼**（URL Encode，編碼「影像中的文字」）
   - ④ **打開 URL**（Open URL），輸入（最後接上「經 URL 編碼的文字」變數）：
     ```
     https://ycto1204-blip.github.io/pocket-ledger/?autosave=1&rawtext=[經URL編碼的文字]
     ```
3. 打開 iPhone「**設定 → 輔助使用 → 觸控 → 背面輕點 → 點兩下**」→ 往下滑勾選「**截圖記帳**」。
4. 以後電子付款完成畫面只要輕點手機背面兩下，App 會自動分析金額、幣種（HKD/¥）、商戶與錢包並直接入帳，同時顯示結果卡供一鍵修改或撤銷。

### 方式 2（全自動免按）：Apple Pay / Apple Wallet 八達通拍卡即跳出
1. 開啟「捷徑」→ 底部「自動化」→ 點「＋」→ 選擇「**交易**」。
2. 勾選 Apple Wallet 八達通或信用卡，設為「**立即執行**」。
3. 新增動作「**URL**」與「**打開 URL**」：
   ```
   https://ycto1204-blip.github.io/pocket-ledger/?quickadd=1&wallet=octopus&currency=HKD&amount=[交易金額]&merchant=[商戶]
   ```

### 方式 3（離開付款 App 自動提示）
- 「捷徑 → 自動化 → **App** → 勾選 `PayMe` / `AlipayHK` / `微信` / `支付寶` / `淘寶` / `PPS` 的『**已關閉**』→ 打開 URL」：
  ```
  https://ycto1204-blip.github.io/pocket-ledger/?prompt=1&wallet=payme
  ```

## 檔案清單

- `index.html` — 完整自包含應用程式（零外部資源）
- `manifest.webmanifest` — iOS / PWA 主畫面清單
- `sw.js` — 離線快取 Service Worker
- `icon.svg` — 向量主畫面圖示
