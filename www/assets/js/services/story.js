/**
 * CEW English - Story Mode rules (no DOM).
 * Chapters open by level: every chapter of a level below the student's is
 * open; at the student's level they open one after the other; above it they
 * stay locked. Progress lives in state.story = { done: { chapterId: day } }.
 * Tested in Node by scripts/check-services.mjs.
 */

export const LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
export const CHAPTER_XP = 50;

export function defaultStory() {
  return { done: {} };
}

/** Each chapter of a story with status 'done' | 'open' | 'locked' (and why). */
export function chapterStates(story, progress, studentLevel = 'A1') {
  const done = progress?.done || {};
  const cur = Math.max(0, LEVELS.indexOf(studentLevel));
  let previousDone = true;
  return (story?.chapters || []).map(c => {
    const lv = LEVELS.indexOf(c.level);
    let status;
    if (done[c.id]) status = 'done';
    else if (lv < cur) status = 'open';
    else if (lv === cur && previousDone) status = 'open';
    else status = 'locked';
    const reason = status !== 'locked' ? null
      : lv > cur ? `Libera no nível ${c.level}` : 'Conclua o capítulo anterior';
    previousDone = !!done[c.id] || lv < cur;
    return { ...c, status, reason };
  });
}

/** First open chapter, or null when every open one is done. */
export function nextChapter(story, progress, studentLevel) {
  return chapterStates(story, progress, studentLevel).find(c => c.status === 'open') || null;
}

export function completeChapter(progress, chapterId, day) {
  const p = { ...defaultStory(), ...(progress || {}) };
  if (p.done[chapterId]) return p;
  return { ...p, done: { ...p.done, [chapterId]: day } };
}

export function storyProgress(story, progress) {
  const total = story?.chapters?.length || 0;
  const done = (story?.chapters || []).filter(c => progress?.done?.[c.id]).length;
  return { done, total, pct: total ? Math.round((done / total) * 100) : 0 };
}
