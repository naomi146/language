// 語言學習 App：UID＋密碼同步伺服器（Cloudflare Worker＋D1）。
// 密碼只存 PBKDF2 雜湊；登入後拿到 token，進度以整包（可 gzip）存放，用版本號避免兩台裝置互相覆蓋。
//
// API（全部 JSON，錯誤格式 { error: "說明" }）：
//   POST /api/register  { password }            → { uid, token }
//   POST /api/login     { uid, password }       → { uid, token }
//   POST /api/logout    （Bearer token）         → { ok }
//   POST /api/password  { oldPassword, newPassword }（Bearer）→ { ok }
//   GET  /api/sync      （Bearer）               → { version, enc, payload, updatedAt }（沒有資料時 version 0）
//   PUT  /api/sync      { baseVersion, enc, payload }（Bearer）→ { version, updatedAt }；版本不符回 409 並附上最新資料

const ITER = 100000;
const TOKEN_DAYS = 365;
const MAX_PAYLOAD = 1_800_000;
const UID_CHARS = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';

const enc = new TextEncoder();

function b64(buf) {
  let s = '';
  const a = new Uint8Array(buf);
  for (let i = 0; i < a.length; i++) s += String.fromCharCode(a[i]);
  return btoa(s);
}
function unb64(s) {
  const bin = atob(s);
  const a = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) a[i] = bin.charCodeAt(i);
  return a;
}
function randomBytes(n) {
  const a = new Uint8Array(n);
  crypto.getRandomValues(a);
  return a;
}
async function sha256(s) {
  return b64(await crypto.subtle.digest('SHA-256', enc.encode(s)));
}
async function pbkdf2(password, salt, iter) {
  const key = await crypto.subtle.importKey('raw', enc.encode(password), 'PBKDF2', false, ['deriveBits']);
  const bits = await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt, iterations: iter }, key, 256);
  return b64(bits);
}
function safeEqual(a, b) {
  if (a.length !== b.length) return false;
  let d = 0;
  for (let i = 0; i < a.length; i++) d |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return d === 0;
}
function newUid() {
  const r = randomBytes(8);
  let s = '';
  for (let i = 0; i < 8; i++) s += UID_CHARS[r[i] % UID_CHARS.length];
  return `${s.slice(0, 4)}-${s.slice(4)}`;
}
function normUid(v) {
  return String(v || '').toUpperCase().replace(/[^A-Z0-9]/g, '').replace(/^(.{4})(.{4})$/, '$1-$2');
}

function cors(env, req) {
  const allow = (env.ALLOWED_ORIGINS || '*').split(',').map((s) => s.trim()).filter(Boolean);
  const origin = req.headers.get('Origin') || '';
  const ok = allow.includes('*') ? '*' : allow.includes(origin) ? origin : allow[0] || '*';
  return {
    'Access-Control-Allow-Origin': ok,
    'Access-Control-Allow-Methods': 'GET, POST, PUT, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization',
    'Access-Control-Max-Age': '86400',
    Vary: 'Origin',
  };
}
function json(body, status, h) {
  return new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json; charset=utf-8', ...h } });
}

async function readBody(req) {
  try {
    const t = await req.text();
    if (t.length > MAX_PAYLOAD + 10000) return null;
    return JSON.parse(t);
  } catch {
    return null;
  }
}

async function issueToken(db, uid) {
  const token = b64(randomBytes(32)).replace(/[+/=]/g, (c) => ({ '+': '-', '/': '_', '=': '' })[c]);
  const exp = Date.now() + TOKEN_DAYS * 86400000;
  await db.prepare('INSERT INTO sessions (token_hash, uid, expires_at) VALUES (?, ?, ?)').bind(await sha256(token), uid, exp).run();
  return token;
}

async function auth(db, req) {
  const m = (req.headers.get('Authorization') || '').match(/^Bearer (.+)$/);
  if (!m) return null;
  const row = await db.prepare('SELECT uid, expires_at FROM sessions WHERE token_hash = ?').bind(await sha256(m[1])).first();
  if (!row || row.expires_at < Date.now()) return null;
  return { uid: row.uid, tokenHash: await sha256(m[1]) };
}

function checkPassword(p) {
  return typeof p === 'string' && p.length >= 6 && p.length <= 200;
}

export default {
  async fetch(req, env) {
    const h = cors(env, req);
    if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: h });
    const db = env.DB;
    if (!db) return json({ error: '同步伺服器尚未連上資料庫（D1 綁定名稱要叫 DB）' }, 500, h);
    const path = new URL(req.url).pathname.replace(/\/+$/, '');
    try {
      if (path === '/api/register' && req.method === 'POST') {
        const b = await readBody(req);
        if (!b || !checkPassword(b.password)) return json({ error: '密碼至少要 6 個字' }, 400, h);
        let uid = '';
        for (let i = 0; i < 6 && !uid; i++) {
          const u = newUid();
          const exists = await db.prepare('SELECT uid FROM accounts WHERE uid = ?').bind(u).first();
          if (!exists) uid = u;
        }
        if (!uid) return json({ error: '暫時無法建立帳號，請再試一次' }, 503, h);
        const salt = randomBytes(16);
        await db
          .prepare('INSERT INTO accounts (uid, pw_hash, pw_salt, pw_iter, created_at) VALUES (?, ?, ?, ?, ?)')
          .bind(uid, await pbkdf2(b.password, salt, ITER), b64(salt), ITER, new Date().toISOString())
          .run();
        return json({ uid, token: await issueToken(db, uid) }, 200, h);
      }

      if (path === '/api/login' && req.method === 'POST') {
        const b = await readBody(req);
        const uid = normUid(b?.uid);
        if (!uid || typeof b?.password !== 'string') return json({ error: '請輸入 UID 和密碼' }, 400, h);
        const acc = await db.prepare('SELECT * FROM accounts WHERE uid = ?').bind(uid).first();
        if (!acc) return json({ error: 'UID 或密碼不正確' }, 401, h);
        if (acc.fail_until > Date.now()) return json({ error: '嘗試太多次，請 15 分鐘後再試' }, 429, h);
        const hash = await pbkdf2(b.password, unb64(acc.pw_salt), acc.pw_iter);
        if (!safeEqual(hash, acc.pw_hash)) {
          const n = acc.fail_count + 1;
          await db
            .prepare('UPDATE accounts SET fail_count = ?, fail_until = ? WHERE uid = ?')
            .bind(n >= 8 ? 0 : n, n >= 8 ? Date.now() + 15 * 60000 : 0, uid)
            .run();
          return json({ error: 'UID 或密碼不正確' }, 401, h);
        }
        if (acc.fail_count) await db.prepare('UPDATE accounts SET fail_count = 0, fail_until = 0 WHERE uid = ?').bind(uid).run();
        await db.prepare('DELETE FROM sessions WHERE uid = ? AND expires_at < ?').bind(uid, Date.now()).run();
        return json({ uid, token: await issueToken(db, uid) }, 200, h);
      }

      const who = await auth(db, req);
      if (!who) return json({ error: '登入已失效，請重新登入' }, 401, h);

      if (path === '/api/logout' && req.method === 'POST') {
        await db.prepare('DELETE FROM sessions WHERE token_hash = ?').bind(who.tokenHash).run();
        return json({ ok: true }, 200, h);
      }

      if (path === '/api/password' && req.method === 'POST') {
        const b = await readBody(req);
        if (!b || !checkPassword(b.newPassword)) return json({ error: '新密碼至少要 6 個字' }, 400, h);
        const acc = await db.prepare('SELECT * FROM accounts WHERE uid = ?').bind(who.uid).first();
        const hash = await pbkdf2(String(b.oldPassword || ''), unb64(acc.pw_salt), acc.pw_iter);
        if (!safeEqual(hash, acc.pw_hash)) return json({ error: '原本的密碼不正確' }, 401, h);
        const salt = randomBytes(16);
        await db
          .prepare('UPDATE accounts SET pw_hash = ?, pw_salt = ?, pw_iter = ? WHERE uid = ?')
          .bind(await pbkdf2(b.newPassword, salt, ITER), b64(salt), ITER, who.uid)
          .run();
        // 其他裝置的登入全部登出，只留這一台
        await db.prepare('DELETE FROM sessions WHERE uid = ? AND token_hash != ?').bind(who.uid, who.tokenHash).run();
        return json({ ok: true }, 200, h);
      }

      if (path === '/api/sync' && req.method === 'GET') {
        const row = await db.prepare('SELECT version, enc, payload, updated_at FROM sync_data WHERE uid = ?').bind(who.uid).first();
        if (!row) return json({ version: 0 }, 200, h);
        return json({ version: row.version, enc: row.enc, payload: row.payload, updatedAt: row.updated_at }, 200, h);
      }

      if (path === '/api/sync' && req.method === 'PUT') {
        const b = await readBody(req);
        if (!b || typeof b.payload !== 'string' || !['json', 'gzip'].includes(b.enc)) return json({ error: '資料格式不正確' }, 400, h);
        if (b.payload.length > MAX_PAYLOAD) return json({ error: '資料量太大，請先匯出備份保存' }, 413, h);
        const base = Number(b.baseVersion) || 0;
        const now = new Date().toISOString();
        const row = await db.prepare('SELECT version, enc, payload, updated_at FROM sync_data WHERE uid = ?').bind(who.uid).first();
        const cur = row ? row.version : 0;
        if (cur !== base) return json({ error: 'conflict', version: cur, enc: row?.enc, payload: row?.payload, updatedAt: row?.updated_at }, 409, h);
        const next = cur + 1;
        const res = row
          ? await db
              .prepare('UPDATE sync_data SET version = ?, enc = ?, payload = ?, updated_at = ? WHERE uid = ? AND version = ?')
              .bind(next, b.enc, b.payload, now, who.uid, cur)
              .run()
          : await db
              .prepare('INSERT OR IGNORE INTO sync_data (uid, version, enc, payload, updated_at) VALUES (?, ?, ?, ?, ?)')
              .bind(who.uid, next, b.enc, b.payload, now)
              .run();
        if (!res.meta || res.meta.changes !== 1) {
          const again = await db.prepare('SELECT version, enc, payload, updated_at FROM sync_data WHERE uid = ?').bind(who.uid).first();
          return json({ error: 'conflict', version: again?.version ?? 0, enc: again?.enc, payload: again?.payload, updatedAt: again?.updated_at }, 409, h);
        }
        return json({ version: next, updatedAt: now }, 200, h);
      }

      return json({ error: '找不到這個 API' }, 404, h);
    } catch (e) {
      console.error('sync error', path, e);
      return json({ error: '伺服器暫時出錯，請稍後再試' }, 500, h);
    }
  },
};
