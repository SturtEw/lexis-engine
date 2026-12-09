/**
 * Story Mode: "Uma brasileira em Londres" (original text, written for CEW English).
 * Lia, a software developer from Recife, moves to London for a new job.
 * Each chapter: scene (dialogue, line by line), vocabulary (goes to reviews),
 * one grammar point and a challenge (3 questions).
 * Built into www/assets/data/stories.json by scripts/build-curriculum.mjs.
 *
 * scene lines: [speaker, English, Portuguese]
 */
import { mcq, fill, ord, cor, ch } from '../lib.mjs';

export default {
  id: 'london',
  title: 'Uma brasileira em Londres',
  summary: 'Lia, desenvolvedora de Recife, aceita um emprego em Londres. Acompanhe a chegada, a nova casa, os amigos e os desafios no trabalho.',
  chapters: [
    // ---------------- A1 ----------------
    {
      id: 'london-1', level: 'A1', topic: 'A1.1',
      title: 'Chegada a Heathrow',
      summary: 'Lia passa pela imigração no aeroporto.',
      grammar: { title: 'Verbo to be', note: 'I <strong>am</strong>, you <strong>are</strong>, she <strong>is</strong>. Para idade e profissão, o inglês usa <em>be</em>: <em>I am 29</em>, <em>I am a developer</em> (com artigo).' },
      vocab: [
        ch('Here is my passport.', 'Aqui está meu passaporte.', 'Good morning. Here is my passport.', '/hɪr ɪz maɪ ˈpæsˌpɔrt/'),
        ch('the purpose of your visit', 'o motivo da sua visita', 'What is the purpose of your visit?', '/ðə ˈpɜrpəs əv jʊr ˈvɪzɪt/'),
        ch('I\'m here for work.', 'Estou aqui a trabalho.', 'I\'m here for work. I start on Monday.', '/aɪm hɪr fər wɜrk/')
      ],
      scene: [
        ['Officer', 'Good morning. Passport, please.', 'Bom dia. Passaporte, por favor.'],
        ['Lia', 'Good morning. Here is my passport.', 'Bom dia. Aqui está meu passaporte.'],
        ['Officer', 'Where are you from?', 'De onde você é?'],
        ['Lia', 'I\'m from Brazil. I\'m from Recife.', 'Sou do Brasil. Sou de Recife.'],
        ['Officer', 'What is the purpose of your visit?', 'Qual é o motivo da sua visita?'],
        ['Lia', 'I\'m here for work. I\'m a software developer.', 'Estou aqui a trabalho. Sou desenvolvedora de software.'],
        ['Officer', 'Is this your first time in the UK?', 'É a sua primeira vez no Reino Unido?'],
        ['Lia', 'Yes, it is. I\'m very excited!', 'Sim, é. Estou muito animada!'],
        ['Officer', 'Welcome to London. Enjoy your stay.', 'Bem-vinda a Londres. Aproveite a estadia.']
      ],
      challenge: [
        mcq('O oficial pergunta: "What do you do?" Lia responde:', ['I am software developer.', 'I am a software developer.', 'I have a software developer.'], 1, 'PT', 'Profissão leva artigo: I am a developer.'),
        fill('"Where ___ you from?" (complete)', 'are', 'SO', 'Com "you" o verbo to be é "are".'),
        ord('Monte: "Estou aqui a trabalho."', 'I\'m here for work.', 'SO', 'Em inglês: sujeito + verbo + "here for work".')
      ]
    },
    {
      id: 'london-2', level: 'A1', topic: 'A1.4',
      title: 'Check-in no hotel',
      summary: 'Lia chega ao hotel em Paddington e pede informações.',
      grammar: { title: 'There is / there are', note: '<strong>There is</strong> + singular, <strong>there are</strong> + plural. Nunca use <em>have</em> para dizer que algo existe num lugar: <em>There is a café</em>, e não <em>Have a café</em>.' },
      vocab: [
        ch('I have a reservation.', 'Tenho uma reserva.', 'Hi, I have a reservation for three nights.', '/aɪ hæv ə ˌrɛzərˈveɪʃən/'),
        ch('Is breakfast included?', 'O café da manhã está incluído?', 'Is breakfast included in the price?', '/ɪz ˈbrɛkfəst ɪnˈkludɪd/'),
        ch('the lift', 'o elevador (inglês britânico)', 'The lift is on your left.', '/ðə lɪft/')
      ],
      scene: [
        ['Receptionist', 'Good evening! How can I help you?', 'Boa noite! Como posso ajudar?'],
        ['Lia', 'Hi. I have a reservation. My name is Lia Souza.', 'Oi. Tenho uma reserva. Meu nome é Lia Souza.'],
        ['Receptionist', 'Yes, three nights. Room 204. Here is your key card.', 'Sim, três noites. Quarto 204. Aqui está o seu cartão.'],
        ['Lia', 'Thank you. Is breakfast included?', 'Obrigada. O café da manhã está incluído?'],
        ['Receptionist', 'Yes, it is. Breakfast is from seven to ten.', 'Sim. O café é das sete às dez.'],
        ['Lia', 'Is there a supermarket near here?', 'Tem um supermercado aqui perto?'],
        ['Receptionist', 'Yes, there is one on the corner. And there are two cafés across the street.', 'Sim, tem um na esquina. E tem dois cafés do outro lado da rua.'],
        ['Lia', 'Great. Where is the lift?', 'Ótimo. Onde fica o elevador?'],
        ['Receptionist', 'The lift is on your left.', 'O elevador fica à sua esquerda.']
      ],
      challenge: [
        mcq('Como perguntar se existe uma farmácia perto?', ['Have a pharmacy near here?', 'Is there a pharmacy near here?', 'There is a pharmacy near here?'], 1, 'PT', 'Pergunta de existência: Is there...? ("Have" é tradução literal de "tem".)'),
        fill('"There ___ two cafés across the street."', 'are', 'SO', 'Plural (two cafés) pede "there are".'),
        cor('Have a supermarket on the corner.', 'Have', 'There is', 'PT', 'Para dizer que algo existe num lugar: There is.')
      ]
    },
    {
      id: 'london-3', level: 'A1', topic: 'A1.2',
      title: 'Novos vizinhos',
      summary: 'Num café, Lia conhece Tom e Priya, que moram no mesmo prédio.',
      grammar: { title: 'Present Simple', note: 'Rotina e fatos usam o Present Simple. Na 3ª pessoa, o verbo ganha <strong>-s</strong>: <em>Tom works</em>, <em>Priya lives</em>. Na negativa: <em>doesn\'t</em> + verbo base.' },
      vocab: [
        ch('Nice to meet you.', 'Prazer em conhecer você.', 'Hi, I\'m Tom. Nice to meet you.', '/naɪs tə mit ju/'),
        ch('What do you do?', 'O que você faz (profissão)?', 'So, what do you do, Lia?', '/wʌt də ju du/'),
        ch('I live upstairs.', 'Moro no andar de cima.', 'I live upstairs, on the third floor.', '/aɪ lɪv ˈʌpˌstɛrz/')
      ],
      scene: [
        ['Tom', 'Hi! Are you the new neighbour? I\'m Tom.', 'Oi! Você é a vizinha nova? Eu sou o Tom.'],
        ['Lia', 'Yes, I am. I\'m Lia. Nice to meet you.', 'Sou, sim. Eu sou a Lia. Prazer.'],
        ['Priya', 'And I\'m Priya. I live upstairs. What do you do, Lia?', 'E eu sou a Priya. Moro no andar de cima. O que você faz, Lia?'],
        ['Lia', 'I\'m a developer. I work for a fintech in Shoreditch.', 'Sou desenvolvedora. Trabalho numa fintech em Shoreditch.'],
        ['Tom', 'Cool! Priya works in tech too. She designs apps.', 'Legal! A Priya também trabalha com tecnologia. Ela desenha apps.'],
        ['Priya', 'And Tom teaches music. He doesn\'t work on Fridays.', 'E o Tom dá aula de música. Ele não trabalha às sextas.'],
        ['Lia', 'Lucky you! Do you know a good place for coffee?', 'Que sorte! Vocês conhecem um lugar bom para café?'],
        ['Tom', 'This place! We come here every Saturday.', 'Este lugar! A gente vem aqui todo sábado.']
      ],
      challenge: [
        mcq('"Priya ___ apps for a bank."', ['design', 'designs', 'is design'], 1, 'SO', '3ª pessoa (she) no Present Simple: designs.'),
        cor('Tom don\'t work on Fridays.', 'don\'t', 'doesn\'t', 'SO', 'Com he/she/it a negativa é "doesn\'t".'),
        ord('Monte: "Nós viemos aqui todo sábado."', 'We come here every Saturday.', 'SO', 'Expressão de frequência (every Saturday) vai no fim.')
      ]
    },
    // ---------------- A2 ----------------
    {
      id: 'london-4', level: 'A2', topic: 'A2.3',
      title: 'Procurando apartamento',
      summary: 'Lia visita dois apartamentos e compara.',
      grammar: { title: 'Comparativos', note: 'Palavras curtas: <strong>-er than</strong> (<em>cheaper than</em>). Longas: <strong>more ... than</strong> (<em>more expensive than</em>). Irregulares: <em>good → better</em>, <em>bad → worse</em>.' },
      vocab: [
        ch('bills included', 'contas incluídas', 'The rent is £1,200, bills included.', '/bɪlz ɪnˈkludɪd/'),
        ch('a deposit', 'um depósito caução', 'You pay a deposit of five weeks\' rent.', '/ə dɪˈpɑzɪt/'),
        ch('close to the station', 'perto da estação', 'The flat is close to the station.', '/kloʊs tə ðə ˈsteɪʃən/')
      ],
      scene: [
        ['Mr Evans', 'This is the flat. It has one bedroom and a small kitchen.', 'Este é o apartamento. Tem um quarto e uma cozinha pequena.'],
        ['Lia', 'It\'s nice. How much is the rent?', 'É bonito. Quanto é o aluguel?'],
        ['Mr Evans', 'Twelve hundred pounds a month, bills included.', 'Mil e duzentas libras por mês, contas incluídas.'],
        ['Lia', 'The other flat was cheaper, but it was further from the station.', 'O outro apartamento era mais barato, mas era mais longe da estação.'],
        ['Mr Evans', 'This one is more expensive, but it\'s bigger and quieter.', 'Este é mais caro, mas é maior e mais silencioso.'],
        ['Lia', 'Is there a deposit?', 'Tem depósito caução?'],
        ['Mr Evans', 'Yes, five weeks\' rent. You get it back when you leave.', 'Sim, cinco semanas de aluguel. Você recebe de volta quando sair.'],
        ['Lia', 'I think this one is better for me. Can I take it?', 'Acho que este é melhor para mim. Posso ficar com ele?']
      ],
      challenge: [
        mcq('"This flat is ___ the other one."', ['more big than', 'bigger than', 'more bigger than'], 1, 'SO', 'Adjetivo curto: big → bigger than (dobra o g).'),
        fill('"The first flat was bad, but the second was even ___." (bad, comparativo)', 'worse', 'SO', 'Bad é irregular: bad → worse → the worst.'),
        cor('This flat is more cheap than the other.', 'more cheap', 'cheaper', 'PT', 'Adjetivo curto não usa "more": cheaper.')
      ]
    },
    {
      id: 'london-5', level: 'A2', topic: 'A2.1',
      title: 'Primeira semana no trabalho',
      summary: 'Na sexta, Lia conta para a gerente como foi a semana.',
      grammar: { title: 'Simple Past', note: 'Ação terminada no passado: verbo + <strong>-ed</strong> (<em>worked</em>) ou forma irregular (<em>went, met, had</em>). Pergunta e negativa usam <strong>did</strong> + verbo base: <em>Did you meet...?</em>, <em>I didn\'t go</em>.' },
      vocab: [
        ch('How was your first week?', 'Como foi sua primeira semana?', 'So, how was your first week?', '/haʊ wəz jʊr fɜrst wik/'),
        ch('I got used to it.', 'Me acostumei.', 'The office was noisy, but I got used to it.', '/aɪ ɡɑt just tu ɪt/'),
        ch('to set up my laptop', 'configurar meu notebook', 'On Monday I set up my laptop.', '/tə sɛt ʌp maɪ ˈlæpˌtɑp/')
      ],
      scene: [
        ['Grace', 'So, Lia, how was your first week?', 'E aí, Lia, como foi sua primeira semana?'],
        ['Lia', 'It was great! On Monday I set up my laptop and met the team.', 'Foi ótima! Na segunda configurei meu notebook e conheci o time.'],
        ['Grace', 'Did you have any problems?', 'Você teve algum problema?'],
        ['Lia', 'Just one. I didn\'t understand the stand-up on Tuesday. Everyone spoke very fast!', 'Só um. Não entendi a daily de terça. Todo mundo falou muito rápido!'],
        ['Grace', 'Ha! That happens. Did you ask Sam for help?', 'Ha! Isso acontece. Você pediu ajuda ao Sam?'],
        ['Lia', 'Yes, I did. He explained everything after the meeting.', 'Pedi, sim. Ele explicou tudo depois da reunião.'],
        ['Grace', 'Good. And yesterday you fixed your first bug, right?', 'Ótimo. E ontem você corrigiu seu primeiro bug, né?'],
        ['Lia', 'I did! It took four hours, but I found it.', 'Corrigi! Levou quatro horas, mas eu achei.']
      ],
      challenge: [
        mcq('"Yesterday I ___ my first bug."', ['fix', 'fixed', 'have fixed'], 1, 'TA', 'Com "yesterday" (passado fechado), Simple Past: fixed.'),
        cor('Did you understood the meeting?', 'understood', 'understand', 'TA', 'Depois de "did", o verbo fica na forma base.'),
        fill('"Everyone ___ very fast in the stand-up." (speak, passado)', 'spoke', 'TA', 'Speak é irregular: speak → spoke → spoken.')
      ]
    },
    {
      id: 'london-6', level: 'A2', topic: 'A2.2',
      title: 'Planos para o fim de semana',
      summary: 'Tom e Priya convidam Lia para um passeio em Brighton.',
      grammar: { title: 'Going to vs. will', note: '<strong>Going to</strong> para planos já decididos (<em>We\'re going to take the train</em>). <strong>Will</strong> para decisões na hora e ofertas (<em>I\'ll bring snacks!</em>).' },
      vocab: [
        ch('a day trip', 'um bate-volta', 'We\'re going on a day trip to Brighton.', '/ə deɪ trɪp/'),
        ch('Count me in!', 'Tô dentro!', 'A trip to the beach? Count me in!', '/kaʊnt mi ɪn/'),
        ch('a return ticket', 'uma passagem de ida e volta', 'A return ticket costs about thirty pounds.', '/ə rɪˈtɜrn ˈtɪkɪt/')
      ],
      scene: [
        ['Priya', 'Lia, we\'re going to visit Brighton on Saturday. Do you want to come?', 'Lia, a gente vai visitar Brighton no sábado. Quer vir?'],
        ['Lia', 'Brighton? The beach? Count me in!', 'Brighton? A praia? Tô dentro!'],
        ['Tom', 'We\'re going to take the 9 a.m. train from Victoria.', 'Vamos pegar o trem das 9 da manhã na Victoria.'],
        ['Lia', 'How much is a return ticket?', 'Quanto é a passagem de ida e volta?'],
        ['Priya', 'About thirty pounds. I\'ll send you the link.', 'Umas trinta libras. Vou te mandar o link.'],
        ['Lia', 'Thanks! I\'ll bring some snacks. Brazilian snacks!', 'Valeu! Eu levo uns petiscos. Petiscos brasileiros!'],
        ['Tom', 'Pão de queijo? Yes, please!', 'Pão de queijo? Sim, por favor!'],
        ['Priya', 'The forecast says it will be sunny. Don\'t forget a jacket, though. It\'s England.', 'A previsão diz que vai fazer sol. Mas não esquece um casaco. É a Inglaterra.']
      ],
      challenge: [
        mcq('A decisão foi tomada agora, na conversa: "Great idea, I ___ the tickets now!"', ['am going to buy', 'will buy', 'buy'], 1, 'TA', 'Decisão no momento da fala: will (I\'ll buy).'),
        fill('"We are going ___ take the 9 a.m. train." (complete)', 'to', 'SO', 'A estrutura é "be going to" + verbo.'),
        ord('Monte: "Vou te mandar o link."', 'I\'ll send you the link.', 'SO', 'Send + pessoa + coisa: send you the link.')
      ]
    },
    // ---------------- B1 ----------------
    {
      id: 'london-7', level: 'B1', topic: 'B1.1',
      title: 'A reunião de projeto',
      summary: 'Três meses depois, Lia apresenta o andamento do projeto.',
      grammar: { title: 'Present Perfect', note: 'Resultado que importa agora ou período que ainda não acabou: <em>We <strong>have finished</strong> the login</em>, <em>I\'ve worked here <strong>for</strong> three months</em>. Com tempo fechado (<em>yesterday, last week</em>) use Simple Past.' },
      vocab: [
        ch('So far, ...', 'Até agora, ...', 'So far, we have finished two features.', '/soʊ fɑr/'),
        ch('We\'re on track.', 'Estamos dentro do prazo.', 'Don\'t worry, we\'re on track for the release.', '/wɪr ɑn træk/'),
        ch('a blocker', 'um impedimento', 'Our only blocker is the bank\'s API.', '/ə ˈblɑkər/')
      ],
      scene: [
        ['Grace', 'Lia, can you give us an update on the payments app?', 'Lia, pode nos dar uma atualização do app de pagamentos?'],
        ['Lia', 'Sure. So far, we have finished the login and the dashboard.', 'Claro. Até agora, terminamos o login e o painel.'],
        ['Grace', 'Have you started the transfer screen yet?', 'Vocês já começaram a tela de transferência?'],
        ['Lia', 'Yes, we started it last week, but we haven\'t tested it yet.', 'Sim, começamos semana passada, mas ainda não testamos.'],
        ['Sam', 'We\'ve had one blocker: the bank\'s API has been down twice this month.', 'Tivemos um impedimento: a API do banco caiu duas vezes este mês.'],
        ['Grace', 'Are we still on track for the release?', 'Ainda estamos dentro do prazo para o lançamento?'],
        ['Lia', 'I think so. I\'ve already talked to their team, and they\'ve promised a fix.', 'Acho que sim. Já falei com o time deles, e eles prometeram uma correção.'],
        ['Grace', 'Great work. You\'ve only been here three months, and you already lead the project!', 'Ótimo trabalho. Você está aqui há só três meses e já lidera o projeto!']
      ],
      challenge: [
        mcq('"I ___ here for three months." (e continuo aqui)', ['work', 'am working', 'have worked'], 2, 'PT', 'Começou no passado e continua: Present Perfect (em português usamos o presente).'),
        mcq('"We ___ the transfer screen last week."', ['started', 'have started', 'have start'], 0, 'TA', '"Last week" é tempo fechado: Simple Past.'),
        cor('We didn\'t tested it yet.', 'didn\'t tested', 'haven\'t tested', 'TA', 'Com "yet" (até agora), use Present Perfect: haven\'t tested.')
      ]
    },
    {
      id: 'london-8', level: 'B1', topic: 'B1.2',
      title: 'Confusão no metrô',
      summary: 'Lia chega atrasada e explica o que aconteceu.',
      grammar: { title: 'Past Continuous', note: 'Ação em andamento no passado, muitas vezes interrompida: <em>I <strong>was reading</strong> when the train <strong>stopped</strong></em>. Past Continuous para o "pano de fundo", Simple Past para o fato que interrompe.' },
      vocab: [
        ch('signal failure', 'falha de sinalização', 'There was a signal failure on the Central line.', '/ˈsɪɡnəl ˈfeɪljər/'),
        ch('I ran into...', 'Encontrei por acaso...', 'I ran into Tom at the station.', '/aɪ ræn ˈɪntu/'),
        ch('Sorry I\'m late.', 'Desculpe o atraso.', 'Sorry I\'m late. The Tube was a mess.', '/ˈsɑri aɪm leɪt/')
      ],
      scene: [
        ['Lia', 'Sorry I\'m late! The Tube was a mess this morning.', 'Desculpa o atraso! O metrô estava um caos hoje de manhã.'],
        ['Sam', 'What happened?', 'O que aconteceu?'],
        ['Lia', 'I was reading on the train when it suddenly stopped in a tunnel.', 'Eu estava lendo no trem quando ele parou de repente num túnel.'],
        ['Lia', 'The driver said there was a signal failure. We were waiting there for forty minutes!', 'O condutor disse que era uma falha de sinalização. Ficamos esperando lá quarenta minutos!'],
        ['Sam', 'Forty minutes? What were you doing all that time?', 'Quarenta minutos? O que você ficou fazendo esse tempo todo?'],
        ['Lia', 'Well, while we were waiting, I ran into my neighbour Tom. We talked the whole time.', 'Bom, enquanto esperávamos, encontrei meu vizinho Tom. A gente conversou o tempo todo.'],
        ['Sam', 'At least you had company. Grace was looking for you, by the way.', 'Pelo menos você teve companhia. A Grace estava te procurando, aliás.'],
        ['Lia', 'Oh no. I\'ll go and talk to her now.', 'Ai, não. Vou falar com ela agora.']
      ],
      challenge: [
        mcq('"I ___ on the train when it suddenly stopped."', ['read', 'was reading', 'have read'], 1, 'TA', 'Ação em andamento interrompida: Past Continuous (was reading).'),
        fill('"While we ___ waiting, I ran into Tom." (complete)', 'were', 'TA', 'We + Past Continuous: were waiting.'),
        cor('When the train stopped, I read a book and I didn\'t notice.', 'read', 'was reading', 'TA', 'A leitura estava em andamento quando o trem parou: was reading.')
      ]
    },
    {
      id: 'london-9', level: 'B1', topic: 'B1.3',
      title: 'Jantar na casa da Priya',
      summary: 'Priya convida todos para jantar; Lia fala de voltar ou não ao Brasil.',
      grammar: { title: 'Condicionais (1st e 2nd)', note: '<strong>1st</strong>: situação real/provável, <em>If it rains, we\'ll stay in</em>. <strong>2nd</strong>: hipótese ou sonho, <em>If I lived in Recife, I would go to the beach every day</em>. Nunca <em>will/would</em> logo depois de <em>if</em>.' },
      vocab: [
        ch('Make yourself at home.', 'Fique à vontade.', 'Come in! Make yourself at home.', '/meɪk jərˈsɛlf æt hoʊm/'),
        ch('I miss...', 'Sinto falta de...', 'I miss my family and the food.', '/aɪ mɪs/'),
        ch('If I were you, ...', 'Se eu fosse você, ...', 'If I were you, I would stay one more year.', '/ɪf aɪ wɜr ju/')
      ],
      scene: [
        ['Priya', 'Come in, come in! Make yourself at home.', 'Entra, entra! Fique à vontade.'],
        ['Lia', 'It smells amazing! What are you cooking?', 'Que cheiro incrível! O que você está cozinhando?'],
        ['Priya', 'My mum\'s dal. If you like it, I\'ll give you the recipe.', 'O dal da minha mãe. Se você gostar, eu te passo a receita.'],
        ['Tom', 'So, Lia, do you miss Brazil?', 'E aí, Lia, sente falta do Brasil?'],
        ['Lia', 'A lot. If I were in Recife now, I would be at the beach with my family.', 'Muito. Se eu estivesse em Recife agora, estaria na praia com minha família.'],
        ['Tom', 'Are you going to go back?', 'Você vai voltar?'],
        ['Lia', 'Maybe one day. If the project goes well, I\'ll stay at least two more years.', 'Talvez um dia. Se o projeto der certo, fico pelo menos mais dois anos.'],
        ['Priya', 'If I were you, I would stay. London needs more pão de queijo!', 'Se eu fosse você, eu ficaria. Londres precisa de mais pão de queijo!']
      ],
      challenge: [
        mcq('"If the project ___ well, I\'ll stay two more years."', ['will go', 'goes', 'went'], 1, 'SO', '1st conditional: if + presente; "will" fica na outra oração.'),
        mcq('"If I ___ in Recife now, I would be at the beach."', ['am', 'were', 'will be'], 1, 'TA', '2nd conditional (hipótese): if + passado; com "I", o padrão é "were".'),
        cor('If you will like it, I\'ll give you the recipe.', 'will like', 'like', 'SO', 'Depois de "if" não se usa "will": If you like it...')
      ]
    },
    // ---------------- B2 ----------------
    {
      id: 'london-10', level: 'B2', topic: 'B2.1',
      title: 'Viagem a Dublin',
      summary: 'Lia viaja para conhecer um cliente e encontra um problema no hotel.',
      grammar: { title: 'Voz passiva', note: 'Quando o importante é a ação, não quem fez: <em>The room <strong>was booked</strong> by the company</em>, <em>Your booking <strong>has been cancelled</strong></em>. Estrutura: <em>be</em> no tempo certo + particípio.' },
      vocab: [
        ch('There must be a mistake.', 'Deve haver algum engano.', 'There must be a mistake. I booked this room weeks ago.', '/ðɛr mʌst bi ə mɪˈsteɪk/'),
        ch('to sort it out', 'resolver (o problema)', 'Don\'t worry, we\'ll sort it out.', '/tə sɔrt ɪt aʊt/'),
        ch('an upgrade', 'uma melhoria de categoria', 'We can offer you an upgrade at no extra cost.', '/ən ˈʌpˌɡreɪd/')
      ],
      scene: [
        ['Lia', 'Hi, I have a booking under Souza. It was made by my company, Finly.', 'Oi, tenho uma reserva em nome de Souza. Foi feita pela minha empresa, a Finly.'],
        ['Clerk', 'Let me check... I\'m sorry, it seems your booking was cancelled yesterday.', 'Deixa eu ver... Sinto muito, parece que sua reserva foi cancelada ontem.'],
        ['Lia', 'Cancelled? There must be a mistake. I received a confirmation on Monday.', 'Cancelada? Deve haver algum engano. Recebi uma confirmação na segunda.'],
        ['Clerk', 'I can see that. The cancellation was sent automatically by the booking system.', 'Estou vendo. O cancelamento foi enviado automaticamente pelo sistema de reservas.'],
        ['Lia', 'I have a meeting with a client at nine tomorrow. Can this be sorted out tonight?', 'Tenho reunião com um cliente às nove amanhã. Dá para resolver isso hoje?'],
        ['Clerk', 'Of course. We\'ve been told to give you a room in any case. And you\'ll be upgraded to a suite.', 'Claro. Fomos orientados a te dar um quarto de qualquer forma. E você vai ganhar upgrade para uma suíte.'],
        ['Lia', 'Oh! That\'s very kind. Will breakfast be included?', 'Ah! Muito gentil. O café da manhã vai estar incluído?'],
        ['Clerk', 'It will. Breakfast is served from half six.', 'Vai, sim. O café é servido a partir das seis e meia.']
      ],
      challenge: [
        mcq('"Your booking ___ by the system yesterday."', ['cancelled', 'was cancelled', 'has cancel'], 1, 'TA', 'Passiva no passado: was + particípio (o sistema cancelou).'),
        fill('"Breakfast is ___ from half six." (serve, voz passiva)', 'served', 'TA', 'Passiva no presente: is + particípio (served).'),
        cor('The room was book by my company.', 'book', 'booked', 'TA', 'Na passiva o verbo vai para o particípio: was booked.')
      ]
    },
    {
      id: 'london-11', level: 'B2', topic: 'B2.3',
      title: 'O que o cliente disse',
      summary: 'De volta a Londres, Lia conta para a Grace como foi a reunião em Dublin.',
      grammar: { title: 'Reported speech', note: 'Para contar o que alguém disse, o tempo verbal costuma "voltar" um passo: <em>"We are happy"</em> → <em>He said they <strong>were</strong> happy</em>; <em>"We will sign"</em> → <em>he said they <strong>would</strong> sign</em>. Use <em>say</em> sem pessoa e <em>tell</em> + pessoa.' },
      vocab: [
        ch('to sign the contract', 'assinar o contrato', 'They want to sign the contract next month.', '/tə saɪn ðə ˈkɑnˌtrækt/'),
        ch('a tight deadline', 'um prazo apertado', 'It\'s a tight deadline, but we can do it.', '/ə taɪt ˈdɛdˌlaɪn/'),
        ch('He told me that...', 'Ele me disse que...', 'He told me that the budget was approved.', '/hi toʊld mi ðæt/')
      ],
      scene: [
        ['Grace', 'Welcome back! So, how did the meeting with Mr Doyle go?', 'Bem-vinda de volta! E aí, como foi a reunião com o Sr. Doyle?'],
        ['Lia', 'Really well. He said they were very happy with the demo.', 'Muito bem. Ele disse que eles estavam muito felizes com a demo.'],
        ['Grace', 'Brilliant. Did he mention the contract?', 'Excelente. Ele falou do contrato?'],
        ['Lia', 'Yes. He told me they would sign it next month, but he asked if we could deliver by March.', 'Sim. Ele me disse que assinariam no mês que vem, mas perguntou se conseguiríamos entregar até março.'],
        ['Grace', 'March? That\'s a tight deadline. What did you say?', 'Março? É um prazo apertado. O que você respondeu?'],
        ['Lia', 'I said I needed to check with the team first. I didn\'t want to promise anything.', 'Eu disse que precisava ver com o time primeiro. Não quis prometer nada.'],
        ['Grace', 'Good call. And how was the hotel?', 'Boa decisão. E o hotel?'],
        ['Lia', 'Let\'s just say I ended up in a suite!', 'Digamos que eu acabei numa suíte!']
      ],
      challenge: [
        mcq('Ele disse: "We are very happy." → "He said they ___ very happy."', ['are', 'were', 'have been'], 1, 'TA', 'No reported speech o presente costuma virar passado: were.'),
        mcq('"He ___ me that they would sign next month."', ['said', 'told', 'spoke'], 1, 'CO', '"Tell" vem com a pessoa (told me); "say" não (he said that...).'),
        cor('He asked if we can deliver by March.', 'can', 'could', 'TA', 'Pergunta relatada no passado: can → could.')
      ]
    },
    {
      id: 'london-12', level: 'B2', topic: 'B2.2',
      title: 'Lições aprendidas',
      summary: 'Depois do lançamento, o time faz uma retrospectiva.',
      grammar: { title: 'Modal + have + particípio', note: 'Para falar do passado com crítica ou dedução: <em>We <strong>should have tested</strong> earlier</em> (deveríamos ter testado), <em>It <strong>must have been</strong> the cache</em> (deve ter sido), <em>We <strong>could have</strong> asked</em> (poderíamos ter).' },
      vocab: [
        ch('in hindsight', 'olhando para trás', 'In hindsight, we should have started earlier.', '/ɪn ˈhaɪndˌsaɪt/'),
        ch('It went live.', 'Entrou no ar.', 'The app went live on Tuesday.', '/ɪt wɛnt laɪv/'),
        ch('to raise a concern', 'levantar uma preocupação', 'Sam raised a concern about security.', '/tə reɪz ə kənˈsɜrn/')
      ],
      scene: [
        ['Grace', 'The app went live on Tuesday. Congratulations, everyone! Now, what can we learn?', 'O app entrou no ar na terça. Parabéns a todos! Agora, o que podemos aprender?'],
        ['Sam', 'In hindsight, we should have tested the transfer screen earlier.', 'Olhando para trás, deveríamos ter testado a tela de transferência antes.'],
        ['Lia', 'I agree. And the crash on launch day must have been caused by the cache.', 'Concordo. E a queda no dia do lançamento deve ter sido causada pelo cache.'],
        ['Grace', 'Could we have avoided it?', 'Poderíamos ter evitado?'],
        ['Lia', 'Probably. Sam raised a concern two weeks ago. I should have listened.', 'Provavelmente. O Sam levantou essa preocupação duas semanas atrás. Eu deveria ter ouvido.'],
        ['Sam', 'You couldn\'t have known it would be that bad. Nobody could.', 'Você não tinha como saber que seria tão grave. Ninguém tinha.'],
        ['Grace', 'Fair enough. Next time, a concern raised is a concern checked. Deal?', 'Justo. Da próxima vez, preocupação levantada é preocupação verificada. Combinado?'],
        ['Lia', 'Deal. And, Grace... thank you for bringing me to London.', 'Combinado. E, Grace... obrigada por me trazer para Londres.']
      ],
      challenge: [
        mcq('"Deveríamos ter testado antes" =', ['We should test earlier.', 'We should have tested earlier.', 'We must tested earlier.'], 1, 'TA', 'Crítica sobre o passado: should have + particípio.'),
        fill('"The crash must have ___ caused by the cache." (be)', 'been', 'TA', 'Dedução sobre o passado: must have been + particípio.'),
        cor('You couldn\'t have know it would be that bad.', 'know', 'known', 'TA', 'Depois de "have" vem o particípio: couldn\'t have known.')
      ]
    }
  ]
};
