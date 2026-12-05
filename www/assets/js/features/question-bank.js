/**
 * CEW English - Question bank by CEFR level
 * Used by the adaptive placement test and to complete level exams when the
 * curriculum has few (or no) lessons at that level. Formats: see question-kit.js.
 * Checked by scripts/check-questions.mjs.
 */

export const QUESTION_BANK = {
  A1: [
    { type: 'mcq', prompt: 'Escolha: "She ____ from Brazil."', options: ['is', 'are', 'am', 'be'], answer: 0, category: 'syntax', explanation: 'Com he/she/it o verbo to be é "is".' },
    { type: 'fill', prompt: 'Complete: "They ____ students." (verbo to be)', answer: 'are', accept: ["'re"], category: 'syntax', explanation: 'Com they/we/you usamos "are".' },
    { type: 'order', prompt: 'Ordene: name / My / Carlos / is', options: ['name', 'My', 'Carlos', 'is'], answer: ['My', 'name', 'is', 'Carlos'], category: 'syntax', explanation: 'Sujeito (My name) + verbo (is) + complemento.' },
    { type: 'correct', prompt: 'He have two brothers.', errorIndex: 1, answer: 'has', category: 'syntax', explanation: 'Com he/she/it o verbo have vira "has".' },
    { type: 'mcq', prompt: 'Qual é o plural de "child"?', options: ['childs', 'children', 'childes', 'child'], answer: 1, category: 'vocab', explanation: '"Child" tem plural irregular: "children".' },
    { type: 'mcq', prompt: 'Escolha: "There ____ three apples on the table."', options: ['is', 'are', 'be', 'am'], answer: 1, category: 'syntax', explanation: 'Plural (three apples) pede "there are".' },
    { type: 'order', prompt: "Ordene: like / I / coffee / don't", options: ['like', 'I', 'coffee', "don't"], answer: ['I', "don't", 'like', 'coffee'], category: 'syntax', explanation: 'Negativa no presente: sujeito + don\'t + verbo + complemento.' },
    { type: 'fill', prompt: 'Complete: "I ____ a developer." (verbo to be)', answer: 'am', accept: ["'m"], category: 'syntax', explanation: 'Com "I" usamos "am" (I\'m).' }
  ],
  A2: [
    { type: 'fill', prompt: 'Complete: "She ____ working yesterday." (verbo to be no passado)', answer: 'was', category: 'tense', explanation: 'Passado de to be com she: "was".' },
    { type: 'mcq', prompt: 'Qual é o passado de "go"?', options: ['goed', 'went', 'gone', 'going'], answer: 1, category: 'tense', explanation: '"Go" é irregular: go, went, gone.' },
    { type: 'order', prompt: 'Ordene: you / Did / the / see / movie?', options: ['you', 'Did', 'the', 'see', 'movie?'], answer: ['Did', 'you', 'see', 'the', 'movie?'], category: 'syntax', explanation: 'Pergunta no passado: Did + sujeito + verbo base.' },
    { type: 'correct', prompt: "I didn't went to work yesterday.", errorIndex: 2, answer: 'go', category: 'tense', explanation: 'Depois de "didn\'t" o verbo fica na forma base: "didn\'t go".' },
    { type: 'mcq', prompt: 'Escolha: "This book is ____ than that one."', options: ['interestinger', 'more interesting', 'most interesting', 'interesting'], answer: 1, category: 'syntax', explanation: 'Adjetivos longos fazem comparativo com "more".' },
    { type: 'fill', prompt: 'Complete com a preposição: "I was born ____ 1995."', answer: 'in', category: 'syntax', explanation: 'Anos usam "in" (in 1995).' },
    { type: 'mcq', prompt: 'Escolha: "I\'m going ____ my parents this weekend."', options: ['visit', 'visiting', 'to visit', 'visited'], answer: 2, category: 'syntax', explanation: '"Going to" + verbo base para planos.' },
    { type: 'correct', prompt: 'She can speaks three languages.', errorIndex: 2, answer: 'speak', category: 'syntax', explanation: 'Depois de modal (can) o verbo fica na forma base.' }
  ],
  B1: [
    { type: 'mcq', prompt: 'Qual frase está correta?', options: ['I have been here since 2 hours', 'I am here since 2 hours', 'I have been here for 2 hours', 'I am here for 2 hours'], answer: 2, category: 'tense', explanation: 'Duração usa "for" com present perfect: "I have been here for 2 hours".' },
    { type: 'mcq', prompt: 'Falso cognato: "Actually" significa...', options: ['Atualmente', 'Na verdade', 'Atual', 'Realmente atual'], answer: 1, category: 'false-friend', explanation: '"Actually" = na verdade. "Atualmente" é "currently/nowadays".' },
    { type: 'order', prompt: 'Ordene: been / I / never / have / to / Japan', options: ['been', 'I', 'never', 'have', 'to', 'Japan'], answer: ['I', 'have', 'never', 'been', 'to', 'Japan'], category: 'tense', explanation: 'Present perfect: sujeito + have + never + particípio.' },
    { type: 'correct', prompt: 'I am used to wake up early.', errorIndex: 4, answer: 'waking', category: 'syntax', explanation: '"Be used to" + verbo com -ing: "I am used to waking up early".' },
    { type: 'fill', prompt: 'Complete no present perfect: "I ____ here since 2020." (live)', answer: 'have lived', accept: ["'ve lived", 'have been living'], category: 'tense', explanation: 'Ação que começou no passado e continua: "have lived".' },
    { type: 'mcq', prompt: 'Escolha: "You ____ wear a seatbelt. It\'s the law."', options: ['might', 'could', 'would', 'must'], answer: 3, category: 'syntax', explanation: 'Obrigação forte (lei) usa "must".' },
    { type: 'mcq', prompt: 'Escolha: "I\'m looking forward ____ you."', options: ['to meet', 'to meeting', 'meeting', 'meet'], answer: 1, category: 'syntax', explanation: '"Look forward to" é seguido de verbo com -ing.' },
    { type: 'fill', prompt: 'Complete na voz passiva: "The meeting was ____ because of the storm." (cancel)', answer: 'cancelled', accept: ['canceled'], category: 'syntax', explanation: 'Voz passiva: was + particípio (cancelled/canceled).' }
  ],
  B2: [
    { type: 'fill', prompt: 'Complete: "If I ____ you, I would study more."', answer: 'were', category: 'syntax', explanation: 'Segunda condicional usa "were" para todas as pessoas.' },
    { type: 'mcq', prompt: 'Escolha: "By the time we arrived, the movie ____."', options: ['has already started', 'had already started', 'already started', 'was already start'], answer: 1, category: 'tense', explanation: 'Ação anterior a outra no passado: past perfect (had started).' },
    { type: 'order', prompt: 'Ordene: wish / I / had / more / I / time', options: ['wish', 'I', 'had', 'more', 'I', 'time'], answer: ['I', 'wish', 'I', 'had', 'more', 'time'], category: 'syntax', explanation: '"I wish" + passado para desejos sobre o presente.' },
    { type: 'correct', prompt: 'The report was wrote by the manager.', errorIndex: 3, answer: 'written', category: 'syntax', explanation: 'Voz passiva usa o particípio: was written.' },
    { type: 'mcq', prompt: 'Escolha: "She suggested ____ a break."', options: ['to take', 'take', 'taking', 'took'], answer: 2, category: 'syntax', explanation: '"Suggest" é seguido de verbo com -ing.' },
    { type: 'mcq', prompt: 'Qual frase está na voz passiva?', options: ['They fixed the bug yesterday.', 'The bug was fixed yesterday.', 'Fixing the bug was hard.', 'The team fixes bugs every day.'], answer: 1, category: 'syntax', explanation: 'Passiva: sujeito recebe a ação + be + particípio (was fixed).' },
    { type: 'fill', prompt: 'Complete: "I\'d rather you ____ anyone." (not tell)', answer: "didn't tell", accept: ['did not tell'], category: 'syntax', explanation: '"I\'d rather you" + passado: "didn\'t tell".' },
    { type: 'correct', prompt: 'I look forward to hear from you.', errorIndex: 4, answer: 'hearing', category: 'syntax', explanation: '"Look forward to" + -ing: "to hearing from you".' }
  ],
  C1: [
    { type: 'mcq', prompt: 'Escolha a mais formal: "I need this ASAP."', options: ['I need this now.', 'Gimme this quick.', 'I require this immediately.', 'I want this fast.'], answer: 2, category: 'vocab', explanation: '"Require" e "immediately" são o registro formal.' },
    { type: 'mcq', prompt: 'Escolha: "Not only ____ late, but he also forgot the documents."', options: ['he arrived', 'did he arrive', 'he did arrive', 'arrived he'], answer: 1, category: 'syntax', explanation: 'Depois de "Not only" no início há inversão: did he arrive.' },
    { type: 'fill', prompt: 'Complete: "Had I known about the delay, I ____ have left earlier."', answer: 'would', accept: ['could'], category: 'syntax', explanation: 'Terceira condicional invertida: Had I known..., I would have...' },
    { type: 'order', prompt: 'Ordene: had / Hardly / I / arrived / when / it / started / raining', options: ['had', 'Hardly', 'I', 'arrived', 'when', 'it', 'started', 'raining'], answer: ['Hardly', 'had', 'I', 'arrived', 'when', 'it', 'started', 'raining'], category: 'syntax', explanation: '"Hardly" no início pede inversão: Hardly had I arrived when...' },
    { type: 'correct', prompt: 'The data suggests that the policy have failed.', errorIndex: 6, answer: 'has', category: 'syntax', explanation: '"The policy" é singular: "has failed".' },
    { type: 'mcq', prompt: 'O que significa "to take something for granted"?', options: ['Pegar algo emprestado', 'Não dar o devido valor a algo', 'Aceitar um presente', 'Garantir algo por escrito'], answer: 1, category: 'vocab', explanation: 'É não valorizar algo por achar que sempre estará ali.' },
    { type: 'mcq', prompt: 'Escolha: "The project, ____ was delayed twice, finally launched."', options: ['that', 'what', 'which', 'who'], answer: 2, category: 'syntax', explanation: 'Oração explicativa (entre vírgulas) sobre coisa usa "which".' },
    { type: 'fill', prompt: 'Complete: "She is said ____ the best engineer in the company." (be)', answer: 'to be', category: 'syntax', explanation: 'Estrutura impessoal: "be said to be".' }
  ],
  C2: [
    { type: 'mcq', prompt: 'Escolha: "The evidence is ____; no one can dispute it."', options: ['incongruous', 'incontrovertible', 'inconsequential', 'indeterminate'], answer: 1, category: 'vocab', explanation: '"Incontrovertible" = impossível de contestar.' },
    { type: 'mcq', prompt: 'Escolha: "Little ____ that the decision would change everything."', options: ['they knew', 'they did know', 'did they know', 'knew they'], answer: 2, category: 'syntax', explanation: '"Little" no início pede inversão: Little did they know.' },
    { type: 'fill', prompt: 'Complete (subjuntivo): "It is essential that he ____ informed immediately."', answer: 'be', category: 'syntax', explanation: 'Subjuntivo depois de "essential that": forma base "be".' },
    { type: 'correct', prompt: 'Scarcely had the meeting begun than the power went out.', errorIndex: 5, answer: 'when', category: 'syntax', explanation: 'A estrutura é "Scarcely... when". "Than" só vem depois de "No sooner".' },
    { type: 'order', prompt: 'Ordene: no / circumstances / Under / should / you / sign / it', options: ['no', 'circumstances', 'Under', 'should', 'you', 'sign', 'it'], answer: ['Under', 'no', 'circumstances', 'should', 'you', 'sign', 'it'], category: 'syntax', explanation: '"Under no circumstances" no início pede inversão: should you.' },
    { type: 'mcq', prompt: 'O que significa "to split hairs"?', options: ['Cortar o cabelo', 'Dividir uma conta', 'Discutir detalhes insignificantes', 'Separar-se de alguém'], answer: 2, category: 'vocab', explanation: '"Split hairs" = discutir minúcias sem importância.' },
    { type: 'fill', prompt: 'Complete: "The proposal was rejected out of ____." (sumariamente)', answer: 'hand', category: 'vocab', explanation: '"Out of hand" = de imediato, sem considerar.' },
    { type: 'correct', prompt: 'Were he to found out, he would be furious.', errorIndex: 3, answer: 'find', category: 'syntax', explanation: '"Were he to" + verbo base: "Were he to find out".' }
  ]
};

export const BANK_LEVELS = Object.keys(QUESTION_BANK);

/** Questions of one level, each tagged with level and levelIndex. Fresh copies. */
export function bankQuestions(level) {
  const levelIndex = BANK_LEVELS.indexOf(level);
  return (QUESTION_BANK[level] || []).map(q => ({ ...q, level, levelIndex, source: 'bank' }));
}
