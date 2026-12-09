// B2: "Leitura & Conversa" (one per module, shared by all areas).
// Formato v2: o texto vira o Contexto Real (com tradução) e todos os
// exercícios saem dele.
import { mcq, fill, ord, cor, lis, wr, ch, line, scene, steps, tr } from '../lib.mjs';

export default [
  {
    title: 'Leitura: the bridge that was built by volunteers',
    context: '<strong>Leia a notícia:</strong> uma ponte reconstruída por voluntários em Minas Gerais.',
    scene: scene(
      'Leia a notícia sobre uma ponte reconstruída por voluntários num vilarejo de Minas Gerais.',
      line('Text', 'A small wooden bridge in a village in Minas Gerais was rebuilt last weekend.', 'Uma pequena ponte de madeira num vilarejo de Minas Gerais foi reconstruída no último fim de semana.'),
      line('Text', 'The old bridge had been destroyed by floods in January.', 'A ponte antiga tinha sido destruída por enchentes em janeiro.'),
      line('Text', 'The work was organised by a local teacher and was carried out by more than 60 volunteers.', 'A obra foi organizada por uma professora local e realizada por mais de 60 voluntários.'),
      line('Text', 'Materials were donated by shops in the region. No public money was used.', 'Os materiais foram doados por lojas da região. Nenhum dinheiro público foi usado.'),
      line('Text', 'According to residents, the bridge is expected to last at least twenty years.', 'Segundo os moradores, espera-se que a ponte dure pelo menos vinte anos.')
    ),
    contrast: '<strong>Nota cultural:</strong> jornalismo em inglês usa muito a <strong>voz passiva</strong> para focar no fato e não em quem fez: <em>"The bridge was rebuilt."</em> Também é comum <em>"is expected to"</em>, <em>"is said to"</em> para informações não confirmadas. Em português usaríamos "espera-se que".',
    chunks: [
      ch('was rebuilt', 'foi reconstruída', 'The bridge was rebuilt last weekend.', '/wəz riˈbɪlt/'),
      ch('had been destroyed', 'tinha sido destruída', 'The old bridge had been destroyed by floods.', '/hæd bɪn dɪˈstrɔɪd/'),
      ch('was carried out by', 'foi realizado por', 'The work was carried out by volunteers.', '/wəz ˈkærid aʊt baɪ/'),
      ch('is expected to', 'espera-se que', 'The bridge is expected to last twenty years.', '/ɪz ɪkˈspɛktɪd tu/')
    ],
    exercises: steps({
      recognize: [
        tr(mcq('Who paid for the materials?', ['The government', 'Local shops donated them', 'The teacher', 'The residents bought them'], 1, 'SO', '"Materials were donated by shops in the region."'), 'Quem pagou pelos materiais?'),
        tr(mcq('Why does the text use "The bridge was rebuilt"?', ['To focus on the bridge, not on who rebuilt it.', 'Because it is an order.', 'Because it is the future.', 'Because the subject is unknown and plural.'], 0, 'SO', 'Passiva = foco no resultado.'), 'Por que o texto usa "A ponte foi reconstruída"?')
      ],
      build: ord('Monte a frase do texto: "A obra foi organizada por uma professora local."', 'The work was organised by a local teacher.', 'SO', 'Passiva com "by" para o agente.'),
      gap: [
        fill('Complete o texto: "No public money ___ used."', 'was', 'SO', 'Passiva no passado: was/were + particípio.'),
        lis('The bridge is expected to last at least twenty years', 'SO', 'is expected to = espera-se que.')
      ],
      fix: cor('Materials were donate by shops in the region.', 'donate', 'donated', 'SO', 'Passiva: were + particípio (donated).'),
      produce: wr('Discussão: descreva um projeto da sua cidade ou empresa em 2 frases na voz passiva.', [['was', 'were', 'is', 'are', 'has been', 'have been', 'will be'], ['built', 'made', 'done', 'paid', 'given', 'taken', 'chosen', 'organised', 'organized', 'designed', 'opened', 'used', 'created']], 15, 'A new park was built near my house. It was designed by local architects and is used by many families.', 'SO', 'Passiva: be + particípio.')
    })
  },
  {
    title: 'Leitura: the meeting that should have been an email',
    context: '<strong>Leia a coluna:</strong> uma reunião de duas horas que podia ter sido um e-mail.',
    scene: scene(
      'Leia a coluna sobre uma reunião longa e inútil. No fim, dois colegas comentam.',
      line('Text', 'Last Monday, twelve people spent two hours in a meeting that ended with no decisions.', 'Na segunda passada, doze pessoas passaram duas horas numa reunião que terminou sem decisões.'),
      line('Text', 'Looking back, we should have sent a short agenda. We could have invited only four people.', 'Olhando para trás, deveríamos ter enviado uma pauta curta. Poderíamos ter convidado só quatro pessoas.'),
      line('Text', 'And someone must have forgotten to share the numbers, because nobody had them.', 'E alguém deve ter esquecido de compartilhar os números, porque ninguém os tinha.'),
      line('Text', "The organiser can't have expected such a long discussion.", 'O organizador não pode ter esperado uma discussão tão longa.'),
      line('Text', 'Next time, maybe the whole thing could simply be an email.', 'Da próxima vez, talvez tudo isso pudesse ser só um e-mail.'),
      line('Colleague', 'I agree. We wasted two hours.', 'Concordo. Perdemos duas horas.')
    ),
    contrast: '<strong>Nota cultural:</strong> em retrospectivas de projeto, nativos analisam erros com <strong>modal + have + particípio</strong>: <em>should have</em> (arrependimento), <em>could have</em> (possibilidade perdida), <em>must have / can\'t have</em> (dedução). Brasileiros dizem <em>"we should sent"</em> ou <em>"should of"</em>; o certo é <em>"should have sent"</em>.',
    chunks: [
      ch('We should have sent...', 'Deveríamos ter enviado...', 'We should have sent an agenda.', '/wi ʃʊdəv sɛnt/'),
      ch('We could have invited...', 'Poderíamos ter convidado...', 'We could have invited fewer people.', '/wi kʊdəv ɪnˈvaɪtɪd/'),
      ch('Someone must have forgotten...', 'Alguém deve ter esquecido...', 'Someone must have forgotten the numbers.', '/ˈsʌmˌwʌn mʌstəv fərˈɡɑtən/'),
      ch('looking back', 'olhando para trás, em retrospecto', 'Looking back, it was a mistake.', '/ˈlʊkɪŋ bæk/')
    ],
    exercises: steps({
      recognize: [
        tr(mcq("What is the writer's main point?", ['Meetings are always useless.', 'This meeting was badly planned.', 'Emails are dangerous.', 'Twelve people is the ideal number.'], 1, 'TA', 'Ele lista o que deveria ter sido feito.'), 'Qual é a ideia principal do autor?'),
        mcq('No texto, "someone must have forgotten to share the numbers" expressa:', ['Uma obrigação.', 'Uma dedução quase certa sobre o passado.', 'Um conselho.', 'Um plano.'], 1, 'TA', 'Must have + particípio = dedução lógica.')
      ],
      build: ord('Monte a frase do texto: "Poderíamos ter convidado só quatro pessoas."', 'We could have invited only four people.', 'TA', 'Could have + particípio.'),
      gap: [
        fill('Complete o texto: "We should have ___ a short agenda." (verbo send)', 'sent', 'TA', 'Should have + particípio: sent.'),
        lis('Looking back we should have sent a short agenda', 'TA', 'should have /ʃʊdəv/.')
      ],
      fix: cor('Looking back, we should of sent a short agenda.', 'should of', 'should have', 'TA', '"Should of" é erro de escrita. O certo: should have.'),
      produce: wr('Discussão: lembre de um evento ou projeto que deu errado. O que deveria ter sido feito? (2 frases)', [['should have', "should've", 'could have', "could've", "shouldn't have"]], 15, 'We should have tested the system earlier. We could have avoided a lot of stress.', 'TA', 'Should/could have + particípio.')
    })
  },
  {
    title: 'Leitura: what the athletes said after the final',
    context: '<strong>Leia a reportagem:</strong> o que a capitã e o técnico disseram depois da final.',
    scene: scene(
      'Leia a reportagem sobre o que a seleção brasileira disse depois da final.',
      line('Text', 'After the final, the Brazilian captain told reporters that the team had trained harder than ever.', 'Depois da final, a capitã brasileira disse aos repórteres que o time tinha treinado mais do que nunca.'),
      line('Text', 'She said that they were proud of the silver medal.', 'Ela disse que estavam orgulhosas da medalha de prata.'),
      line('Text', 'The coach explained that two players had been injured the week before.', 'O técnico explicou que duas jogadoras tinham se machucado na semana anterior.'),
      line('Text', "When a journalist asked whether they would play next season, the captain said she hadn't decided yet.", 'Quando um jornalista perguntou se elas jogariam na próxima temporada, a capitã disse que ainda não tinha decidido.'),
      line('Text', 'She added that she wanted to thank the fans for their support.', 'Ela acrescentou que queria agradecer aos torcedores pelo apoio.')
    ),
    contrast: '<strong>Nota cultural:</strong> o <strong>reported speech</strong> é a base de notícias e de reuniões ("ele disse que..."). Diga <em>"She told reporters that..."</em> (told + pessoa) ou <em>"She said that..."</em> (said sem pessoa). <em>"She said me"</em> é um erro clássico de brasileiros.',
    chunks: [
      ch('She told reporters that...', 'Ela disse aos repórteres que...', 'She told reporters that they had trained hard.', '/ʃi toʊld rɪˈpɔrtərz ðæt/'),
      ch('He explained that...', 'Ele explicou que...', 'The coach explained that two players had been injured.', '/hi ɪkˈspleɪnd ðæt/'),
      ch('asked whether...', 'perguntou se...', 'A journalist asked whether they would play.', '/æskt ˈwɛðər/'),
      ch('She hadn\'t decided yet.', 'Ela ainda não tinha decidido.', 'She said she hadn\'t decided yet.', '/ʃi ˈhædənt dɪˈsaɪdɪd jɛt/')
    ],
    exercises: steps({
      recognize: [
        tr(mcq('Why was the team missing players?', ['They were tired.', 'Two players had been injured.', 'They had a fight.', 'They retired.'], 1, 'TA', '"Two players had been injured the week before."'), 'Por que faltavam jogadoras no time?'),
        mcq('Qual frase sobre a capitã está correta?', ['She said me that she was proud.', 'She told that she was proud.', 'She told reporters that she was proud.', 'She said to reporters she proud.'], 2, 'PT', 'Tell + pessoa; say sem pessoa.')
      ],
      build: ord('Monte a frase do texto: "Ela disse que estavam orgulhosas da medalha de prata."', 'She said that they were proud of the silver medal.', 'TA', 'said that + passado.'),
      gap: [
        fill('Complete o texto: "A journalist asked ___ they would play next season."', 'whether', 'SO', 'Pergunta sim/não no discurso indireto: if/whether.', ['if']),
        lis('She added that she wanted to thank the fans', 'TA', 'Discurso indireto: want → wanted.')
      ],
      fix: cor('After the final, the captain said reporters that the team had trained harder than ever.', 'said reporters', 'told reporters', 'PT', 'Com a pessoa logo depois: told reporters (ou said to reporters).', ['said to reporters']),
      produce: wr('Discussão: conte o que alguém disse para você nesta semana, em discurso indireto (2 frases).', [['said', 'told', 'asked', 'explained', 'added'], ['that', 'if', 'whether']], 15, 'My manager told me that the project was late. She asked if I could help on Friday.', 'TA', 'Reported speech: told/said + that.')
    })
  },
  {
    title: 'Leitura: the coffee shop that bans laptops',
    context: '<strong>Leia o texto:</strong> um café de Melbourne proíbe notebooks depois das 11h.',
    scene: scene(
      'Leia o texto sobre um café de Melbourne que proibiu notebooks. No fim, dois clientes comentam.',
      line('Text', 'A coffee shop in Melbourne has made a bold decision: no laptops after 11 a.m.', 'Um café de Melbourne tomou uma decisão ousada: nada de notebooks depois das 11h.'),
      line('Text', 'The owner says customers were taking up tables for hours and making no conversation.', 'A dona diz que os clientes ocupavam mesas por horas e não conversavam.'),
      line('Owner', '"We want people to have a chat, not a meeting with their screen."', '"Queremos que as pessoas batam papo, não que façam reunião com a tela."'),
      line('Text', 'The rule has caused a heated debate online.', 'A regra causou um debate acalorado na internet.'),
      line('Text', 'Some people say it makes perfect sense; others say they will take their business elsewhere.', 'Algumas pessoas dizem que faz todo o sentido; outras dizem que vão levar seu dinheiro para outro lugar.')
    ),
    contrast: '<strong>Nota cultural:</strong> <strong>collocations</strong> são pares que nativos sempre usam juntos: <em>make a decision</em> (não "take"), <em>have a chat</em>, <em>heated debate</em>, <em>make sense</em>. Traduzir "tomar uma decisão" como <em>"take a decision"</em> é entendido, mas denuncia o português.',
    chunks: [
      ch('make a decision', 'tomar uma decisão', 'The owner made a bold decision.', '/meɪk ə dɪˈsɪʒən/'),
      ch('have a chat', 'bater um papo', 'We want people to have a chat.', '/hæv ə tʃæt/'),
      ch('a heated debate', 'um debate acalorado', 'The rule caused a heated debate.', '/ə ˈhitɪd dɪˈbeɪt/'),
      ch('make perfect sense', 'fazer todo o sentido', 'The rule makes perfect sense to me.', '/meɪk ˈpɜrfɪkt sɛns/')
    ],
    exercises: steps({
      recognize: [
        tr(mcq('Why did the owner ban laptops?', ['Laptops were stolen.', 'Customers used tables for hours without talking.', 'The Wi-Fi was slow.', 'It was a government rule.'], 1, 'CO', '"Customers were taking up tables for hours and making no conversation."'), 'Por que a dona proibiu notebooks?'),
        mcq('No texto, qual collocation aparece para "tomar uma decisão"?', ['take a decision', 'do a decision', 'make a decision', 'have a decision'], 2, 'CO', 'Make a decision.')
      ],
      build: ord('Monte a fala da dona: "Queremos que as pessoas batam papo."', 'We want people to have a chat.', 'CO', 'Want + pessoa + to + verbo; have a chat.'),
      gap: [
        fill('Complete o texto: "Some people say it ___ perfect sense."', 'makes', 'CO', 'Make sense.'),
        lis('The rule has caused a heated debate online', 'CO', 'Heated debate = debate acalorado.')
      ],
      fix: cor('A coffee shop in Melbourne has done a bold decision.', 'done', 'made', 'CO', 'Make a decision.'),
      produce: wr('Discussão: você concorda com a regra do café? Use pelo menos uma collocation da lição (2 frases).', [['make sense', 'makes sense', 'made a decision', 'make a decision', 'have a chat', 'heated debate', 'take up']], 15, 'I think the rule makes sense. People should have a chat in a café, not work for hours.', 'CO', 'Collocations: make sense, have a chat.')
    })
  },
  {
    title: 'Leitura: the town where everyone knows your name',
    context: '<strong>Leia o texto:</strong> Tom trocou Londres por um vilarejo no País de Gales.',
    scene: scene(
      'Leia o texto sobre o Tom, que se mudou de Londres para um vilarejo no País de Gales.',
      line('Text', 'Tom moved from London to a village in Wales, where he now runs a small bakery.', 'Tom se mudou de Londres para um vilarejo no País de Gales, onde agora tem uma pequena padaria.'),
      line('Tom', '"In the city I had neighbours whose names I never knew."', '"Na cidade eu tinha vizinhos cujos nomes nunca soube."'),
      line('Tom', '"Here, the woman who sells fish knows my children, and the man I buy wood from asks about my mother."', '"Aqui, a mulher que vende peixe conhece meus filhos, e o homem de quem compro lenha pergunta pela minha mãe."'),
      line('Text', 'The village, which has only 900 people, is the place he always dreamed about.', 'O vilarejo, que tem só 900 pessoas, é o lugar com que ele sempre sonhou.'),
      line('Text', 'What he misses most is the cinema, which is an hour away.', 'Do que ele mais sente falta é o cinema, que fica a uma hora de distância.')
    ),
    contrast: '<strong>Nota cultural:</strong> em inglês falado, a preposição costuma ir para o <strong>fim da oração relativa</strong>: <em>"the man I buy wood from"</em>, <em>"the place he dreamed about"</em>. Em português dizemos "o homem de quem compro". Repare também na vírgula: <em>"The village, which has 900 people, ..."</em> acrescenta uma informação extra.',
    chunks: [
      ch('whose names I never knew', 'cujos nomes eu nunca soube', 'I had neighbours whose names I never knew.', '/huz neɪmz aɪ ˈnɛvər nu/'),
      ch('the man I buy wood from', 'o homem de quem eu compro lenha', 'The man I buy wood from is very kind.', '/ðə mæn aɪ baɪ wʊd frʌm/'),
      ch('the place he dreamed about', 'o lugar com que ele sonhou', 'It is the place he always dreamed about.', '/ðə pleɪs hi drimd əˈbaʊt/'),
      ch('What he misses most is...', 'Do que ele mais sente falta é...', 'What he misses most is the cinema.', '/wʌt hi ˈmɪsɪz moʊst ɪz/')
    ],
    exercises: steps({
      recognize: [
        tr(mcq('What does Tom miss most?', ['London', 'His neighbours', 'The cinema', 'His bakery'], 2, 'SO', '"What he misses most is the cinema."'), 'Do que o Tom mais sente falta?'),
        mcq('Qual frase do Tom soa mais natural na fala?', ['The man from whom I buy wood asks about my mother.', 'The man I buy wood from asks about my mother.', 'The man who I buy wood asks about my mother.'], 1, 'SO', 'Preposição no fim: "I buy wood from".')
      ],
      build: ord('Monte a frase do texto: "É o lugar com que ele sempre sonhou."', 'It is the place he always dreamed about.', 'SO', 'Preposição no fim.'),
      gap: [
        fill('Complete a fala de Tom: "I had neighbours ___ names I never knew."', 'whose', 'SO', 'Whose = cujo(s).'),
        lis('The village which has only nine hundred people is the place he always dreamed about', 'SO', 'Oração explicativa com which.')
      ],
      fix: cor('The village, that has only 900 people, is the place he always dreamed about.', 'that', 'which', 'SO', 'Entre vírgulas (non-defining): which, nunca that.'),
      produce: wr('Discussão: descreva sua cidade ideal em 2 frases usando who, which, where ou whose.', [['who', 'which', 'where', 'whose', 'that']], 15, 'My ideal town is a place where people walk everywhere. It has a market which opens every day.', 'SO', 'Orações relativas: who/which/where/whose.')
    })
  }
];
