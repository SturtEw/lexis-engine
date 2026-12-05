// B1: "Leitura & Conversa" (one per module, shared by all areas).
import { mcq, fill, ord, lis, wr, ch } from '../lib.mjs';

export default [
  {
    title: 'Leitura: the grandmother who has visited 40 countries',
    context: '<strong>Leia a notícia:</strong><br><em>Dona Lúcia is 78 and she has visited 40 countries. She started travelling after she retired, ten years ago. "I have never felt so free," she says. She has climbed a volcano in Chile, has slept in an ice hotel in Sweden and has learned to say "thank you" in twelve languages. Has she ever been afraid? "Of course. But I have always found kind people on the way."</em>',
    contrast: '<strong>Nota cultural:</strong> o Present Perfect é o tempo das <strong>experiências de vida</strong> sem data: <em>"She has visited 40 countries."</em> Se você disser quando, mude para o passado: <em>"She went to Chile in 2019."</em> Brasileiros erram ao dizer <em>"I have visited Chile in 2019"</em>.',
    chunks: [
      ch('She has visited...', 'Ela já visitou...', 'She has visited 40 countries.', '/ʃi hæz ˈvɪzɪtɪd/'),
      ch('I have never felt...', 'Eu nunca me senti...', 'I have never felt so free.', '/aɪ hæv ˈnɛvər fɛlt/'),
      ch('Have you ever...?', 'Você já...?', 'Have you ever been afraid?', '/hæv ju ˈɛvər/'),
      ch('on the way', 'pelo caminho', 'I met kind people on the way.', '/ɑn ðə weɪ/')
    ],
    exercises: [
      mcq('When did Dona Lúcia start travelling?', ['When she was young', 'After she retired', 'Last year', 'In Chile'], 1, 'TA', '"She started travelling after she retired, ten years ago." Com tempo definido: passado simples.'),
      mcq('Escolha a frase correta:', ['I have been to Chile in 2019.', 'I went to Chile in 2019.', 'I have go to Chile in 2019.', 'I was gone to Chile in 2019.'], 1, 'TA', 'Data definida (in 2019) pede Simple Past.'),
      fill('Complete: "___ you ever slept in an ice hotel?"', 'Have', 'TA', 'Pergunta de experiência: Have you ever + particípio?'),
      lis('I have always found kind people on the way.', 'TA', 'Have + always + particípio.'),
      wr('Discussão: conte 2 experiências que você já teve (ou nunca teve) usando o Present Perfect.', [['have', '\'ve', 'has'], ['never', 'ever', 'been', 'visited', 'tried', 'seen', '-ed']], 12, 'I have visited three countries, but I have never tried Japanese food.', 'TA', 'Experiência sem data: have + particípio.')
    ]
  },
  {
    title: 'Leitura: the night the lights went out',
    context: '<strong>Leia o relato:</strong><br><em>It was a normal Tuesday. I was working on a report and my roommate was cooking pasta. Outside, it was raining hard. Suddenly, all the lights went out. We were standing in the dark when we heard music from the building next door: our neighbours were playing guitar and singing. So we took the pasta and some candles and joined the party. It was the best blackout ever.</em>',
    contrast: '<strong>Nota cultural:</strong> nativos contam histórias com o "cenário" no <strong>Past Continuous</strong> (<em>I was working, it was raining</em>) e a "ação que interrompe" no <strong>Simple Past</strong> (<em>the lights went out</em>). Em português usamos "estava trabalhando" do mesmo jeito: aproveite a semelhança.',
    chunks: [
      ch('I was working on...', 'Eu estava trabalhando em...', 'I was working on a report.', '/aɪ wəz ˈwɜrkɪŋ ɑn/'),
      ch('It was raining hard.', 'Estava chovendo forte.', 'It was raining hard outside.', '/ɪt wəz ˈreɪnɪŋ hɑrd/'),
      ch('Suddenly...', 'De repente...', 'Suddenly, all the lights went out.', '/ˈsʌdənli/'),
      ch('go out (lights)', 'apagar (luz)', 'The lights went out at 9 p.m.', '/ɡoʊ aʊt/')
    ],
    exercises: [
      mcq('What was the roommate doing when the lights went out?', ['Working on a report', 'Cooking pasta', 'Playing guitar', 'Sleeping'], 1, 'TA', '"My roommate was cooking pasta."'),
      mcq('Qual ação interrompeu as outras?', ['I was working', 'It was raining', 'The lights went out', 'We were standing'], 2, 'TA', 'A interrupção vem no Simple Past: went out.'),
      fill('Complete: "We ___ standing in the dark when we heard music."', 'were', 'TA', 'We + were + -ing.'),
      ord('Estava chovendo quando eu cheguei.', 'It was raining when I arrived', 'TA', 'Cenário (was -ing) + when + interrupção (passado).'),
      wr('Discussão: conte em 2 frases algo inesperado que aconteceu enquanto você fazia outra coisa.', [['was', 'were'], ['-ing'], ['when', 'suddenly', 'while']], 12, 'I was walking home when it started to rain. While I was waiting, I met an old friend.', 'TA', 'Past Continuous + when + Simple Past.')
    ]
  },
  {
    title: 'Leitura: what would you do with a free year?',
    context: '<strong>Leia a enquete:</strong><br><em>We asked five people one question: "If you had a year without work, what would you do?" Camila, 31: "I would learn to sail and travel along the coast." Ben, 45: "Honestly? If I had a whole year, I would sleep for the first month." Yuki, 27: "I would volunteer at an animal shelter." And the practical one, Diego, 38: "If I stop working, I will get bored in a week. I know myself."</em>',
    contrast: '<strong>Nota cultural:</strong> o <strong>2nd conditional</strong> (<em>If I had..., I would...</em>) é a forma de sonhar e negociar hipóteses. Note que Diego usa o 1st conditional (<em>If I stop, I will...</em>) porque, para ele, é real. Erro comum de brasileiros: <em>"If I would have..."</em>; depois de if, use o passado: <em>"If I had..."</em>.',
    chunks: [
      ch('If I had..., I would...', 'Se eu tivesse..., eu iria...', 'If I had more time, I would travel.', '/ɪf aɪ hæd aɪ wʊd/'),
      ch('learn to sail', 'aprender a velejar', 'I would learn to sail.', '/lɜrn tu seɪl/'),
      ch('volunteer at', 'ser voluntário em', 'She would volunteer at a shelter.', '/ˌvɑlənˈtɪr æt/'),
      ch('get bored', 'ficar entediado', 'I get bored very quickly.', '/ɡɛt bɔrd/')
    ],
    exercises: [
      mcq('What would Ben do first?', ['Learn to sail', 'Sleep for a month', 'Volunteer', 'Keep working'], 1, 'TA', '"I would sleep for the first month."'),
      mcq('Por que Diego usa "If I stop..., I will..."?', ['Porque é uma situação real/possível para ele.', 'Porque é passado.', 'Porque é uma ordem.', 'Porque é uma hipótese impossível.'], 0, 'TA', '1st conditional = possibilidade real.'),
      fill('Complete: "If I ___ a year without work, I would travel." (have)', 'had', 'TA', '2nd conditional: if + passado.'),
      lis('If I had a whole year, I would sleep for the first month.', 'TA', 'Ouça "I would" reduzido: /aɪd/.'),
      wr('Discussão: responda à enquete: "If you had a year without work, what would you do?" (2 frases).', [['if'], ['would', '\'d']], 12, 'If I had a free year, I would live in Canada. I would study English and work as a volunteer.', 'TA', 'If + passado, would + verbo.')
    ]
  },
  {
    title: 'Leitura: how I gave up my phone for a week',
    context: '<strong>Leia o depoimento:</strong><br><em>Last month I decided to give up my smartphone for seven days. The first two days were hard: I kept looking for it in my pocket. On day three I picked up an old book and couldn\'t put it down. I caught up with friends in person and I found out that my neighbour plays the violin. When the week was over, I turned my phone back on and... I turned it off again after ten minutes.</em>',
    contrast: '<strong>Nota cultural:</strong> phrasal verbs deixam o inglês natural. Em vez de <em>"I abandoned my phone"</em> ou <em>"I discovered"</em>, nativos dizem <strong>give up</strong> e <strong>find out</strong>. Verbos "latinos" (abandon, discover) soam formais demais numa conversa.',
    chunks: [
      ch('give up', 'desistir de, largar', 'I gave up my phone for a week.', '/ɡɪv ʌp/'),
      ch('find out', 'descobrir', 'I found out that my neighbour plays the violin.', '/faɪnd aʊt/'),
      ch('catch up with', 'colocar o papo em dia com', 'I caught up with old friends.', '/kætʃ ʌp wɪð/'),
      ch('turn on / turn off', 'ligar / desligar', 'Turn off your phone for an hour.', '/tɜrn ɑn/ /tɜrn ɔf/')
    ],
    exercises: [
      mcq('What did the writer find out?', ['That books are boring', 'That the neighbour plays the violin', 'That the phone was broken', 'That friends were angry'], 1, 'CO', '"I found out that my neighbour plays the violin."'),
      mcq('"I couldn\'t put it down" significa:', ['Não consegui largar o livro (muito bom).', 'Não consegui levantar o livro.', 'O livro era pesado.', 'Perdi o livro.'], 0, 'FF', 'Can\'t put it down = muito envolvente.'),
      fill('Complete: "I turned my phone back ___." (ligar)', 'on', 'CO', 'Turn on = ligar.'),
      ord('Eu coloquei o papo em dia com amigos.', 'I caught up with friends', 'CO', 'Catch up with (passado: caught).'),
      wr('Discussão: do que você conseguiria desistir por uma semana? Use pelo menos um phrasal verb (2 frases).', [['give up', 'gave up', 'cut down', 'turn off', 'find out', 'take up', 'put down', 'cut out']], 12, 'I could give up coffee for a week. I would find out if I really need it.', 'CO', 'Phrasal verbs: give up, find out, turn off.')
    ]
  },
  {
    title: 'Leitura: is remote work here to stay?',
    context: '<strong>Leia o artigo:</strong><br><em>Many companies now let employees work from home. On the one hand, workers save time and money because they don\'t commute. In addition, many say they focus better at home. On the other hand, some people feel lonely. Moreover, managers worry about team spirit. Therefore, a lot of companies are choosing a hybrid model: two or three days in the office, the rest at home. However, nobody knows if this will last.</em>',
    contrast: '<strong>Nota cultural:</strong> textos de opinião em inglês são organizados por <strong>conectivos</strong>: <em>on the one hand / on the other hand, in addition, moreover, therefore, however</em>. Brasileiros abusam de <em>"and"</em> e <em>"but"</em>; trocar por conectivos deixa seu texto com cara de nativo.',
    chunks: [
      ch('On the one hand... on the other hand...', 'Por um lado... por outro lado...', 'On the one hand it is cheap; on the other hand it is slow.', '/ɑn ðə wʌn hænd/ /ɑn ði ˈʌðər hænd/'),
      ch('In addition / Moreover', 'Além disso', 'Moreover, managers worry about team spirit.', '/ɪn əˈdɪʃən/ /mɔrˈoʊvər/'),
      ch('Therefore', 'Portanto', 'Therefore, many companies choose a hybrid model.', '/ˈðɛrfɔr/'),
      ch('However', 'No entanto', 'However, nobody knows if this will last.', '/haʊˈɛvər/')
    ],
    exercises: [
      mcq('What is one problem of remote work in the text?', ['Workers spend more money.', 'Some people feel lonely.', 'People focus better.', 'Nobody commutes.'], 1, 'CO', '"Some people feel lonely."'),
      mcq('Qual conectivo introduz uma conclusão?', ['However', 'Moreover', 'Therefore', 'On the other hand'], 2, 'CO', 'Therefore = portanto (consequência).'),
      fill('Complete: "___, nobody knows if this will last." (contraste)', 'However', 'CO', 'However = no entanto.'),
      lis('Therefore, a lot of companies are choosing a hybrid model.', 'CO', 'Therefore /ˈðɛrfɔr/.'),
      wr('Discussão: você prefere trabalho remoto, presencial ou híbrido? Dê 2 razões com conectivos.', [['however', 'therefore', 'moreover', 'in addition', 'on the other hand', 'because', 'also']], 15, 'I prefer hybrid work. On the one hand, I save time at home. However, I miss my colleagues, so I go to the office twice a week.', 'CO', 'Use conectivos para organizar o argumento.')
    ]
  }
];
