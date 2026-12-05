/**
 * Helpers to write curriculum content compactly.
 * Built into www/assets/data/curriculum.json by scripts/build-curriculum.mjs.
 *
 * Diagnostic categories (Diagnóstico tab):
 *   PT = CAT_PT_INTERFERENCE  FF = CAT_FALSE_FRIENDS  TA = CAT_TENSE_ASPECT
 *   SO = CAT_SYNTAX_ORDER     CO = CAT_COLLOCATIONS
 */
export const CAT = {
  PT: 'CAT_PT_INTERFERENCE',
  FF: 'CAT_FALSE_FRIENDS',
  TA: 'CAT_TENSE_ASPECT',
  SO: 'CAT_SYNTAX_ORDER',
  CO: 'CAT_COLLOCATIONS'
};

function cat(c) {
  if (!CAT[c]) throw new Error(`categoria desconhecida: ${c}`);
  return CAT[c];
}

/** Multiple choice. answer = index of the right option. */
export const mcq = (prompt, options, answer, c, explanation) =>
  ({ type: 'mcq', prompt, options, answer, category: cat(c), explanation });

/** One blank. accept = other accepted answers. */
export const fill = (prompt, answer, c, explanation, accept) =>
  ({ type: 'fill', prompt, answer, ...(accept ? { accept } : {}), category: cat(c), explanation });

/** Word order. sentence is split on spaces; prompt is usually the PT meaning. */
export const ord = (prompt, sentence, c, explanation) => {
  const words = sentence.split(' ').filter(Boolean);
  return { type: 'order', prompt, options: [...words], answer: words, category: cat(c), explanation };
};

/**
 * Tap the wrong word and type the fix. wrong = the wrong word or words as they
 * appear (first match, punctuation ignored); answer replaces all of them.
 * Several words become a span: tapping any of them counts.
 */
export const cor = (sentence, wrong, answer, c, explanation, accept) => {
  const clean = w => w.toLowerCase().replace(/^[^\w']+|[^\w']+$/g, '');
  const words = sentence.split(' ').filter(Boolean).map(clean);
  const target = wrong.split(' ').filter(Boolean).map(clean);
  const errorIndex = words.findIndex((_, i) => target.every((t, j) => words[i + j] === t));
  if (errorIndex < 0) throw new Error(`cor: "${wrong}" não está em "${sentence}"`);
  return {
    type: 'correct', prompt: sentence, errorIndex, ...(target.length > 1 ? { span: target.length } : {}),
    answer, ...(accept ? { accept } : {}), category: cat(c), explanation
  };
};

/** Dictation: the app speaks the sentence, the student types it. */
export const lis = (sentence, c, explanation) =>
  ({ type: 'listen', prompt: 'Digite o que você ouviu', answer: sentence, category: cat(c), explanation });

/**
 * Short production checked by keywords. keywords = groups; each group is a list
 * of alternatives and at least one must appear. model = sample answer.
 */
export const wr = (prompt, keywords, minWords, model, c, explanation) =>
  ({ type: 'write', prompt, keywords, minWords, answer: model, category: cat(c), explanation });

/** Chunk: [phrase, meaning, example, phonetic] */
export const ch = (phrase, meaning, example, phonetic) => ({ phrase, meaning, example, ...(phonetic ? { phonetic } : {}) });
