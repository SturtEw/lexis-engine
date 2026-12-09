/**
 * CEW English - Saved progress schema and migrations.
 * localStorage key stays 'lexis:v1'; `_version` is the schema version.
 *
 * Migrations only ADD what is missing, so running one twice changes nothing.
 * An older APK that opens newer progress keeps the fields it does not know
 * (the state is merged and saved whole), so nothing is lost while someone
 * still runs an old version.
 */

import { defaultProfile } from '../services/profile.js';
import { defaultStats } from '../services/stats.js';
import { defaultGamification } from '../services/gamification.js';
import { defaultA11y } from './a11y.js';
import { defaultSrs } from '../services/srs.js';
import { defaultMistakes } from '../services/mistakes.js';
import { defaultStory } from '../services/story.js';
import { defaultSpeaking } from '../services/speaking.js';

export const SCHEMA_VERSION = 3;

const LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
/** Lessons per module in the curriculum when v2 came out (core, practice, reading). */
const LESSONS_PER_MODULE_V1 = 3;

export function defaultState() {
  return {
    user: null,
    level: 'A1',
    module: 0,
    lesson: 0,
    xp: 0,
    accuracy: 100,
    streak: 0,
    lastSessionDate: null,
    history: [],
    errors: [],
    exerciseHistory: [],
    onboardingStep: 0,
    onboardingComplete: false,
    theme: 'system',
    a11y: defaultA11y(),
    profile: defaultProfile(),
    stats: defaultStats(),
    gamification: defaultGamification(),
    srs: defaultSrs(),
    mistakes: defaultMistakes(),
    story: defaultStory(),
    speaking: defaultSpeaking()
  };
}

/** v1 -> v2: profile (goal), stats and gamification rebuilt from what v1 saved. */
function toV2(data) {
  const out = { ...data };

  if (!out.profile || typeof out.profile !== 'object') {
    out.profile = defaultProfile(out.user);
  } else {
    out.profile = { ...defaultProfile(out.user), ...out.profile };
  }

  if (!out.stats || typeof out.stats !== 'object') {
    const stats = defaultStats();
    const answers = (out.exerciseHistory || []).filter(h => h && h.source !== 'placement');
    stats.answers = answers.length;
    stats.correct = answers.filter(h => h.correct).length;

    // Lessons before the current one were done (the path is sequential).
    const levelIdx = LEVELS.indexOf(out.level);
    const mod = Number(out.module) || 0;
    const les = Number(out.lesson) || 0;
    if (out.onboardingComplete && levelIdx >= 0) {
      for (let m = 0; m <= mod; m++) {
        const last = m < mod ? LESSONS_PER_MODULE_V1 : les;
        for (let l = 0; l < last; l++) stats.lessonsDone[`${out.level}|${m}|${l}`] = 'migrated';
      }
      // Levels below the current one were passed (exam) or skipped (placement).
      LEVELS.slice(0, levelIdx).forEach(l => { stats.levelCredit[l] = 'migrated'; });
    }
    (out.history || []).filter(h => h && h.passed && LEVELS.includes(h.level)).forEach(h => {
      stats.levelCredit[h.level] = 'exam';
      stats.examsPassed += 1;
    });

    let run = 0;
    answers.forEach(h => { run = h.correct ? run + 1 : 0; stats.bestRun = Math.max(stats.bestRun, run); });
    stats.run = run;

    // Days with answers become study days (time was not measured before v2).
    answers.forEach(h => {
      if (!h.timestamp) return;
      const d = new Date(h.timestamp);
      const pad = n => String(n).padStart(2, '0');
      const day = `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
      const entry = stats.daily[day] || (stats.daily[day] = { s: 0, a: 0, c: 0, xp: 0 });
      entry.a += 1;
      if (h.correct) entry.c += 1;
    });
    out.stats = stats;
  } else {
    out.stats = { ...defaultStats(), ...out.stats };
  }

  if (!out.gamification || typeof out.gamification !== 'object') {
    const gam = defaultGamification();
    gam.xpEarned = Math.max(0, Number(out.xp) || 0);
    gam.bestStreak = Math.max(0, Number(out.streak) || 0);
    out.gamification = gam;
  } else {
    out.gamification = { ...defaultGamification(), ...out.gamification };
  }

  return out;
}

/**
 * v2 -> v3: spaced repetition and mistakes by topic. They start empty; the
 * expressions of lessons already done enter the reviews once the curriculum
 * is loaded (services/learning.js, srs.seeded).
 */
function toV3(data) {
  const out = { ...data };
  const srs = out.srs && typeof out.srs === 'object' ? out.srs : {};
  out.srs = { ...defaultSrs(), ...srs, items: { ...(srs.items || {}) }, log: { ...(srs.log || {}) } };
  const mistakes = out.mistakes && typeof out.mistakes === 'object' ? out.mistakes : {};
  out.mistakes = { ...defaultMistakes(), ...mistakes, topics: { ...(mistakes.topics || {}) } };
  return out;
}

/**
 * Bring any saved object up to SCHEMA_VERSION. Returns a clean state without
 * the `_version` / `_savedAt` bookkeeping keys.
 */
export function migrate(data) {
  if (!data || typeof data !== 'object') return defaultState();
  const { _version, _savedAt, ...clean } = data;
  // v2 parts stay out of the base so toV2 can tell "missing" (rebuild it
  // from v1 data) from "present" (keep it).
  const { profile, stats, gamification, srs, mistakes, ...base } = defaultState();
  let out = { ...base, ...clean };
  // Every step is idempotent, so a v2 object saved by an old APK (which keeps
  // writing _version 1) passes through again without harm.
  out = toV2(out);
  out = toV3(out);
  return out;
}
