/**
 * CEW English - Question bank by CEFR level
 * Used by the adaptive placement test and to complete level exams when the
 * curriculum has few (or no) lessons at that level. Formats: see question-kit.js.
 * Questions marked calibrated: true are the 10 calibration items (A1.1 to C2.1)
 * of the placement spec; the placement test asks them first at each level.
 * category: one of the codes in diagnostics.js.
 * Checked by scripts/check-questions.mjs.
 */

export const QUESTION_BANK = {
  A1: [
    { type: 'mcq', calibrated: true, prompt: 'Escolha a opção natural para dizer "Eu tenho 28 anos e sou engenheiro".', options: ['I have 28 years and I am engineer.', 'I am 28 years old and I am an engineer.', 'I have 28 years old and I work engineer.'], answer: 1, category: 'CAT_PT_INTERFERENCE', explanation: 'Idade usa "be" (não "have") e profissão leva artigo: an engineer.' },
    { type: 'mcq', calibrated: true, prompt: 'Complete: "She ____ to the office every morning, but she ____ on weekends."', options: ['go / doesn\'t work', 'goes / don\'t work', 'goes / doesn\'t work'], answer: 2, category: 'CAT_SYNTAX_ORDER', explanation: '3ª pessoa: goes na afirmativa e doesn\'t + verbo base na negativa.' },
    { type: 'mcq', prompt: 'Escolha: "She ____ from Brazil."', options: ['is', 'are', 'am', 'be'], answer: 0, category: 'CAT_SYNTAX_ORDER', explanation: 'Com he/she/it o verbo to be é "is".' },
    { type: 'fill', prompt: 'Complete: "They ____ students." (verbo to be)', answer: 'are', accept: ["'re"], category: 'CAT_SYNTAX_ORDER', explanation: 'Com they/we/you usamos "are".' },
    { type: 'order', prompt: 'Ordene: name / My / Carlos / is', options: ['name', 'My', 'Carlos', 'is'], answer: ['My', 'name', 'is', 'Carlos'], category: 'CAT_SYNTAX_ORDER', explanation: 'Sujeito (My name) + verbo (is) + complemento.' },
    { type: 'correct', prompt: 'He have two brothers.', errorIndex: 1, answer: 'has', category: 'CAT_SYNTAX_ORDER', explanation: 'Com he/she/it o verbo have vira "has".' },
    { type: 'mcq', prompt: 'Qual é o plural de "child"?', options: ['childs', 'children', 'childes', 'child'], answer: 1, category: 'CAT_COLLOCATIONS', explanation: '"Child" tem plural irregular: "children".' },
    { type: 'mcq', prompt: 'Escolha: "There ____ three apples on the table."', options: ['is', 'are', 'be', 'am'], answer: 1, category: 'CAT_SYNTAX_ORDER', explanation: 'Plural (three apples) pede "there are".' },
    { type: 'order', prompt: "Ordene: like / I / coffee / don't", options: ['like', 'I', 'coffee', "don't"], answer: ['I', "don't", 'like', 'coffee'], category: 'CAT_SYNTAX_ORDER', explanation: 'Negativa no presente: sujeito + don\'t + verbo + complemento.' },
    { type: 'fill', prompt: 'Complete: "I ____ a developer." (verbo to be)', answer: 'am', accept: ["'m"], category: 'CAT_SYNTAX_ORDER', explanation: 'Com "I" usamos "am" (I\'m).' }
  ],
  A2: [
    { type: 'mcq', calibrated: true, prompt: '"We ____ the new system yesterday, and everything ____ smoothly."', options: ['deployed / worked', 'have deployed / worked', 'deploy / was work'], answer: 0, category: 'CAT_TENSE_ASPECT', explanation: 'Com "yesterday" (tempo fechado) usa-se o Simple Past.' },
    { type: 'mcq', calibrated: true, prompt: 'Numa reunião alguém diz: "I intend to push the deadline to Friday." O que a pessoa quer dizer?', options: ['Ela entende que precisa puxar o prazo para sexta.', 'Ela pretende adiar/empurrar o prazo para sexta.', 'Ela pretende cancelar a entrega de sexta.'], answer: 1, category: 'CAT_FALSE_FRIENDS', explanation: '"Intend" = pretender (não "entender"); "push" = empurrar (não "puxar").' },
    { type: 'fill', prompt: 'Complete: "She ____ working yesterday." (verbo to be no passado)', answer: 'was', category: 'CAT_TENSE_ASPECT', explanation: 'Passado de to be com she: "was".' },
    { type: 'mcq', prompt: 'Qual é o passado de "go"?', options: ['goed', 'went', 'gone', 'going'], answer: 1, category: 'CAT_TENSE_ASPECT', explanation: '"Go" é irregular: go, went, gone.' },
    { type: 'order', prompt: 'Ordene: you / Did / the / see / movie?', options: ['you', 'Did', 'the', 'see', 'movie?'], answer: ['Did', 'you', 'see', 'the', 'movie?'], category: 'CAT_SYNTAX_ORDER', explanation: 'Pergunta no passado: Did + sujeito + verbo base.' },
    { type: 'correct', prompt: "I didn't went to work yesterday.", errorIndex: 2, answer: 'go', category: 'CAT_TENSE_ASPECT', explanation: 'Depois de "didn\'t" o verbo fica na forma base: "didn\'t go".' },
    { type: 'mcq', prompt: 'Escolha: "This book is ____ than that one."', options: ['interestinger', 'more interesting', 'most interesting', 'interesting'], answer: 1, category: 'CAT_SYNTAX_ORDER', explanation: 'Adjetivos longos fazem comparativo com "more".' },
    { type: 'fill', prompt: 'Complete com a preposição: "I was born ____ 1995."', answer: 'in', category: 'CAT_SYNTAX_ORDER', explanation: 'Anos usam "in" (in 1995).' },
    { type: 'mcq', prompt: 'Escolha: "I\'m going ____ my parents this weekend."', options: ['visit', 'visiting', 'to visit', 'visited'], answer: 2, category: 'CAT_SYNTAX_ORDER', explanation: '"Going to" + verbo base para planos.' },
    { type: 'correct', prompt: 'She can speaks three languages.', errorIndex: 2, answer: 'speak', category: 'CAT_SYNTAX_ORDER', explanation: 'Depois de modal (can) o verbo fica na forma base.' }
  ],
  B1: [
    { type: 'mcq', calibrated: true, prompt: '"How long ____ in this company?"', options: ['do you work', 'are you working', 'have you worked'], answer: 2, category: 'CAT_PT_INTERFERENCE', explanation: 'Ação que começou no passado e continua: Present Perfect. Em português usamos o presente.' },
    { type: 'mcq', calibrated: true, prompt: '"If the server ____ down again, we ____ the backup protocol immediately."', options: ['goes / will trigger', 'will go / trigger', 'went / will trigger'], answer: 0, category: 'CAT_SYNTAX_ORDER', explanation: 'Primeira condicional: if + presente, will na outra oração. Nunca "will" depois de "if".' },
    { type: 'mcq', prompt: 'Qual frase está correta?', options: ['I have been here since 2 hours', 'I am here since 2 hours', 'I have been here for 2 hours', 'I am here for 2 hours'], answer: 2, category: 'CAT_TENSE_ASPECT', explanation: 'Duração usa "for" com present perfect: "I have been here for 2 hours".' },
    { type: 'mcq', prompt: 'Falso cognato: "Actually" significa...', options: ['Atualmente', 'Na verdade', 'Atual', 'Realmente atual'], answer: 1, category: 'CAT_FALSE_FRIENDS', explanation: '"Actually" = na verdade. "Atualmente" é "currently/nowadays".' },
    { type: 'order', prompt: 'Ordene: been / I / never / have / to / Japan', options: ['been', 'I', 'never', 'have', 'to', 'Japan'], answer: ['I', 'have', 'never', 'been', 'to', 'Japan'], category: 'CAT_TENSE_ASPECT', explanation: 'Present perfect: sujeito + have + never + particípio.' },
    { type: 'correct', prompt: 'I am used to wake up early.', errorIndex: 4, answer: 'waking', category: 'CAT_SYNTAX_ORDER', explanation: '"Be used to" + verbo com -ing: "I am used to waking up early".' },
    { type: 'fill', prompt: 'Complete no present perfect: "I ____ here since 2020." (live)', answer: 'have lived', accept: ["'ve lived", 'have been living'], category: 'CAT_TENSE_ASPECT', explanation: 'Ação que começou no passado e continua: "have lived".' },
    { type: 'mcq', prompt: 'Escolha: "You ____ wear a seatbelt. It\'s the law."', options: ['might', 'could', 'would', 'must'], answer: 3, category: 'CAT_SYNTAX_ORDER', explanation: 'Obrigação forte (lei) usa "must".' },
    { type: 'mcq', prompt: 'Escolha: "I\'m looking forward ____ you."', options: ['to meet', 'to meeting', 'meeting', 'meet'], answer: 1, category: 'CAT_SYNTAX_ORDER', explanation: '"Look forward to" é seguido de verbo com -ing.' },
    { type: 'fill', prompt: 'Complete na voz passiva: "The meeting was ____ because of the storm." (cancel)', answer: 'cancelled', accept: ['canceled'], category: 'CAT_SYNTAX_ORDER', explanation: 'Voz passiva: was + particípio (cancelled/canceled).' }
  ],
  B2: [
    { type: 'mcq', calibrated: true, prompt: 'Inglês formal de relatório para "A equipe de segurança já corrigiu a vulnerabilidade":', options: ['The vulnerability has already been patched by the security team.', 'The vulnerability was already patch for the security team.', 'The security team already has been patched the vulnerability.'], answer: 0, category: 'CAT_TENSE_ASPECT', explanation: 'Passiva no Present Perfect: has been + particípio.' },
    { type: 'mcq', calibrated: true, prompt: '"Due to budget cuts, the board decided to ____ the expansion project until next quarter."', options: ['call off', 'put off', 'take off'], answer: 1, category: 'CAT_COLLOCATIONS', explanation: '"Put off" = adiar; "call off" = cancelar; "take off" = decolar.' },
    { type: 'fill', prompt: 'Complete: "If I ____ you, I would study more."', answer: 'were', category: 'CAT_SYNTAX_ORDER', explanation: 'Segunda condicional usa "were" para todas as pessoas.' },
    { type: 'mcq', prompt: 'Escolha: "By the time we arrived, the movie ____."', options: ['has already started', 'had already started', 'already started', 'was already start'], answer: 1, category: 'CAT_TENSE_ASPECT', explanation: 'Ação anterior a outra no passado: past perfect (had started).' },
    { type: 'order', prompt: 'Ordene: wish / I / had / more / I / time', options: ['wish', 'I', 'had', 'more', 'I', 'time'], answer: ['I', 'wish', 'I', 'had', 'more', 'time'], category: 'CAT_SYNTAX_ORDER', explanation: '"I wish" + passado para desejos sobre o presente.' },
    { type: 'correct', prompt: 'The report was wrote by the manager.', errorIndex: 3, answer: 'written', category: 'CAT_SYNTAX_ORDER', explanation: 'Voz passiva usa o particípio: was written.' },
    { type: 'mcq', prompt: 'Escolha: "She suggested ____ a break."', options: ['to take', 'take', 'taking', 'took'], answer: 2, category: 'CAT_SYNTAX_ORDER', explanation: '"Suggest" é seguido de verbo com -ing.' },
    { type: 'mcq', prompt: 'Qual frase está na voz passiva?', options: ['They fixed the bug yesterday.', 'The bug was fixed yesterday.', 'Fixing the bug was hard.', 'The team fixes bugs every day.'], answer: 1, category: 'CAT_SYNTAX_ORDER', explanation: 'Passiva: sujeito recebe a ação + be + particípio (was fixed).' },
    { type: 'fill', prompt: 'Complete: "I\'d rather you ____ anyone." (not tell)', answer: "didn't tell", accept: ['did not tell'], category: 'CAT_SYNTAX_ORDER', explanation: '"I\'d rather you" + passado: "didn\'t tell".' },
    { type: 'correct', prompt: 'I look forward to hear from you.', errorIndex: 4, answer: 'hearing', category: 'CAT_SYNTAX_ORDER', explanation: '"Look forward to" + -ing: "to hearing from you".' }
  ],
  C1: [
    { type: 'mcq', calibrated: true, prompt: 'Escolha a estrutura impecável em registro executivo:', options: ['Not only the latency decreased, but throughput also doubled.', 'Not only did latency decrease, but throughput also doubled.', 'Not only decreased latency, but also throughput doubled.'], answer: 1, category: 'CAT_SYNTAX_ORDER', explanation: '"Not only" no início exige inversão com auxiliar: did latency decrease.' },
    { type: 'mcq', prompt: 'Escolha a mais formal: "I need this ASAP."', options: ['I need this now.', 'Gimme this quick.', 'I require this immediately.', 'I want this fast.'], answer: 2, category: 'CAT_COLLOCATIONS', explanation: '"Require" e "immediately" são o registro formal.' },
    { type: 'mcq', prompt: 'Escolha: "Not only ____ late, but he also forgot the documents."', options: ['he arrived', 'did he arrive', 'he did arrive', 'arrived he'], answer: 1, category: 'CAT_SYNTAX_ORDER', explanation: 'Depois de "Not only" no início há inversão: did he arrive.' },
    { type: 'fill', prompt: 'Complete: "Had I known about the delay, I ____ have left earlier."', answer: 'would', accept: ['could'], category: 'CAT_SYNTAX_ORDER', explanation: 'Terceira condicional invertida: Had I known..., I would have...' },
    { type: 'order', prompt: 'Ordene: had / Hardly / I / arrived / when / it / started / raining', options: ['had', 'Hardly', 'I', 'arrived', 'when', 'it', 'started', 'raining'], answer: ['Hardly', 'had', 'I', 'arrived', 'when', 'it', 'started', 'raining'], category: 'CAT_SYNTAX_ORDER', explanation: '"Hardly" no início pede inversão: Hardly had I arrived when...' },
    { type: 'correct', prompt: 'The data suggests that the policy have failed.', errorIndex: 6, answer: 'has', category: 'CAT_SYNTAX_ORDER', explanation: '"The policy" é singular: "has failed".' },
    { type: 'mcq', prompt: 'O que significa "to take something for granted"?', options: ['Pegar algo emprestado', 'Não dar o devido valor a algo', 'Aceitar um presente', 'Garantir algo por escrito'], answer: 1, category: 'CAT_COLLOCATIONS', explanation: 'É não valorizar algo por achar que sempre estará ali.' },
    { type: 'mcq', prompt: 'Escolha: "The project, ____ was delayed twice, finally launched."', options: ['that', 'what', 'which', 'who'], answer: 2, category: 'CAT_SYNTAX_ORDER', explanation: 'Oração explicativa (entre vírgulas) sobre coisa usa "which".' },
    { type: 'fill', prompt: 'Complete: "She is said ____ the best engineer in the company." (be)', answer: 'to be', category: 'CAT_SYNTAX_ORDER', explanation: 'Estrutura impessoal: "be said to be".' }
  ],
  C2: [
    { type: 'mcq', calibrated: true, prompt: '"The committee insisted that the final draft ____ submitted prior to the audit."', options: ['is', 'was', 'be'], answer: 2, category: 'CAT_SYNTAX_ORDER', explanation: 'Depois de insist/require/mandate, o inglês culto usa o subjuntivo mandativo: forma base "be".' },
    { type: 'mcq', prompt: 'Escolha: "The evidence is ____; no one can dispute it."', options: ['incongruous', 'incontrovertible', 'inconsequential', 'indeterminate'], answer: 1, category: 'CAT_COLLOCATIONS', explanation: '"Incontrovertible" = impossível de contestar.' },
    { type: 'mcq', prompt: 'Escolha: "Little ____ that the decision would change everything."', options: ['they knew', 'they did know', 'did they know', 'knew they'], answer: 2, category: 'CAT_SYNTAX_ORDER', explanation: '"Little" no início pede inversão: Little did they know.' },
    { type: 'fill', prompt: 'Complete (subjuntivo): "It is essential that he ____ informed immediately."', answer: 'be', category: 'CAT_SYNTAX_ORDER', explanation: 'Subjuntivo depois de "essential that": forma base "be".' },
    { type: 'correct', prompt: 'Scarcely had the meeting begun than the power went out.', errorIndex: 5, answer: 'when', category: 'CAT_SYNTAX_ORDER', explanation: 'A estrutura é "Scarcely... when". "Than" só vem depois de "No sooner".' },
    { type: 'order', prompt: 'Ordene: no / circumstances / Under / should / you / sign / it', options: ['no', 'circumstances', 'Under', 'should', 'you', 'sign', 'it'], answer: ['Under', 'no', 'circumstances', 'should', 'you', 'sign', 'it'], category: 'CAT_SYNTAX_ORDER', explanation: '"Under no circumstances" no início pede inversão: should you.' },
    { type: 'mcq', prompt: 'O que significa "to split hairs"?', options: ['Cortar o cabelo', 'Dividir uma conta', 'Discutir detalhes insignificantes', 'Separar-se de alguém'], answer: 2, category: 'CAT_COLLOCATIONS', explanation: '"Split hairs" = discutir minúcias sem importância.' },
    { type: 'fill', prompt: 'Complete: "The proposal was rejected out of ____." (sumariamente)', answer: 'hand', category: 'CAT_COLLOCATIONS', explanation: '"Out of hand" = de imediato, sem considerar.' },
    { type: 'correct', prompt: 'Were he to found out, he would be furious.', errorIndex: 3, answer: 'find', category: 'CAT_SYNTAX_ORDER', explanation: '"Were he to" + verbo base: "Were he to find out".' }
  ]
};

export const BANK_LEVELS = Object.keys(QUESTION_BANK);

/** Questions of one level, each tagged with level and levelIndex. Fresh copies. */
export function bankQuestions(level) {
  const levelIndex = BANK_LEVELS.indexOf(level);
  return (QUESTION_BANK[level] || []).map(q => ({ ...q, level, levelIndex, source: 'bank' }));
}
