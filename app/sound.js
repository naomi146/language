// 點擊音效與背景音樂：全部用 Web Audio 即時合成，不用任何音檔或現成歌曲。
export const DEFAULT_SOUND = { sfx: true, sfxVol: 0.6, bgm: true, bgmVol: 0.35, track: 0 };
export const TRACKS = [
    { name: '晨光散步', desc: '輕快的鋼琴，適合背單字' },
    { name: '雨天書房', desc: '柔和和弦加上細細雨聲' },
    { name: '星空音樂盒', desc: '慢慢的音樂盒，適合閱讀' },
];
const KEY = 'la-sound';
export function loadSoundPref() {
    try {
        const raw = typeof localStorage !== 'undefined' ? localStorage.getItem(KEY) : null;
        if (!raw)
            return { ...DEFAULT_SOUND };
        const p = JSON.parse(raw);
        const num = (v, d) => (typeof v === 'number' && isFinite(v) ? Math.min(1, Math.max(0, v)) : d);
        return {
            sfx: typeof p.sfx === 'boolean' ? p.sfx : DEFAULT_SOUND.sfx,
            sfxVol: num(p.sfxVol, DEFAULT_SOUND.sfxVol),
            bgm: typeof p.bgm === 'boolean' ? p.bgm : DEFAULT_SOUND.bgm,
            bgmVol: num(p.bgmVol, DEFAULT_SOUND.bgmVol),
            track: typeof p.track === 'number' && p.track >= 0 && p.track < TRACKS.length ? Math.floor(p.track) : 0,
        };
    }
    catch {
        return { ...DEFAULT_SOUND };
    }
}
export function saveSoundPref(p) {
    try {
        localStorage.setItem(KEY, JSON.stringify(p));
    }
    catch {
        /* 存不了就算了 */
    }
}
// ---------- 音訊引擎 ----------
let ctx = null;
let master = null; // 所有聲音的總開關：離開畫面時先淡出再暫停，避免「啪」一聲
let pauseTimer = null;
let hiddenNow = false;
let sfxGain = null;
let bgmBus = null; // 音量
let bgmFade = null; // 開關淡入淡出
let reverbIn = null;
let pref = loadSoundPref();
let unlocked = false;
let timer = null;
let playingTrack = -1;
let nextBeat = 0; // 下一拍的時間（ctx 秒）
let beatIdx = 0;
let rain = null;
let rainGain = null;
function ensure() {
    if (ctx)
        return ctx;
    const AC = globalThis.AudioContext ??
        globalThis.webkitAudioContext;
    if (!AC)
        return null;
    try {
        ctx = new AC();
    }
    catch {
        return null;
    }
    const c = ctx;
    master = c.createGain();
    master.connect(c.destination);
    sfxGain = c.createGain();
    sfxGain.connect(master);
    bgmBus = c.createGain();
    bgmBus.connect(master);
    bgmFade = c.createGain();
    bgmFade.gain.value = 0;
    bgmFade.connect(bgmBus);
    // 簡單殘響：用衰減的雜訊做脈衝響應
    const conv = c.createConvolver();
    const len = Math.floor(c.sampleRate * 2.6);
    const ir = c.createBuffer(2, len, c.sampleRate);
    for (let ch = 0; ch < 2; ch++) {
        const d = ir.getChannelData(ch);
        for (let i = 0; i < len; i++)
            d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3);
    }
    conv.buffer = ir;
    const wet = c.createGain();
    wet.gain.value = 0.32;
    reverbIn = c.createGain();
    reverbIn.connect(conv);
    conv.connect(wet);
    wet.connect(bgmFade);
    applyGains();
    return c;
}
function applyGains() {
    if (!ctx || !sfxGain || !bgmBus)
        return;
    const t = ctx.currentTime;
    sfxGain.gain.setTargetAtTime(pref.sfx ? pref.sfxVol : 0, t, 0.02);
    // 人耳對音量是對數感知，讓滑桿感覺平均一點
    bgmBus.gain.setTargetAtTime(pref.bgmVol * pref.bgmVol * 0.9, t, 0.08);
}
/** 第一次點擊時呼叫：瀏覽器要求使用者動作後才能出聲 */
export function unlockAudio() {
    const c = ensure();
    if (!c)
        return;
    if (c.state === 'suspended')
        void c.resume();
    if (!unlocked) {
        unlocked = true;
        syncBgm();
    }
}
export function applySoundPref(p) {
    const trackChanged = p.track !== pref.track;
    pref = { ...p };
    applyGains();
    if (trackChanged && playingTrack >= 0)
        stopBgm(true);
    syncBgm();
}
function syncBgm() {
    if (!unlocked || !ctx || hiddenNow)
        return;
    if (pref.bgm && pref.bgmVol > 0)
        startBgm();
    else
        stopBgm(false);
}
// ---------- 點擊音效 ----------
export function playClick(kind = 'tap') {
    if (!pref.sfx || pref.sfxVol <= 0 || hiddenNow)
        return;
    const c = ensure();
    if (!c || !sfxGain)
        return;
    if (c.state === 'suspended')
        void c.resume();
    const t = c.currentTime + 0.005;
    const hi = kind === 'tap' ? 1 : 0.8;
    const o = c.createOscillator();
    const g = c.createGain();
    o.type = 'sine';
    o.frequency.setValueAtTime(920 * hi, t);
    o.frequency.exponentialRampToValueAtTime(540 * hi, t + 0.07);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.32, t + 0.005);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.11);
    o.connect(g).connect(sfxGain);
    o.start(t);
    o.stop(t + 0.13);
    const o2 = c.createOscillator();
    const g2 = c.createGain();
    o2.type = 'triangle';
    o2.frequency.setValueAtTime(1840 * hi, t);
    g2.gain.setValueAtTime(0.0001, t);
    g2.gain.exponentialRampToValueAtTime(0.06, t + 0.003);
    g2.gain.exponentialRampToValueAtTime(0.0001, t + 0.05);
    o2.connect(g2).connect(sfxGain);
    o2.start(t);
    o2.stop(t + 0.07);
}
// ---------- 背景音樂（即時作曲） ----------
const mtof = (m) => 440 * Math.pow(2, (m - 69) / 12);
function note(time, midi, dur, v) {
    if (!ctx || !bgmFade || !reverbIn)
        return;
    const c = ctx;
    const g = c.createGain();
    const f = c.createBiquadFilter();
    f.type = 'lowpass';
    f.frequency.value = v.cutoff ?? 2400;
    g.gain.setValueAtTime(0.0001, time);
    g.gain.exponentialRampToValueAtTime(v.gain, time + v.attack);
    g.gain.setTargetAtTime(0.0001, time + Math.max(v.attack, dur), v.release / 4);
    g.connect(f);
    f.connect(bgmFade);
    const send = c.createGain();
    send.gain.value = v.wet ?? 0.6;
    f.connect(send);
    send.connect(reverbIn);
    const end = time + Math.max(v.attack, dur) + v.release + 0.1;
    const mk = (freq, type, level, det = 0) => {
        const o = c.createOscillator();
        o.type = type;
        o.frequency.value = freq;
        o.detune.value = det;
        if (level === 1)
            o.connect(g);
        else {
            const lg = c.createGain();
            lg.gain.value = level;
            o.connect(lg).connect(g);
        }
        o.start(time);
        o.stop(end);
    };
    const fr = mtof(midi);
    mk(fr, v.type, 1, 0);
    if (v.detune)
        mk(fr, v.type, 0.6, v.detune);
    if (v.partial)
        mk(fr * 4, 'sine', v.partial);
}
const PIANO = { type: 'triangle', gain: 0.17, attack: 0.008, release: 1.6, partial: 0.05, cutoff: 2000 };
const PAD = { type: 'sine', gain: 0.05, attack: 1.2, release: 2.2, detune: 7, cutoff: 1100, wet: 0.9 };
const BASS = { type: 'sine', gain: 0.12, attack: 0.03, release: 0.9, cutoff: 500, wet: 0.2 };
const EP = { type: 'sine', gain: 0.13, attack: 0.02, release: 1.8, detune: 5, partial: 0.04, cutoff: 1800 };
const BOX = { type: 'sine', gain: 0.13, attack: 0.004, release: 2.4, partial: 0.1, cutoff: 3400, wet: 0.8 };
const pick = (a) => a[Math.floor(Math.random() * a.length)];
let lastMel = 0;
function melodyNote(scale) {
    // 多半走相鄰音，偶爾跳一下，聽起來比較像在哼歌
    if (!lastMel || Math.random() < 0.2)
        lastMel = pick(scale);
    else {
        const i = scale.indexOf(lastMel);
        const step = pick([-2, -1, -1, 1, 1, 2]);
        lastMel = scale[Math.min(scale.length - 1, Math.max(0, (i < 0 ? 0 : i) + step))];
    }
    return lastMel;
}
/** 旋律動機：每 8 小節編一段 2 小節的句子，重複時稍微變化，聽起來像一首歌而不是亂彈 */
const motif = { from: -1, slots: [] };
function motifNote(scale, beat, half, density) {
    const phrase = Math.floor(beat / 32);
    if (motif.from !== phrase) {
        motif.from = phrase;
        lastMel = 0;
        motif.slots = Array.from({ length: 16 }, (_, i) => (Math.random() < (i % 2 ? density * 0.6 : density) ? melodyNote(scale) : 0));
        motif.slots[0] = motif.slots[0] || scale[Math.floor(scale.length / 2)];
    }
    const k = (beat % 8) * 2 + half;
    const n = motif.slots[k];
    // 第二次、第四次出現時改一兩個音
    const varied = Math.floor(beat / 8) % 2 === 1 && Math.random() < 0.25;
    if (!n)
        return 0;
    if (!varied)
        return n;
    const i = scale.indexOf(n);
    return scale[Math.min(scale.length - 1, Math.max(0, i + (Math.random() < 0.5 ? -1 : 1)))];
}
const TRACK_DEFS = [
    // 晨光散步：C 大調，鋼琴旋律 + 柔和鋪底
    {
        bpm: 76,
        chords: [
            [43, 50, 59, 66],
            [40, 47, 55, 62],
            [36, 43, 52, 59],
            [38, 45, 54, 60],
        ],
        scale: [62, 64, 67, 69, 71, 74, 76, 79],
        play(beat, t, spb, chord) {
            const b = beat % 4;
            if (b === 0) {
                chord.slice(1).forEach((m) => note(t, m, spb * 3.8, PAD));
                note(t, chord[0], spb * 1.6, BASS);
            }
            if (b === 2)
                note(t, chord[0], spb * 1.4, { ...BASS, gain: 0.08 });
            for (const half of [0, 1]) {
                const m = motifNote(this.scale, beat, half, 0.55);
                if (m)
                    note(t + half * 0.5 * spb, m, spb * 0.7, PIANO);
            }
            if (b === 1 || b === 3)
                note(t, chord[1 + (beat % 3)], spb * 0.5, { ...PIANO, gain: 0.05 });
        },
    },
    // 雨天書房：A 小調，電鋼琴和弦 + 雨聲
    {
        bpm: 62,
        chords: [
            [45, 55, 60, 64, 71],
            [41, 52, 57, 60, 67],
            [48, 55, 59, 64, 69],
            [40, 50, 55, 59, 66],
        ],
        scale: [69, 72, 74, 76, 79, 81],
        play(beat, t, spb, chord) {
            const b = beat % 4;
            if (b === 0) {
                chord.slice(1).forEach((m, i) => note(t + i * 0.03, m, spb * 1.8, EP));
                note(t, chord[0] - 12, spb * 3, { ...BASS, gain: 0.1 });
            }
            if (b === 2)
                chord.slice(2).forEach((m, i) => note(t + 0.5 * spb + i * 0.03, m, spb * 1.2, { ...EP, gain: 0.08 }));
            if (Math.random() < 0.32)
                note(t + (Math.random() < 0.5 ? 0 : 0.5) * spb, melodyNote(this.scale), spb * 0.9, { ...EP, gain: 0.09, cutoff: 2200 });
        },
    },
    // 星空音樂盒：D 大調，慢速琶音
    {
        bpm: 56,
        chords: [
            [50, 62, 66, 69, 73],
            [47, 62, 66, 69, 71],
            [43, 59, 62, 67, 71],
            [45, 61, 64, 69, 73],
        ],
        scale: [74, 76, 78, 81, 83, 85, 86],
        play(beat, t, spb, chord) {
            const b = beat % 4;
            if (b === 0) {
                chord.slice(1, 4).forEach((m) => note(t, m - 12, spb * 3.6, { ...PAD, gain: 0.035 }));
                note(t, chord[0] - 12, spb * 3, { ...BASS, gain: 0.07 });
            }
            const arp = chord.slice(1);
            const seq = [0, 2, 1, 3, 2, 1, 3, 2];
            for (const half of [0, 0.5]) {
                const k = (b * 2 + (half ? 1 : 0)) % 8;
                if (Math.random() < 0.85)
                    note(t + half * spb, arp[seq[k] % arp.length], spb * 0.5, BOX);
            }
            const m = motifNote(this.scale, beat, 0, 0.35);
            if (m && b !== 0)
                note(t + 0.5 * spb, m, spb, { ...BOX, gain: 0.08 });
        },
    },
];
function startRain() {
    if (!ctx || !bgmFade || rain)
        return;
    const c = ctx;
    const len = c.sampleRate * 3;
    const buf = c.createBuffer(1, len, c.sampleRate);
    const d = buf.getChannelData(0);
    let last = 0;
    for (let i = 0; i < len; i++) {
        const w = Math.random() * 2 - 1;
        last = (last + 0.04 * w) / 1.04; // 偏低頻的雜訊
        d[i] = last * 3 + (Math.random() < 0.0004 ? (Math.random() - 0.5) * 0.6 : 0);
    }
    rain = c.createBufferSource();
    rain.buffer = buf;
    rain.loop = true;
    const f = c.createBiquadFilter();
    f.type = 'bandpass';
    f.frequency.value = 1400;
    f.Q.value = 0.5;
    rainGain = c.createGain();
    rainGain.gain.value = 0.0001;
    rainGain.gain.setTargetAtTime(0.18, c.currentTime, 1.5);
    rain.connect(f).connect(rainGain).connect(bgmFade);
    rain.start();
}
function stopRain() {
    if (!ctx || !rain || !rainGain)
        return;
    const r = rain;
    rainGain.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.4);
    setTimeout(() => {
        try {
            r.stop();
        }
        catch {
            /* 已停止 */
        }
    }, 2000);
    rain = null;
    rainGain = null;
}
function startBgm() {
    if (!ctx || !bgmFade)
        return;
    if (playingTrack === pref.track && timer)
        return;
    playingTrack = pref.track;
    const c = ctx;
    bgmFade.gain.cancelScheduledValues(c.currentTime);
    bgmFade.gain.setTargetAtTime(1, c.currentTime, 0.8);
    nextBeat = c.currentTime + 0.15;
    beatIdx = 0;
    lastMel = 0;
    motif.from = -1;
    if (playingTrack === 1)
        startRain();
    if (timer)
        clearInterval(timer);
    timer = setInterval(tick, 120);
    tick();
}
function stopBgm(quick) {
    if (timer)
        clearInterval(timer);
    timer = null;
    playingTrack = -1;
    stopRain();
    if (ctx && bgmFade) {
        bgmFade.gain.cancelScheduledValues(ctx.currentTime);
        bgmFade.gain.setTargetAtTime(0.0001, ctx.currentTime, quick ? 0.05 : 0.5);
    }
}
function tick() {
    if (!ctx || playingTrack < 0 || hiddenNow)
        return;
    const tr = TRACK_DEFS[playingTrack];
    const spb = 60 / tr.bpm;
    // 分頁在背景時 timer 會變慢：落後太多就跳到現在，避免一次擠出一堆音
    if (nextBeat < ctx.currentTime - 0.5)
        nextBeat = ctx.currentTime + 0.05;
    while (nextBeat < ctx.currentTime + 0.35) {
        const chord = tr.chords[Math.floor(beatIdx / 4) % tr.chords.length];
        tr.play(beatIdx, nextBeat, spb, chord);
        nextBeat += spb;
        beatIdx++;
    }
}
/** 安裝全域監聽：第一次互動解鎖聲音、按鈕點擊音效、切到背景時暫停 */
export function installSound() {
    if (typeof document === 'undefined' || typeof document.addEventListener !== 'function')
        return;
    const onFirst = () => unlockAudio();
    document.addEventListener('pointerdown', onFirst, true);
    document.addEventListener('keydown', onFirst, true);
    document.addEventListener('click', (e) => {
        unlockAudio();
        const el = e.target;
        const hit = el?.closest?.('button, a[href], [role="tab"], [role="button"], label.swatch, input[type="checkbox"], input[type="radio"], summary');
        if (hit && !hit.disabled)
            playClick();
    }, true);
    // 離開畫面（切到別的 App、鎖螢幕、關掉分頁）：先把音量在 0.12 秒內淡到 0 再暫停，
    // 直接暫停會把正在響的音切斷，聽起來像突然「啪」一聲。回來時再慢慢淡入。
    const fadeOut = () => {
        if (!ctx || !master)
            return;
        hiddenNow = true;
        const c = ctx;
        const t = c.currentTime;
        // 先停止編曲，不再排新的音；已經排好的音隨音量一起淡掉
        stopBgm(true);
        master.gain.cancelScheduledValues(t);
        master.gain.setValueAtTime(master.gain.value, t);
        master.gain.linearRampToValueAtTime(0, t + 0.06);
        if (pauseTimer)
            clearTimeout(pauseTimer);
        pauseTimer = setTimeout(() => {
            pauseTimer = null;
            if (hiddenNow && ctx)
                void ctx.suspend();
        }, 120);
    };
    const fadeIn = () => {
        hiddenNow = false;
        if (!ctx || !master || !unlocked)
            return;
        if (pauseTimer)
            clearTimeout(pauseTimer);
        pauseTimer = null;
        const c = ctx;
        void c.resume().then(() => {
            if (!master)
                return;
            const t = c.currentTime;
            master.gain.cancelScheduledValues(t);
            master.gain.setValueAtTime(0, t);
            master.gain.linearRampToValueAtTime(1, t + 0.6);
            syncBgm();
        });
    };
    document.addEventListener('visibilitychange', () => (document.hidden ? fadeOut() : fadeIn()));
    if (typeof window !== 'undefined' && typeof window.addEventListener === 'function') {
        window.addEventListener('pagehide', fadeOut);
        window.addEventListener('beforeunload', fadeOut);
        document.addEventListener('freeze', fadeOut);
        window.addEventListener('pageshow', () => {
            if (!document.hidden)
                fadeIn();
        });
    }
}
