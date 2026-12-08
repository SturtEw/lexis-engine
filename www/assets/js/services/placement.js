/**
 * CEW English - Adaptive placement test (logic only, no DOM).
 * A one-parameter (Rasch) model: the student has an ability `theta` on a
 * 0..6 scale; a question of band L (A1=0 ... C2=5) has difficulty L + 0.5.
 * After each answer theta is re-estimated (maximum a posteriori with a weak
 * prior around A2/B1), the next question comes from the band closest to
 * theta, and the test stops when the estimate is precise enough (at least
 * MIN_ITEMS) or at MAX_ITEMS. Tested in Node by scripts/check-services.mjs.
 */

export const LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
export const MIN_ITEMS = 15;
export const MAX_ITEMS = 20;
/** Stop when the standard error of theta drops below this (in bands). */
export const TARGET_SE = 0.6;

const PRIOR_MEAN = 1.5;
const PRIOR_SD = 2;
const GRID_MIN = -1;
const GRID_MAX = 7;
const GRID_STEP = 0.02;

const difficulty = (levelIndex) => levelIndex + 0.5;
const prob = (theta, levelIndex) => 1 / (1 + Math.exp(-(theta - difficulty(levelIndex))));

/** Ability estimate and its standard error from the answers so far. */
export function estimateAbility(answers = []) {
  let best = PRIOR_MEAN;
  let bestLog = -Infinity;
  for (let t = GRID_MIN; t <= GRID_MAX + 1e-9; t += GRID_STEP) {
    let log = -((t - PRIOR_MEAN) ** 2) / (2 * PRIOR_SD ** 2);
    for (const a of answers) {
      const p = prob(t, a.levelIndex);
      log += a.correct ? Math.log(p) : Math.log(1 - p);
    }
    if (log > bestLog) { bestLog = log; best = t; }
  }
  let info = 1 / PRIOR_SD ** 2;
  answers.forEach(a => { const p = prob(best, a.levelIndex); info += p * (1 - p); });
  return { theta: Math.round(best * 100) / 100, se: Math.round((1 / Math.sqrt(info)) * 100) / 100 };
}

const clampLevel = (i) => Math.max(0, Math.min(LEVELS.length - 1, i));

/** Band (0..5) of the next question: the one whose difficulty is closest to theta. */
export function nextLevelIndex(answers = []) {
  const { theta } = estimateAbility(answers);
  return clampLevel(Math.round(theta - 0.5));
}

export function shouldStop(answers = []) {
  if (answers.length >= MAX_ITEMS) return true;
  if (answers.length < MIN_ITEMS) return false;
  return estimateAbility(answers).se < TARGET_SE;
}

/** Level index from theta: the highest band the student gets right at least half the time. */
export function levelFromTheta(theta) {
  return clampLevel(Math.floor(theta));
}

/**
 * Full result: level, overall score 0..100, score 0..100 per band (chance
 * of getting a question of that band right), questions answered per band
 * and how sure the estimate is.
 */
export function placementResult(answers = []) {
  const { theta, se } = estimateAbility(answers);
  const levelIndex = levelFromTheta(theta);
  const bands = LEVELS.map((level, i) => {
    const asked = answers.filter(a => a.levelIndex === i);
    return {
      level,
      score: Math.round(prob(theta, i) * 100),
      asked: asked.length,
      correct: asked.filter(a => a.correct).length
    };
  });
  const score = Math.round(Math.max(0, Math.min(1, theta / LEVELS.length)) * 100);
  const confidence = se < 0.5 ? 'alta' : se < 0.7 ? 'boa' : 'média';
  return { level: LEVELS[levelIndex], levelIndex, theta, se, score, bands, confidence, answered: answers.length };
}

/**
 * What to do with the result. A first test (nothing studied yet) places the
 * student; a retake never moves anyone down: it only offers a higher level.
 */
export function placementDecision(result, { currentLevel = 'A1', fresh = false } = {}) {
  const cur = Math.max(0, LEVELS.indexOf(currentLevel));
  if (fresh) return { action: 'place', level: result.level };
  if (result.levelIndex > cur) return { action: 'offer', level: result.level, current: currentLevel };
  return { action: 'keep', level: currentLevel, suggested: result.level };
}
