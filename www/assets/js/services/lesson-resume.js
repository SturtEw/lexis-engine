/**
 * CEW English - Lição incompleta: onde o aluno parou.
 * Guarda o próximo exercício de cada lição começada e não terminada, para
 * oferecer "Continuar de onde parei" ou "Recomeçar do início" ao voltar.
 * Sem DOM: testável em Node (scripts/check-services.mjs).
 *
 * state.lessonResume = { 'A1|0|1': { index, total, savedAt } }
 */

/** Lições em andamento guardadas ao mesmo tempo (as mais antigas saem). */
export const MAX_RESUME_ENTRIES = 10;
/** Depois disso a lição recomeça do início sem perguntar. */
export const RESUME_MAX_AGE_MS = 60 * 24 * 60 * 60 * 1000;

export function resumeKey(level, module, lesson) {
  return `${level}|${Number(module) || 0}|${Number(lesson) || 0}`;
}

function entries(state) {
  const all = state.get('lessonResume');
  return all && typeof all === 'object' && !Array.isArray(all) ? all : {};
}

/** Saves that `index` is the next exercise to do. index 0 or the end clears it. */
export function saveLessonProgress(state, { level, module, lesson, index, total }, now = Date.now()) {
  const key = resumeKey(level, module, lesson);
  const next = { ...entries(state) };
  if (!(index > 0) || !(total > 0) || index >= total) {
    delete next[key];
  } else {
    next[key] = { index, total, savedAt: now };
  }
  const keys = Object.keys(next).sort((a, b) => (next[b].savedAt || 0) - (next[a].savedAt || 0));
  keys.slice(MAX_RESUME_ENTRIES).forEach(k => delete next[k]);
  // New object every time: state.set ignores the same reference (no save).
  state.set('lessonResume', next);
  return next[key] || null;
}

/** Where the student stopped in this lesson, or null if there is nothing to resume. */
export function getLessonResume(state, level, module, lesson, total, now = Date.now()) {
  const entry = entries(state)[resumeKey(level, module, lesson)];
  if (!entry) return null;
  const index = Number(entry.index);
  if (!(index > 0)) return null;
  // The lesson changed in an update: an index past its end is not a resume point.
  if (total > 0 && index >= total) return null;
  if (now - (entry.savedAt || 0) > RESUME_MAX_AGE_MS) return null;
  return { index, total: total || entry.total, savedAt: entry.savedAt };
}

export function clearLessonResume(state, level, module, lesson) {
  const key = resumeKey(level, module, lesson);
  const all = entries(state);
  if (!(key in all)) return;
  const next = { ...all };
  delete next[key];
  state.set('lessonResume', next);
}
