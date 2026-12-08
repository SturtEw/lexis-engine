/**
 * CEW English - Learning journal events.
 * Every answer, finished lesson, exam and placement test is announced once as
 * a `lexis:learned` event. Stats, XP levels, achievements (and later spaced
 * repetition and diagnostics) listen to it, so screens never recount history.
 *
 * Event shapes (detail):
 *   { type: 'answer', correct, category, qtype, ms, xp, source: 'lesson'|'practice'|'exam' }
 *   { type: 'lesson-start', level, module, lesson }
 *   { type: 'lesson-complete', level, module, lesson, chunks }
 *   { type: 'exam', level, score, passed }
 *   { type: 'placement', level }
 */

export const LEARNED_EVENT = 'lexis:learned';

export function emitLearned(detail) {
  window.dispatchEvent(new CustomEvent(LEARNED_EVENT, { detail: { at: Date.now(), ...detail } }));
}

export function onLearned(callback) {
  const handler = (e) => callback(e.detail);
  window.addEventListener(LEARNED_EVENT, handler);
  return () => window.removeEventListener(LEARNED_EVENT, handler);
}
