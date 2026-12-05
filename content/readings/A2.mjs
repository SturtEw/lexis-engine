// A2: "Leitura & Conversa" (one per module, shared by all areas).
import { mcq, fill, ord, lis, wr, ch } from '../lib.mjs';

export default [
  {
    title: 'Leitura: the lost suitcase that came home',
    context: '<strong>Leia a notícia:</strong><br><em>Last month, a Brazilian musician lost her suitcase on a flight from São Paulo to Chicago. Inside it there was her old guitar. She called the airline every day for two weeks. Nothing happened. Then, last Friday, a stranger found the suitcase at a bus station and sent her a message on social media. "I didn\'t believe it," she said. "I cried when I opened it."</em>',
    contrast: '<strong>Nota cultural:</strong> ao reclamar de bagagem, nativos usam o passado simples e frases curtas: <em>"My bag didn\'t arrive."</em> Evite <em>"My bag didn\'t arrived"</em>: depois de <strong>didn\'t</strong>, o verbo volta para a forma base.',
    chunks: [
      ch('last month', 'no mês passado', 'I travelled to Chicago last month.', '/læst mʌnθ/'),
      ch('She lost her suitcase.', 'Ela perdeu a mala.', 'She lost her suitcase on a flight.', '/ʃi lɔst hər ˈsutˌkeɪs/'),
      ch('Nothing happened.', 'Nada aconteceu.', 'I waited, but nothing happened.', '/ˈnʌθɪŋ ˈhæpənd/'),
      ch('I didn\'t believe it.', 'Eu não acreditei.', 'I didn\'t believe it when I saw it.', '/aɪ ˈdɪdənt bɪˈliv ɪt/')
    ],
    exercises: [
      mcq('What was inside the suitcase?', ['Her passport', 'An old guitar', 'Her phone', 'Money'], 1, 'TA', '"Inside it there was her old guitar."'),
      mcq('Who found the suitcase?', ['The airline', 'The police', 'A stranger', 'Her friend'], 2, 'TA', '"A stranger found the suitcase at a bus station."'),
      fill('Complete com o passado de "call": "She ___ the airline every day."', 'called', 'TA', 'Verbo regular: call → called.'),
      lis('I cried when I opened it.', 'TA', 'Ouça o -ed: cried /kraɪd/, opened /ˈoʊpənd/.'),
      wr('Discussão: conte em 2 frases algo que você perdeu e o que aconteceu depois.', [['lost'], ['found', 'didn\'t', 'called', 'went', 'looked', 'bought']], 10, 'I lost my wallet last year. A taxi driver found it and called me.', 'TA', 'Simple Past: lost, found, called.')
    ]
  },
  {
    title: 'Leitura: a city that will ban cars on Sundays',
    context: '<strong>Leia a notícia:</strong><br><em>A medium-sized city in Portugal is going to close its downtown to cars every Sunday next year. The mayor says the plan is ready: "We\'re going to open the streets to bikes, music and markets." Some shop owners are worried. "I think we will lose customers," says one. Others are excited. "It will be great for families," says a teacher.</em>',
    contrast: '<strong>Nota cultural:</strong> em notícias, <strong>going to</strong> aparece para planos oficiais já decididos, e <strong>will</strong> para opiniões e previsões das pessoas (<em>"I think we will lose customers"</em>). "I think + will" é uma combinação muito natural.',
    chunks: [
      ch('next year', 'no ano que vem', 'The plan starts next year.', '/nɛkst jɪr/'),
      ch('We\'re going to open...', 'Nós vamos abrir...', 'We\'re going to open the streets to bikes.', '/wɪr ˈɡoʊɪŋ tu ˈoʊpən/'),
      ch('I think we will...', 'Acho que vamos...', 'I think we will lose customers.', '/aɪ θɪŋk wi wɪl/'),
      ch('be worried', 'estar preocupado', 'Some shop owners are worried.', '/bi ˈwɜrid/')
    ],
    exercises: [
      mcq('What is the city going to do?', ['Close downtown to cars on Sundays', 'Build a new road', 'Open a new airport', 'Ban bikes'], 0, 'TA', 'Plano decidido: "is going to close its downtown to cars every Sunday".'),
      mcq('Por que um lojista usa "will" em "I think we will lose customers"?', ['É um plano já decidido.', 'É uma opinião/previsão.', 'É uma ordem.', 'É passado.'], 1, 'TA', 'Will + I think = previsão baseada em opinião.'),
      fill('Complete: "It ___ be great for families." (previsão)', 'will', 'TA', 'Previsão/opinião: will + verbo base.'),
      ord('Nós vamos abrir as ruas para bicicletas.', 'We are going to open the streets to bikes', 'TA', 'Plano decidido: be going to + verbo.'),
      wr('Discussão: você gostaria de domingos sem carros na sua cidade? Responda em 2 frases com "I think... will".', [['i think'], ['will', '\'ll', 'won\'t']], 10, 'I think it will be good for children. But I think some shops won\'t like it.', 'TA', 'Opinião sobre o futuro: I think + will.')
    ]
  },
  {
    title: 'Leitura: train or plane?',
    context: '<strong>Leia o texto:</strong><br><em>Going from London to Paris? You have two good options. The plane is faster in the air (only one hour), but the airports are far from the city centre. The train is slower in theory, but it goes from centre to centre, so the total trip is shorter. The train is also more comfortable and usually cheaper if you buy early. For many travellers, it is the best option.</em>',
    contrast: '<strong>Nota cultural:</strong> brasileiros dizem "mais rápido" e às vezes traduzem como <em>"more fast"</em>. Adjetivos curtos ganham <strong>-er</strong> (<em>faster, cheaper</em>); longos usam <strong>more</strong> (<em>more comfortable</em>). E "do que" é <strong>than</strong>, nunca "that".',
    chunks: [
      ch('faster than', 'mais rápido que', 'The plane is faster than the train.', '/ˈfæstər ðæn/'),
      ch('more comfortable', 'mais confortável', 'The train is more comfortable.', '/mɔr ˈkʌmftərbəl/'),
      ch('the best option', 'a melhor opção', 'For me, the train is the best option.', '/ðə bɛst ˈɑpʃən/'),
      ch('if you buy early', 'se você comprar com antecedência', 'Tickets are cheaper if you buy early.', '/ɪf ju baɪ ˈɜrli/')
    ],
    exercises: [
      mcq('Why is the total train trip shorter?', ['The train is faster in the air.', 'It goes from centre to centre.', 'It is cheaper.', 'There are no airports.'], 1, 'CO', '"It goes from centre to centre, so the total trip is shorter."'),
      mcq('Qual frase está certa?', ['The train is more cheap than the plane.', 'The train is cheaper than the plane.', 'The train is cheaper that the plane.', 'The train is more cheaper than the plane.'], 1, 'PT', 'Adjetivo curto: cheap → cheaper + than.'),
      fill('Complete: "The plane is ___ than the train." (fast)', 'faster', 'PT', 'Fast → faster.'),
      lis('For many travellers, it is the best option.', 'CO', 'The best = superlativo de good.'),
      wr('Discussão: compare dois meios de transporte da sua cidade em 2 frases.', [['-er', 'more', 'less'], ['than'], ['bus', 'car', 'bike', 'train', 'metro', 'subway', 'taxi', 'uber', 'plane', 'walk', 'walking']], 10, 'The metro is faster than the bus. But the bus is cheaper and more comfortable.', 'PT', 'Comparativo: -er/more + than.')
    ]
  },
  {
    title: 'Leitura: first day rules at a hostel',
    context: '<strong>Leia o aviso:</strong><br><em>Welcome to Harbour Hostel! Please read our house rules. You must check out before 11 a.m. You have to show your passport at check-in. You can use the kitchen from 7 a.m. to 10 p.m. You can\'t smoke in the rooms. You should lock your bag in the locker: we can\'t be responsible for lost items. If you need help, you could ask any staff member in a green T-shirt.</em>',
    contrast: '<strong>Nota cultural:</strong> em países de língua inglesa, regras são escritas com modais diretos (<em>must, have to</em>), mas pedidos entre pessoas são suavizados: <em>"Could you help me?"</em> soa muito mais educado do que <em>"You must help me."</em>',
    chunks: [
      ch('You must check out before...', 'Você deve fazer o check-out antes de...', 'You must check out before 11 a.m.', '/ju mʌst tʃɛk aʊt bɪˈfɔr/'),
      ch('You have to show...', 'Você tem que mostrar...', 'You have to show your passport.', '/ju ˈhæf tu ʃoʊ/'),
      ch('You can\'t smoke.', 'Você não pode fumar.', 'You can\'t smoke in the rooms.', '/ju kænt smoʊk/'),
      ch('You should lock...', 'Você deveria trancar...', 'You should lock your bag.', '/ju ʃʊd lɑk/')
    ],
    exercises: [
      mcq('When must guests check out?', ['Before 7 a.m.', 'Before 10 p.m.', 'Before 11 a.m.', 'At any time'], 2, 'CO', '"You must check out before 11 a.m."'),
      mcq('Qual frase é uma recomendação (não uma regra)?', ['You must check out before 11.', 'You can\'t smoke in the rooms.', 'You should lock your bag.', 'You have to show your passport.'], 2, 'CO', 'Should = conselho/recomendação.'),
      fill('Complete: "You ___ smoke in the rooms." (proibido)', 'can\'t', 'CO', 'Proibição: can\'t ou mustn\'t.', ['cannot', 'mustn\'t', 'must not', 'can not']),
      ord('Você poderia me ajudar?', 'Could you help me?', 'SO', 'Pedido educado: Could you + verbo?'),
      wr('Discussão: escreva 2 regras da sua casa ou do seu trabalho usando must/have to e should.', [['must', 'have to', 'has to'], ['should', 'can\'t', 'can']], 10, 'You have to arrive before 9. You should turn off the lights when you leave.', 'CO', 'Regra = must/have to; conselho = should.')
    ]
  },
  {
    title: 'Leitura: meet me at the station',
    context: '<strong>Leia as mensagens:</strong><br><em>Jess: Hi! Are we still meeting on Saturday?<br>Rafa: Yes! At 3 p.m. at the station, OK?<br>Jess: Perfect. I\'m at work in the morning, but I\'m free in the afternoon.<br>Rafa: Great. There\'s a nice café on Bridge Street. We can go there.<br>Jess: My birthday is in May, by the way. Don\'t forget!<br>Rafa: On May 12th, right? Haha.</em>',
    contrast: '<strong>Nota cultural:</strong> marcar encontros exige as preposições certas: <strong>at</strong> + horário e lugar específico (<em>at 3 p.m., at the station</em>), <strong>on</strong> + dia e data (<em>on Saturday, on May 12th</em>), <strong>in</strong> + mês e partes do dia (<em>in May, in the afternoon</em>). Um "in Saturday" pode causar confusão no encontro.',
    chunks: [
      ch('on Saturday', 'no sábado', 'Let\'s meet on Saturday.', '/ɑn ˈsætərdeɪ/'),
      ch('at the station', 'na estação', 'I\'ll wait for you at the station.', '/æt ðə ˈsteɪʃən/'),
      ch('in the afternoon', 'à tarde', 'I\'m free in the afternoon.', '/ɪn ði ˌæftərˈnun/'),
      ch('by the way', 'aliás, a propósito', 'By the way, my birthday is in May.', '/baɪ ðə weɪ/')
    ],
    exercises: [
      mcq('When is Jess free?', ['In the morning', 'In the afternoon', 'At night', 'On Sunday'], 1, 'CO', '"I\'m free in the afternoon."'),
      mcq('Escolha a frase correta:', ['My birthday is on May.', 'My birthday is at May.', 'My birthday is in May.', 'My birthday is May.'], 2, 'CO', 'Mês: in May. Data completa: on May 12th.'),
      fill('Complete: "Let\'s meet ___ 3 p.m."', 'at', 'CO', 'Horário: at.'),
      lis('There\'s a nice café on Bridge Street.', 'CO', 'Rua: on Bridge Street.'),
      wr('Discussão: marque um encontro com um amigo: dia, horário e lugar (2 frases).', [['on'], ['at']], 10, 'Let\'s meet on Friday at 7 p.m. I\'ll wait for you at the main entrance.', 'CO', 'On + dia, at + horário/lugar.')
    ]
  }
];
