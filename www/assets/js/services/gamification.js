/**
 * CEW English - XP levels, weekly goal and personal records.
 * XP itself is still awarded by progression.js; here `xpEarned` only grows
 * (error penalties lower the XP balance, never the level).
 * No DOM here: tested in Node by scripts/check-services.mjs.
 */

import { localDay, addDays, weekStart } from '../core/dates.js';
import { WEEKLY_GOAL_DAYS } from './profile.js';

export function defaultGamification() {
  return { xpEarned: 0, bestStreak: 0, achievements: {} };
}

/** Total XP needed to reach level L (L >= 1). L2 = 500, L5 = 5000, L10 = 22 500. */
export function xpForLevel(level) {
  return 250 * level * (level - 1);
}

const TITLES = [
  [20, 'Mestre'],
  [15, 'Fluente'],
  [10, 'Comunicador'],
  [6, 'Viajante'],
  [3, 'Explorador'],
  [1, 'Iniciante']
];

export function levelTitle(level) {
  return (TITLES.find(([min]) => level >= min) || TITLES[TITLES.length - 1])[1];
}

/** { level, title, xp, floor, next, into, needed, pct } for a total of earned XP. */
export function levelInfo(xpEarned) {
  const xp = Math.max(0, Math.floor(xpEarned || 0));
  let level = 1;
  while (xpForLevel(level + 1) <= xp) level++;
  const floor = xpForLevel(level);
  const next = xpForLevel(level + 1);
  return {
    level,
    title: levelTitle(level),
    xp,
    floor,
    next,
    into: xp - floor,
    needed: next - floor,
    pct: Math.round(((xp - floor) / (next - floor)) * 100)
  };
}

/** New gamification object after earning XP (negative values are ignored). */
export function addXp(gam, xp) {
  const g = { ...defaultGamification(), ...(gam || {}) };
  g.xpEarned += Math.max(0, Math.round(xp || 0));
  return g;
}

/** Days of the week (Monday first) the daily goal was met, and minutes studied. */
export function weeklyGoal(stats, dailyMinutes = 10, today = localDay()) {
  const start = weekStart(today);
  const goalS = Math.max(1, dailyMinutes) * 60;
  const days = [];
  let seconds = 0;
  for (let d = 0; d < 7; d++) {
    const day = addDays(start, d);
    const s = stats?.daily?.[day]?.s || 0;
    seconds += s;
    days.push({ day, met: s >= goalS, minutes: Math.round(s / 60), today: day === today, future: day > today });
  }
  const met = days.filter(d => d.met).length;
  return { days, met, target: WEEKLY_GOAL_DAYS, done: met >= WEEKLY_GOAL_DAYS, minutes: Math.round(seconds / 60) };
}

/** Weeks (any time) in which the weekly goal was met. */
export function weeksGoalMet(stats, dailyMinutes = 10) {
  const goalS = Math.max(1, dailyMinutes) * 60;
  const perWeek = {};
  Object.entries(stats?.daily || {}).forEach(([day, e]) => {
    if ((e.s || 0) >= goalS) {
      const w = weekStart(day);
      perWeek[w] = (perWeek[w] || 0) + 1;
    }
  });
  return Object.values(perWeek).filter(n => n >= WEEKLY_GOAL_DAYS).length;
}

/** Personal records: the student's own ranking. */
export function personalRecords(stats, gam, streak = 0) {
  const daily = Object.entries(stats?.daily || {});
  const bestDay = daily.reduce((best, [day, e]) => ((e.xp || 0) > best.xp ? { day, xp: e.xp || 0 } : best), { day: null, xp: 0 });
  const weeks = {};
  daily.forEach(([day, e]) => {
    const w = weekStart(day);
    weeks[w] = (weeks[w] || 0) + (e.xp || 0);
  });
  const bestWeek = Object.entries(weeks).reduce((best, [week, xp]) => (xp > best.xp ? { week, xp } : best), { week: null, xp: 0 });
  const thisWeek = weeks[weekStart(localDay())] || 0;
  return {
    bestStreak: Math.max(gam?.bestStreak || 0, streak || 0),
    bestDay,
    bestWeek,
    thisWeek,
    bestRun: stats?.bestRun || 0
  };
}
