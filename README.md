# 語言學習 App（新版介面）

日文、英文、西班牙文的單字、文法、聽力、閱讀、影片、小說，附測驗、待複習、重點標記、每日統計、進度備份，以及寵物與兌換商店。

- 直接把這個資料夾的內容放到 GitHub Pages 即可（入口是 `index.html`，不需要 build）。
- `app/` 是編譯好的程式，`data/` 是教材 JSON，`source/` 是 TypeScript 原始碼（`tsc -p source/tsconfig.json` 會輸出到 `app/`，需先把 tsconfig 的 outDir 改成 `../app`）。
- 進度存在瀏覽器裡（localStorage）。要在不同裝置同步，可用「UID 帳號同步」：先照 `worker/README.md` 把同步伺服器部署到 Cloudflare（免費），再把網址填進 `config.js`。也可以用「統計與備份 → 備份與同步」匯出、匯入備份檔。
- 寵物圖片在 `app/pets/`，開場小熊在 `app/bear-peek.webp`，加入主畫面的圖示是 `apple-touch-icon.png`。

## 不同步版本（nosync/）

`nosync/` 是同一個 App 的「本機版」：沒有 UID 帳號同步，進度只存在這台裝置的瀏覽器裡，而且和上一層可同步的版本分開存放（瀏覽器儲存的名稱前面加上 `nosync:`），兩邊互不影響。網址是 https://naomi146.github.io/language/nosync/ 。更新 App 時，`app/` 和 `data/` 要一起複製到 `nosync/`；`nosync/config.js` 和 `nosync/index.html` 保持各自的設定。
