// UID＋密碼同步（新功能）：搭配 worker/sync-worker.js（Cloudflare Worker）。
// 伺服器網址寫在 config.js 的 window.LANG_SYNC_URL；沒設定時這個功能顯示「尚未設定」。
// 同步方式：整份備份（含寵物、錯題集）壓縮後上傳；先讀雲端合併再寫回，用版本號避免互相覆蓋。

import * as api from './api.js';
import type { LocalData } from './api.js';
import { parseBackup } from './backup.js';

export type AccountState = 'off' | 'signedout' | 'syncing' | 'synced' | 'error';

const LS_ACCOUNT = 'la-account';

interface Saved {
  uid: string;
  token: string;
  version: number;
  lastSync: string;
}

let saved: Saved | null = load();
let state: AccountState = 'off';
let message = '';
let timer: ReturnType<typeof setTimeout> | null = null;
let running = false;
let again = false;
let applying = false;
const listeners = new Set<() => void>();
let onRemote: ((d: LocalData) => void) | null = null;

function load(): Saved | null {
  try {
    const v = JSON.parse(localStorage.getItem(LS_ACCOUNT) || 'null');
    if (v && typeof v.uid === 'string' && typeof v.token === 'string') {
      return { uid: v.uid, token: v.token, version: Number(v.version) || 0, lastSync: typeof v.lastSync === 'string' ? v.lastSync : '' };
    }
  } catch {
    /* ignore */
  }
  return null;
}
function store(v: Saved | null): void {
  saved = v;
  try {
    if (v) localStorage.setItem(LS_ACCOUNT, JSON.stringify(v));
    else localStorage.removeItem(LS_ACCOUNT);
  } catch {
    /* ignore */
  }
}

export function syncUrl(): string {
  const u = (window as unknown as { LANG_SYNC_URL?: string }).LANG_SYNC_URL;
  return typeof u === 'string' ? u.trim().replace(/\/+$/, '') : '';
}

function set(s: AccountState, msg = ''): void {
  state = s;
  message = msg;
  for (const fn of listeners) fn();
}

export function accountInfo(): { state: AccountState; message: string; uid: string; lastSync: string; configured: boolean } {
  return { state, message, uid: saved?.uid ?? '', lastSync: saved?.lastSync ?? '', configured: !!syncUrl() };
}

export function onAccount(fn: () => void): () => void {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

class HttpError extends Error {
  constructor(
    public status: number,
    message: string,
    public body: Record<string, unknown> = {},
  ) {
    super(message);
  }
}

async function call(method: string, path: string, body?: unknown, token?: string): Promise<Record<string, unknown>> {
  const base = syncUrl();
  if (!base) throw new HttpError(0, '同步伺服器尚未設定');
  let res: Response;
  try {
    res = await fetch(base + path, {
      method,
      headers: { 'Content-Type': 'application/json', ...(token ? { Authorization: `Bearer ${token}` } : {}) },
      body: body === undefined ? undefined : JSON.stringify(body),
    });
  } catch {
    throw new HttpError(0, '連不上同步伺服器，請檢查網路');
  }
  let data: Record<string, unknown> = {};
  try {
    data = (await res.json()) as Record<string, unknown>;
  } catch {
    /* ignore */
  }
  if (!res.ok) throw new HttpError(res.status, typeof data.error === 'string' ? data.error : `同步失敗（${res.status}）`, data);
  return data;
}

// ---------- 壓縮 ----------

const hasGzip = typeof (globalThis as any).CompressionStream === 'function' && typeof (globalThis as any).DecompressionStream === 'function';

async function streamBytes(stream: ReadableStream<Uint8Array>): Promise<Uint8Array> {
  const buf = await new Response(stream).arrayBuffer();
  return new Uint8Array(buf);
}
function toB64(a: Uint8Array): string {
  let s = '';
  for (let i = 0; i < a.length; i += 0x8000) s += String.fromCharCode(...a.subarray(i, i + 0x8000));
  return btoa(s);
}
function fromB64(s: string): Uint8Array {
  const bin = atob(s);
  const a = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) a[i] = bin.charCodeAt(i);
  return a;
}

async function pack(text: string): Promise<{ enc: 'json' | 'gzip'; payload: string }> {
  if (!hasGzip) return { enc: 'json', payload: text };
  const cs = new (globalThis as any).CompressionStream('gzip');
  const out = await streamBytes(new Blob([text]).stream().pipeThrough(cs));
  return { enc: 'gzip', payload: toB64(out) };
}
async function unpack(enc: unknown, payload: unknown): Promise<string> {
  if (typeof payload !== 'string') return '';
  if (enc !== 'gzip') return payload;
  const ds = new (globalThis as any).DecompressionStream('gzip');
  const out = await streamBytes(new Blob([fromB64(payload) as unknown as BlobPart]).stream().pipeThrough(ds));
  return new TextDecoder().decode(out);
}

// ---------- 同步 ----------

async function mergeRemote(enc: unknown, payload: unknown): Promise<void> {
  const text = await unpack(enc, payload);
  if (!text) return;
  const backup = parseBackup(text);
  const raw = JSON.parse(text) as { pets?: unknown; mistakes?: unknown };
  applying = true;
  try {
    if (raw.pets) api.mergePets(raw.pets);
    if (raw.mistakes) api.mergeMistakes(raw.mistakes);
    const { data } = api.mergeIntoLocal(backup, false);
    onRemote?.(data);
  } finally {
    applying = false;
  }
}

async function runSync(): Promise<void> {
  if (!saved || !syncUrl()) return;
  if (running) {
    again = true;
    return;
  }
  running = true;
  set('syncing');
  try {
    const cur = saved;
    const remote = await call('GET', '/api/sync', undefined, cur.token);
    let version = Number(remote.version) || 0;
    if (version > 0) await mergeRemote(remote.enc, remote.payload);
    for (let attempt = 0; attempt < 3; attempt++) {
      const body = await pack(JSON.stringify(api.exportBackup()));
      try {
        const r = await call('PUT', '/api/sync', { baseVersion: version, ...body }, cur.token);
        version = Number(r.version) || version + 1;
        break;
      } catch (e) {
        if (e instanceof HttpError && e.status === 409) {
          version = Number(e.body.version) || 0;
          if (version > 0) await mergeRemote(e.body.enc, e.body.payload);
          continue;
        }
        throw e;
      }
    }
    if (saved && saved.uid === cur.uid) store({ ...saved, version, lastSync: new Date().toISOString() });
    set('synced');
  } catch (e) {
    if (e instanceof HttpError && e.status === 401) {
      store(null);
      set('signedout', '登入已失效，請重新登入');
    } else {
      set('error', e instanceof Error ? e.message : '同步失敗');
      schedule(30000);
    }
  } finally {
    running = false;
    if (again) {
      again = false;
      schedule(500);
    }
  }
}

function schedule(ms = 2500): void {
  if (!saved || !syncUrl()) return;
  if (timer) clearTimeout(timer);
  timer = setTimeout(() => {
    timer = null;
    void runSync();
  }, ms);
}

export function syncNow(): Promise<void> {
  if (timer) clearTimeout(timer);
  timer = null;
  return runSync();
}

/** 開頁時呼叫：有登入就同步，之後本機一有變更就延遲上傳，切回頁面時再拉一次。 */
export function initAccount(remote: (d: LocalData) => void): void {
  onRemote = remote;
  if (!syncUrl()) {
    set('off');
    return;
  }
  set(saved ? 'synced' : 'signedout');
  api.onLocalChange(() => {
    if (!applying) schedule();
  });
  if (typeof document !== 'undefined' && typeof document.addEventListener === 'function') {
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'visible') schedule(300);
    });
  }
  if (saved) void runSync();
}

export async function register(password: string): Promise<string> {
  const r = await call('POST', '/api/register', { password });
  const uid = String(r.uid);
  store({ uid, token: String(r.token), version: 0, lastSync: '' });
  await syncNow();
  return uid;
}

export async function login(uid: string, password: string): Promise<void> {
  const r = await call('POST', '/api/login', { uid, password });
  store({ uid: String(r.uid), token: String(r.token), version: 0, lastSync: '' });
  await syncNow();
}

export async function changePassword(oldPassword: string, newPassword: string): Promise<void> {
  if (!saved) throw new Error('請先登入');
  await call('POST', '/api/password', { oldPassword, newPassword }, saved.token);
}

export async function logout(): Promise<void> {
  const cur = saved;
  store(null);
  set('signedout');
  if (cur) {
    try {
      await call('POST', '/api/logout', undefined, cur.token);
    } catch {
      /* 本機已登出即可 */
    }
  }
}
