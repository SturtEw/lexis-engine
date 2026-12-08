/**
 * CEW English - Speaking & phonetics progress (aba Falar).
 * Saved in state.speaking (localStorage and Firestore with the rest of the
 * progress). No DOM: tested in Node by scripts/check-services.mjs.
 *
 * XP (spec "Lexis Engine v3"):
 *   aligned on the first try ............... +100
 *   aligned after a retry or at 0.75x ....... +50
 *   natural/advanced answer in the roleplay . +30 (bonus)
 *   failed / not recognized / skipped ....... -20 (XP balance never below 0)
 * Self-assessment (no microphone): "Pronunciei bem" +50, the other answers 0,
 * so tapping a button is never worth more than being heard.
 */

export const SPEECH_CATS = {
  phonetics: { label: 'Fonética & Dicção', short: 'Fonética' },
  oral: { label: 'Conversação & Escuta', short: 'Conversação' }
};

/** Which category each practice mode trains. */
export const MODE_CAT = { repeat: 'phonetics', phonetics: 'phonetics', read: 'phonetics', lesson: 'phonetics', listen: 'oral', dictation: 'oral', roleplay: 'oral' };

export const SPEECH_XP = { FIRST_TRY: 100, RETRY: 50, ADVANCED: 30, FAIL: -20, SELF_GOOD: 50 };

const MAX_WORDS = 150;
const MAX_LOG = 60;
const MAX_DONE = 400;

export function defaultSpeaking() {
  return {
    total: { n: 0, ok: 0 },
    cats: { phonetics: { n: 0, ok: 0 }, oral: { n: 0, ok: 0 } },
    words: {},
    points: {},
    done: {},
    xp: 0,
    log: [],
    prefs: { accent: 'en-US', showText: true }
  };
}

/** XP for one attempt. */
export function speechXp({ ok, firstTry = true, slow = false, advanced = false, self = false }) {
  if (self) return ok ? SPEECH_XP.SELF_GOOD : 0;
  if (!ok) return SPEECH_XP.FAIL;
  return (firstTry && !slow ? SPEECH_XP.FIRST_TRY : SPEECH_XP.RETRY) + (advanced ? SPEECH_XP.ADVANCED : 0);
}

function clone(sp) {
  const d = defaultSpeaking();
  const s = { ...d, ...(sp || {}) };
  return {
    ...s,
    total: { ...d.total, ...s.total },
    cats: { phonetics: { ...d.cats.phonetics, ...(s.cats?.phonetics || {}) }, oral: { ...d.cats.oral, ...(s.cats?.oral || {}) } },
    words: { ...s.words },
    points: { ...s.points },
    done: { ...s.done },
    log: [...(s.log || [])],
    prefs: { ...d.prefs, ...(s.prefs || {}) }
  };
}

/** Keep the most recent `max` keys of a map whose values have `last` (ms). */
function trim(map, max) {
  const keys = Object.keys(map);
  if (keys.length <= max) return map;
  const keep = keys.sort((a, b) => (map[b].last || 0) - (map[a].last || 0)).slice(0, max);
  return Object.fromEntries(keep.map(k => [k, map[k]]));
}

/**
 * New speaking object after one attempt.
 * attempt: { mode, id?, text, ok, score?, xp, trouble: [words], said: [words said well], point?, at }
 */
export function applyAttempt(speaking, attempt) {
  const s = clone(speaking);
  const at = attempt.at || Date.now();
  const cat = MODE_CAT[attempt.mode] || 'phonetics';
  const ok = !!attempt.ok;
  s.total.n += 1; if (ok) s.total.ok += 1;
  s.cats[cat].n += 1; if (ok) s.cats[cat].ok += 1;

  (attempt.trouble || []).forEach(w => {
    const e = { n: 0, miss: 0, cat, last: 0, ...(s.words[w] || {}) };
    e.n += 1; e.miss += 1; e.last = at; e.cat = cat;
    s.words[w] = e;
  });
  // A difficult word said well again counts as progress on it.
  (attempt.said || []).forEach(w => {
    if (!s.words[w]) return;
    s.words[w] = { ...s.words[w], n: s.words[w].n + 1, last: at };
  });
  s.words = trim(s.words, MAX_WORDS);

  if (attempt.point) {
    const p = { n: 0, ok: 0, ...(s.points[attempt.point] || {}) };
    p.n += 1; if (ok) p.ok += 1; p.last = at;
    s.points[attempt.point] = p;
  }
  if (attempt.id) {
    const prev = s.done[attempt.id];
    const best = Math.max(prev?.best || 0, Number(attempt.score) || (ok ? 100 : 0));
    s.done[attempt.id] = { best, ok: !!(prev?.ok || ok), last: at };
    s.done = trim(s.done, MAX_DONE);
  }
  if (attempt.xp > 0) s.xp += attempt.xp;
  s.log.unshift({ at, mode: attempt.mode, text: String(attempt.text || '').slice(0, 80), ok, score: attempt.score ?? null, xp: attempt.xp || 0 });
  s.log = s.log.slice(0, MAX_LOG);
  return s;
}

/** XP balance after an attempt (the balance is never below 0). */
export function applyXpBalance(balance, xp) {
  return Math.max(0, (Number(balance) || 0) + (Number(xp) || 0));
}

const pct = (ok, n) => (n ? Math.round((ok / n) * 100) : null);

/**
 * Words the student most often missed in speech: missed at least twice and
 * still missed in more than a third of the tries.
 */
export function difficultWords(speaking, { limit = 6, cat = null } = {}) {
  return Object.entries(speaking?.words || {})
    .filter(([, w]) => (!cat || w.cat === cat) && w.miss >= 2 && w.miss / Math.max(w.n, 1) > 1 / 3)
    .sort((a, b) => (b[1].miss - a[1].miss) || (b[1].last - a[1].last))
    .slice(0, limit)
    .map(([word, w]) => ({ word, miss: w.miss, n: w.n, cat: w.cat }));
}

/**
 * Strengths and bottlenecks for the Progresso tab, by speech category.
 * A category needs MIN_TRIES attempts. Strength: 80%+ aligned.
 * Bottleneck: under 70%, or with difficult words.
 */
export const MIN_TRIES = 5;
export function speakingInsights(speaking, phoneticTitles = {}) {
  const s = clone(speaking);
  const strengths = [];
  const weaknesses = [];
  Object.entries(SPEECH_CATS).forEach(([cat, info]) => {
    const c = s.cats[cat];
    if (c.n < MIN_TRIES) return;
    const acc = pct(c.ok, c.n);
    const words = difficultWords(s, { cat, limit: 4 });
    if (acc >= 80) strengths.push({ cat, label: info.label, accuracy: acc, total: c.n });
    if (acc < 70 || words.length) {
      const points = cat === 'phonetics'
        ? Object.entries(s.points).filter(([, p]) => p.n >= 2 && p.ok / p.n < 0.7).map(([id, p]) => ({ id, title: phoneticTitles[id] || id, accuracy: pct(p.ok, p.n) }))
        : [];
      weaknesses.push({ cat, label: info.label, accuracy: acc, misses: c.n - c.ok, total: c.n, words, points });
    }
  });
  return { strengths, weaknesses };
}

/** Summary for the Falar tab header. */
export function speakingSummary(speaking) {
  const s = clone(speaking);
  return {
    attempts: s.total.n,
    accuracy: pct(s.total.ok, s.total.n),
    xp: s.xp,
    phonetics: pct(s.cats.phonetics.ok, s.cats.phonetics.n),
    oral: pct(s.cats.oral.ok, s.cats.oral.n),
    difficult: difficultWords(s, { limit: 8 })
  };
}

/** Band of practice content for a CEFR level. */
export function bandFor(level) {
  return { A1: 'basic', A2: 'basic', B1: 'mid', B2: 'mid', C1: 'adv', C2: 'adv' }[level] || 'basic';
}

/** Content area for the student's domain (custom areas use business). */
export function areaFor(domain) {
  return ['tech', 'business', 'travel', 'academic', 'pop'].includes(domain) ? domain : 'business';
}

export default { defaultSpeaking, speechXp, applyAttempt, applyXpBalance, difficultWords, speakingInsights, speakingSummary, bandFor, areaFor, SPEECH_CATS, SPEECH_XP, MODE_CAT };
