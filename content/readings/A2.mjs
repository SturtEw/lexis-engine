// A2: "Leitura & Conversa" (one per module, shared by all areas).
// Formato v2: o texto vira o Contexto Real (com tradução) e todos os
// exercícios saem dele.
import { mcq, fill, ord, cor, lis, wr, ch, line, scene, steps, tr } from '../lib.mjs';

export default [
  {
    title: 'Leitura: the lost suitcase that came home',
    context: '<strong>Leia a notícia:</strong> uma musicista brasileira perde a mala com o violão num voo para Chicago.',
    scene: scene(
      'Leia a notícia sobre uma musicista brasileira que perdeu a mala. No fim, ela conta a história a uma amiga.',
      line('Text', 'Last month, a Brazilian musician lost her suitcase on a flight from São Paulo to Chicago.', 'No mês passado, uma musicista brasileira perdeu a mala num voo de São Paulo para Chicago.'),
      line('Text', 'Inside it there was her old guitar.', 'Dentro dela estava o seu violão antigo.'),
      line('Text', 'She called the airline every day for two weeks. Nothing happened.', 'Ela ligou para a companhia aérea todos os dias por duas semanas. Nada aconteceu.'),
      line('Text', 'Then, last Friday, a stranger found the suitcase at a bus station and sent her a message on social media.', 'Então, na sexta passada, um desconhecido encontrou a mala numa rodoviária e mandou uma mensagem para ela nas redes sociais.'),
      line('Musician', '"I didn\'t believe it. I cried when I opened it."', '"Eu não acreditei. Chorei quando abri."'),
      line('Friend', 'Did the airline call you back?', 'A companhia aérea te ligou de volta?'),
      line('Musician', "No, they didn't. A stranger found it!", 'Não. Foi um desconhecido que encontrou!')
    ),
    contrast: '<strong>Nota cultural:</strong> ao reclamar de bagagem, nativos usam o passado simples e frases curtas: <em>"My bag didn\'t arrive."</em> Evite <em>"My bag didn\'t arrived"</em>: depois de <strong>didn\'t</strong>, o verbo volta para a forma base.',
    chunks: [
      ch('last month', 'no mês passado', 'I travelled to Chicago last month.', '/læst mʌnθ/'),
      ch('She lost her suitcase.', 'Ela perdeu a mala.', 'She lost her suitcase on a flight.', '/ʃi lɔst hər ˈsutˌkeɪs/'),
      ch('Nothing happened.', 'Nada aconteceu.', 'I waited, but nothing happened.', '/ˈnʌθɪŋ ˈhæpənd/'),
      ch('I didn\'t believe it.', 'Eu não acreditei.', 'I didn\'t believe it when I saw it.', '/aɪ ˈdɪdənt bɪˈliv ɪt/')
    ],
    exercises: steps({
      recognize: [
        tr(mcq('What was inside the suitcase?', ['Her passport', 'An old guitar', 'Her phone', 'Money'], 1, 'TA', '"Inside it there was her old guitar."'), 'O que havia dentro da mala?'),
        tr(mcq('Who found the suitcase?', ['The airline', 'The police', 'A stranger', 'Her friend'], 2, 'TA', '"A stranger found the suitcase at a bus station."'), 'Quem encontrou a mala?')
      ],
      build: ord('Monte a frase do texto: "Ela ligou para a companhia aérea todos os dias."', 'She called the airline every day.', 'TA', 'Verbo regular no passado: called.'),
      gap: [
        fill('Complete o texto com o passado de find: "A stranger ___ the suitcase at a bus station."', 'found', 'TA', 'Irregular: find → found.'),
        lis('I cried when I opened it', 'TA', 'Ouça o -ed: cried /kraɪd/, opened /ˈoʊpənd/.')
      ],
      fix: cor("I didn't believed it. I cried when I opened it.", 'believed', 'believe', 'TA', 'Depois de didn\'t, o verbo volta à forma base: didn\'t believe.'),
      produce: wr('Discussão: a amiga pergunta: "Did you ever lose something important?" Conte em 2 frases o que você perdeu e o que aconteceu depois.', [['lost'], ['found', "didn't", 'called', 'went', 'looked', 'bought']], 10, 'I lost my wallet last year. A taxi driver found it and called me.', 'TA', 'Simple Past: lost, found, called.')
    })
  },
  {
    title: 'Leitura: a city that will ban cars on Sundays',
    context: '<strong>Leia a notícia:</strong> uma cidade em Portugal vai fechar o centro para carros aos domingos.',
    scene: scene(
      'Leia a notícia sobre uma cidade portuguesa que vai fechar o centro para carros aos domingos.',
      line('Text', 'A medium-sized city in Portugal is going to close its downtown to cars every Sunday next year.', 'Uma cidade de porte médio em Portugal vai fechar o centro para carros todo domingo no ano que vem.'),
      line('Mayor', '"The plan is ready. We\'re going to open the streets to bikes, music and markets."', '"O plano está pronto. Vamos abrir as ruas para bicicletas, música e feiras."'),
      line('Text', 'Some shop owners are worried.', 'Alguns lojistas estão preocupados.'),
      line('Shop owner', '"I think we will lose customers."', '"Acho que vamos perder clientes."'),
      line('Text', 'Others are excited.', 'Outros estão animados.'),
      line('Teacher', '"It will be great for families."', '"Vai ser ótimo para as famílias."')
    ),
    contrast: '<strong>Nota cultural:</strong> em notícias, <strong>going to</strong> aparece para planos oficiais já decididos, e <strong>will</strong> para opiniões e previsões das pessoas (<em>"I think we will lose customers"</em>). "I think + will" é uma combinação muito natural.',
    chunks: [
      ch('next year', 'no ano que vem', 'The plan starts next year.', '/nɛkst jɪr/'),
      ch('We\'re going to open...', 'Nós vamos abrir...', 'We\'re going to open the streets to bikes.', '/wɪr ˈɡoʊɪŋ tu ˈoʊpən/'),
      ch('I think we will...', 'Acho que vamos...', 'I think we will lose customers.', '/aɪ θɪŋk wi wɪl/'),
      ch('be worried', 'estar preocupado', 'Some shop owners are worried.', '/bi ˈwɜrid/')
    ],
    exercises: steps({
      recognize: [
        tr(mcq('What is the city going to do?', ['Close downtown to cars on Sundays', 'Build a new road', 'Open a new airport', 'Ban bikes'], 0, 'TA', 'Plano decidido: "is going to close its downtown to cars every Sunday".'), 'O que a cidade vai fazer?'),
        mcq('Por que o lojista usa "will" em "I think we will lose customers"?', ['É um plano já decidido.', 'É uma opinião/previsão.', 'É uma ordem.', 'É passado.'], 1, 'TA', 'Will + I think = previsão baseada em opinião.')
      ],
      build: ord('Monte a fala do prefeito: "Vamos abrir as ruas para bicicletas."', 'We are going to open the streets to bikes.', 'TA', 'Plano decidido: be going to + verbo.'),
      gap: [
        fill('Complete a fala da professora: "It ___ be great for families." (previsão)', 'will', 'TA', 'Previsão/opinião: will + verbo base.'),
        lis('Some shop owners are worried', 'TA', 'Worried: /ˈwɜrid/.')
      ],
      fix: cor('I think we will to lose customers.', 'will to lose', 'will lose', 'TA', 'Will + verbo sem "to".'),
      produce: wr('Discussão: você gostaria de domingos sem carros na sua cidade? Responda em 2 frases com "I think... will".', [['i think'], ['will', "'ll", "won't"]], 10, "I think it will be good for children. But I think some shops won't like it.", 'TA', 'Opinião sobre o futuro: I think + will.')
    })
  },
  {
    title: 'Leitura: train or plane?',
    context: '<strong>Leia o texto:</strong> trem ou avião para ir de Londres a Paris?',
    scene: scene(
      'Leia o texto que compara trem e avião entre Londres e Paris. No fim, dois amigos decidem como ir.',
      line('Text', 'Going from London to Paris? You have two good options.', 'Vai de Londres a Paris? Você tem duas boas opções.'),
      line('Text', 'The plane is faster in the air, only one hour, but the airports are far from the city centre.', 'O avião é mais rápido no ar, só uma hora, mas os aeroportos ficam longe do centro.'),
      line('Text', 'The train is slower in theory, but it goes from centre to centre, so the total trip is shorter.', 'O trem é mais lento na teoria, mas vai de centro a centro, então a viagem total é mais curta.'),
      line('Text', 'The train is also more comfortable and usually cheaper if you buy early.', 'O trem também é mais confortável e geralmente mais barato se você comprar com antecedência.'),
      line('Text', 'For many travellers, it is the best option.', 'Para muitos viajantes, é a melhor opção.'),
      line('Ana', 'So, train or plane?', 'E aí, trem ou avião?'),
      line('Ben', 'Train! It is cheaper than the plane and more comfortable.', 'Trem! É mais barato que o avião e mais confortável.')
    ),
    contrast: '<strong>Nota cultural:</strong> brasileiros dizem "mais rápido" e às vezes traduzem como <em>"more fast"</em>. Adjetivos curtos ganham <strong>-er</strong> (<em>faster, cheaper</em>); longos usam <strong>more</strong> (<em>more comfortable</em>). E "do que" é <strong>than</strong>, nunca "that".',
    chunks: [
      ch('faster than', 'mais rápido que', 'The plane is faster than the train.', '/ˈfæstər ðæn/'),
      ch('more comfortable', 'mais confortável', 'The train is more comfortable.', '/mɔr ˈkʌmftərbəl/'),
      ch('the best option', 'a melhor opção', 'For me, the train is the best option.', '/ðə bɛst ˈɑpʃən/'),
      ch('if you buy early', 'se você comprar com antecedência', 'Tickets are cheaper if you buy early.', '/ɪf ju baɪ ˈɜrli/')
    ],
    exercises: steps({
      recognize: [
        tr(mcq('Why is the total train trip shorter?', ['The train is faster in the air.', 'It goes from centre to centre.', 'It is cheaper.', 'There are no airports.'], 1, 'CO', '"It goes from centre to centre, so the total trip is shorter."'), 'Por que a viagem total de trem é mais curta?'),
        mcq('Qual frase do Ben está certa?', ['The train is more cheap than the plane.', 'The train is cheaper than the plane.', 'The train is cheaper that the plane.', 'The train is more cheaper than the plane.'], 1, 'PT', 'Adjetivo curto: cheap → cheaper + than.')
      ],
      build: ord('Monte a frase do texto: "Para muitos viajantes, é a melhor opção."', 'For many travellers, it is the best option.', 'CO', 'The best = superlativo de good.'),
      gap: [
        fill('Complete o texto: "The plane is ___ in the air." (fast)', 'faster', 'PT', 'Fast → faster.'),
        lis('The train is more comfortable', 'CO', 'Adjetivo longo: more comfortable.')
      ],
      fix: cor('The train is more cheaper if you buy early.', 'more cheaper', 'cheaper', 'PT', 'Ou "-er" ou "more", nunca os dois: cheaper.'),
      produce: wr('Discussão: Ana pergunta: "What is the best way to travel in your city?" Compare dois meios de transporte em 2 frases.', [['-er', 'more', 'less'], ['than'], ['bus', 'car', 'bike', 'train', 'metro', 'subway', 'taxi', 'uber', 'plane', 'walk', 'walking']], 10, 'The metro is faster than the bus. But the bus is cheaper and more comfortable.', 'PT', 'Comparativo: -er/more + than.')
    })
  },
  {
    title: 'Leitura: first day rules at a hostel',
    context: '<strong>Leia o aviso:</strong> as regras da casa num albergue.',
    scene: scene(
      'Leia o aviso de regras do Harbour Hostel. No fim, um hóspede pede ajuda a um funcionário.',
      line('Text', 'Welcome to Harbour Hostel! Please read our house rules.', 'Bem-vindo ao Harbour Hostel! Por favor, leia nossas regras da casa.'),
      line('Text', 'You must check out before 11 a.m. You have to show your passport at check-in.', 'Você deve fazer o check-out antes das 11h. Você tem que mostrar o passaporte no check-in.'),
      line('Text', "You can use the kitchen from 7 a.m. to 10 p.m. You can't smoke in the rooms.", 'Você pode usar a cozinha das 7h às 22h. Não pode fumar nos quartos.'),
      line('Text', "You should lock your bag in the locker: we can't be responsible for lost items.", 'Você deveria trancar a mala no armário: não podemos nos responsabilizar por itens perdidos.'),
      line('Text', 'If you need help, you could ask any staff member in a green T-shirt.', 'Se precisar de ajuda, você pode pedir a qualquer funcionário de camiseta verde.'),
      line('Guest', 'Excuse me, could you help me? The locker is stuck.', 'Com licença, você poderia me ajudar? O armário está emperrado.'),
      line('Staff', 'Sure! I can open it for you.', 'Claro! Eu posso abrir para você.')
    ),
    contrast: '<strong>Nota cultural:</strong> em países de língua inglesa, regras são escritas com modais diretos (<em>must, have to</em>), mas pedidos entre pessoas são suavizados: <em>"Could you help me?"</em> soa muito mais educado do que <em>"You must help me."</em>',
    chunks: [
      ch('You must check out before...', 'Você deve fazer o check-out antes de...', 'You must check out before 11 a.m.', '/ju mʌst tʃɛk aʊt bɪˈfɔr/'),
      ch('You have to show...', 'Você tem que mostrar...', 'You have to show your passport.', '/ju ˈhæf tu ʃoʊ/'),
      ch('You can\'t smoke.', 'Você não pode fumar.', 'You can\'t smoke in the rooms.', '/ju kænt smoʊk/'),
      ch('You should lock...', 'Você deveria trancar...', 'You should lock your bag.', '/ju ʃʊd lɑk/')
    ],
    exercises: steps({
      recognize: [
        tr(mcq('When must guests check out?', ['Before 7 a.m.', 'Before 10 p.m.', 'Before 11 a.m.', 'At any time'], 2, 'CO', '"You must check out before 11 a.m."'), 'Quando os hóspedes devem fazer o check-out?'),
        mcq('Qual frase do aviso é uma recomendação (não uma regra)?', ['You must check out before 11.', "You can't smoke in the rooms.", 'You should lock your bag.', 'You have to show your passport.'], 2, 'CO', 'Should = conselho/recomendação.')
      ],
      build: ord('Monte o pedido do hóspede: "Você poderia me ajudar?"', 'Could you help me?', 'SO', 'Pedido educado: Could you + verbo?'),
      gap: [
        fill('Complete o aviso: "You ___ smoke in the rooms." (proibido)', "can't", 'CO', "Proibição: can't ou mustn't.", ['cannot', "mustn't", 'must not', 'can not']),
        lis('You have to show your passport', 'CO', 'Ouça "have to" como /ˈhæf tə/.')
      ],
      fix: cor('You must to check out before 11 a.m.', 'must to check', 'must check', 'CO', 'Must + verbo sem "to".'),
      produce: wr('Discussão: o funcionário pergunta: "What are the rules at your home or job?" Escreva 2 regras usando must/have to e should.', [['must', 'have to', 'has to'], ['should', "can't", 'can']], 10, 'You have to arrive before 9. You should turn off the lights when you leave.', 'CO', 'Regra = must/have to; conselho = should.')
    })
  },
  {
    title: 'Leitura: meet me at the station',
    context: '<strong>Leia as mensagens:</strong> Jess e Rafa marcam um encontro.',
    scene: scene(
      'Leia as mensagens entre a Jess e o Rafa, que marcam um encontro no sábado.',
      line('Jess', 'Hi! Are we still meeting on Saturday?', 'Oi! Ainda vamos nos encontrar no sábado?'),
      line('Rafa', 'Yes! At 3 p.m. at the station, OK?', 'Sim! Às 15h na estação, beleza?'),
      line('Jess', "Perfect. I'm at work in the morning, but I'm free in the afternoon.", 'Perfeito. Estou no trabalho de manhã, mas estou livre à tarde.'),
      line('Rafa', "Great. There's a nice café on Bridge Street. We can go there.", 'Ótimo. Tem um café legal na Bridge Street. Podemos ir lá.'),
      line('Jess', "My birthday is in May, by the way. Don't forget!", 'Meu aniversário é em maio, aliás. Não esquece!'),
      line('Rafa', 'On May 12th, right? Haha.', 'Em 12 de maio, né? Haha.')
    ),
    contrast: '<strong>Nota cultural:</strong> marcar encontros exige as preposições certas: <strong>at</strong> + horário e lugar específico (<em>at 3 p.m., at the station</em>), <strong>on</strong> + dia e data (<em>on Saturday, on May 12th</em>), <strong>in</strong> + mês e partes do dia (<em>in May, in the afternoon</em>). Um "in Saturday" pode causar confusão no encontro.',
    chunks: [
      ch('on Saturday', 'no sábado', 'Let\'s meet on Saturday.', '/ɑn ˈsætərdeɪ/'),
      ch('at the station', 'na estação', 'I\'ll wait for you at the station.', '/æt ðə ˈsteɪʃən/'),
      ch('in the afternoon', 'à tarde', 'I\'m free in the afternoon.', '/ɪn ði ˌæftərˈnun/'),
      ch('by the way', 'aliás, a propósito', 'By the way, my birthday is in May.', '/baɪ ðə weɪ/')
    ],
    exercises: steps({
      recognize: [
        tr(mcq('When is Jess free?', ['In the morning', 'In the afternoon', 'At night', 'On Sunday'], 1, 'CO', '"I\'m free in the afternoon."'), 'Quando a Jess está livre?'),
        mcq('Qual frase da Jess está correta?', ['My birthday is on May.', 'My birthday is at May.', 'My birthday is in May.', 'My birthday is May.'], 2, 'CO', 'Mês: in May. Data completa: on May 12th.')
      ],
      build: ord('Monte a fala de Jess: "Ainda vamos nos encontrar no sábado?"', 'Are we still meeting on Saturday?', 'SO', 'Pergunta com be: Are we...? Dia: on.'),
      gap: [
        fill('Complete a fala de Rafa: "Yes! ___ 3 p.m. at the station, OK?"', 'at', 'CO', 'Horário: at.'),
        lis('There is a nice cafe on Bridge Street', 'CO', 'Rua: on Bridge Street.')
      ],
      fix: cor("I'm at work in the morning, but I'm free on the afternoon.", 'on the afternoon', 'in the afternoon', 'PT', 'Partes do dia: in the afternoon.'),
      produce: wr('Discussão: Rafa pergunta: "When and where can we meet next week?" Marque dia, horário e lugar em 2 frases.', [['on'], ['at']], 10, "Let's meet on Friday at 7 p.m. I'll wait for you at the main entrance.", 'CO', 'On + dia, at + horário/lugar.')
    })
  }
];
