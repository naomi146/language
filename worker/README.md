# UID 帳號同步伺服器

讓語言學習 App 用「UID＋自己設定的密碼」在不同裝置同步進度、錯題集和寵物。
伺服器跑在 Cloudflare Workers（免費方案就夠用），資料存在 Cloudflare D1。密碼只存雜湊值，伺服器看不到原始密碼。

## 用網頁後台部署（不用裝任何程式）

1. 登入 Cloudflare 後台，左側選 **Storage & Databases → D1 SQL Database → Create**，名稱填 `language-sync`。
2. 打開剛建立的資料庫，進 **Console**，把本資料夾 `schema.sql` 的內容整段貼上，按 **Execute**。
3. 左側選 **Workers & Pages → Create → Create Worker**，名稱填 `language-sync`，按 **Deploy**。
4. 按 **Edit code**，把 `sync-worker.js` 的內容整段貼上取代原本的程式，按 **Deploy**。
5. 回到這個 Worker 的 **Settings → Bindings → Add → D1 database**：Variable name 填 `DB`，資料庫選 `language-sync`，儲存。
6. 複製 Worker 的網址（像 `https://language-sync.你的名稱.workers.dev`），填進網站根目錄 `config.js` 的 `window.LANG_SYNC_URL`。

完成後打開 App →「統計與備份」→「備份與同步」，就能建立帳號（會給你一組 UID），其他裝置用 UID＋密碼登入即可。

## 用指令部署（選用）

```bash
npx wrangler login
npx wrangler d1 create language-sync          # 把輸出的 database_id 填進 wrangler.toml
npx wrangler d1 execute language-sync --remote --file=schema.sql
npx wrangler deploy
```

## 安全設計

- 密碼以 PBKDF2-SHA256（10 萬次、隨機 salt）雜湊後才存。
- 同一個 UID 連續輸錯 8 次密碼會鎖 15 分鐘。
- 登入後用隨機 token（伺服器只存它的雜湊），一年有效；改密碼會讓其他裝置全部登出。
- 兩台裝置同時寫入時用版本號檢查，App 會先合併雲端資料再寫回，不會互相蓋掉。
