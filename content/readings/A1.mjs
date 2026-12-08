// A1: "Leitura & Conversa" (one per module, shared by all areas).
// Original texts in the style of short daily news lessons: read, learn the
// words, listen, answer and discuss. The cultural note shows a Brazilian
// using English in a real situation.
import { mcq, fill, ord, cor, lis, wr, ch, line, scene, steps, tr } from '../lib.mjs';

export default [
  {
    // Formato v2: o texto vira o Contexto Real (com tradução) e todos os
    // exercícios saem dele.
    title: 'Leitura: a new face at the café',
    context: '<strong>Leia o texto:</strong> Marina, uma brasileira que estuda e trabalha num café em Dublin.',
    scene: scene(
      'Leia o texto sobre Marina, uma brasileira que estuda e trabalha num café em Dublin. Depois, ouça a conversa dela com um cliente.',
      line('Text', 'Marina is 24. She is from Recife, in Brazil.', 'Marina tem 24 anos. Ela é de Recife, no Brasil.'),
      line('Text', 'She is a student in Dublin, and she is a barista at a small café.', 'Ela é estudante em Dublin e é barista num café pequeno.'),
      line('Marina', '"I am not very confident in English, but my customers are friendly."', '"Não tenho muita confiança no meu inglês, mas meus clientes são simpáticos."'),
      line('Text', 'Her favourite customer is Tom. He is a bus driver.', 'O cliente favorito dela é o Tom. Ele é motorista de ônibus.'),
      line('Text', 'His order is always the same: a black coffee and a smile.', 'O pedido dele é sempre o mesmo: um café preto e um sorriso.'),
      line('Tom', 'Morning, Marina! Where are you from, by the way?', 'Bom dia, Marina! Aliás, de onde você é?'),
      line('Marina', "I'm from Recife, in the northeast of Brazil.", 'Sou de Recife, no nordeste do Brasil.')
    ),
    contrast: '<strong>Nota cultural:</strong> muitos brasileiros trabalham em cafés na Irlanda enquanto estudam inglês. No primeiro dia, a pergunta mais comum é <em>"Where are you from?"</em>. Responda com frase completa e um detalhe: <em>"I\'m from Recife, in the northeast of Brazil."</em> Isso abre a conversa em vez de encerrá-la. E lembre: idade em inglês usa <strong>be</strong> (<em>Marina is 24</em>), não <em>have</em>.',
    chunks: [
      ch('I\'m from...', 'Eu sou de...', 'I\'m from Recife, in Brazil.', '/aɪm frʌm/'),
      ch('She is a student.', 'Ela é estudante.', 'Marina is a student in Dublin.', '/ʃi ɪz ə ˈstudənt/'),
      ch('friendly', 'simpático, amigável', 'My customers are friendly.', '/ˈfrɛndli/'),
      ch('the same', 'o mesmo', 'His order is always the same.', '/ðə seɪm/')
    ],
    exercises: steps({
      recognize: [
        tr(mcq('Where is Marina from?', ['Dublin', 'Recife', 'London', 'São Paulo'], 1, 'PT', 'O texto diz: "She is from Recife, in Brazil."'), 'De onde a Marina é?'),
        tr(mcq('What is Tom\'s job?', ['He is a barista.', 'He is a student.', 'He is a bus driver.', 'He is a teacher.'], 2, 'PT', '"He is a bus driver." Profissão em inglês leva "a": a bus driver.'), 'Qual é o trabalho do Tom?')
      ],
      build: ord('Monte a frase do texto: "O pedido dele é sempre o mesmo."', 'His order is always the same.', 'SO', '"Always" vem depois do verbo to be: is always.'),
      gap: [
        fill('Complete a fala de Marina: "My customers ___ friendly."', 'are', 'PT', 'Customers = plural, então are.'),
        lis('She is a student in Dublin.', 'PT', 'Ouça o "is" fraco: /ʃiz/.')
      ],
      fix: cor('Marina has 24 years and she is from Recife.', 'has', 'is', 'PT', 'Idade usa be: "Marina is 24". "Has 24 years" é tradução literal de "tem 24 anos".'),
      produce: wr('Discussão: Tom pergunta a você: "Where are you from?" Apresente-se em 2 frases (nome, cidade e trabalho ou estudo).', [['i\'m', 'i am', 'my name'], ['from'], ['student', 'work', 'job', '-er', '-or', '-ist']], 8, 'I\'m Carlos. I\'m from Curitiba and I am a developer.', 'PT', 'Use I\'m + from + profissão com "a/an".')
    })
  },
  {
    title: 'Leitura: a day in the life of a night nurse',
    context: '<strong>Leia o texto:</strong> a rotina de Paulo, um enfermeiro brasileiro que trabalha à noite em Toronto.',
    scene: scene(
      'Leia o texto sobre Paulo, enfermeiro brasileiro que trabalha à noite em Toronto. No fim, ele conversa com uma vizinha.',
      line('Text', 'Paulo works at a hospital in Toronto. He works at night, so his routine is different.', 'Paulo trabalha num hospital em Toronto. Ele trabalha à noite, então a rotina dele é diferente.'),
      line('Text', 'He gets up at 4 p.m. and has breakfast at 5.', 'Ele se levanta às 4 da tarde e toma café da manhã às 5.'),
      line('Text', 'He starts work at 7 p.m.', 'Ele começa a trabalhar às 7 da noite.'),
      line('Text', "He doesn't sleep at night, but he sleeps very well in the morning.", 'Ele não dorme à noite, mas dorme muito bem de manhã.'),
      line('Paulo', '"On Sundays I don\'t work. I watch football and call my family in Brazil."', '"Aos domingos eu não trabalho. Assisto futebol e ligo para minha família no Brasil."'),
      line('Neighbour', 'Cold today, huh?', 'Frio hoje, né?'),
      line('Paulo', "Yes! In Brazil it's hot now.", 'Sim! No Brasil está calor agora.')
    ),
    contrast: '<strong>Nota cultural:</strong> em países frios, a rotina muda com as estações. Canadenses falam muito do tempo para puxar assunto: <em>"Cold today, huh?"</em>. Uma resposta simples mantém a conversa: <em>"Yes! In Brazil it\'s hot now."</em> E repare: "ligar para alguém" é <em>call someone</em>, sem "to".',
    chunks: [
      ch('He gets up at...', 'Ele se levanta às...', 'He gets up at 4 p.m.', '/hi ɡɛts ʌp æt/'),
      ch('He doesn\'t sleep at night.', 'Ele não dorme à noite.', 'Paulo doesn\'t sleep at night.', '/hi ˈdʌzənt slip æt naɪt/'),
      ch('On Sundays', 'Aos domingos', 'On Sundays I don\'t work.', '/ɑn ˈsʌndeɪz/'),
      ch('call my family', 'ligar para minha família', 'I call my family every week.', '/kɔl maɪ ˈfæməli/')
    ],
    exercises: steps({
      recognize: [
        tr(mcq('When does Paulo start work?', ['At 4 p.m.', 'At 5 p.m.', 'At 7 p.m.', 'In the morning'], 2, 'TA', '"He starts work at 7 p.m."'), 'Quando o Paulo começa a trabalhar?'),
        tr(mcq('What does Paulo do on Sundays?', ['He works at the hospital.', 'He watches football.', 'He sleeps all day.', 'He goes to Brazil.'], 1, 'TA', '"I watch football and call my family."'), 'O que o Paulo faz aos domingos?')
      ],
      build: ord('Monte a frase do texto: "Ele se levanta às 4 da tarde."', 'He gets up at 4 p.m.', 'SO', 'Sujeito + verbo com -s + complemento.'),
      gap: [
        fill('Complete o texto: "He ___ sleep at night." (negativa)', 'doesn\'t', 'TA', 'He/She/It no negativo: doesn\'t + verbo base.', ['does not']),
        lis('He starts work at 7 p.m.', 'TA', 'Rotina na 3ª pessoa: starts.')
      ],
      fix: cor('On Sundays he calls to his family in Brazil.', 'calls to', 'calls', 'PT', '"Ligar para alguém" = call someone, sem "to". O "to" vem do "para" do português.'),
      produce: wr('Discussão: a vizinha do Paulo pergunta a você sobre a sua rotina. Descreva sua rotina em 2 frases com horários.', [['i'], ['at'], ['get up', 'work', 'start', 'have', 'go', 'wake up', 'study']], 8, 'I get up at 6 a.m. I start work at 8 and I have lunch at noon.', 'TA', 'Present Simple + at + horário.')
    })
  },
  {
    title: 'Leitura: questions at the airport',
    context: '<strong>Leia o diálogo:</strong> Ana passa pela imigração ao chegar para uma conferência.',
    scene: scene(
      'Ana, engenheira de software de Belo Horizonte, passa pela imigração ao chegar para uma conferência.',
      line('Officer', 'Good morning. Where are you from?', 'Bom dia. De onde a senhora é?'),
      line('Ana', "I'm from Belo Horizonte, Brazil.", 'Sou de Belo Horizonte, Brasil.'),
      line('Officer', 'Why are you here?', 'Por que está aqui?'),
      line('Ana', "For a conference. I'm a software engineer.", 'Para uma conferência. Sou engenheira de software.'),
      line('Officer', 'How long do you plan to stay?', 'Quanto tempo pretende ficar?'),
      line('Ana', 'Five days.', 'Cinco dias.'),
      line('Officer', 'Where are you staying?', 'Onde vai se hospedar?'),
      line('Ana', 'At the Park Hotel, downtown.', 'No Park Hotel, no centro.'),
      line('Officer', 'Enjoy your stay.', 'Aproveite sua estadia.')
    ),
    contrast: '<strong>Nota cultural:</strong> na imigração, respostas curtas e diretas são as melhores. Não traduza "vim a trabalho" como <em>"I came to work"</em> (soa como se fosse trabalhar ilegalmente). Diga <em>"I\'m here for a conference"</em> ou <em>"for a business meeting"</em>.',
    chunks: [
      ch('Why are you here?', 'Por que você está aqui?', 'Why are you here? For a conference.', '/waɪ ɑr ju hɪr/'),
      ch('How long...?', 'Quanto tempo...?', 'How long do you plan to stay?', '/haʊ lɔŋ/'),
      ch('for a conference', 'para uma conferência', 'I\'m here for a conference.', '/fɔr ə ˈkɑnfərəns/'),
      ch('Enjoy your stay.', 'Aproveite sua estadia.', 'Thank you. Enjoy your stay!', '/ɛnˈdʒɔɪ jʊr steɪ/')
    ],
    exercises: steps({
      recognize: [
        tr(mcq('Why is Ana in the country?', ['For a holiday', 'For a conference', 'To study', 'To visit family'], 1, 'SO', '"For a conference."'), 'Por que a Ana está no país?'),
        mcq('Qual pergunta do oficial pede o tempo de permanência?', ['Where are you from?', 'Why are you here?', 'How long do you plan to stay?', 'Where are you staying?'], 2, 'SO', 'How long = quanto tempo.')
      ],
      build: ord('Monte a pergunta do oficial: "Por que você está aqui?"', 'Why are you here?', 'SO', 'Wh- + verbo to be + sujeito.'),
      gap: [
        fill('Complete a pergunta do oficial: "Where ___ you staying?"', 'are', 'SO', 'Com "you": are.'),
        lis('How long do you plan to stay?', 'SO', 'Note o auxiliar "do" na pergunta.')
      ],
      fix: cor("I'm here to work, for a conference.", 'to work', 'for work', 'PT', '"Vim a trabalho" = I\'m here for work (ou for a conference). "To work" soa como ir trabalhar no país.'),
      produce: wr('Discussão: agora o oficial fala com você. Responda em 2 frases: por que você está aqui e quanto tempo vai ficar.', [['here', 'for'], ['days', 'week', 'weeks', 'month', 'months']], 8, 'I\'m here for a business meeting. I plan to stay for one week.', 'PT', 'Use "for" para motivo e duração.')
    })
  },
  {
    title: 'Leitura: a tiny apartment in Tokyo',
    context: '<strong>Leia o texto:</strong> Lucas, designer de Porto Alegre, mostra o apartamento pequeno onde mora em Tóquio.',
    scene: scene(
      'Leia o texto sobre o apartamento de Lucas, um designer gaúcho que mora em Tóquio. Depois, ele responde a um amigo por vídeo.',
      line('Text', 'Lucas is a designer from Porto Alegre. Now he lives in Tokyo.', 'Lucas é designer, de Porto Alegre. Agora ele mora em Tóquio.'),
      line('Text', 'His apartment is very small: there is one room, there is a mini kitchen and there is a tiny bathroom.', 'O apartamento dele é muito pequeno: tem um cômodo, uma minicozinha e um banheiro minúsculo.'),
      line('Text', "There isn't a sofa, but there are two big windows.", 'Não tem sofá, mas tem duas janelas grandes.'),
      line('Lucas', '"There are many good restaurants near my building, so I don\'t cook much."', '"Tem muitos restaurantes bons perto do meu prédio, então não cozinho muito."'),
      line('Friend', 'Is there a park near your building?', 'Tem um parque perto do seu prédio?'),
      line('Lucas', 'Yes, there is a small park near my building.', 'Sim, tem um parque pequeno perto do meu prédio.')
    ),
    contrast: '<strong>Nota cultural:</strong> brasileiros costumam dizer <em>"Tem um restaurante aqui perto"</em> e traduzem como <em>"Have a restaurant near here"</em>. Em inglês, existência é <strong>there is / there are</strong>: <em>"There is a restaurant near here."</em>',
    chunks: [
      ch('There is one room.', 'Tem (existe) um cômodo.', 'There is one room in my apartment.', '/ðɛr ɪz wʌn rum/'),
      ch('There isn\'t a sofa.', 'Não tem sofá.', 'There isn\'t a sofa, but there is a bed.', '/ðɛr ˈɪzənt ə ˈsoʊfə/'),
      ch('There are many...', 'Tem muitos...', 'There are many restaurants near here.', '/ðɛr ɑr ˈmɛni/'),
      ch('near my building', 'perto do meu prédio', 'There is a park near my building.', '/nɪr maɪ ˈbɪldɪŋ/')
    ],
    exercises: steps({
      recognize: [
        tr(mcq('What is NOT in Lucas\'s apartment?', ['a mini kitchen', 'a sofa', 'two windows', 'a bathroom'], 1, 'PT', '"There isn\'t a sofa."'), 'O que NÃO tem no apartamento do Lucas?'),
        tr(mcq('Why doesn\'t Lucas cook much?', ['He doesn\'t have a kitchen.', 'There are many good restaurants near his building.', 'He works at night.', 'He doesn\'t like Japanese food.'], 1, 'PT', 'Ele explica com "There are many good restaurants near my building".'), 'Por que o Lucas não cozinha muito?')
      ],
      build: ord('Monte a frase do texto: "Não tem sofá, mas tem duas janelas grandes."', 'There isn\'t a sofa, but there are two big windows.', 'PT', 'Negativa de existência: there isn\'t. Plural: there are.'),
      gap: [
        fill('Complete a resposta de Lucas: "Yes, there ___ a small park near my building."', 'is', 'PT', 'Singular (a small park) = there is.', ['\'s']),
        lis('There are many good restaurants near my building.', 'PT', 'Ouça "there are" ligado: /ðɛrɑr/.')
      ],
      fix: cor('Have a tiny bathroom and a mini kitchen.', 'Have', 'There is', 'PT', '"Tem um banheiro" = There is a bathroom. "Have" sem dono é tradução literal.', ['There\'s']),
      produce: wr('Discussão: o amigo do Lucas pergunta a você: "What is there in your neighbourhood?" Descreva sua casa ou seu bairro em 2 frases com there is / there are.', [['there is', 'there\'s', 'there are', 'there isn\'t', 'there aren\'t']], 8, 'There is a small park near my house. There are two supermarkets on my street.', 'PT', 'Existência = there is / there are, nunca "have".')
    })
  },
  {
    title: 'Leitura: live from the street festival',
    context: '<strong>Leia a mensagem:</strong> Bia conta para a mãe, ao vivo, o que está acontecendo num festival de rua em Lisboa.',
    scene: scene(
      'Leia a mensagem que Bia manda para a mãe direto de um festival de rua em Lisboa.',
      line('Bia', "Hi Mom! I'm at the street festival in Lisbon right now. It's amazing!", 'Oi, mãe! Estou no festival de rua em Lisboa agora mesmo. É incrível!'),
      line('Bia', 'People are dancing in the street and a band is playing Brazilian music.', 'As pessoas estão dançando na rua e uma banda está tocando música brasileira.'),
      line('Bia', "I'm eating a sardine sandwich (yes, really!). My friends are taking photos.", 'Estou comendo um sanduíche de sardinha (sim, sério!). Meus amigos estão tirando fotos.'),
      line('Bia', "We're going to a concert at 10 p.m. Talk later! Kisses, Bia", 'Vamos a um show às 10 da noite. Falamos depois! Beijos, Bia'),
      line('Mom', 'Have fun! Are you wearing a jacket? It is cold at night.', 'Divirta-se! Você está de casaco? À noite faz frio.'),
      line('Bia', "Yes, Mom. I'm wearing my jacket!", 'Sim, mãe. Estou de casaco!')
    ),
    contrast: '<strong>Nota cultural:</strong> em mensagens rápidas, nativos usam o Present Continuous para "ao vivo": <em>"I\'m eating"</em>, <em>"we\'re walking"</em>. Em português dizemos "tô comendo"; em inglês nunca omita o verbo to be: <em>"I eating"</em> está errado.',
    chunks: [
      ch('right now', 'agora mesmo', 'I\'m at the festival right now.', '/raɪt naʊ/'),
      ch('People are dancing.', 'As pessoas estão dançando.', 'People are dancing in the street.', '/ˈpipəl ɑr ˈdænsɪŋ/'),
      ch('take photos', 'tirar fotos', 'My friends are taking photos.', '/teɪk ˈfoʊtoʊz/'),
      ch('Talk later!', 'Falamos depois!', 'I\'m busy now. Talk later!', '/tɔk ˈleɪtər/')
    ],
    exercises: steps({
      recognize: [
        tr(mcq('What is the band doing?', ['Dancing', 'Playing Brazilian music', 'Taking photos', 'Eating sandwiches'], 1, 'TA', '"A band is playing Brazilian music."'), 'O que a banda está fazendo?'),
        tr(mcq('Where are they going at 10 p.m.?', ['To a restaurant', 'To the hotel', 'To a concert', 'To the airport'], 2, 'TA', '"We\'re going to a concert at 10 p.m." Present Continuous também indica plano próximo.'), 'Aonde eles vão às 10 da noite?')
      ],
      build: ord('Monte a frase de Bia: "Estou comendo um sanduíche de sardinha."', 'I am eating a sardine sandwich', 'TA', 'Sujeito + am/is/are + verbo-ing. "Sanduíche de sardinha" = sardine sandwich.'),
      gap: [
        fill('Complete a mensagem: "My friends ___ taking photos."', 'are', 'TA', 'Friends = plural: are + -ing.'),
        lis('People are dancing in the street', 'TA', 'Ação acontecendo agora: are dancing.')
      ],
      fix: cor('Yes, Mom. I wearing my jacket!', 'I', "I'm", 'TA', '"Tô de casaco" encolhe o "estar", mas em inglês o to be é obrigatório: I\'m wearing.', ['I am']),
      produce: wr('Discussão: responda à mãe da Bia como se você estivesse num lugar agora. Conte o que está acontecendo ao seu redor (2 frases).', [['i\'m', 'i am', 'is', 'are'], ['-ing']], 8, 'I\'m sitting in a café. People are working on their laptops.', 'TA', 'Present Continuous: am/is/are + -ing.')
    })
  }
];
