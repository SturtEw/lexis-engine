/**
 * CEW English - Mistakes by grammar topic ("Seus Pontos Fracos").
 * Counts answers per topic (module code on each exercise) and ranks the
 * topics with the highest error rate. No DOM: tested in Node.
 */

import { topicLabel } from './topics.js';

export const MIN_ANSWERS = 4;

export function defaultMistakes() {
  return { topics: {} };
}

/** New mistakes object after one answer (answers without topic are ignored). */
export function applyAnswer(mistakes, { topic, correct, day }) {
  const m = { ...defaultMistakes(), ...(mistakes || {}) };
  if (!topic) return m;
  const t = { n: 0, wrong: 0, last: null, ...(m.topics[topic] || {}) };
  t.n += 1;
  if (!correct) { t.wrong += 1; t.last = day || t.last; }
  return { ...m, topics: { ...m.topics, [topic]: t } };
}

/**
 * Weakest topics: at least MIN_ANSWERS answers and 25% or more wrong, highest
 * error rate first. recurring = exercises of that topic wrong 2+ times.
 */
export function weakTopics(mistakes, recurring = [], { limit = 4 } = {}) {
  const rec = {};
  recurring.forEach(i => { if (i.topic) rec[i.topic] = (rec[i.topic] || 0) + 1; });
  return Object.entries(mistakes?.topics || {})
    .filter(([, t]) => t.n >= MIN_ANSWERS && t.wrong / t.n >= 0.25)
    .map(([code, t]) => ({ code, label: topicLabel(code), n: t.n, wrong: t.wrong, rate: Math.round((t.wrong / t.n) * 100), recurring: rec[code] || 0, last: t.last }))
    .sort((a, b) => (b.rate - a.rate) || (b.wrong - a.wrong))
    .slice(0, limit);
}
