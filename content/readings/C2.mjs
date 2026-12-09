// C2: "Leitura & Conversa" (one per module, shared by all areas).
// Formato v2: o texto vira o Contexto Real (com tradução) e todos os
// exercícios saem dele.
import { mcq, fill, ord, cor, lis, wr, ch, line, scene, steps, tr } from '../lib.mjs';

export default [
  {
    title: 'Reading: "cheap" or "affordable"? A copywriter\'s confession',
    context: '<strong>Read the essay:</strong> how one word changed hotel bookings.',
    scene: scene(
      'Read the essay by a copywriter about the power of connotation.',
      line('Text', 'Early in my career I described a hotel as "cheap". Bookings fell.', 'No começo da carreira, descrevi um hotel como "barato". As reservas caíram.'),
      line('Text', 'My editor changed one word: "affordable". Bookings recovered.', 'Minha editora mudou uma palavra: "acessível". As reservas se recuperaram.'),
      line('Text', 'The rooms had not changed; the connotation had. "Cheap" suggests low quality; "affordable" suggests a smart choice.', 'Os quartos não tinham mudado; a conotação, sim. "Barato" sugere baixa qualidade; "acessível" sugere uma escolha inteligente.'),
      line('Text', 'Since then I have kept a list: "stubborn" versus "determined", "nosy" versus "curious", "scheme" versus "plan".', 'Desde então, mantenho uma lista: "teimoso" versus "determinado", "intrometido" versus "curioso", "esquema" versus "plano".'),
      line('Text', 'Each pair describes the same behaviour and passes a very different judgement.', 'Cada par descreve o mesmo comportamento e faz um julgamento muito diferente.')
    ),
    contrast: '<strong>Cultural note:</strong> at C2, the challenge is no longer meaning but <strong>connotation</strong>. Many Brazilian professionals choose the dictionary-correct word that carries the wrong attitude (e.g. calling a colleague "ambitious", which can sound negative in British English, when "driven" would be praise). Ask yourself not only "is it correct?" but "what does it imply?".',
    chunks: [
      ch('affordable', 'acessível (positivo)', 'The rooms are affordable and comfortable.', '/əˈfɔrdəbəl/'),
      ch('determined vs. stubborn', 'determinado vs. teimoso', 'She is determined, not stubborn.', '/dɪˈtɜrmɪnd/ /ˈstʌbərn/'),
      ch('carry a connotation', 'carregar uma conotação', '"Scheme" carries a negative connotation.', '/ˈkæri ə ˌkɑnəˈteɪʃən/'),
      ch('pass judgement', 'fazer um julgamento', 'Each word passes a different judgement.', '/pæs ˈdʒʌdʒmənt/')
    ],
    exercises: steps({
      recognize: [
        tr(mcq('Why did bookings recover?', ['Prices went down.', 'The rooms were renovated.', 'A word with a better connotation was used.', 'The editor added photos.'], 2, 'FF', '"The rooms had not changed; the connotation had."'), 'Por que as reservas se recuperaram?'),
        tr(mcq('Which word from the list praises the same behaviour that "nosy" criticises?', ['curious', 'rude', 'shy', 'lazy'], 0, 'FF', 'Nosy (negative) vs. curious (neutral/positive).'), 'Que palavra da lista elogia o mesmo comportamento que "nosy" critica?')
      ],
      build: ord('Build the sentence from the essay: "Minha editora mudou uma palavra."', 'My editor changed one word.', 'FF', 'Simple past narrative.'),
      gap: [
        fill('Complete the essay: "The rooms had not changed; the ___ had." (meaning attached to a word)', 'connotation', 'FF', 'Connotation = associated attitude or feeling.'),
        lis('Each pair describes the same behaviour and passes a very different judgement', 'CO', 'Pass judgement = evaluate.')
      ],
      fix: cor('"Cheap" suggests a smart choice.', 'a smart choice', 'low quality', 'FF', 'Cheap = negative connotation (low quality); affordable = a smart choice.'),
      produce: wr('Discussion: give one pair of near-synonyms (positive vs. negative) and explain the difference in 2 sentences.', [['vs', 'versus', 'while', 'whereas', 'but'], ['positive', 'negative', 'connotation', 'suggests', 'implies', 'sounds']], 20, 'A "frugal" person sounds wise, whereas a "stingy" person sounds selfish. Both spend little money, but only the first word implies approval.', 'FF', 'Contrast the connotations.')
    })
  },
  {
    title: 'Reading: the board insists that...',
    context: '<strong>Read the memo:</strong> the board\'s three demands after an audit.',
    scene: scene(
      'Read the board memo sent after last quarter\'s audit.',
      line('Memo', "Following last quarter's audit, the board has made three demands.", 'Após a auditoria do último trimestre, o conselho fez três exigências.'),
      line('Memo', 'First, it insists that every supplier be reviewed annually.', 'Primeiro, exige que todo fornecedor seja revisado anualmente.'),
      line('Memo', 'Second, it recommends that no contract exceed two years without renegotiation.', 'Segundo, recomenda que nenhum contrato exceda dois anos sem renegociação.'),
      line('Memo', 'Third, it requires that the compliance team report directly to the CEO.', 'Terceiro, exige que a equipe de conformidade se reporte diretamente ao CEO.'),
      line('Memo', 'Should any department fail to comply, the matter will be escalated. Were the board to find further irregularities, an external review would follow.', 'Caso algum departamento não cumpra, o assunto será escalado. Se o conselho viesse a encontrar mais irregularidades, haveria uma revisão externa.')
    ),
    contrast: '<strong>Cultural note:</strong> formal English keeps the <strong>mandative subjunctive</strong> (<em>insists that every supplier <strong>be</strong> reviewed</em>, not "is reviewed") and <strong>conditional inversion</strong> (<em>Should any department fail..., Were the board to find...</em>). In Portuguese we use the subjunctive all the time ("que seja revisado"), so this structure is actually closer to you than to many native speakers.',
    chunks: [
      ch('insists that... be reviewed', 'exige que... seja revisado', 'The board insists that every supplier be reviewed.', '/ɪnˈsɪsts ðæt ... bi rɪˈvjud/'),
      ch('recommends that no contract exceed', 'recomenda que nenhum contrato exceda', 'It recommends that no contract exceed two years.', '/ˌrɛkəˈmɛndz ðæt noʊ ˈkɑntrækt ɪkˈsid/'),
      ch('Should any department fail...', 'Caso algum departamento falhe...', 'Should any department fail to comply, it will be escalated.', '/ʃʊd ˈɛni dɪˈpɑrtmənt feɪl/'),
      ch('Were the board to find...', 'Se o conselho viesse a encontrar...', 'Were the board to find irregularities, a review would follow.', '/wɜr ðə bɔrd tu faɪnd/')
    ],
    exercises: steps({
      recognize: [
        tr(mcq('What happens if a department does not comply?', ['It will be closed.', 'The matter will be escalated.', 'The CEO resigns.', 'Nothing.'], 1, 'SO', '"Should any department fail to comply, the matter will be escalated."'), 'O que acontece se um departamento não cumprir?'),
        tr(mcq('Which sentence uses the mandative subjunctive correctly, as in the memo?', ['The board requires that the team reports to the CEO.', 'The board requires that the team report to the CEO.', 'The board requires the team reporting to the CEO.', 'The board requires that the team will report to the CEO.'], 1, 'SO', 'Require that + subject + base verb (report).'), 'Qual frase usa o subjuntivo corretamente, como no memorando?')
      ],
      build: ord('Build the sentence from the memo: "Caso algum departamento não cumpra, o assunto será escalado."', 'Should any department fail to comply, the matter will be escalated.', 'SO', 'Should + subject + base verb = formal "if".'),
      gap: [
        fill('Complete the memo: "It insists that every supplier ___ reviewed annually."', 'be', 'SO', 'Mandative subjunctive: base form "be".'),
        lis('Were the board to find further irregularities an external review would follow', 'SO', 'Were + subject + to + verb.')
      ],
      fix: cor('Second, it recommends that no contract exceeds two years without renegotiation.', 'exceeds', 'exceed', 'SO', 'Subjunctive after recommend that: base form.'),
      produce: wr('Discussion: write 2 formal recommendations for your team using "recommend/insist/require that" + subjunctive, or "Should...".', [['recommend', 'recommends', 'insist', 'insists', 'require', 'requires', 'suggest', 'propose', 'should'], ['that', 'should']], 20, 'I recommend that every release be tested by two people. Should a critical bug appear, the team will roll back immediately.', 'SO', 'That + subject + base verb.')
    })
  },
  {
    title: 'Reading: "Oh, great. Another meeting."',
    context: '<strong>Read the scene:</strong> a new intern meets British irony.',
    scene: scene(
      'Read the scene: a new intern from Fortaleza in a London office.',
      line('Text', 'When the project manager announced a fourth status meeting that week, Helen smiled.', 'Quando o gerente de projeto anunciou a quarta reunião de status da semana, Helen sorriu.'),
      line('Helen', '"Oh, great. Just what we needed."', '"Ah, que ótimo. Era só o que faltava."'),
      line('Text', 'The new intern from Fortaleza wrote it down as positive feedback.', 'O novo estagiário de Fortaleza anotou isso como um comentário positivo.'),
      line('Helen', '"In England, \'not bad\' can be high praise, \'quite good\' can be a polite complaint, and \'with the greatest respect\' usually means \'you are wrong\'."', '"Na Inglaterra, \'nada mal\' pode ser um grande elogio, \'bem bom\' pode ser uma reclamação educada, e \'com todo o respeito\' geralmente quer dizer \'você está errado\'."'),
      line('Intern', '"So I should read the opposite of what you say?"', '"Então eu devo entender o contrário do que vocês dizem?"'),
      line('Helen', '"Not always. You need to read between the lines. That\'s the fun part."', '"Nem sempre. Você precisa ler nas entrelinhas. Essa é a parte divertida."')
    ),
    contrast: '<strong>Cultural note:</strong> British <strong>understatement and irony</strong> often reverse the literal meaning. Brazilians, used to expressive praise ("ficou incrível!"), may miss that <em>"quite good"</em> can be lukewarm and <em>"interesting idea"</em> can be a polite no. Watch tone, context and the gap between words and situation.',
    chunks: [
      ch('Oh, great. (ironic)', 'Ah, que ótimo. (irônico)', 'Oh, great. Another delay.', '/oʊ ɡreɪt/'),
      ch('not bad', 'nada mal (pode ser grande elogio)', 'Not bad at all, actually.', '/nɑt bæd/'),
      ch('with the greatest respect', 'com todo o respeito (= discordo)', 'With the greatest respect, that is not accurate.', '/wɪð ðə ˈɡreɪtəst rɪˈspɛkt/'),
      ch('read between the lines', 'ler nas entrelinhas', 'You need to read between the lines.', '/rid bɪˈtwin ðə laɪnz/')
    ],
    exercises: steps({
      recognize: [
        tr(mcq('What did Helen really mean by "Oh, great. Just what we needed"?', ['She was happy about the meeting.', 'She was annoyed about another meeting.', 'She needed help.', 'She wanted to cancel the project.'], 1, 'FF', 'Ironic: the situation contradicts the words.'), 'O que a Helen realmente quis dizer com "Ah, que ótimo. Era só o que faltava"?'),
        tr(mcq('According to Helen, "with the greatest respect" usually signals:', ['strong agreement', 'polite disagreement', 'a compliment', 'an apology'], 1, 'FF', 'It introduces disagreement.'), 'Segundo a Helen, "com todo o respeito" geralmente indica:')
      ],
      build: ord('Build the intern\'s question: "Então eu devo entender o contrário do que vocês dizem?"', 'So I should read the opposite of what you say?', 'FF', 'Literal vs. intended meaning.'),
      gap: [
        fill('Complete Helen\'s line: "You need to read between the ___."', 'lines', 'CO', 'Read between the lines.'),
        lis('In England not bad can be high praise', 'FF', 'Understatement: "not bad" = good.')
      ],
      fix: cor('The new intern from Fortaleza wrote it down as negative feedback, but it was positive.', 'negative feedback, but it was positive', 'positive feedback, but it was ironic', 'FF', 'He took the irony literally.'),
      produce: wr('Discussion: describe a moment when you misunderstood (or used) irony or indirect language in English or Portuguese (2 sentences).', [['ironic', 'irony', 'sarcastic', 'sarcasm', 'meant', 'literally', 'indirect', 'joke']], 20, 'A colleague once said my idea was "interesting", and I thought he liked it. Later I realised he meant it politely and did not agree at all.', 'FF', 'Explain the literal vs. intended meaning.')
    })
  },
  {
    title: 'Reading: "Everyone is switching, so should we"',
    context: '<strong>Read the debate transcript</strong> about moving to a new platform.',
    scene: scene(
      'Read the debate transcript between two managers about a new software platform.',
      line('Speaker A', "Every major company is moving to the new platform. If we don't switch now, we'll be left behind.", 'Toda grande empresa está migrando para a nova plataforma. Se não mudarmos agora, vamos ficar para trás.'),
      line('Speaker B', "That a lot of companies are switching doesn't prove it's right for us. You're appealing to popularity.", 'O fato de muitas empresas estarem mudando não prova que seja certo para nós. Você está apelando à popularidade.'),
      line('Speaker B', "Besides, it's a false dilemma: switching now or being left behind aren't the only options. We could run a pilot first.", 'Além disso, é um falso dilema: mudar agora ou ficar para trás não são as únicas opções. Poderíamos fazer um piloto primeiro.'),
      line('Speaker A', 'So you want us to do nothing?', 'Então você quer que a gente não faça nada?'),
      line('Speaker B', "That's a straw man. I said a pilot, not nothing.", 'Isso é um espantalho. Eu disse um piloto, não "nada".')
    ),
    contrast: '<strong>Cultural note:</strong> in English-speaking workplaces and universities, naming a fallacy politely (<em>bandwagon / appeal to popularity, false dilemma, straw man</em>) is a respected skill. The tone matters: attack the argument, never the person. A Brazilian "isso não tem nada a ver" becomes <em>"I\'m not sure that follows."</em>',
    chunks: [
      ch('appeal to popularity (bandwagon)', 'apelo à popularidade (efeito manada)', 'That is an appeal to popularity.', '/əˈpil tu ˌpɑpjəˈlɛrəti/ /ˈbændˌwæɡən/'),
      ch('a false dilemma', 'um falso dilema', "It's a false dilemma: there are other options.", '/ə fɔls dɪˈlɛmə/'),
      ch('a straw man', 'um espantalho (distorcer o argumento)', "That's a straw man; I never said that.", '/ə strɔ mæn/'),
      ch("I'm not sure that follows.", 'Não sei se isso decorre daí.', "I'm not sure that follows from the data.", '/aɪm nɑt ʃʊr ðæt ˈfɑloʊz/')
    ],
    exercises: steps({
      recognize: [
        tr(mcq('What alternative does Speaker B propose?', ['Switching immediately', 'Doing nothing', 'Running a pilot first', 'Hiring consultants'], 2, 'CO', '"We could run a pilot first."'), 'Que alternativa o Speaker B propõe?'),
        tr(mcq('"So you want us to do nothing?" is an example of:', ['a straw man', 'a valid conclusion', 'an appeal to authority', 'a hedge'], 0, 'CO', "It distorts the opponent's position."), '"Então você quer que a gente não faça nada?" é um exemplo de:')
      ],
      build: ord('Build Speaker B\'s sentence: "Poderíamos fazer um piloto primeiro."', 'We could run a pilot first.', 'CO', 'Offering a third option.'),
      gap: [
        fill('Complete Speaker B\'s line: "Besides, it\'s a false ___: switching now or being left behind aren\'t the only options."', 'dilemma', 'CO', 'False dilemma = only two options presented.'),
        lis('That is a straw man I said a pilot not nothing', 'CO', 'Naming the fallacy.')
      ],
      fix: cor("You're appealing to authority: every major company is moving.", 'authority', 'popularity', 'CO', 'Everyone is doing it = appeal to popularity (bandwagon).'),
      produce: wr('Discussion: rebut this claim politely in 2 sentences, naming the fallacy: "Everybody uses this app, so it must be safe."', [['popularity', 'bandwagon', 'fallacy', "doesn't prove", 'does not prove', 'not sure that follows'], ['safe', 'security', 'evidence', 'data']], 20, "That's an appeal to popularity: the number of users doesn't prove the app is safe. We would need evidence from an independent security audit.", 'CO', 'Name the fallacy, then ask for evidence.')
    })
  },
  {
    title: 'Reading: one page, three audiences',
    context: '<strong>Read the brief:</strong> one scientific finding explained three times.',
    scene: scene(
      'Read the brief about a Brazilian research team and a plant that cleans polluted water.',
      line('Text', 'A Brazilian research team discovered that a common plant can clean polluted water. They had to explain it three times.', 'Uma equipe de pesquisa brasileira descobriu que uma planta comum pode limpar água poluída. Eles tiveram que explicar isso três vezes.'),
      line('Journal', 'Our results indicate a 63% reduction in heavy-metal concentration within 72 hours.', 'Nossos resultados indicam uma redução de 63% na concentração de metais pesados em 72 horas.'),
      line('City council', 'This plant could cut water treatment costs in poor neighbourhoods.', 'Esta planta poderia reduzir os custos de tratamento de água em bairros pobres.'),
      line('Podcast', 'Imagine a weed that drinks pollution for breakfast.', 'Imagine uma erva daninha que bebe poluição no café da manhã.'),
      line('Text', 'Same finding, three registers, three different decisions made faster. Adapt your register to the audience.', 'Mesma descoberta, três registros, três decisões diferentes tomadas mais rápido. Adapte seu registro ao público.')
    ),
    contrast: '<strong>Cultural note:</strong> expert-level synthesis means <strong>adapting register to the audience</strong> without losing accuracy. English separates registers more sharply than Portuguese: the academic sentence avoids "we think", the policy one focuses on impact, the popular one uses a vivid image. Practising all three is the final step of fluency.',
    chunks: [
      ch('Our results indicate...', 'Nossos resultados indicam...', 'Our results indicate a significant reduction.', '/ˈaʊər rɪˈzʌlts ˈɪndɪˌkeɪt/'),
      ch('could cut costs', 'poderia reduzir custos', 'This change could cut costs by half.', '/kʊd kʌt kɔsts/'),
      ch('Imagine a...', 'Imagine um(a)...', 'Imagine a weed that drinks pollution.', '/ɪˈmædʒɪn ə/'),
      ch('register', 'registro (nível de formalidade)', 'Adapt your register to the audience.', '/ˈrɛdʒɪstər/')
    ],
    exercises: steps({
      recognize: [
        tr(mcq('Which version was written for the city council?', ['"Our results indicate a 63% reduction..."', '"This plant could cut water treatment costs..."', '"Imagine a weed that drinks pollution..."', 'None of them'], 1, 'CO', 'Policy audiences want impact on costs and people.'), 'Qual versão foi escrita para a câmara municipal?'),
        tr(mcq('What makes the journal version academic?', ['A vivid image', 'Precise results and the neutral verb indicate', 'Humour', 'Questions to the reader'], 1, 'CO', 'Precise figures + "indicate" = academic register.'), 'O que torna a versão da revista científica acadêmica?')
      ],
      build: ord('Build the journal sentence: "Nossos resultados indicam uma redução de 63%."', 'Our results indicate a 63% reduction.', 'SO', 'Academic register: neutral verb "indicate".'),
      gap: [
        fill('Complete the brief: "Adapt your ___ to the audience." (level of formality)', 'register', 'CO', 'Register = level of formality.'),
        lis('Imagine a weed that drinks pollution for breakfast', 'CO', 'Popular register: vivid image.')
      ],
      fix: cor('Our results prove a 63% reduction in heavy-metal concentration within 72 hours.', 'prove', 'indicate', 'CO', 'Academic register prefers indicate/suggest to "prove".', ['suggest', 'show']),
      produce: wr('Discussion: explain one result from your work or studies in 2 registers: one formal sentence and one informal sentence.', [['results', 'data', 'indicate', 'suggest', 'show', 'findings'], ['imagine', 'basically', 'like', 'pretty', 'think of']], 20, 'Our data indicate that average response time fell by 30% after the update. Basically, the app now feels twice as fast.', 'CO', 'Same fact, two registers.')
    })
  }
];
