/**
 * CEW English - Learning stats (Dashboard).
 * Pure functions over the `stats` object saved in progress. The learning
 * service feeds every `lexis:learned` event to applyEvent().
 * No DOM here: tested in Node by scripts/check-services.mjs.
 */

import { localDay, addDays, weekStart, daysBetween } from '../core/dates.js';

export const LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];

/** Longest pause still counted as study between two actions (seconds). */
const MAX_GAP_S = 300;
/** Time counted for one answer after a long pause (seconds). */
const MAX_ANSWER_S = 180;
/** Days of daily history kept (Firestore documents are capped at 1 MB). */
const MAX_DAYS = 400;

export function defaultStats() {
  return {
    answers: 0,
    correct: 0,
    byType: {},
    lessonsDone: {},
    levelCredit: {},
    examsPassed: 0,
    studySeconds: 0,
    daily: {},
    lastActiveAt: 0,
    run: 0,
    bestRun: 0
  };
}

export function lessonKey(level, module, lesson) {
  return `${level}|${Number(module) || 0}|${Number(lesson) || 0}`;
}

function clone(stats) {
  const s = { ...defaultStats(), ...(stats || {}) };
  return {
    ...s,
    byType: { ...s.byType },
    lessonsDone: { ...s.lessonsDone },
    levelCredit: { ...s.levelCredit },
    daily: { ...s.daily }
  };
}

function dayEntry(s, day) {
  const e = { s: 0, a: 0, c: 0, xp: 0, ...(s.daily[day] || {}) };
  s.daily[day] = e;
  return e;
}

/** Study seconds an event adds, from the gap since the last action. */
function secondsFor(s, ev) {
  if (ev.type === 'exam') return Math.min(Math.max(0, Number(ev.seconds) || 0), 3600);
  if (ev.type === 'answer' && ev.source === 'exam') return 0; // counted by the exam event
  if (ev.type === 'placement') return 0;
  const gap = s.lastActiveAt ? (ev.at - s.lastActiveAt) / 1000 : Infinity;
  if (ev.type === 'lesson-start') return gap <= MAX_GAP_S ? gap : 0;
  if (gap <= MAX_GAP_S && gap >= 0) return gap;
  if (ev.type === 'answer' || ev.type === 'review' || ev.type === 'speech') return Math.min((Number(ev.ms) || 30000) / 1000, MAX_ANSWER_S);
  return 0;
}

/** New stats with one learning event applied. */
export function applyEvent(stats, ev) {
  const s = clone(stats);
  const at = ev.at || Date.now();
  const day = localDay(new Date(at));
  const add = Math.round(secondsFor(s, { ...ev, at }));
  if (add > 0) {
    s.studySeconds += add;
    dayEntry(s, day).s += add;
  }
  if (ev.type !== 'placement' && !(ev.type === 'answer' && ev.source === 'exam')) s.lastActiveAt = at;

  // Flashcards, story chapters and other non-exercise events still count XP for the day.
  if (ev.type !== 'answer' && ev.xp > 0) dayEntry(s, day).xp += ev.xp;

  switch (ev.type) {
    case 'answer': {
      s.answers += 1;
      const e = dayEntry(s, day);
      e.a += 1;
      if (ev.xp > 0) e.xp += ev.xp;
      const t = ev.qtype || 'other';
      const bt = { n: 0, c: 0, ...(s.byType[t] || {}) };
      bt.n += 1;
      if (ev.correct) {
        s.correct += 1;
        e.c += 1;
        bt.c += 1;
        s.run += 1;
        s.bestRun = Math.max(s.bestRun, s.run);
      } else {
        s.run = 0;
      }
      s.byType[t] = bt;
      break;
    }
    case 'lesson-complete':
      s.lessonsDone[lessonKey(ev.level, ev.module, ev.lesson)] = day;
      break;
    case 'exam':
      if (ev.passed && LEVELS.includes(ev.level)) {
        if (s.levelCredit[ev.level] !== 'exam') s.examsPassed += 1;
        s.levelCredit[ev.level] = 'exam';
      }
      break;
    case 'placement': {
      const idx = LEVELS.indexOf(ev.level);
      LEVELS.slice(0, Math.max(0, idx)).forEach(l => {
        if (!s.levelCredit[l]) s.levelCredit[l] = 'placement';
      });
      break;
    }
    default:
      break;
  }

  const days = Object.keys(s.daily);
  if (days.length > MAX_DAYS) {
    days.sort().slice(0, days.length - MAX_DAYS).forEach(d => delete s.daily[d]);
  }
  return s;
}

export function accuracyPct(stats) {
  const s = stats || defaultStats();
  return s.answers ? Math.round((s.correct / s.answers) * 100) : 0;
}

export function studyHours(stats) {
  return (stats?.studySeconds || 0) / 3600;
}

/** "3 h 20 min" / "45 min". */
export function formatDuration(seconds) {
  const m = Math.floor((seconds || 0) / 60);
  if (m < 60) return `${m} min`;
  const h = Math.floor(m / 60);
  const r = m % 60;
  return r ? `${h} h ${r} min` : `${h} h`;
}

export function lessonsDoneCount(stats) {
  return Object.keys(stats?.lessonsDone || {}).length;
}

/** Streak to show: a streak whose last day was before yesterday is over. */
export function currentStreak(streak, lastSessionDate, today = localDay()) {
  if (!lastSessionDate || !streak) return 0;
  const gap = daysBetween(lastSessionDate, today);
  return gap <= 1 ? streak : 0;
}

export function daySeconds(stats, day = localDay()) {
  return stats?.daily?.[day]?.s || 0;
}

/**
 * Last `weeks` weeks, oldest first: { week (Monday), label, xp, minutes,
 * answers, correct, accuracy }.
 */
export function weeklySeries(stats, today = localDay(), weeks = 8) {
  const thisWeek = weekStart(today);
  const out = [];
  for (let i = weeks - 1; i >= 0; i--) {
    const start = addDays(thisWeek, -7 * i);
    let xp = 0; let s = 0; let a = 0; let c = 0;
    for (let d = 0; d < 7; d++) {
      const e = stats?.daily?.[addDays(start, d)];
      if (e) { xp += e.xp || 0; s += e.s || 0; a += e.a || 0; c += e.c || 0; }
    }
    const [, mm, dd] = start.split('-');
    out.push({ week: start, label: `${dd}/${mm}`, xp, minutes: Math.round(s / 60), answers: a, correct: c, accuracy: a ? Math.round((c / a) * 100) : null });
  }
  return out;
}

/**
 * Mastery per CEFR level, 0-100. A level is 100% when its exam was passed or
 * the placement test (or an earlier version's progress) put the student above
 * it; otherwise lessons done / lessons in the level, up to 90% (the exam
 * closes the last 10%). lessonCounts = { A1: 15, ... }.
 */
export function cefrMap(stats, lessonCounts = {}) {
  const s = stats || defaultStats();
  return LEVELS.map(level => {
    const total = lessonCounts[level] || 0;
    const done = Object.keys(s.lessonsDone).filter(k => k.startsWith(`${level}|`)).length;
    const credit = s.levelCredit[level] || null;
    const pct = credit ? 100 : total ? Math.min(90, Math.round((done / total) * 90)) : 0;
    return { level, pct, done, total, credit };
  });
}

/**
 * Words and expressions learned: unique chunks of finished lessons.
 * getChunks(level, module, lesson) -> chunk list of that lesson.
 */
export function learnedChunks(stats, getChunks) {
  const seen = new Map();
  Object.keys(stats?.lessonsDone || {}).forEach(key => {
    const [level, m, l] = key.split('|');
    (getChunks(level, Number(m), Number(l)) || []).forEach(c => {
      const phrase = (c?.phrase || '').trim();
      if (phrase && !seen.has(phrase.toLowerCase())) seen.set(phrase.toLowerCase(), { ...c, level });
    });
  });
  return [...seen.values()];
}
