/**
 * CEW English - Learning journal listener.
 * Turns every `lexis:learned` event into saved stats, earned XP (levels),
 * streak and achievements, and shows the level-up / achievement toasts.
 * Screens read the results through learningSnapshot().
 */

import { state } from '../core/state.js';
import { onLearned } from '../core/events.js';
import { localDay } from '../core/dates.js';
import { Curriculum } from '../features/curriculum.js';
import { showToast } from '../ui/components.js';
import { Progression } from '../features/progression.js';
import { applyEvent, defaultStats, cefrMap, learnedChunks, currentStreak, LEVELS } from './stats.js';
import { addXp, defaultGamification, levelInfo, weeklyGoal, weeksGoalMet, personalRecords } from './gamification.js';
import { evaluateAchievements, newlyUnlocked, RARITY } from './achievements.js';
import { defaultProfile } from './profile.js';

let started = false;

const getStats = () => ({ ...defaultStats(), ...(state.get('stats') || {}) });
const getGam = () => ({ ...defaultGamification(), ...(state.get('gamification') || {}) });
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
    weeksGoalMet: weeksGoalMet(stats, profile.dailyMinutes)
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
    curriculumReady: ready
  };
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

  if (ev.type === 'answer' && ev.xp > 0) {
    const before = levelInfo(getGam().xpEarned).level;
    const gam = addXp(getGam(), ev.xp);
    state.set('gamification', gam);
    const after = levelInfo(gam.xpEarned);
    if (after.level > before) {
      showToast(`⭐ Nível ${after.level} de XP: ${after.title}!`, 'success');
    }
  }

  // Any answer counts as a study day (before, only right answers did).
  if (ev.type === 'answer') Progression.updateStreak();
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
  Curriculum.load().then(() => checkAchievements({ silent: true })).catch(() => {});
}
