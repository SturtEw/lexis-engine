/**
 * CEW English - Learning journal listener.
 * Turns every `lexis:learned` event into saved stats, earned XP (levels),
 * streak and achievements, and shows the level-up / achievement toasts.
 * Screens read the results through learningSnapshot().
 */

import { state } from '../core/state.js';
import { onLearned } from '../core/events.js';
import { localDay, addDays } from '../core/dates.js';
import { Curriculum } from '../features/curriculum.js';
import { showToast } from '../ui/components.js';
import { Progression } from '../features/progression.js';
import { applyEvent, defaultStats, cefrMap, learnedChunks, currentStreak, LEVELS } from './stats.js';
import { addXp, defaultGamification, levelInfo, weeklyGoal, weeksGoalMet, personalRecords } from './gamification.js';
import { evaluateAchievements, newlyUnlocked, RARITY } from './achievements.js';
import { defaultProfile } from './profile.js';
import { defaultSrs, addItems, review, recordMistake, chunkItem, exerciseItem, srsSummary, recurringItems } from './srs.js';
import { defaultMistakes, applyAnswer, weakTopics } from './mistakes.js';
import { defaultStory, completeChapter } from './story.js';
import { defaultSpeaking, applyAttempt, applyXpBalance } from './speaking.js';

let started = false;

const getStats = () => ({ ...defaultStats(), ...(state.get('stats') || {}) });
const getGam = () => ({ ...defaultGamification(), ...(state.get('gamification') || {}) });
const getSrs = () => ({ ...defaultSrs(), ...(state.get('srs') || {}) });
const getMistakes = () => ({ ...defaultMistakes(), ...(state.get('mistakes') || {}) });
const getStory = () => ({ ...defaultStory(), ...(state.get('story') || {}) });
const getSpeaking = () => ({ ...defaultSpeaking(), ...(state.get('speaking') || {}) });
const getProfile = () => ({ ...defaultProfile(state.get('user')), ...(state.get('profile') || {}) });

function lessonCounts() {
  const counts = {};
  LEVELS.forEach(level => {
    const data = Curriculum.getLevel(level);
    counts[level] = (data?.modules || []).reduce((n, m) => n + (m.lessons?.length || 0), 0);
  });
  return counts;
}

function chunksOf(level, m, l) {
  return Curriculum.getLesson(level, m, l)?.chunks || [];
}

/** Everything the Dashboard and achievements need, computed once. */
export function learningSnapshot() {
  const stats = getStats();
  const gam = getGam();
  const profile = getProfile();
  const today = localDay();
  const streak = currentStreak(state.get('streak') || 0, state.get('lastSessionDate'), today);
  const ready = !!Curriculum.getCurriculum();
  const chunks = ready ? learnedChunks(stats, chunksOf) : [];
  const xp = levelInfo(gam.xpEarned);
  const ctx = {
    stats,
    gam,
    words: chunks.length,
    advancedWords: chunks.filter(c => c.level === 'C1' || c.level === 'C2').length,
    streakBest: Math.max(gam.bestStreak || 0, streak),
    xpLevel: xp.level,
    weeksGoalMet: weeksGoalMet(stats, profile.dailyMinutes),
    storyDone: Object.keys(getStory().done || {}).length,
    reviewsDone: Object.values(state.get('srs')?.items || {}).reduce((n, i) => n + (i.reps || 0), 0),
    speechOk: getSpeaking().total?.ok || 0,
    phoneticPoints: Object.values(getSpeaking().points || {}).filter(p => p.ok > 0).length
  };
  const achievements = evaluateAchievements(ctx, gam.achievements || {});
  return {
    stats,
    gam,
    profile,
    streak,
    xp,
    words: ctx.words,
    chunks,
    cefr: ready ? cefrMap(stats, lessonCounts()) : cefrMap(stats, {}),
    week: weeklyGoal(stats, profile.dailyMinutes, today),
    records: personalRecords(stats, gam, streak),
    achievements,
    ctx,
    curriculumReady: ready,
    ...reviewSnapshot(today)
  };
}

/** Reviews and weak topics (Revisões Pendentes, Seus Pontos Fracos). */
export function reviewSnapshot(today = localDay()) {
  const srs = getSrs();
  return {
    srs,
    reviews: srsSummary(srs, today),
    weak: weakTopics(getMistakes(), recurringItems(srs))
  };
}

const moduleCode = (level, m) => Curriculum.getLevel(level)?.modules?.[m]?.code || null;

function lessonItems(level, m, l) {
  const topic = moduleCode(level, m);
  return chunksOf(level, m, l).filter(c => c?.phrase).map(c => chunkItem(c, { level, topic }));
}

/**
 * First run with v3: expressions of the lessons already done at the current
 * level enter the reviews, spread over the next days (SEED_PER_DAY a day).
 */
const SEED_MAX = 60;
const SEED_PER_DAY = 15;
export function seedReviews() {
  const srs = getSrs();
  if (srs.seeded || !Curriculum.getCurriculum()) return;
  const level = state.get('level') || 'A1';
  const done = Object.keys(getStats().lessonsDone || {})
    .map(k => k.split('|'))
    .filter(([lv]) => lv === level)
    .map(([lv, m, l]) => [lv, Number(m), Number(l)])
    .sort((a, b) => (b[1] - a[1]) || (b[2] - a[2])); // newest first
  const items = done.flatMap(([lv, m, l]) => lessonItems(lv, m, l)).slice(0, SEED_MAX);
  const today = localDay();
  const next = addItems(srs, items, today, { firstDue: (i) => addDays(today, 1 + Math.floor(i / SEED_PER_DAY)) });
  state.set('srs', { ...next, seeded: true });
}

/** Spaced repetition and topic mistakes for one event. */
function trackReviews(ev) {
  const today = localDay(ev.at ? new Date(ev.at) : new Date());
  if (ev.type === 'lesson-complete') {
    const items = lessonItems(ev.level, Number(ev.module) || 0, Number(ev.lesson) || 0);
    if (items.length) state.set('srs', addItems(getSrs(), items, today));
    return;
  }
  if (ev.type === 'story-chapter' && ev.id) {
    state.set('story', completeChapter(getStory(), ev.id, today));
    const items = (ev.vocab || []).filter(c => c?.phrase).map(c => chunkItem(c, { level: ev.level || null, topic: ev.topic || null }));
    if (items.length) state.set('srs', addItems(getSrs(), items, today));
    return;
  }
  if (ev.type === 'speech') {
    // Falar tab: history, difficult words and the XP balance (-20 never below 0).
    state.set('speaking', applyAttempt(getSpeaking(), { ...ev, ok: !!ev.correct }));
    if (ev.xp) state.set('xp', applyXpBalance(state.get('xp'), ev.xp));
    return;
  }
  if (ev.type === 'review' && ev.id) {
    state.set('srs', review(getSrs(), ev.id, !!ev.correct, today));
    return;
  }
  if (ev.type !== 'answer') return;
  const topic = ev.topic || ev.question?.topic || null;
  if (topic && ev.source !== 'placement' && !ev.requeue) {
    state.set('mistakes', applyAnswer(getMistakes(), { topic, correct: !!ev.correct, day: today }));
  }
  if (ev.source === 'review') {
    if (ev.reviewId && !ev.requeue) state.set('srs', review(getSrs(), ev.reviewId, !!ev.correct, today));
    return;
  }
  if (!ev.correct && ev.question && ev.question.type !== 'write' && ['lesson', 'practice', 'exam'].includes(ev.source)) {
    state.set('srs', recordMistake(getSrs(), exerciseItem(ev.question, { level: state.get('level') }), today));
  }
}

/** Save achievements that reached their goal; toast them unless silent. */
export function checkAchievements({ silent = false } = {}) {
  if (!Curriculum.getCurriculum()) return [];
  const snap = learningSnapshot();
  const fresh = newlyUnlocked(snap.ctx, snap.gam.achievements || {});
  if (!fresh.length) return [];
  const now = new Date().toISOString();
  const unlocked = { ...(snap.gam.achievements || {}) };
  fresh.forEach(a => { unlocked[a.id] = now; });
  state.set('gamification', { ...getGam(), achievements: unlocked });
  if (!silent) {
    fresh.slice(0, 3).forEach((a, i) => {
      setTimeout(() => showToast(`${a.icon} Conquista ${RARITY[a.rarity].label.toLowerCase()}: ${a.title}`, 'success'), 400 + i * 1600);
    });
  }
  return fresh;
}

function handle(ev) {
  if (!ev || !ev.type) return;
  state.set('stats', applyEvent(state.get('stats'), ev));

  try { trackReviews(ev); } catch (e) { console.warn('Revisões:', e); }

  if (ev.type !== 'lesson-start' && ev.xp > 0) {
    const before = levelInfo(getGam().xpEarned).level;
    const gam = addXp(getGam(), ev.xp);
    state.set('gamification', gam);
    const after = levelInfo(gam.xpEarned);
    if (after.level > before) {
      showToast(`⭐ Nível ${after.level} de XP: ${after.title}!`, 'success');
    }
  }

  // Any answer counts as a study day (before, only right answers did).
  if (['answer', 'review', 'story-chapter', 'speech'].includes(ev.type)) Progression.updateStreak();
  const streak = state.get('streak') || 0;
  const gam = getGam();
  if (streak > (gam.bestStreak || 0)) state.set('gamification', { ...gam, bestStreak: streak });

  if (ev.type !== 'lesson-start') checkAchievements();
}

/** Start listening (once). Achievements already earned are saved silently. */
export function initLearning() {
  if (started) return;
  started = true;
  onLearned(handle);
  Curriculum.load().then(() => {
    try { seedReviews(); } catch (e) { console.warn('Revisões:', e); }
    checkAchievements({ silent: true });
  }).catch(() => {});
}
