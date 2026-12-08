/**
 * Translation of a question that came without one, by its id: reviews saved
 * before `tr` existed, or exercises copied by other screens. Looks in every
 * area of the loaded curriculum (build-curriculum.mjs fills `tr`).
 */
import { Curriculum } from './curriculum.js';
import { questionId } from '../services/srs.js';

let index = null;
let indexedFrom = null;

function buildIndex(curriculum) {
  const map = new Map();
  const add = (q) => { if (q?.tr && q.type !== 'write') { const id = questionId(q); if (!map.has(id)) map.set(id, q.tr); } };
  for (const domain of Object.values(curriculum?.domains || {})) {
    for (const data of Object.values(domain?.core || {})) {
      data?.modules?.forEach(m => m.lessons?.forEach(l => l.exercises?.forEach(add)));
      data?.exam?.questions?.forEach(add);
    }
  }
  return map;
}

/** PT-BR of the question's English, or '' when there is none. */
export function translationFor(q) {
  if (!q || q.type === 'write') return '';
  if (q.tr) return q.tr;
  const curriculum = Curriculum.getCurriculum();
  if (!curriculum) return '';
  if (indexedFrom !== curriculum) { index = buildIndex(curriculum); indexedFrom = curriculum; }
  return index.get(questionId(q)) || '';
}
