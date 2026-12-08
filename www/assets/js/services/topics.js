/**
 * CEW English - Grammar topics ("Seus Pontos Fracos").
 * Each lesson exercise carries `topic` = its module code (set by
 * scripts/build-curriculum.mjs). Names here are what the student reads.
 */

export const TOPICS = {
  'A1.1': 'Verbo to be',
  'A1.2': 'Present Simple',
  'A1.3': 'Perguntas (Wh- e auxiliares)',
  'A1.4': 'There is / there are e quantidades',
  'A1.5': 'Present Continuous',
  'A2.1': 'Simple Past e verbos irregulares',
  'A2.2': 'Going to vs. will',
  'A2.3': 'Comparativos e superlativos',
  'A2.4': 'Modais (can, should, must, have to)',
  'A2.5': 'Preposições (in, on, at)',
  'B1.1': 'Present Perfect',
  'B1.2': 'Past Continuous',
  'B1.3': 'Condicionais (1st e 2nd)',
  'B1.4': 'Phrasal verbs',
  'B1.5': 'Conectivos',
  'B2.1': 'Voz passiva',
  'B2.2': 'Modal + have + particípio',
  'B2.3': 'Reported speech',
  'B2.4': 'Collocations',
  'B2.5': 'Orações relativas',
  'C1.1': 'Inversão e cleft sentences',
  'C1.2': 'Mixed conditionals',
  'C1.3': 'Hedging e diplomacia',
  'C1.4': 'Nominalização',
  'C1.5': 'Idioms',
  'C2.1': 'Nuance e precisão lexical',
  'C2.2': 'Subjuntivo e elipse',
  'C2.3': 'Ironia e registro',
  'C2.4': 'Retórica e argumentação',
  'C2.5': 'Síntese e produção avançada'
};

export function topicLabel(code) {
  return TOPICS[code] || code || 'Geral';
}

/** Level and module index of a topic code ("B1.1" -> { level: 'B1', module: 0 }). */
export function topicPosition(code) {
  const m = /^([ABC][12])\.(\d+)$/.exec(code || '');
  return m ? { level: m[1], module: Number(m[2]) - 1 } : null;
}
