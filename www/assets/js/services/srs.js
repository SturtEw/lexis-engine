/**
 * CEW English - Spaced repetition ("Revisões Pendentes").
 * Every expression of a finished lesson and every exercise answered wrong
 * becomes a review item. Intervals: 1, 3, 7, 15, 30, 60 days.
 * Right answer: one step up (longer interval). Wrong answer: back to the
 * start, due again tomorrow (and asked once more at the end of the session).
 * Items carry their own text, so reviews keep working if the curriculum
 * changes. No DOM here: tested in Node by scripts/check-services.mjs.
 */

import { addDays, daysBetween } from '../core/dates.js';

export const INTERVALS = [1, 3, 7, 15, 30, 60];
export const MASTERY = ['Novo', 'Aprendendo', 'Fixando', 'Bom', 'Forte', 'Dominado'];
export const MAX_BOX = INTERVALS.length - 1;
/** Items kept (Firestore documents are capped at 1 MB). */
export const MAX_ITEMS = 1500;
export const MAX_EXERCISE_ITEMS = 300;
export const SESSION_SIZE = 20;
const LOG_DAYS = 60;

export function defaultSrs() {
  return { items: {}, log: {}, seeded: false };
}

/** Short stable hash (FNV-1a, base 36). */
export function hash(text) {
  let h = 0x811c9dc5;
  const s = String(text);
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 0x01000193) >>> 0;
  }
  return h.toString(36);
}

const QUESTION_KEYS = ['type', 'prompt', 'audioText', 'options', 'answer', 'accept', 'errorIndex', 'span', 'keywords', 'minWords', 'category', 'explanation', 'topic', 'tr'];

/** Plain copy of a question, without the engine's private fields. */
export function cleanQuestion(q) {
  const out = {};
  QUESTION_KEYS.forEach(k => { if (q?.[k] !== undefined) out[k] = JSON.parse(JSON.stringify(q[k])); });
  return out;
}

export function questionId(q) {
  return 'q:' + hash(`${q?.type}|${q?.prompt}|${JSON.stringify(q?.answer)}`);
}

export function chunkId(chunk) {
  return 'c:' + hash(String(chunk?.phrase || '').trim().toLowerCase());
}

export function chunkItem(chunk, { level = null, topic = null } = {}) {
  return {
    id: chunkId(chunk),
    kind: 'chunk',
    front: chunk.phrase,
    back: chunk.meaning || '',
    ...(chunk.example ? { example: chunk.example } : {}),
    ...(chunk.phonetic ? { phonetic: chunk.phonetic } : {}),
    level,
    topic
  };
}

export function exerciseItem(q, { level = null } = {}) {
  const clean = cleanQuestion(q);
  return { id: questionId(q), kind: 'exercise', q: clean, level, topic: clean.topic || null };
}

function clone(srs) {
  const s = { ...defaultSrs(), ...(srs || {}) };
  return { ...s, items: { ...s.items }, log: { ...s.log } };
}

function prune(s) {
  const all = Object.values(s.items);
  const exercises = all.filter(i => i.kind === 'exercise');
  // Exercises: keep the ones still being learned, then the newest.
  if (exercises.length > MAX_EXERCISE_ITEMS) {
    exercises
      .sort((a, b) => (b.box - a.box) || String(a.added).localeCompare(String(b.added)))
      .slice(0, exercises.length - MAX_EXERCISE_ITEMS)
      .forEach(i => delete s.items[i.id]);
  }
  const rest = Object.values(s.items);
  if (rest.length > MAX_ITEMS) {
    rest
      .sort((a, b) => (b.box - a.box) || String(a.last || a.added).localeCompare(String(b.last || b.added)))
      .slice(0, rest.length - MAX_ITEMS)
      .forEach(i => delete s.items[i.id]);
  }
  const days = Object.keys(s.log).sort();
  if (days.length > LOG_DAYS) days.slice(0, days.length - LOG_DAYS).forEach(d => delete s.log[d]);
  return s;
}

/**
 * New srs with items added (existing ids are left as they are).
 * firstDue: day the first review is due (default: tomorrow).
 */
export function addItems(srs, items, today, { firstDue = null } = {}) {
  const s = clone(srs);
  items.forEach((item, i) => {
    if (!item?.id || s.items[item.id]) return;
    const due = typeof firstDue === 'function' ? firstDue(i) : (firstDue || addDays(today, INTERVALS[0]));
    s.items[item.id] = { ...item, box: 0, due, reps: 0, ok: 0, ko: 0, lapses: 0, added: today, last: null };
  });
  return prune(s);
}

/** New srs after one review of an item. */
export function review(srs, id, correct, today) {
  const s = clone(srs);
  const item = s.items[id];
  if (!item) return s;
  const box = correct ? Math.min(item.box + 1, MAX_BOX) : 0;
  s.items[id] = {
    ...item,
    box,
    due: addDays(today, correct ? INTERVALS[box] : INTERVALS[0]),
    reps: item.reps + 1,
    ok: item.ok + (correct ? 1 : 0),
    ko: item.ko + (correct ? 0 : 1),
    lapses: item.lapses + (!correct && item.box > 0 ? 1 : 0),
    last: today
  };
  const log = { n: 0, ok: 0, ...(s.log[today] || {}) };
  log.n += 1;
  if (correct) log.ok += 1;
  s.log[today] = log;
  return prune(s);
}

/** Wrong answer outside a review: new item, or back to the start if known. */
export function recordMistake(srs, item, today) {
  if (srs?.items?.[item.id]) {
    const s = clone(srs);
    const cur = s.items[item.id];
    s.items[item.id] = { ...cur, box: 0, due: addDays(today, INTERVALS[0]), ko: cur.ko + 1, lapses: cur.lapses + (cur.box > 0 ? 1 : 0) };
    return s;
  }
  const s = addItems(srs, [item], today);
  if (s.items[item.id]) s.items[item.id] = { ...s.items[item.id], ko: 1 };
  return s;
}

export function overdueDays(item, today) {
  return Math.max(0, daysBetween(item.due, today));
}

/** 'alta' | 'media' | 'normal' */
export function priorityOf(item, today) {
  const late = overdueDays(item, today);
  if (late >= 3 || item.lapses >= 2 || item.ko >= 3) return 'alta';
  if (late >= 1 || item.ko > item.ok) return 'media';
  return 'normal';
}

function score(item, today) {
  return overdueDays(item, today) * 2 + item.lapses * 3 + item.ko + (MAX_BOX - item.box) * 0.5 + (item.kind === 'exercise' ? 1 : 0);
}

export function dueItems(srs, today) {
  return Object.values(srs?.items || {}).filter(i => i.due <= today);
}

/** Items for a session: due ones, most urgent first. filter(item) narrows it. */
export function sessionQueue(srs, today, { limit = SESSION_SIZE, filter = null } = {}) {
  return dueItems(srs, today)
    .filter(i => !filter || filter(i))
    .sort((a, b) => score(b, today) - score(a, today))
    .slice(0, limit);
}

/** Exercises answered wrong two or more times. */
export function recurringItems(srs) {
  return Object.values(srs?.items || {}).filter(i => i.kind === 'exercise' && i.ko >= 2);
}

/** Share of right answers in reviews of the last `days` days (null without reviews). */
export function retention(srs, today, days = 30) {
  let n = 0; let ok = 0;
  for (let d = 0; d < days; d++) {
    const e = srs?.log?.[addDays(today, -d)];
    if (e) { n += e.n || 0; ok += e.ok || 0; }
  }
  return n ? Math.round((ok / n) * 100) : null;
}

export function srsSummary(srs, today) {
  const items = Object.values(srs?.items || {});
  const due = items.filter(i => i.due <= today);
  const byPriority = { alta: 0, media: 0, normal: 0 };
  due.forEach(i => { byPriority[priorityOf(i, today)] += 1; });
  const byBox = INTERVALS.map(() => 0);
  items.forEach(i => { byBox[Math.min(i.box, MAX_BOX)] += 1; });
  const tomorrow = addDays(today, 1);
  return {
    total: items.length,
    due: due.length,
    byPriority,
    byBox,
    tomorrow: items.filter(i => i.due === tomorrow).length,
    week: items.filter(i => i.due > today && i.due <= addDays(today, 7)).length,
    mastered: items.filter(i => i.box >= 4).length,
    reviewedToday: srs?.log?.[today]?.n || 0,
    retention: retention(srs, today),
    recurring: recurringItems(srs).length
  };
}
