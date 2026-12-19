-- 語言學習 App：UID＋密碼同步用的資料表（可重複執行）
CREATE TABLE IF NOT EXISTS accounts (
  uid TEXT PRIMARY KEY,
  pw_hash TEXT NOT NULL,
  pw_salt TEXT NOT NULL,
  pw_iter INTEGER NOT NULL,
  fail_count INTEGER NOT NULL DEFAULT 0,
  fail_until INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS sessions (
  token_hash TEXT PRIMARY KEY,
  uid TEXT NOT NULL,
  expires_at INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_sessions_uid ON sessions(uid);
CREATE TABLE IF NOT EXISTS sync_data (
  uid TEXT PRIMARY KEY,
  version INTEGER NOT NULL,
  enc TEXT NOT NULL,
  payload TEXT NOT NULL,
  updated_at TEXT NOT NULL
);
