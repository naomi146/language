// 本機 (localStorage) 資料層。
// 原版靠 Cloudflare Worker + D1 + GitHub 登入做雲端同步；新版改由 cloud.ts
// 透過 claude.ai 頁面的私人資料庫同步（每位使用者一份、只有本人看得到）。
// 這裡保留原本的函式名稱與資料格式（la-* key 不變），舊的本機進度可以直接沿用。
// 每次寫入後呼叫 notifyChange()，讓 cloud.ts 排程上傳。

import { backfillEvents, mergeEvents } from './daily.js';
import type { ActivityEvent } from './daily.js';
import { applyWordAnswers } from './review.js';
import { buildBackup, mergeBackup } from './backup.js';
import type { LocalData, MergeReport, ProgressBackup } from './backup.js';
import { bookmarkKey } from './bookmarks.js';
import type { BookmarkMap } from './bookmarks.js';

export type { ActivityEvent, BookmarkMap, LocalData, MergeReport, ProgressBackup };
export type ProgressMap = Record<string, { done: boolean; updatedAt: string }>;

export interface QuizResult {
  language: string;
  category: string;
  score: number;
  total: number;
  createdAt: string;
  /** 測驗難度：'all' 或單一等級（N5–N1 / A1–B2）。舊紀錄無此欄位，視為全部等級。 */
  level?: string;
}

export interface WordAnswer {
  wordKey: string;
  correct: boolean;
}

export type WordStatsMap = Record<string, { wrongCount: number; learned: boolean }>;

const LS_PROGRESS = 'la-progress';
const LS_QUIZ = 'la-quiz';
const LS_WORDSTATS = 'la-wordstats';
const LS_ACTIVITY = 'la-activity';
const LS_BOOKMARKS = 'la-bookmarks';

// 記憶體副本：localStorage 不可用（無痕模式、沙盒）時仍能正常使用。
const memory = new Map<string, unknown>();

function readLocal<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (raw) return JSON.parse(raw) as T;
  } catch {
    /* fall through */
  }
  return memory.has(key) ? (structuredClone(memory.get(key)) as T) : fallback;
}

function writeLocal(key: string, value: unknown): void {
  memory.set(key, structuredClone(value));
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // storage full / unavailable: memory copy still works
  }
}

function isRecord(v: unknown): v is Record<string, unknown> {
  return typeof v === 'object' && v !== null && !Array.isArray(v);
}

// ---------- 變更通知（cloud.ts 訂閱） ----------

const changeListeners = new Set<() => void>();
export function onLocalChange(fn: () => void): () => void {
  changeListeners.add(fn);
  return () => changeListeners.delete(fn);
}
function notifyChange(): void {
  for (const fn of changeListeners) {
    try {
      fn();
    } catch {
      /* ignore */
    }
  }
}

// ---------- 進度 ----------

export async function loadProgress(): Promise<ProgressMap> {
  const local = readLocal<ProgressMap>(LS_PROGRESS, {});
  return isRecord(local) ? local : {};
}

export function setProgress(key: string, done: boolean, updatedAt?: string): void {
  const local = readLocal<ProgressMap>(LS_PROGRESS, {});
  local[key] = { done, updatedAt: updatedAt ?? new Date().toISOString() };
  writeLocal(LS_PROGRESS, local);
  notifyChange();
}

// ---------- 測驗成績 ----------

const quizKey = (r: QuizResult) =>
  `${r.language}|${r.category}|${r.level || 'all'}|${r.score}|${r.total}|${r.createdAt}`;

export async function loadQuizResults(): Promise<QuizResult[]> {
  const local = readLocal<QuizResult[]>(LS_QUIZ, []);
  const list = Array.isArray(local) ? [...local] : [];
  list.sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1));
  return list;
}

export function saveQuiz(result: QuizResult, wordAnswers: WordAnswer[]): void {
  const local = readLocal<QuizResult[]>(LS_QUIZ, []);
  if (!local.some((r) => quizKey(r) === quizKey(result))) {
    local.push(result);
    writeLocal(LS_QUIZ, local);
  }
  // 同步更新單字統計：答錯累計、答對標記已學會（移出待複習）
  if (wordAnswers.length > 0) {
    const stats = readLocal<WordStatsMap>(LS_WORDSTATS, {});
    writeLocal(LS_WORDSTATS, applyWordAnswers(stats, result.language, wordAnswers));
  }
  notifyChange();
}

// ---------- 單字統計 ----------

export async function loadWordStats(): Promise<WordStatsMap> {
  const local = readLocal<WordStatsMap>(LS_WORDSTATS, {});
  return isRecord(local) ? local : {};
}

/** 「標記為已學會」用：更新單字統計。 */
export function setWordLearned(lang: string, wordKey: string, learned: boolean): void {
  const stats = readLocal<WordStatsMap>(LS_WORDSTATS, {});
  const key = `${lang}:${wordKey}`;
  const cur = stats[key] ?? { wrongCount: 0, learned: false };
  cur.learned = learned;
  stats[key] = cur;
  writeLocal(LS_WORDSTATS, stats);
  notifyChange();
}

// ---------- 重點標記 ----------

export function loadBookmarks(): BookmarkMap {
  const local = readLocal<BookmarkMap>(LS_BOOKMARKS, {});
  return isRecord(local) ? local : {};
}

/** 設定單一項目重點標記（含取消 tombstone 與更新時間，供備份與同步合併）。 */
export function setBookmark(
  lang: string,
  section: string,
  itemKey: string,
  bookmarked: boolean,
  updatedAt: string,
): BookmarkMap {
  const map = loadBookmarks();
  map[bookmarkKey(lang, section, itemKey)] = { bookmarked, updatedAt };
  writeLocal(LS_BOOKMARKS, map);
  notifyChange();
  return map;
}

// ---------- 每日學習活動 ----------

export function loadActivity(): ActivityEvent[] {
  const local = readLocal<ActivityEvent[]>(LS_ACTIVITY, []);
  return Array.isArray(local) ? local : [];
}

/** 記錄一筆每日活動事件（id 去重），回傳更新後的完整清單。 */
export function recordActivity(event: ActivityEvent): ActivityEvent[] {
  const merged = mergeEvents(loadActivity(), [event]);
  writeLocal(LS_ACTIVITY, merged);
  notifyChange();
  return merged;
}

/** 以既有進度/成績的日期回填每日活動（確定性 id 去重）。無日期的紀錄不回填。 */
export function backfillActivity(progress: ProgressMap, results: QuizResult[]): ActivityEvent[] {
  const merged = mergeEvents(loadActivity(), backfillEvents(progress, results));
  writeLocal(LS_ACTIVITY, merged);
  return merged;
}

// ---------- 寵物（新功能：完成學習單元累積點數，兌換服裝） ----------

const LS_PETS = 'la-pets';

export interface PetState {
  /** 目前陪你的寵物 id */
  active: string;
  /** 已花掉的點數 */
  spent: number;
  /** 各寵物已兌換的服裝 id */
  owned: Record<string, string[]>;
  /** 各寵物各部位目前穿戴的服裝 id（head / face / neck） */
  equipped: Record<string, Record<string, string>>;
  /** 已兌換的寵物頁背景與目前使用的背景 */
  bgOwned: string[];
  bg: string;
  updatedAt: string;
}

export const EMPTY_PETS: PetState = { active: 'bear', spent: 0, owned: {}, equipped: {}, bgOwned: [], bg: 'default', updatedAt: '' };

/** 已下架的衣服（2026-12-19 拿掉衣服兌換）：讀資料時移除，並退回兌換點數。 */
const RETIRED_ITEMS = new Set(['tshirt', 'stripes', 'hoodie', 'coat', 'puffer', 'raincoat', 'overalls', 'yukata', 'sailor', 'xmas', 'dress', 'labcoat']);
const RETIRED_REFUND = 60;

export function normalizePets(v: unknown): PetState {
  if (!isRecord(v)) return { ...EMPTY_PETS };
  const owned: Record<string, string[]> = {};
  let refund = 0;
  if (isRecord(v.owned)) {
    for (const [k, arr] of Object.entries(v.owned)) {
      if (!Array.isArray(arr)) continue;
      const ids = arr.filter((x): x is string => typeof x === 'string');
      refund += ids.filter((x) => RETIRED_ITEMS.has(x)).length * RETIRED_REFUND;
      owned[k] = ids.filter((x) => !RETIRED_ITEMS.has(x));
    }
  }
  const equipped: Record<string, Record<string, string>> = {};
  if (isRecord(v.equipped)) {
    for (const [k, slots] of Object.entries(v.equipped)) {
      if (!isRecord(slots)) continue;
      equipped[k] = {};
      for (const [slot, id] of Object.entries(slots)) if (typeof id === 'string' && slot !== 'body' && !RETIRED_ITEMS.has(id)) equipped[k][slot] = id;
    }
  }
  const spent0 = typeof v.spent === 'number' && v.spent >= 0 ? Math.floor(v.spent) : 0;
  return {
    active: typeof v.active === 'string' && v.active ? v.active : 'bear',
    spent: Math.max(0, spent0 - refund),
    owned,
    equipped,
    bgOwned: Array.isArray(v.bgOwned) ? v.bgOwned.filter((x): x is string => typeof x === 'string') : [],
    bg: typeof v.bg === 'string' && v.bg ? v.bg : 'default',
    updatedAt: typeof v.updatedAt === 'string' ? v.updatedAt : '',
  };
}

export function loadPets(): PetState {
  return normalizePets(readLocal<unknown>(LS_PETS, null));
}

export function savePets(next: PetState): PetState {
  const v = { ...next, updatedAt: new Date().toISOString() };
  writeLocal(LS_PETS, v);
  notifyChange();
  return v;
}

/** 合併另一份寵物資料（雲端或備份）：較新者勝。回傳是否有更新。 */
export function mergePets(other: unknown): boolean {
  const o = normalizePets(other);
  const cur = loadPets();
  if (o.updatedAt && o.updatedAt > cur.updatedAt) {
    writeLocal(LS_PETS, o);
    return true;
  }
  return false;
}


// ---------- 錯題集（新功能：單字以外的測驗錯題） ----------

const LS_MISTAKES = 'la-mistakes';

export interface Mistake {
  id: string;
  lang: string;
  category: string;
  q: string;
  options: string[];
  answer: number;
  explain: string;
  source: string;
  audioText?: string;
  level?: string;
  /** 最近一次選的答案 */
  picked: number;
  wrongCount: number;
  /** 已掌握：不再顯示在待複習 */
  mastered: boolean;
  updatedAt: string;
}
export type MistakeMap = Record<string, Mistake>;

/** 同一題（題幹＋選項，不論選項順序）算同一個 id。 */
export function mistakeId(lang: string, category: string, q: string, options: string[]): string {
  const s = `${lang}|${category}|${q}|${[...options].sort().join('|')}`;
  let h1 = 0x811c9dc5;
  let h2 = 0x01000193;
  for (let i = 0; i < s.length; i++) {
    const c = s.charCodeAt(i);
    h1 = Math.imul(h1 ^ c, 16777619);
    h2 = Math.imul(h2 + c, 2246822519) ^ (h2 >>> 13);
  }
  return (h1 >>> 0).toString(36) + (h2 >>> 0).toString(36);
}

export function normalizeMistakes(v: unknown): MistakeMap {
  const out: MistakeMap = {};
  if (!isRecord(v)) return out;
  for (const [id, m] of Object.entries(v)) {
    if (!isRecord(m) || typeof m.q !== 'string' || !Array.isArray(m.options)) continue;
    const options = m.options.filter((x): x is string => typeof x === 'string');
    const answer = typeof m.answer === 'number' ? m.answer : -1;
    if (options.length < 2 || answer < 0 || answer >= options.length) continue;
    out[id] = {
      id,
      lang: typeof m.lang === 'string' ? m.lang : '',
      category: typeof m.category === 'string' ? m.category : '',
      q: m.q,
      options,
      answer,
      explain: typeof m.explain === 'string' ? m.explain : '',
      source: typeof m.source === 'string' ? m.source : '',
      audioText: typeof m.audioText === 'string' && m.audioText ? m.audioText : undefined,
      level: typeof m.level === 'string' && m.level ? m.level : undefined,
      picked: typeof m.picked === 'number' ? m.picked : -1,
      wrongCount: typeof m.wrongCount === 'number' && m.wrongCount > 0 ? Math.floor(m.wrongCount) : 1,
      mastered: m.mastered === true,
      updatedAt: typeof m.updatedAt === 'string' ? m.updatedAt : '',
    };
  }
  return out;
}

export function loadMistakes(): MistakeMap {
  return normalizeMistakes(readLocal<unknown>(LS_MISTAKES, null));
}

function saveMistakes(map: MistakeMap): MistakeMap {
  writeLocal(LS_MISTAKES, map);
  notifyChange();
  return map;
}

/** 測驗結束時記錄：答錯的題目加入錯題集（次數 +1）；之前錯過、這次答對的題目標記已掌握。 */
export function recordMistakes(
  lang: string,
  category: string,
  answers: { q: string; options: string[]; answer: number; explain: string; source: string; audioText?: string; level?: string; picked: number | null }[],
): MistakeMap {
  const map = loadMistakes();
  const now = new Date().toISOString();
  let changed = false;
  for (const a of answers) {
    const id = mistakeId(lang, category, a.q, a.options);
    const cur = map[id];
    const correct = a.picked === a.answer;
    if (correct) {
      if (cur && !cur.mastered) {
        map[id] = { ...cur, mastered: true, updatedAt: now };
        changed = true;
      }
      continue;
    }
    map[id] = {
      id,
      lang,
      category,
      q: a.q,
      options: [...a.options],
      answer: a.answer,
      explain: a.explain,
      source: a.source,
      audioText: a.audioText,
      level: a.level,
      picked: a.picked ?? -1,
      wrongCount: (cur?.wrongCount ?? 0) + 1,
      mastered: false,
      updatedAt: now,
    };
    changed = true;
  }
  return changed ? saveMistakes(map) : map;
}

export function setMistakeMastered(id: string, mastered: boolean): MistakeMap {
  const map = loadMistakes();
  if (!map[id]) return map;
  map[id] = { ...map[id], mastered, updatedAt: new Date().toISOString() };
  return saveMistakes(map);
}

/** 合併另一份錯題集（雲端、備份或其他裝置）：每一題較新者勝。回傳是否有更新。 */
export function mergeMistakes(other: unknown): boolean {
  const o = normalizeMistakes(other);
  const map = loadMistakes();
  let changed = false;
  for (const [id, m] of Object.entries(o)) {
    const cur = map[id];
    if (!cur || (m.updatedAt && m.updatedAt > cur.updatedAt)) {
      map[id] = m;
      changed = true;
    }
  }
  if (changed) writeLocal(LS_MISTAKES, map);
  return changed;
}

/** 某語言目前還沒掌握的錯題，答錯次數多、最近的排前面。 */
export function openMistakes(map: MistakeMap, lang: string): Mistake[] {
  return Object.values(map)
    .filter((m) => m.lang === lang && !m.mastered)
    .sort((a, b) => b.wrongCount - a.wrongCount || (a.updatedAt < b.updatedAt ? 1 : -1));
}

// ---------- 整份本機資料（備份、同步共用） ----------

export function readLocalData(): LocalData {
  return {
    progress: readLocal<ProgressMap>(LS_PROGRESS, {}),
    quizResults: readLocal<QuizResult[]>(LS_QUIZ, []),
    wordStats: readLocal<WordStatsMap>(LS_WORDSTATS, {}),
    activity: loadActivity(),
    bookmarks: loadBookmarks(),
  };
}

function writeLocalData(data: LocalData): void {
  writeLocal(LS_PROGRESS, data.progress);
  writeLocal(LS_QUIZ, data.quizResults);
  writeLocal(LS_WORDSTATS, data.wordStats);
  writeLocal(LS_ACTIVITY, data.activity);
  writeLocal(LS_BOOKMARKS, data.bookmarks);
}

/** 合併一份備份格式的資料進本機（匯入備份與雲端同步共用），回傳合併後資料與報告。 */
export function mergeIntoLocal(backup: ProgressBackup, notify = true): { data: LocalData; report: MergeReport } {
  const { merged, report } = mergeBackup(readLocalData(), backup);
  merged.activity = mergeEvents(merged.activity, backfillEvents(merged.progress, merged.quizResults));
  writeLocalData(merged);
  if (notify) notifyChange();
  return { data: merged, report };
}

/** 組裝目前本機資料的備份物件。 */
export function exportBackup(): ProgressBackup & { pets: PetState; mistakes: MistakeMap } {
  return { ...buildBackup(readLocalData(), new Date().toISOString()), pets: loadPets(), mistakes: loadMistakes() };
}

/** 匯入備份：呼叫端須先以 parseBackup 驗證。 */
export function importBackup(backup: ProgressBackup, pets?: unknown, mistakes?: unknown): { data: LocalData; report: MergeReport } {
  if (pets) mergePets(pets);
  if (mistakes) mergeMistakes(mistakes);
  return mergeIntoLocal(backup);
}
