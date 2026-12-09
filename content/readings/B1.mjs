// B1: "Leitura & Conversa" (one per module, shared by all areas).
// Formato v2: o texto vira o Contexto Real (com tradução) e todos os
// exercícios saem dele.
import { mcq, fill, ord, cor, lis, wr, ch, line, scene, steps, tr } from '../lib.mjs';

export default [
  {
    title: 'Leitura: the grandmother who has visited 40 countries',
    context: '<strong>Leia a notícia:</strong> Dona Lúcia, 78 anos, já visitou 40 países.',
    scene: scene(
      'Leia a notícia sobre Dona Lúcia, que começou a viajar depois de se aposentar. No fim, ela responde a um repórter.',
      line('Text', 'Dona Lúcia is 78 and she has visited 40 countries.', 'Dona Lúcia tem 78 anos e já visitou 40 países.'),
      line('Text', 'She started travelling after she retired, ten years ago.', 'Ela começou a viajar depois que se aposentou, há dez anos.'),
      line('Lúcia', '"I have never felt so free."', '"Nunca me senti tão livre."'),
      line('Text', 'She has climbed a volcano in Chile, has slept in an ice hotel in Sweden and has learned to say "thank you" in twelve languages.', 'Ela já escalou um vulcão no Chile, dormiu num hotel de gelo na Suécia e aprendeu a dizer "obrigada" em doze línguas.'),
      line('Reporter', 'Have you ever been afraid?', 'A senhora já teve medo?'),
      line('Lúcia', '"Of course. But I have always found kind people on the way."', '"Claro. Mas sempre encontrei pessoas gentis pelo caminho."'),
      line('Lúcia', '"I went to Chile in 2019. It was my favourite trip."', '"Fui ao Chile em 2019. Foi minha viagem favorita."')
    ),
    contrast: '<strong>Nota cultural:</strong> o Present Perfect é o tempo das <strong>experiências de vida</strong> sem data: <em>"She has visited 40 countries."</em> Se você disser quando, mude para o passado: <em>"She went to Chile in 2019."</em> Brasileiros erram ao dizer <em>"I have visited Chile in 2019"</em>.',
    chunks: [
      ch('She has visited...', 'Ela já visitou...', 'She has visited 40 countries.', '/ʃi hæz ˈvɪzɪtɪd/'),
      ch('I have never felt...', 'Eu nunca me senti...', 'I have never felt so free.', '/aɪ hæv ˈnɛvər fɛlt/'),
      ch('Have you ever...?', 'Você já...?', 'Have you ever been afraid?', '/hæv ju ˈɛvər/'),
      ch('on the way', 'pelo caminho', 'I met kind people on the way.', '/ɑn ðə weɪ/')
    ],
    exercises: steps({
      recognize: [
        tr(mcq('When did Dona Lúcia start travelling?', ['When she was young', 'After she retired', 'Last year', 'In Chile'], 1, 'TA', '"She started travelling after she retired, ten years ago." Com tempo definido: passado simples.'), 'Quando Dona Lúcia começou a viajar?'),
        tr(mcq('How many countries has she visited?', ['12', '40', '78', '10'], 1, 'TA', '"She has visited 40 countries."'), 'Quantos países ela já visitou?')
      ],
      build: ord('Monte a fala de Dona Lúcia: "Nunca me senti tão livre."', 'I have never felt so free.', 'TA', 'Have + never + particípio.'),
      gap: [
        fill('Complete a pergunta do repórter: "___ you ever been afraid?"', 'Have', 'TA', 'Pergunta de experiência: Have you ever + particípio?'),
        lis('I have always found kind people on the way', 'TA', 'Have + always + particípio.')
      ],
      fix: cor('I have been to Chile in 2019. It was my favourite trip.', 'have been', 'went', 'TA', 'Data definida (in 2019) pede Simple Past: I went to Chile in 2019.'),
      produce: wr('Discussão: o repórter pergunta a você: "What experiences have you had in your life?" Conte 2 experiências (ou algo que nunca fez) com o Present Perfect.', [['have', "'ve", 'has'], ['never', 'ever', 'been', 'visited', 'tried', 'seen', 'learned', 'climbed']], 12, 'I have visited three countries, but I have never tried Japanese food.', 'TA', 'Experiência sem data: have + particípio.')
    })
  },
  {
    title: 'Leitura: the night the lights went out',
    context: '<strong>Leia o relato:</strong> numa terça chuvosa, a luz acaba e uma festa começa.',
    scene: scene(
      'Leia o relato de uma noite em que a luz acabou no prédio.',
      line('Text', 'It was a normal Tuesday. I was working on a report and my roommate was cooking pasta.', 'Era uma terça normal. Eu estava trabalhando num relatório e minha colega de apartamento estava cozinhando macarrão.'),
      line('Text', 'Outside, it was raining hard.', 'Lá fora, estava chovendo forte.'),
      line('Text', 'Suddenly, all the lights went out.', 'De repente, todas as luzes se apagaram.'),
      line('Text', 'We were standing in the dark when we heard music from the building next door.', 'Estávamos em pé no escuro quando ouvimos música do prédio ao lado.'),
      line('Text', 'Our neighbours were playing guitar and singing.', 'Nossos vizinhos estavam tocando violão e cantando.'),
      line('Text', 'So we took the pasta and some candles and joined the party. It was the best blackout ever.', 'Então pegamos o macarrão e umas velas e entramos na festa. Foi o melhor apagão de todos.')
    ),
    contrast: '<strong>Nota cultural:</strong> nativos contam histórias com o "cenário" no <strong>Past Continuous</strong> (<em>I was working, it was raining</em>) e a "ação que interrompe" no <strong>Simple Past</strong> (<em>the lights went out</em>). Em português usamos "estava trabalhando" do mesmo jeito: aproveite a semelhança.',
    chunks: [
      ch('I was working on...', 'Eu estava trabalhando em...', 'I was working on a report.', '/aɪ wəz ˈwɜrkɪŋ ɑn/'),
      ch('It was raining hard.', 'Estava chovendo forte.', 'It was raining hard outside.', '/ɪt wəz ˈreɪnɪŋ hɑrd/'),
      ch('Suddenly...', 'De repente...', 'Suddenly, all the lights went out.', '/ˈsʌdənli/'),
      ch('go out (lights)', 'apagar (luz)', 'The lights went out at 9 p.m.', '/ɡoʊ aʊt/')
    ],
    exercises: steps({
      recognize: [
        tr(mcq('What was the roommate doing when the lights went out?', ['Working on a report', 'Cooking pasta', 'Playing guitar', 'Sleeping'], 1, 'TA', '"My roommate was cooking pasta."'), 'O que a colega de apartamento estava fazendo quando as luzes se apagaram?'),
        mcq('No relato, qual ação interrompeu as outras?', ['I was working', 'It was raining', 'The lights went out', 'We were standing'], 2, 'TA', 'A interrupção vem no Simple Past: went out.')
      ],
      build: ord('Monte a frase do relato: "De repente, todas as luzes se apagaram."', 'Suddenly, all the lights went out.', 'TA', 'Interrupção: Simple Past.'),
      gap: [
        fill('Complete o relato: "We ___ standing in the dark when we heard music."', 'were', 'TA', 'We + were + -ing.'),
        lis('Our neighbours were playing guitar and singing', 'TA', 'Past Continuous: were playing.')
      ],
      fix: cor('Outside, it rained hard when the lights went out.', 'it rained hard', 'it was raining hard', 'TA', 'Cenário de fundo: Past Continuous (was raining).'),
      produce: wr('Discussão: conte em 2 frases algo inesperado que aconteceu enquanto você fazia outra coisa.', [['was', 'were'], ['when', 'suddenly', 'while']], 12, 'I was walking home when it started to rain. While I was waiting, I met an old friend.', 'TA', 'Past Continuous + when + Simple Past.')
    })
  },
  {
    title: 'Leitura: what would you do with a free year?',
    context: '<strong>Leia a enquete:</strong> o que as pessoas fariam com um ano sem trabalho?',
    scene: scene(
      'Leia a enquete em que cinco pessoas respondem: "Se você tivesse um ano sem trabalho, o que faria?"',
      line('Text', 'We asked five people one question: "If you had a year without work, what would you do?"', 'Fizemos uma pergunta a cinco pessoas: "Se você tivesse um ano sem trabalho, o que faria?"'),
      line('Camila', '"I would learn to sail and travel along the coast."', '"Eu aprenderia a velejar e viajaria pela costa."'),
      line('Ben', '"Honestly? If I had a whole year, I would sleep for the first month."', '"Sinceramente? Se eu tivesse um ano inteiro, dormiria o primeiro mês."'),
      line('Yuki', '"I would volunteer at an animal shelter."', '"Eu seria voluntária num abrigo de animais."'),
      line('Diego', '"If I stop working, I will get bored in a week. I know myself."', '"Se eu parar de trabalhar, vou ficar entediado em uma semana. Eu me conheço."')
    ),
    contrast: '<strong>Nota cultural:</strong> o <strong>2nd conditional</strong> (<em>If I had..., I would...</em>) é a forma de sonhar e negociar hipóteses. Note que Diego usa o 1st conditional (<em>If I stop, I will...</em>) porque, para ele, é real. Erro comum de brasileiros: <em>"If I would have..."</em>; depois de if, use o passado: <em>"If I had..."</em>.',
    chunks: [
      ch('If I had..., I would...', 'Se eu tivesse..., eu iria...', 'If I had more time, I would travel.', '/ɪf aɪ hæd aɪ wʊd/'),
      ch('learn to sail', 'aprender a velejar', 'I would learn to sail.', '/lɜrn tu seɪl/'),
      ch('volunteer at', 'ser voluntário em', 'She would volunteer at a shelter.', '/ˌvɑlənˈtɪr æt/'),
      ch('get bored', 'ficar entediado', 'I get bored very quickly.', '/ɡɛt bɔrd/')
    ],
    exercises: steps({
      recognize: [
        tr(mcq('What would Ben do first?', ['Learn to sail', 'Sleep for a month', 'Volunteer', 'Keep working'], 1, 'TA', '"I would sleep for the first month."'), 'O que o Ben faria primeiro?'),
        mcq('Por que Diego usa "If I stop..., I will..."?', ['Porque é uma situação real/possível para ele.', 'Porque é passado.', 'Porque é uma ordem.', 'Porque é uma hipótese impossível.'], 0, 'TA', '1st conditional = possibilidade real.')
      ],
      build: ord('Monte a fala de Yuki: "Eu seria voluntária num abrigo de animais."', 'I would volunteer at an animal shelter.', 'TA', 'Would + verbo base.'),
      gap: [
        fill('Complete a pergunta com "have": "If you ___ a year without work, what would you do?"', 'had', 'TA', '2nd conditional: if + passado.'),
        lis('If I had a whole year I would sleep for the first month', 'TA', 'Ouça "I would" reduzido: /aɪd/.')
      ],
      fix: cor('If I would have a whole year, I would sleep for the first month.', 'would have', 'had', 'TA', 'Depois de if, use o passado: If I had...'),
      produce: wr('Discussão: responda à enquete: "If you had a year without work, what would you do?" (2 frases).', [['if'], ['would', "'d"]], 12, 'If I had a free year, I would live in Canada. I would study English and work as a volunteer.', 'TA', 'If + passado, would + verbo.')
    })
  },
  {
    title: 'Leitura: how I gave up my phone for a week',
    context: '<strong>Leia o depoimento:</strong> uma semana inteira sem celular.',
    scene: scene(
      'Leia o depoimento de alguém que ficou uma semana sem celular.',
      line('Text', 'Last month I decided to give up my smartphone for seven days.', 'No mês passado decidi largar meu celular por sete dias.'),
      line('Text', 'The first two days were hard: I kept looking for it in my pocket.', 'Os dois primeiros dias foram difíceis: eu ficava procurando ele no bolso.'),
      line('Text', "On day three I picked up an old book and couldn't put it down.", 'No terceiro dia peguei um livro antigo e não consegui largar.'),
      line('Text', 'I caught up with friends in person and I found out that my neighbour plays the violin.', 'Coloquei o papo em dia com amigos pessoalmente e descobri que meu vizinho toca violino.'),
      line('Text', 'When the week was over, I turned my phone back on and... I turned it off again after ten minutes.', 'Quando a semana acabou, liguei o celular de novo e... desliguei outra vez depois de dez minutos.')
    ),
    contrast: '<strong>Nota cultural:</strong> phrasal verbs deixam o inglês natural. Em vez de <em>"I abandoned my phone"</em> ou <em>"I discovered"</em>, nativos dizem <strong>give up</strong> e <strong>find out</strong>. Verbos "latinos" (abandon, discover) soam formais demais numa conversa.',
    chunks: [
      ch('give up', 'desistir de, largar', 'I gave up my phone for a week.', '/ɡɪv ʌp/'),
      ch('find out', 'descobrir', 'I found out that my neighbour plays the violin.', '/faɪnd aʊt/'),
      ch('catch up with', 'colocar o papo em dia com', 'I caught up with old friends.', '/kætʃ ʌp wɪð/'),
      ch('turn on / turn off', 'ligar / desligar', 'Turn off your phone for an hour.', '/tɜrn ɑn/ /tɜrn ɔf/')
    ],
    exercises: steps({
      recognize: [
        tr(mcq('What did the writer find out?', ['That books are boring', 'That the neighbour plays the violin', 'That the phone was broken', 'That friends were angry'], 1, 'CO', '"I found out that my neighbour plays the violin."'), 'O que o autor descobriu?'),
        mcq('No texto, "I couldn\'t put it down" significa:', ['Não consegui largar o livro (muito bom).', 'Não consegui levantar o livro.', 'O livro era pesado.', 'Perdi o livro.'], 0, 'FF', 'Can\'t put it down = muito envolvente.')
      ],
      build: ord('Monte a frase do texto: "Coloquei o papo em dia com amigos pessoalmente."', 'I caught up with friends in person.', 'CO', 'Catch up with (passado: caught).'),
      gap: [
        fill('Complete o texto: "I turned my phone back ___." (ligar)', 'on', 'CO', 'Turn on = ligar.'),
        lis('Last month I decided to give up my smartphone', 'CO', 'Give up = largar, desistir de.')
      ],
      fix: cor('I caught up with friends in person and I found up that my neighbour plays the violin.', 'found up', 'found out', 'CO', 'Find out = descobrir.'),
      produce: wr('Discussão: do que você conseguiria desistir por uma semana? Use pelo menos um phrasal verb (2 frases).', [['give up', 'gave up', 'cut down', 'turn off', 'find out', 'take up', 'put down', 'cut out']], 12, 'I could give up coffee for a week. I would find out if I really need it.', 'CO', 'Phrasal verbs: give up, find out, turn off.')
    })
  },
  {
    title: 'Leitura: is remote work here to stay?',
    context: '<strong>Leia o artigo:</strong> o trabalho remoto veio para ficar?',
    scene: scene(
      'Leia o artigo de opinião sobre trabalho remoto.',
      line('Text', 'Many companies now let employees work from home.', 'Muitas empresas agora deixam os funcionários trabalharem de casa.'),
      line('Text', "On the one hand, workers save time and money because they don't commute.", 'Por um lado, os trabalhadores economizam tempo e dinheiro porque não se deslocam.'),
      line('Text', 'In addition, many say they focus better at home.', 'Além disso, muitos dizem que se concentram melhor em casa.'),
      line('Text', 'On the other hand, some people feel lonely. Moreover, managers worry about team spirit.', 'Por outro lado, algumas pessoas se sentem sozinhas. Além disso, os gestores se preocupam com o espírito de equipe.'),
      line('Text', 'Therefore, a lot of companies are choosing a hybrid model: two or three days in the office, the rest at home.', 'Portanto, muitas empresas estão escolhendo um modelo híbrido: dois ou três dias no escritório, o resto em casa.'),
      line('Text', 'However, nobody knows if this will last.', 'No entanto, ninguém sabe se isso vai durar.')
    ),
    contrast: '<strong>Nota cultural:</strong> textos de opinião em inglês são organizados por <strong>conectivos</strong>: <em>on the one hand / on the other hand, in addition, moreover, therefore, however</em>. Brasileiros abusam de <em>"and"</em> e <em>"but"</em>; trocar por conectivos deixa seu texto com cara de nativo.',
    chunks: [
      ch('On the one hand... on the other hand...', 'Por um lado... por outro lado...', 'On the one hand it is cheap; on the other hand it is slow.', '/ɑn ðə wʌn hænd/ /ɑn ði ˈʌðər hænd/'),
      ch('In addition / Moreover', 'Além disso', 'Moreover, managers worry about team spirit.', '/ɪn əˈdɪʃən/ /mɔrˈoʊvər/'),
      ch('Therefore', 'Portanto', 'Therefore, many companies choose a hybrid model.', '/ˈðɛrfɔr/'),
      ch('However', 'No entanto', 'However, nobody knows if this will last.', '/haʊˈɛvər/')
    ],
    exercises: steps({
      recognize: [
        tr(mcq('What is one problem of remote work in the text?', ['Workers spend more money.', 'Some people feel lonely.', 'People focus better.', 'Nobody commutes.'], 1, 'CO', '"Some people feel lonely."'), 'Qual é um problema do trabalho remoto no texto?'),
        mcq('No texto, qual conectivo introduz a conclusão sobre o modelo híbrido?', ['However', 'Moreover', 'Therefore', 'On the other hand'], 2, 'CO', 'Therefore = portanto (consequência).')
      ],
      build: ord('Monte a frase do texto: "Além disso, muitos dizem que se concentram melhor em casa."', 'In addition, many say they focus better at home.', 'CO', 'In addition = além disso.'),
      gap: [
        fill('Complete o texto: "___, nobody knows if this will last." (contraste)', 'However', 'CO', 'However = no entanto.'),
        lis('Therefore a lot of companies are choosing a hybrid model', 'CO', 'Therefore /ˈðɛrfɔr/.')
      ],
      fix: cor('On the other hand, some people feel lonely. Therefore, managers worry about team spirit.', 'Therefore', 'Moreover', 'CO', 'O texto soma outro problema, não uma consequência: Moreover (além disso).', ['In addition', 'Furthermore']),
      produce: wr('Discussão: você prefere trabalho remoto, presencial ou híbrido? Dê 2 razões com conectivos.', [['however', 'therefore', 'moreover', 'in addition', 'on the other hand', 'on the one hand']], 15, 'I prefer hybrid work. On the one hand, I save time at home. However, I miss my colleagues, so I go to the office twice a week.', 'CO', 'Use conectivos para organizar o argumento.')
    })
  }
];
