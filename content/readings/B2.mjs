// B2: "Leitura & Conversa" (one per module, shared by all areas).
import { mcq, fill, ord, lis, wr, ch } from '../lib.mjs';

export default [
  {
    title: 'Leitura: the bridge that was built by volunteers',
    context: '<strong>Leia a notícia:</strong><br><em>A small wooden bridge in a village in Minas Gerais was rebuilt last weekend. The old bridge had been destroyed by floods in January. The work was organised by a local teacher and was carried out by more than 60 volunteers. Materials were donated by shops in the region. No public money was used. According to residents, the bridge is expected to last at least twenty years.</em>',
    contrast: '<strong>Nota cultural:</strong> jornalismo em inglês usa muito a <strong>voz passiva</strong> para focar no fato e não em quem fez: <em>"The bridge was rebuilt."</em> Também é comum <em>"is expected to"</em>, <em>"is said to"</em> para informações não confirmadas. Em português usaríamos "espera-se que".',
    chunks: [
      ch('was rebuilt', 'foi reconstruída', 'The bridge was rebuilt last weekend.', '/wəz riˈbɪlt/'),
      ch('had been destroyed', 'tinha sido destruída', 'The old bridge had been destroyed by floods.', '/hæd bɪn dɪˈstrɔɪd/'),
      ch('was carried out by', 'foi realizado por', 'The work was carried out by volunteers.', '/wəz ˈkærid aʊt baɪ/'),
      ch('is expected to', 'espera-se que', 'The bridge is expected to last twenty years.', '/ɪz ɪkˈspɛktɪd tu/')
    ],
    exercises: [
      mcq('Who paid for the materials?', ['The government', 'Local shops donated them', 'The teacher', 'The residents bought them'], 1, 'SO', '"Materials were donated by shops in the region."'),
      mcq('Why does the text use "The bridge was rebuilt"?', ['To focus on the bridge, not on who rebuilt it.', 'Because it is an order.', 'Because it is the future.', 'Because the subject is unknown and plural.'], 0, 'SO', 'Passiva = foco no resultado.'),
      fill('Complete: "No public money ___ used."', 'was', 'SO', 'Passiva no passado: was/were + particípio.'),
      lis('The work was organised by a local teacher.', 'SO', 'Passiva com "by" para o agente.'),
      wr('Discussão: descreva um projeto da sua cidade ou empresa em 2 frases na voz passiva.', [['was', 'were', 'is', 'are', 'has been', 'have been', 'will be'], ['-ed', 'built', 'made', 'done', 'paid', 'given', 'taken', 'chosen']], 15, 'A new park was built near my house. It was designed by local architects and is used by many families.', 'SO', 'Passiva: be + particípio.')
    ]
  },
  {
    title: 'Leitura: the meeting that should have been an email',
    context: '<strong>Leia a coluna:</strong><br><em>Last Monday, twelve people spent two hours in a meeting that ended with no decisions. Looking back, we should have sent a short agenda. We could have invited only four people. And someone must have forgotten to share the numbers, because nobody had them. The organiser can\'t have expected such a long discussion. Next time, maybe the whole thing could simply be an email.</em>',
    contrast: '<strong>Nota cultural:</strong> em retrospectivas de projeto, nativos analisam erros com <strong>modal + have + particípio</strong>: <em>should have</em> (arrependimento), <em>could have</em> (possibilidade perdida), <em>must have / can\'t have</em> (dedução). Brasileiros dizem <em>"we should sent"</em> ou <em>"should of"</em>; o certo é <em>"should have sent"</em>.',
    chunks: [
      ch('We should have sent...', 'Deveríamos ter enviado...', 'We should have sent an agenda.', '/wi ʃʊdəv sɛnt/'),
      ch('We could have invited...', 'Poderíamos ter convidado...', 'We could have invited fewer people.', '/wi kʊdəv ɪnˈvaɪtɪd/'),
      ch('Someone must have forgotten...', 'Alguém deve ter esquecido...', 'Someone must have forgotten the numbers.', '/ˈsʌmˌwʌn mʌstəv fərˈɡɑtən/'),
      ch('looking back', 'olhando para trás, em retrospecto', 'Looking back, it was a mistake.', '/ˈlʊkɪŋ bæk/')
    ],
    exercises: [
      mcq('What is the writer\'s main point?', ['Meetings are always useless.', 'This meeting was badly planned.', 'Emails are dangerous.', 'Twelve people is the ideal number.'], 1, 'TA', 'Ele lista o que deveria ter sido feito.'),
      mcq('"Someone must have forgotten to share the numbers" expressa:', ['Uma obrigação.', 'Uma dedução quase certa sobre o passado.', 'Um conselho.', 'Um plano.'], 1, 'TA', 'Must have + particípio = dedução lógica.'),
      fill('Complete: "We should have ___ a short agenda." (send)', 'sent', 'TA', 'Should have + particípio: sent.'),
      ord('Poderíamos ter convidado só quatro pessoas.', 'We could have invited only four people', 'TA', 'Could have + particípio.'),
      wr('Discussão: lembre de um evento ou projeto que deu errado. O que deveria ter sido feito? (2 frases)', [['should have', 'should\'ve', 'could have', 'could\'ve', 'shouldn\'t have']], 15, 'We should have tested the system earlier. We could have avoided a lot of stress.', 'TA', 'Should/could have + particípio.')
    ]
  },
  {
    title: 'Leitura: what the athletes said after the final',
    context: '<strong>Leia a reportagem:</strong><br><em>After the final, the Brazilian captain told reporters that the team had trained harder than ever. She said that they were proud of the silver medal. The coach explained that two players had been injured the week before. When a journalist asked whether they would play next season, the captain said she hadn\'t decided yet. She added that she wanted to thank the fans for their support.</em>',
    contrast: '<strong>Nota cultural:</strong> o <strong>reported speech</strong> é a base de notícias e de reuniões ("ele disse que..."). Diga <em>"She told reporters that..."</em> (told + pessoa) ou <em>"She said that..."</em> (said sem pessoa). <em>"She said me"</em> é um erro clássico de brasileiros.',
    chunks: [
      ch('She told reporters that...', 'Ela disse aos repórteres que...', 'She told reporters that they had trained hard.', '/ʃi toʊld rɪˈpɔrtərz ðæt/'),
      ch('He explained that...', 'Ele explicou que...', 'The coach explained that two players had been injured.', '/hi ɪkˈspleɪnd ðæt/'),
      ch('asked whether...', 'perguntou se...', 'A journalist asked whether they would play.', '/æskt ˈwɛðər/'),
      ch('She hadn\'t decided yet.', 'Ela ainda não tinha decidido.', 'She said she hadn\'t decided yet.', '/ʃi ˈhædənt dɪˈsaɪdɪd jɛt/')
    ],
    exercises: [
      mcq('Why was the team missing players?', ['They were tired.', 'Two players had been injured.', 'They had a fight.', 'They retired.'], 1, 'TA', '"Two players had been injured the week before."'),
      mcq('Escolha a frase correta:', ['She said me that she was proud.', 'She told that she was proud.', 'She told me that she was proud.', 'She said to me she proud.'], 2, 'PT', 'Tell + pessoa; say sem pessoa.'),
      fill('Complete: "A journalist asked ___ they would play next season."', 'whether', 'SO', 'Pergunta sim/não no discurso indireto: if/whether.', ['if']),
      lis('She added that she wanted to thank the fans.', 'TA', 'Discurso indireto: want → wanted.'),
      wr('Discussão: conte o que alguém disse para você nesta semana, em discurso indireto (2 frases).', [['said', 'told', 'asked', 'explained', 'added'], ['that', 'if', 'whether']], 15, 'My manager told me that the project was late. She asked if I could help on Friday.', 'TA', 'Reported speech: told/said + that.')
    ]
  },
  {
    title: 'Leitura: the coffee shop that bans laptops',
    context: '<strong>Leia o texto:</strong><br><em>A coffee shop in Melbourne has made a bold decision: no laptops after 11 a.m. The owner says customers were taking up tables for hours and making no conversation. "We want people to have a chat, not a meeting with their screen," she said. The rule has caused a heated debate online. Some people say it makes perfect sense; others say they will take their business elsewhere.</em>',
    contrast: '<strong>Nota cultural:</strong> <strong>collocations</strong> são pares que nativos sempre usam juntos: <em>make a decision</em> (não "take"), <em>have a chat</em>, <em>heated debate</em>, <em>make sense</em>. Traduzir "tomar uma decisão" como <em>"take a decision"</em> é entendido, mas denuncia o português.',
    chunks: [
      ch('make a decision', 'tomar uma decisão', 'The owner made a bold decision.', '/meɪk ə dɪˈsɪʒən/'),
      ch('have a chat', 'bater um papo', 'We want people to have a chat.', '/hæv ə tʃæt/'),
      ch('a heated debate', 'um debate acalorado', 'The rule caused a heated debate.', '/ə ˈhitɪd dɪˈbeɪt/'),
      ch('make perfect sense', 'fazer todo o sentido', 'The rule makes perfect sense to me.', '/meɪk ˈpɜrfɪkt sɛns/')
    ],
    exercises: [
      mcq('Why did the owner ban laptops?', ['Laptops were stolen.', 'Customers used tables for hours without talking.', 'The Wi-Fi was slow.', 'It was a government rule.'], 1, 'CO', '"Customers were taking up tables for hours and making no conversation."'),
      mcq('Qual collocation é natural em inglês?', ['take a decision', 'do a decision', 'make a decision', 'have a decision'], 2, 'CO', 'Make a decision.'),
      fill('Complete: "The rule ___ perfect sense to me."', 'makes', 'CO', 'Make sense.'),
      ord('Nós queremos que as pessoas batam papo.', 'We want people to have a chat', 'CO', 'Want + pessoa + to + verbo; have a chat.'),
      wr('Discussão: você concorda com a regra do café? Use pelo menos uma collocation da lição (2 frases).', [['make sense', 'makes sense', 'made a decision', 'make a decision', 'have a chat', 'heated debate', 'take up']], 15, 'I think the rule makes sense. People should have a chat in a café, not work for hours.', 'CO', 'Collocations: make sense, have a chat.')
    ]
  },
  {
    title: 'Leitura: the town where everyone knows your name',
    context: '<strong>Leia o texto:</strong><br><em>Tom moved from London to a village in Wales, where he now runs a small bakery. "In the city I had neighbours whose names I never knew," he says. "Here, the woman who sells fish knows my children, and the man I buy wood from asks about my mother." The village, which has only 900 people, is the place he always dreamed about. What he misses most is the cinema, which is an hour away.</em>',
    contrast: '<strong>Nota cultural:</strong> em inglês falado, a preposição costuma ir para o <strong>fim da oração relativa</strong>: <em>"the man I buy wood from"</em>, <em>"the place he dreamed about"</em>. Em português dizemos "o homem de quem compro". Repare também na vírgula: <em>"The village, which has 900 people, ..."</em> acrescenta uma informação extra.',
    chunks: [
      ch('whose names I never knew', 'cujos nomes eu nunca soube', 'I had neighbours whose names I never knew.', '/huz neɪmz aɪ ˈnɛvər nu/'),
      ch('the man I buy wood from', 'o homem de quem eu compro lenha', 'The man I buy wood from is very kind.', '/ðə mæn aɪ baɪ wʊd frʌm/'),
      ch('the place he dreamed about', 'o lugar com que ele sonhou', 'It is the place he always dreamed about.', '/ðə pleɪs hi drimd əˈbaʊt/'),
      ch('What he misses most is...', 'Do que ele mais sente falta é...', 'What he misses most is the cinema.', '/wʌt hi ˈmɪsɪz moʊst ɪz/')
    ],
    exercises: [
      mcq('What does Tom miss most?', ['London', 'His neighbours', 'The cinema', 'His bakery'], 2, 'SO', '"What he misses most is the cinema."'),
      mcq('Qual frase soa mais natural na fala?', ['The man from whom I buy wood is kind.', 'The man I buy wood from is kind.', 'The man who I buy wood is kind.', 'The man that I buy from wood is kind.'], 1, 'SO', 'Preposição no fim: "I buy wood from".'),
      fill('Complete: "I had neighbours ___ names I never knew."', 'whose', 'SO', 'Whose = cujo(s).'),
      lis('The village, which has only 900 people, is very quiet.', 'SO', 'Oração explicativa entre vírgulas com which.'),
      wr('Discussão: descreva sua cidade ideal em 2 frases usando who, which, where ou whose.', [['who', 'which', 'where', 'whose', 'that']], 15, 'My ideal town is a place where people walk everywhere. It has a market which opens every day.', 'SO', 'Orações relativas: who/which/where/whose.')
    ]
  }
];
