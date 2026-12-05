/**
 * CEW English - Diagnostic error categories (Diagnóstico tab).
 * Every exercise in curriculum.json and question-bank.js carries one of these
 * codes in "category". Old codes from earlier versions are mapped too, so
 * saved history keeps showing up.
 */
export const CATEGORIES = {
  CAT_PT_INTERFERENCE: {
    label: 'Interferência do Português',
    trigger: 'Usar "have" para idade ou existência, omitir o sujeito (It), traduzir preposições ao pé da letra.',
    action: 'Micro-treino de contraste direto PT-BR vs. inglês.'
  },
  CAT_FALSE_FRIENDS: {
    label: 'Falsos Cognatos',
    trigger: 'Confundir actually, attend, push, intend, comprehensive, complacent, pretend.',
    action: 'Pares contrastivos em contexto real.'
  },
  CAT_TENSE_ASPECT: {
    label: 'Tempos Verbais e Aspecto',
    trigger: 'Confundir Simple Past com Present Perfect; usar -ing em stative verbs.',
    action: 'Exercícios de linha do tempo e marcadores temporais.'
  },
  CAT_SYNTAX_ORDER: {
    label: 'Sintaxe e Ordem das Palavras',
    trigger: 'Esquecer o auxiliar em perguntas (do/does/did), usar will depois de if, errar a inversão.',
    action: 'Exercícios de montagem e transformação de frases.'
  },
  CAT_COLLOCATIONS: {
    label: 'Naturalidade e Collocations',
    trigger: 'Usar make no lugar de do; preferir verbos latinos rígidos a phrasal verbs naturais.',
    action: 'Substituir frases "traduzidas" por expressões nativas.'
  }
};

export const CATEGORY_CODES = Object.keys(CATEGORIES);

const LEGACY = {
  syntax: 'CAT_SYNTAX_ORDER',
  tense: 'CAT_TENSE_ASPECT',
  'false-friend': 'CAT_FALSE_FRIENDS',
  vocab: 'CAT_COLLOCATIONS',
  interference: 'CAT_PT_INTERFERENCE'
};

/** Current code for a category (maps old codes; unknown stays as is). */
export function canonicalCategory(cat) {
  return LEGACY[cat] || cat || 'general';
}

export function categoryLabel(cat) {
  const code = canonicalCategory(cat);
  if (CATEGORIES[code]) return CATEGORIES[code].label;
  return { comprehension: 'Compreensão / Interpretação', general: 'Geral' }[code] || code;
}

export function categoryInfo(cat) {
  return CATEGORIES[canonicalCategory(cat)] || null;
}
