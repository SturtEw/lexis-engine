/**
 * Translation hint ("🌐 Ver tradução") for exercises that have no `tr` of
 * their own. Used by build-curriculum.mjs, so it lands in curriculum.json and
 * reaches every tab (lesson, Treino, Revisões, prova).
 *
 * Sources, in order:
 *   1. the lesson's Contexto Real: the Portuguese of the dialogue line the
 *      exercise comes from (only the PT, never the English, so the answer
 *      does not leak);
 *   2. the lesson's chunks whose English shows in the visible text of the
 *      exercise ("phrase = meaning").
 * No hint for `write` (the student's own text) or for an mcq whose options are
 * in Portuguese (the translation would be the answer).
 */

const STOP = new Set('the and you are for not but his her its our was has had can did who how why all any out too yes this that with from your have here there what when where which they them their about very also into just like will would could should been were does doesn'.split(' '));
const contentWords = (text) => String(text || '').toLowerCase().replace(/<[^>]+>/g, ' ').match(/[a-z']{3,}/g)?.filter(w => !STOP.has(w)) || [];
const norm = (text) => ` ${String(text || '').toLowerCase().replace(/<[^>]+>/g, ' ').replace(/[^a-z' ]+/g, ' ').replace(/\s+/g, ' ').trim()} `;
const PT_ACCENT = /[ãõçáéíóúâêôà]/i;
const PT_WORD = /\b(não|eu|ele|ela|você|uma|um|de|do|da|que|para|está|estou|isso|muito|em|no|na|com)\b/i;
/** An mcq option in Portuguese ("do" alone is English: needs 3+ words). */
export const isPortuguese = (text) => PT_ACCENT.test(text) || (text.trim().split(/\s+/).length >= 3 && PT_WORD.test(text));

const quoted = (text) => [...String(text || '').matchAll(/"([^"]+)"/g)].map(m => m[1]).join(' ');

/** English the student sees (without the answer of an mcq). */
function visibleEnglish(ex) {
  switch (ex.type) {
    case 'order': return [].concat(ex.answer || []).join(' ');
    case 'fill': return quoted(ex.prompt) || ex.prompt;
    case 'correct': return ex.prompt;
    case 'listen': return ex.audioText || ex.answer;
    case 'mcq': return quoted(ex.prompt) || ex.prompt;
    default: return '';
  }
}

/** English the exercise is about (answer included): to find its scene line. */
function fullEnglish(ex) {
  const answer = ex.type === 'mcq' ? ex.options?.[ex.answer] : ex.type === 'fill' ? ex.answer : '';
  return `${visibleEnglish(ex)} ${answer || ''}`;
}

function sceneLine(ex, lines, minScore) {
  const words = new Set(contentWords(fullEnglish(ex)));
  if (!words.size) return null;
  let best = null;
  let bestScore = 0;
  for (const line of lines) {
    const score = new Set(contentWords(line.en).filter(w => words.has(w))).size;
    if (score > bestScore) { best = line; bestScore = score; }
  }
  return bestScore >= minScore ? best : null;
}

function chunkHint(ex, chunks) {
  const text = norm(visibleEnglish(ex));
  const found = [];
  for (const c of chunks || []) {
    if (!c?.phrase || !c?.meaning) continue;
    const variants = String(c.phrase).split(/\s*[/;]\s*/).map(v => norm(v.replace(/\.\.\.|…/g, ' '))).filter(v => v.trim().length >= 3);
    if (variants.some(v => text.includes(v)) && !found.includes(c)) found.push(c);
  }
  if (!found.length) return null;
  return found.slice(0, 3).map(c => `${c.phrase} = ${c.meaning}`).join(' · ');
}

/**
 * ctx.lines: dialogue lines that may hold the exercise (its lesson's scene,
 * or every scene of the level for an exam). ctx.minScore: words in common.
 */
export function deriveTr(ex, { lines = [], chunks = [], minScore = 1 } = {}) {
  if (!ex || ex.tr || ex.type === 'write') return null;
  if (ex.type === 'mcq' && isPortuguese(String(ex.options?.[ex.answer] || ''))) return null;
  // "Monte a frase: \"O pedido dele...\"": the prompt already has the Portuguese.
  const q = quoted(ex.prompt);
  if (q && isPortuguese(q)) return null;
  const line = lines.length ? sceneLine(ex, lines, minScore) : null;
  if (line?.pt) return line.pt;
  return chunkHint(ex, chunks);
}

export function withTr(list, ctx) {
  return (list || []).map(ex => {
    const tr = deriveTr(ex, ctx);
    return tr ? { ...ex, tr } : ex;
  });
}
