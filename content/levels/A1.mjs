import { mcq, fill, ord, cor, lis, wr, ch, line, scene, steps, tr } from '../lib.mjs';

export default {
  level: 'A1',
  title: 'Iniciante: sobrevivência e estrutura nuclear',
  modules: [
    // ───────────────────────── A1.1 ─────────────────────────
    // Formato v2 (lição em passos): cada lição tem um diálogo de Contexto Real
    // com tradução, e todos os exercícios saem desse diálogo.
    {
      code: 'A1.1',
      title: 'Identidade, funções e o verbo to be',
      recap: 'Lembre: em inglês o sujeito nunca some (<strong>I am</strong>, <strong>It is</strong>) e profissão no singular leva <strong>a/an</strong>: <em>I am <strong>a</strong> developer</em>, <em>She is <strong>an</strong> analyst</em>.',
      core: {
        title: 'Apresente-se sem tradução literal',
        context: 'Primeiro contato num evento internacional: você diz seu nome, de onde é, sua profissão, sua idade e como está.',
        scene: scene(
          'Num evento internacional, a brasileira Ana conhece o Tom. Os dois se apresentam: nome, origem, profissão, idade e como estão.',
          line('Tom', "Hi! I'm Tom. Nice to meet you.", 'Oi! Eu sou o Tom. Prazer em te conhecer.'),
          line('Ana', 'Nice to meet you, Tom. My name is Ana.', 'Prazer, Tom. Meu nome é Ana.'),
          line('Tom', 'Where are you from, Ana?', 'De onde você é, Ana?'),
          line('Ana', "I'm from Brazil. I'm based in São Paulo.", 'Sou do Brasil. Moro em São Paulo.'),
          line('Tom', 'What do you do?', 'O que você faz?'),
          line('Ana', 'I work as an architect. It is a great job.', 'Trabalho como arquiteta. É um ótimo trabalho.'),
          line('Tom', "Cool! I am a developer. I am 28 years old and I'm new here.", 'Legal! Sou desenvolvedor. Tenho 28 anos e sou novo aqui.'),
          line('Ana', 'Me too! Are you ready for the first talk?', 'Eu também! Você está pronto para a primeira palestra?'),
          line('Tom', "Yes, I'm ready. Let's go!", 'Sim, estou pronto. Vamos!')
        ),
        contrast: 'Em português temos <strong>ser</strong> e <strong>estar</strong> e podemos omitir o sujeito (<em>"Sou brasileiro"</em>, <em>"É um ótimo trabalho"</em>). Em inglês o sujeito <strong>nunca</strong> é omitido (<em>I am Brazilian</em>, <em>It is a great job</em>) e um só verbo, <strong>to be</strong>, cobre estado permanente e temporário (<em>I am a developer</em>, <em>I am ready</em>). Profissão no singular exige artigo: <em>I am <strong>a</strong> developer</em>, <em>I work as <strong>an</strong> architect</em>. Idade também usa <strong>be</strong>, não <em>have</em>: <em>I am 28 years old</em>.',
        chunks: [
          ch('Nice to meet you.', 'Prazer em conhecer você.', "Nice to meet you, I'm Ana.", '/naɪs tə mit ju/'),
          ch('Where are you from?', 'De onde você é?', "Where are you from? I'm from Brazil.", '/wɛr ɑr ju frʌm/'),
          ch("I'm based in...", 'Estou baseado em / Moro em...', "I'm based in São Paulo.", '/aɪm beɪst ɪn/'),
          ch('What do you do?', 'O que você faz? (profissão)', 'What do you do? I work as an architect.', '/wʌt du ju du/'),
          ch('I work as a/an...', 'Eu trabalho como...', 'I work as an engineer.', '/aɪ wɜrk æz ə/ /ən/'),
          ch("I'm new here.", 'Sou novo aqui.', "I'm new here. Nice to meet you all.", '/aɪm nu hɪr/'),
          ch('Are you ready?', 'Você está pronto?', "Are you ready? Let's start.", '/ɑr ju ˈrɛdi/')
        ],
        exercises: steps({
          recognize: [
            mcq('No diálogo, como Ana diz a profissão dela?', ['I work as architect.', 'I work as an architect.', 'Work as an architect.'], 1, 'PT', 'Profissão no singular leva artigo, e "architect" começa com som de vogal: "an architect". O sujeito "I" não pode sumir.'),
            mcq('Tom diz a idade dele. Qual frase está certa?', ['I have 28 years.', 'I am 28 years old.', 'I have 28 years old.'], 1, 'PT', 'Idade usa o verbo to be: "I am 28 years old". "Have" para idade é tradução literal de "tenho".')
          ],
          build: ord('Monte a resposta de Ana: "Sou do Brasil. Moro em São Paulo."', "I'm from Brazil. I'm based in São Paulo.", 'PT', '"Sou de" = I\'m from. "Moro em" (cidade-base) = I\'m based in. Cada frase tem o seu "I\'m".'),
          gap: [
            fill('Complete a fala de Ana: "Nice to meet you, Tom. My name ___ Ana."', 'is', 'SO', '"My name" é terceira pessoa do singular: "is".'),
            fill('Complete a fala de Tom: "Cool! I ___ a developer."', 'am', 'SO', 'Com "I" o verbo to be é "am" (contraído: I\'m).', ["'m"])
          ],
          fix: cor('I work as an architect. Is a great job.', 'Is', 'It is', 'PT', 'Em português dizemos "É um ótimo trabalho" sem sujeito. Em inglês o sujeito é obrigatório: "It is a great job".', ["It's"]),
          produce: wr('Desafio final: é a sua vez de responder ao Tom. Em inglês, diga seu nome, de onde você é e o que você faz.', [["i'm", 'i am', 'my name'], ['from'], ['a', 'an']], 8, "My name is Carlos. I'm from Brazil and I am a developer.", 'PT', 'Sujeito sempre presente (I\'m / My name is), "from" para origem e "a/an" antes da profissão.')
        })
      },
      practice: {
        tech: {
          title: 'Primeiro daily stand-up no time',
          context: 'É seu primeiro dia numa empresa de software com time internacional. No daily stand-up, você se apresenta: nome, função e onde trabalha.',
          scene: scene(
            'Primeiro daily stand-up de Rafa num time internacional de software. A líder, Priya, pede que ele se apresente.',
            line('Priya', 'Good morning, everyone. We have a new person on the team today.', 'Bom dia, pessoal. Temos uma pessoa nova no time hoje.'),
            line('Rafa', "Hi, I'm Rafa. I'm new here. I'm a backend developer.", 'Oi, eu sou o Rafa. Sou novo aqui. Sou desenvolvedor back-end.'),
            line('Priya', 'Welcome, Rafa! Are you on the platform team?', 'Bem-vindo, Rafa! Você está no time de plataforma?'),
            line('Rafa', "Yes, I'm on the platform team with Ana. I work remotely from Recife.", 'Sim, estou no time de plataforma com a Ana. Trabalho remotamente, de Recife.'),
            line('Ken', "Nice to meet you, Rafa. I'm Ken. I am an engineer on the QA team.", 'Prazer, Rafa. Eu sou o Ken. Sou engenheiro no time de QA.'),
            line('Rafa', "Nice to meet you, Ken. What's your role on the project?", 'Prazer, Ken. Qual é a sua função no projeto?'),
            line('Ken', 'I test the APIs. We are a small team, but we are fast.', 'Eu testo as APIs. Somos um time pequeno, mas somos rápidos.')
          ),
          chunks: [
            ch("I'm a backend developer.", 'Sou desenvolvedor back-end.', "Hi, I'm Rafa. I'm a backend developer.", '/aɪm ə ˈbækˌɛnd dɪˈvɛləpər/'),
            ch("I'm on the platform team.", 'Estou no time de plataforma.', "I'm on the platform team with Ana.", '/aɪm ɑn ðə ˈplætfɔrm tim/'),
            ch('I work remotely.', 'Trabalho remotamente.', 'I work remotely from Recife.', '/aɪ wɜrk rɪˈmoʊtli/'),
            ch("I'm new here.", 'Sou novo aqui.', "I'm new here. Nice to meet you all.", '/aɪm nu hɪr/'),
            ch("What's your role?", 'Qual é a sua função?', "What's your role on the team?", '/wʌts jɔr roʊl/')
          ],
          exercises: steps({
            recognize: mcq('Ken se apresenta: "I am ___ engineer on the QA team." Qual artigo ele usa?', ['a', 'an', 'the'], 1, 'PT', '"Engineer" começa com som de vogal: "an engineer".'),
            build: ord('Monte a fala de Rafa: "Sou novo aqui. Sou desenvolvedor back-end."', "I'm new here. I'm a backend developer.", 'PT', 'Cada frase tem sujeito e verbo (I\'m) e a profissão leva "a".'),
            gap: [
              fill('Complete a fala de Ken: "We ___ a small team, but we are fast."', 'are', 'SO', 'Com "we" o verbo to be é "are".', ["'re"]),
              lis('I work remotely from Recife', 'PT', '"Trabalho remotamente" = I work remotely. Repare que o "I" aparece.')
            ],
            fix: cor('Am new here and I work remotely from Recife.', 'Am', "I'm", 'PT', 'Em português o sujeito some ("Sou novo aqui"); em inglês não: "I\'m new here".', ['I am']),
            produce: wr('Desafio final: Priya pergunta a você: "What\'s your role on the team?" Responda em inglês com seu nome e sua função.', [["i'm", 'i am'], ['a', 'an'], ['developer', 'engineer', 'designer', 'analyst', 'tester', 'manager', 'lead', '-er', '-or', '-ist']], 6, "I'm Rafa. I'm a backend developer on the platform team.", 'PT', 'I\'m + a/an + função. Ex.: "I\'m an engineer on the QA team."')
          })
        },
        business: {
          title: 'Apresentação na reunião de kickoff',
          context: 'Reunião de abertura de projeto com um cliente estrangeiro. Cada pessoa diz nome, cargo e empresa.',
          scene: scene(
            'Reunião de kickoff com a cliente Laura, de Londres. Marcos, da Nova, apresenta o time brasileiro.',
            line('Laura', "Good morning. I'm Laura, the project sponsor. Who's the point of contact?", 'Bom dia. Eu sou a Laura, patrocinadora do projeto. Quem é o ponto de contato?'),
            line('Marcos', "Good morning, Laura. I'm Marcos. I'm the sales manager at Nova.", 'Bom dia, Laura. Eu sou o Marcos. Sou o gerente de vendas da Nova.'),
            line('Marcos', "I'm the point of contact for this account. Here is my card.", 'Sou o ponto de contato desta conta. Aqui está meu cartão.'),
            line('Laura', 'Thank you. And who is she?', 'Obrigada. E quem é ela?'),
            line('Marcos', 'She is Júlia. She is a consultant, and she works in finance.', 'Essa é a Júlia. Ela é consultora e trabalha na área financeira.'),
            line('Júlia', 'Nice to meet you, Laura. Mr. Silva is our CFO. He is in the Rio office.', 'Prazer, Laura. O Sr. Silva é nosso diretor financeiro. Ele está no escritório do Rio.'),
            line('Laura', 'Great. We are ready to start.', 'Ótimo. Estamos prontos para começar.')
          ),
          chunks: [
            ch("I'm the sales manager.", 'Sou o gerente de vendas.', "I'm the sales manager at Nova.", '/aɪm ðə seɪlz ˈmænɪdʒər/'),
            ch('I work in finance.', 'Trabalho na área financeira.', 'I work in finance, in the Rio office.', '/aɪ wɜrk ɪn ˈfaɪnæns/'),
            ch("I'm the point of contact.", 'Sou o ponto de contato.', "I'm the point of contact for this account.", '/aɪm ðə pɔɪnt əv ˈkɑntækt/'),
            ch('Here is my card.', 'Aqui está meu cartão.', 'Here is my card, with my email.', '/hɪr ɪz maɪ kɑrd/'),
            ch("Who's the point of contact?", 'Quem é o ponto de contato?', "Who's the point of contact for this project?", '/huz ðə pɔɪnt əv ˈkɑntækt/')
          ],
          exercises: steps({
            recognize: mcq('Como Marcos apresenta a Júlia?', ['She is consultant.', 'She is a consultant.', 'Is a consultant.'], 1, 'PT', 'Profissão no singular leva artigo ("a consultant") e o sujeito "She" não some.'),
            build: ord('Monte a fala de Marcos: "Sou o ponto de contato desta conta."', "I'm the point of contact for this account.", 'SO', 'Sujeito + be + cargo. Cargo único na empresa costuma vir com "the".'),
            gap: [
              fill('Complete a fala de Júlia: "Mr. Silva ___ our CFO."', 'is', 'SO', 'Terceira pessoa do singular (he): "is".'),
              lis('I am the sales manager at Nova', 'PT', 'Cargo único na empresa vem com "the": the sales manager.')
            ],
            fix: cor('She are a consultant, and she works in finance.', 'are', 'is', 'SO', 'Com "she" o verbo to be é "is". Em português "ela é" e "eles são" mudam pouco no ouvido; em inglês a concordância é obrigatória.'),
            produce: wr('Desafio final: Laura pergunta a você: "And what do you do?" Responda em inglês com seu cargo e sua área.', [["i'm", 'i am'], ['a', 'an', 'the'], ['work in', 'manager', 'analyst', 'consultant', 'director', 'assistant', '-er', '-or', '-ist']], 6, "I'm the project manager. I work in operations.", 'PT', 'I\'m + a/an/the + cargo; "I work in..." para a área.')
          })
        },
        travel: {
          title: 'Check-in e primeiro contato',
          context: 'Você chega ao balcão do hotel em Londres e precisa se identificar e dizer de onde vem.',
          scene: scene(
            'Paula chega ao balcão de um hotel em Londres depois de um voo longo e faz o check-in.',
            line('Receptionist', 'Good evening. Welcome to the Park Hotel. How can I help you?', 'Boa noite. Bem-vinda ao Park Hotel. Como posso ajudar?'),
            line('Paula', 'Hi! I have a reservation for two nights. My name is Paula Costa.', 'Oi! Tenho uma reserva para duas noites. Meu nome é Paula Costa.'),
            line('Receptionist', 'Thank you, Ms. Costa. Where are you from?', 'Obrigado, Sra. Costa. De onde a senhora é?'),
            line('Paula', "I'm from Brazil, from Curitiba. Here is my passport.", 'Sou do Brasil, de Curitiba. Aqui está meu passaporte.'),
            line('Receptionist', 'Are you here for work?', 'Está aqui a trabalho?'),
            line('Paula', "No, I'm here on vacation. We are here for a week.", 'Não, estou aqui de férias. Vamos ficar uma semana.'),
            line('Receptionist', "Perfect. It's a long trip from Brazil. Are you tired?", 'Perfeito. É uma viagem longa do Brasil. Está cansada?'),
            line('Paula', "I'm tired, but happy!", 'Estou cansada, mas feliz!')
          ),
          chunks: [
            ch('I have a reservation.', 'Tenho uma reserva.', 'Hi, I have a reservation for two nights.', '/aɪ hæv ə ˌrɛzərˈveɪʃən/'),
            ch('My name is...', 'Meu nome é...', 'My name is Paula Costa.', '/maɪ neɪm ɪz/'),
            ch("I'm from Brazil.", 'Sou do Brasil.', "I'm from Brazil, from Curitiba.", '/aɪm frʌm brəˈzɪl/'),
            ch("I'm here on vacation.", 'Estou aqui de férias.', "I'm here on vacation for a week.", '/aɪm hɪr ɑn veɪˈkeɪʃən/'),
            ch('Here is my passport.', 'Aqui está meu passaporte.', 'Here is my passport and my voucher.', '/hɪr ɪz maɪ ˈpæspɔrt/')
          ],
          exercises: steps({
            recognize: mcq('No fim do check-in, como Paula diz "Estou cansada, mas feliz"?', ['Am tired, but happy.', "I'm tired, but happy.", 'I have tired, but happy.'], 1, 'PT', 'Estado temporário também usa to be, e o sujeito "I" é obrigatório.'),
            build: ord('Monte a fala de Paula: "Sou do Brasil, de Curitiba. Aqui está meu passaporte."', "I'm from Brazil, from Curitiba. Here is my passport.", 'PT', '"Sou de" = I\'m from. "Aqui está" = Here is.'),
            gap: [
              fill('Complete a fala de Paula: "No, I\'m here on vacation. We ___ here for a week."', 'are', 'SO', 'Com "we": "are".', ["'re"]),
              lis('I have a reservation for two nights', 'PT', '"Tenho uma reserva" = I have a reservation. Aqui "have" está certo: é posse, não idade nem estado.')
            ],
            fix: cor("I'm here on vacation and is a long trip.", 'is', "it's", 'PT', 'Falta o sujeito: "it is" (it\'s) a long trip. Em português dizemos "é uma viagem longa" sem sujeito.', ['it is']),
            produce: wr('Desafio final: o recepcionista pergunta a você: "Where are you from, and are you here for work?" Responda em inglês.', [["i'm", 'i am'], ['from'], ['vacation', 'work', 'holiday', 'business', 'conference']], 8, "I'm from Brazil. I'm here on vacation for a week.", 'PT', 'I\'m from + lugar; I\'m here on vacation / for work.')
          })
        },
        academic: {
          title: 'Apresentação em seminário internacional',
          context: 'Primeiro encontro de um grupo de pesquisa internacional. Você diz seu nome, universidade e área.',
          scene: scene(
            'Primeira reunião on-line de um grupo de pesquisa internacional. A coordenadora, Dr. Evans, pede que cada um se apresente.',
            line('Dr. Evans', "Welcome, everyone. Please say your name, your university and your field.", 'Bem-vindos, pessoal. Por favor, digam seu nome, sua universidade e sua área.'),
            line('Lívia', "Hi, I'm Lívia. I'm a PhD student at USP.", 'Oi, eu sou a Lívia. Sou aluna de doutorado na USP.'),
            line('Lívia', 'My field is applied linguistics. My advisor is Professor Lima.', 'Minha área é linguística aplicada. Meu orientador é o professor Lima.'),
            line('Dr. Evans', 'Thank you, Lívia. What is your research about?', 'Obrigada, Lívia. Sobre o que é sua pesquisa?'),
            line('Lívia', 'It is about English in Brazilian schools. It is a new project.', 'É sobre o inglês nas escolas brasileiras. É um projeto novo.'),
            line('Omar', "Nice to meet you, Lívia. I'm Omar. I am a researcher at Leeds.", 'Prazer, Lívia. Eu sou o Omar. Sou pesquisador em Leeds.'),
            line('Omar', 'My research is about water quality.', 'Minha pesquisa é sobre qualidade da água.')
          ),
          chunks: [
            ch("I'm a PhD student.", 'Sou aluno de doutorado.', "I'm a PhD student at USP.", '/aɪm ə ˌpiˌeɪtʃˈdi ˈstudənt/'),
            ch('My field is...', 'Minha área é...', 'My field is applied linguistics.', '/maɪ fild ɪz/'),
            ch("I'm a researcher at...", 'Sou pesquisador na...', "I'm a researcher at Leeds.", '/aɪm ə ˈrisɜrtʃər æt/'),
            ch('My advisor is...', 'Meu orientador é...', 'My advisor is Professor Lima.', '/maɪ ədˈvaɪzər ɪz/'),
            ch('What is your research about?', 'Sobre o que é sua pesquisa?', 'What is your research about? It is about climate.', '/wʌt ɪz jɔr ˈrisɜrtʃ əˈbaʊt/')
          ],
          exercises: steps({
            recognize: mcq('Como Omar diz "Sou pesquisador em Leeds"?', ['I am researcher at Leeds.', 'I am a researcher at Leeds.', 'Am a researcher at Leeds.'], 1, 'PT', 'Profissão leva artigo "a/an" e o sujeito não some.'),
            build: ord('Monte a fala de Lívia: "Minha área é linguística aplicada."', 'My field is applied linguistics.', 'SO', '"Minha área" = my field; "applied" vem antes de "linguistics" (adjetivo antes do substantivo).'),
            gap: [
              fill('Complete a fala de Omar: "My research ___ about water quality."', 'is', 'SO', '"My research" = it: "is".'),
              lis("I'm a PhD student at USP", 'PT', 'Ouça o artigo "a" antes de "PhD student".')
            ],
            fix: cor('It is about English in Brazilian schools. Is a new project.', 'Is', 'It is', 'PT', 'Sujeito obrigatório: "It is a new project". Em português, "É um projeto novo" não tem sujeito.', ["It's"]),
            produce: wr('Desafio final: Dr. Evans pergunta a você: "What is your research about?" Responda em inglês com sua área e o tema.', [['my field', 'my research', "i'm", 'i am'], ['is', "it's", 'about']], 8, 'My field is education. My research is about online learning.', 'PT', 'My field is... / My research is about... Sempre com sujeito.')
          })
        },
        pop: {
          title: 'Fazendo amigos online',
          context: 'Você entra num servidor de Discord de fãs de uma série e se apresenta para o grupo.',
          scene: scene(
            'Bia entra num servidor de Discord de fãs da série Dark e se apresenta no canal de boas-vindas.',
            line('Max', 'Hey, welcome to the server! Who are you?', 'Ei, bem-vinda ao servidor! Quem é você?'),
            line('Bia', "Hi! I'm Bia. I'm a student and I'm 19.", 'Oi! Eu sou a Bia. Sou estudante e tenho 19 anos.'),
            line('Bia', "I'm a huge fan of this show. My favorite show is Dark!", 'Sou muito fã desta série. Minha série favorita é Dark!'),
            line('Max', "Cool! I'm Max, from Berlin. I'm into games too.", 'Legal! Eu sou o Max, de Berlim. Também curto games.'),
            line('Bia', "I'm from Brazil. What about you, Kim?", 'Sou do Brasil. E você, Kim?'),
            line('Kim', "Sorry, I'm late! I'm from Seoul.", 'Desculpa, estou atrasada! Sou de Seul.'),
            line('Max', 'No worries!', 'Sem problemas!')
          ),
          chunks: [
            ch("I'm a huge fan.", 'Sou muito fã.', "I'm a huge fan of this show.", '/aɪm ə hjudʒ fæn/'),
            ch("I'm into games.", 'Curto games.', "I'm into games and anime.", '/aɪm ˈɪntu ɡeɪmz/'),
            ch('What about you?', 'E você?', "I'm from Brazil. What about you?", '/wʌt əˈbaʊt ju/'),
            ch("I'm a student.", 'Sou estudante.', "I'm a student and I'm 19.", '/aɪm ə ˈstudənt/'),
            ch('No worries!', 'Sem problemas!', "Sorry, I'm late! No worries!", '/noʊ ˈwɜriz/')
          ],
          exercises: steps({
            recognize: mcq('Como Bia diz "Tenho 19 anos"?', ['I have 19 years.', "I'm 19.", 'I have 19.'], 1, 'PT', 'Idade usa "be": I\'m 19 (years old).'),
            build: ord('Monte a fala de Max: "Sou o Max, de Berlim. Também curto games."', "I'm Max, from Berlin. I'm into games too.", 'PT', '"Curtir" algo = be into something. O "too" (também) vai no fim.'),
            gap: [
              fill('Complete a fala de Bia: "My favorite show ___ Dark!"', 'is', 'SO', 'Singular: "is".'),
              lis("I'm a huge fan of this show", 'PT', '"Sou muito fã" = I\'m a huge fan.')
            ],
            fix: cor("I'm a student and I have 19 years.", 'have', 'am', 'PT', 'Idade com "be": I am 19 (years old). "Have 19 years" é tradução literal de "tenho 19 anos".', ["'m"]),
            produce: wr('Desafio final: Max pergunta a você: "Who are you?" Apresente-se em inglês: nome, idade e uma coisa que você curte.', [["i'm", 'i am', 'my name'], ['into', 'fan', 'like', 'love']], 8, "I'm Carlos. I'm 30 and I'm into music.", 'PT', 'Idade com "be" (I\'m 30) e "I\'m into..." para dizer do que você gosta.')
          })
        }
      }
    },
    // ───────────────────────── A1.2 ─────────────────────────
    {
      code: 'A1.2',
      title: 'Rotinas, processos e o Present Simple',
      recap: 'Present Simple = hábitos e fatos. Com <strong>he/she/it</strong> o verbo ganha <strong>-s</strong> na afirmativa (<em>She works</em>), mas perde o -s com <strong>does/doesn\'t</strong> (<em>Does she work? She doesn\'t work</em>).',
      core: {
        title: 'Descreva sua rotina',
        context: 'Você conta a um colega estrangeiro como é seu dia a dia de trabalho, estudo ou lazer.',
        scene: scene(
          'Na copa do escritório, a canadense Mia pergunta ao Léo como é a rotina dele.',
          line('Mia', 'So, Léo, what does a normal day look like for you?', 'Então, Léo, como é um dia normal pra você?'),
          line('Léo', 'I check my emails first thing in the morning.', 'Eu checo meus e-mails logo cedo.'),
          line('Léo', 'Then I attend two meetings a day, on weekdays.', 'Depois participo de duas reuniões por dia, nos dias de semana.'),
          line('Mia', 'Does your manager attend the meetings too?', 'Sua gerente também participa das reuniões?'),
          line('Léo', "No, she doesn't. She reviews the reports every Friday.", 'Não. Ela revisa os relatórios toda sexta.'),
          line('Mia', 'And when do you take a break?', 'E quando você faz uma pausa?'),
          line('Léo', 'I usually take a break at 3, and I wrap up the day at 6.', 'Normalmente faço uma pausa às 3 e encerro o dia às 6.'),
          line('Léo', "My colleague Rui works on Saturdays, but I don't.", 'Meu colega Rui trabalha aos sábados, mas eu não.')
        ),
        contrast: 'O <strong>Present Simple</strong> não descreve o que acontece agora (isso é o Present Continuous): ele serve para <strong>fatos, hábitos e rotinas</strong>. Armadilha da 3ª pessoa (he, she, it): o verbo ganha <strong>-s/-es</strong> na afirmativa (<em>She reviews</em>), mas <strong>perde</strong> o -s na negativa e na pergunta, porque o auxiliar <strong>does/doesn\'t</strong> já carrega a marca (<em>Does she review?</em>). E atenção ao falso cognato: <strong>attend</strong> = participar/frequentar; <em>assist</em> = ajudar.',
        chunks: [
          ch('Every day / On weekdays', 'Todos os dias / Nos dias de semana', 'I study English every day.', '/ˈɛvri deɪ/ /ɑn ˈwikˌdeɪz/'),
          ch('First thing in the morning', 'Logo cedo, pela manhã', 'I check my messages first thing in the morning.', '/fɜrst θɪŋ ɪn ðə ˈmɔrnɪŋ/'),
          ch('Check emails', 'Checar e-mails', 'She checks her emails at 9.', '/tʃɛk ˈimeɪlz/'),
          ch('Attend meetings', 'Participar de reuniões', 'He attends two meetings a day.', '/əˈtɛnd ˈmitɪŋz/'),
          ch('Review documents', 'Revisar documentos', 'We review the documents on Fridays.', '/rɪˈvju ˈdɑkjəmənts/'),
          ch('Take a break', 'Fazer uma pausa', "Let's take a break at 3.", '/teɪk ə breɪk/'),
          ch('Wrap up the day', 'Encerrar o dia', 'I wrap up the day at 6 PM.', '/ræp ʌp ðə deɪ/')
        ],
        exercises: steps({
          recognize: [
            mcq('Léo diz: "I check my emails first thing in the morning." Quando ele checa os e-mails?', ['Logo cedo, pela manhã', 'Na primeira reunião do dia', 'Só às sextas-feiras'], 0, 'CO', '"First thing in the morning" = logo cedo, antes de tudo.'),
            mcq('Como Mia pergunta se a gerente também participa das reuniões?', ['Does your manager attends the meetings too?', 'Does your manager attend the meetings too?', 'Your manager attend the meetings too?'], 1, 'SO', 'Pergunta na 3ª pessoa: Does + sujeito + verbo SEM -s (attend).')
          ],
          build: ord('Monte a fala de Léo: "Normalmente faço uma pausa às 3."', 'I usually take a break at 3.', 'SO', 'Advérbio de frequência (usually) vem antes do verbo principal. "Fazer uma pausa" = take a break.'),
          gap: [
            fill('Complete a fala de Léo: "She ___ the reports every Friday." (verbo review)', 'reviews', 'TA', '3ª pessoa do singular na afirmativa: verbo + s.'),
            fill('Complete a resposta de Léo: "No, she ___." (resposta curta negativa)', "doesn't", 'SO', 'Resposta curta na 3ª pessoa: No, she doesn\'t.', ['does not'])
          ],
          fix: cor('Then I assist two meetings a day, on weekdays.', 'assist', 'attend', 'FF', '"Participar de reunião" = attend a meeting. "Assist" parece "assistir", mas significa ajudar.'),
          produce: wr('Desafio final: Mia pergunta a você: "What does a normal day look like for you?" Responda em inglês com 2 hábitos e horários.', [['i'], ['every', 'usually', 'at', 'on', 'always', 'first thing']], 8, 'I check my emails at 8. I usually take a break at 3.', 'TA', 'Hábitos = Present Simple (I check, I take) com horário (at 8) ou frequência (usually).')
        })
      },
      practice: {
        tech: {
          title: 'Como funciona o seu pipeline',
          context: 'Um novo colega pergunta como é a rotina do time: deploys, revisões de código e plantões.',
          scene: scene(
            'Sam acabou de entrar no time e pergunta ao Bruno como funciona a rotina de deploy.',
            line('Sam', 'How does the team deploy? Every day?', 'Como o time faz deploy? Todo dia?'),
            line('Bruno', 'No. We deploy on Thursdays, never on Fridays.', 'Não. Fazemos deploy às quintas, nunca às sextas.'),
            line('Sam', 'Does the pipeline run tests?', 'O pipeline roda testes?'),
            line('Bruno', 'Yes. The pipeline runs tests on every commit. It usually takes ten minutes.', 'Sim. O pipeline roda testes em cada commit. Normalmente leva dez minutos.'),
            line('Sam', 'And what do you do after lunch?', 'E o que você faz depois do almoço?'),
            line('Bruno', "I review pull requests. I'm on call this week, so I keep my phone on.", 'Reviso pull requests. Estou de plantão esta semana, então deixo o celular ligado.'),
            line('Sam', 'Does the build fail a lot?', 'O build falha muito?'),
            line('Bruno', "No, it doesn't fail very often.", 'Não, não falha com muita frequência.')
          ),
          chunks: [
            ch('We deploy on Thursdays.', 'Fazemos deploy às quintas.', 'We deploy on Thursdays, never on Fridays.', '/wi dɪˈplɔɪ ɑn ˈθɜrzˌdeɪz/'),
            ch('The pipeline runs tests.', 'O pipeline roda testes.', 'The pipeline runs tests on every commit.', '/ðə ˈpaɪpˌlaɪn rʌnz tɛsts/'),
            ch('I review pull requests.', 'Reviso pull requests.', 'I review pull requests after lunch.', '/aɪ rɪˈvju pʊl rɪˈkwɛsts/'),
            ch("I'm on call this week.", 'Estou de plantão esta semana.', "I'm on call this week, so I keep my phone on.", '/aɪm ɑn kɔl ðɪs wik/'),
            ch('It usually takes ten minutes.', 'Normalmente leva dez minutos.', 'The build usually takes ten minutes.', '/ɪt ˈjuʒuəli teɪks tɛn ˈmɪnəts/')
          ],
          exercises: steps({
            recognize: mcq('Sam pergunta: "___ the pipeline run tests?" Qual auxiliar ele usa?', ['Do', 'Does', 'Is'], 1, 'SO', '"The pipeline" = it: Does + verbo base (run).'),
            build: ord('Monte a fala de Bruno: "Fazemos deploy às quintas, nunca às sextas."', 'We deploy on Thursdays, never on Fridays.', 'TA', 'Rotina do time = Present Simple. Dias da semana com "on".'),
            gap: [
              fill('Complete a fala de Bruno: "The pipeline ___ tests on every commit." (verbo run)', 'runs', 'TA', 'Sujeito singular (the pipeline): runs.'),
              lis('It usually takes ten minutes', 'TA', '"Leva dez minutos" = it takes ten minutes. O sujeito "it" é obrigatório.')
            ],
            fix: cor("No, it don't fail very often.", "don't", "doesn't", 'SO', '"It" pede doesn\'t. Em português "não falha" não tem auxiliar, por isso o do/does sai errado.', ['does not']),
            produce: wr('Desafio final: Sam pergunta a você: "What do you do after lunch?" Responda em inglês com uma rotina do seu trabalho.', [['i', 'we'], ['review', 'check', 'test', 'deploy', 'write', 'fix', 'work', 'attend', 'have', 'usually', 'every']], 6, 'I review pull requests after lunch. We deploy on Thursdays.', 'TA', 'Rotina = Present Simple: I review, we deploy, the pipeline runs.')
          })
        },
        business: {
          title: 'A semana típica do gestor',
          context: 'Em um almoço de networking, você descreve como é a semana da sua equipe.',
          scene: scene(
            'Num almoço de networking, Peter pergunta à Clara como é a semana da equipe dela.',
            line('Peter', 'So, Clara, what does your team do every week?', 'Então, Clara, o que sua equipe faz toda semana?'),
            line('Clara', 'We have a weekly meeting on Mondays. Our team meets every morning for 15 minutes too.', 'Temos uma reunião semanal às segundas. Nossa equipe também se reúne toda manhã por 15 minutos.'),
            line('Peter', 'Who handles the clients?', 'Quem cuida dos clientes?'),
            line('Clara', 'Luana does. She handles the key clients, and I follow up by email after each call.', 'A Luana. Ela cuida dos clientes principais, e eu faço o acompanhamento por e-mail depois de cada ligação.'),
            line('Peter', 'When does the sales report go out?', 'Quando sai o relatório de vendas?'),
            line('Clara', 'The report goes out on Fridays. The director approves all budgets.', 'O relatório sai às sextas. O diretor aprova todos os orçamentos.'),
            line('Peter', 'Does your CFO travel a lot?', 'Seu diretor financeiro viaja muito?'),
            line('Clara', 'Yes, he travels to New York every month.', 'Sim, ele viaja para Nova York todo mês.')
          ),
          chunks: [
            ch('We have a weekly meeting.', 'Temos uma reunião semanal.', 'We have a weekly meeting on Mondays.', '/wi hæv ə ˈwikli ˈmitɪŋ/'),
            ch('She handles the clients.', 'Ela cuida dos clientes.', 'She handles the key clients.', '/ʃi ˈhændəlz ðə ˈklaɪənts/'),
            ch('I follow up by email.', 'Faço o acompanhamento por e-mail.', 'I follow up by email after each call.', '/aɪ ˈfɑloʊ ʌp baɪ ˈimeɪl/'),
            ch('The report goes out on Fridays.', 'O relatório sai às sextas.', 'The sales report goes out on Fridays.', '/ðə rɪˈpɔrt ɡoʊz aʊt ɑn ˈfraɪˌdeɪz/'),
            ch('Our team meets every morning.', 'Nossa equipe se reúne toda manhã.', 'Our team meets every morning for 15 minutes.', '/ˈaʊər tim mits ˈɛvri ˈmɔrnɪŋ/')
          ],
          exercises: steps({
            recognize: mcq('Como Peter pergunta quando sai o relatório?', ['When does the sales report goes out?', 'When does the sales report go out?', 'When the sales report goes out?'], 1, 'SO', 'Com "does" o verbo fica na forma base: go out.'),
            build: ord('Monte a fala de Clara: "Faço o acompanhamento por e-mail depois de cada ligação."', 'I follow up by email after each call.', 'CO', '"Fazer o acompanhamento" = follow up.'),
            gap: [
              fill('Complete a fala de Clara: "The director ___ all budgets." (verbo approve)', 'approves', 'TA', 'Sujeito singular (the director): approves.'),
              lis('She handles the key clients', 'TA', 'Rotina na 3ª pessoa: handles.')
            ],
            fix: cor('We make a weekly meeting on Mondays.', 'make', 'have', 'CO', '"Fazer reunião" em inglês é have a meeting. "Make a meeting" é tradução literal do "fazer".'),
            produce: wr('Desafio final: Peter pergunta a você: "What does your team do every week?" Responda em inglês com 2 rotinas.', [['we', 'our team', 'i'], ['every', 'weekly', 'on', 'usually']], 8, 'We have a weekly meeting on Mondays. I follow up by email every day.', 'TA', 'Rotina = Present Simple. "Fazer reunião" = have a meeting.')
          })
        },
        travel: {
          title: 'Horários do hotel e da cidade',
          context: 'Você pergunta e explica horários: café da manhã, museus, transporte.',
          scene: scene(
            'Na recepção do hotel em Londres, Paula pergunta os horários do café, da piscina, do ônibus e do museu.',
            line('Paula', 'Excuse me, what time does breakfast start?', 'Com licença, que horas começa o café da manhã?'),
            line('Receptionist', 'Breakfast starts at 7 and ends at 10.', 'O café começa às 7 e termina às 10.'),
            line('Paula', 'And what time is check-out?', 'E que horas é o check-out?'),
            line('Receptionist', 'Check-out is at noon. The pool closes at 10 PM.', 'O check-out é ao meio-dia. A piscina fecha às 10 da noite.'),
            line('Paula', 'Does the airport bus leave from here?', 'O ônibus do aeroporto sai daqui?'),
            line('Receptionist', 'Yes, the bus leaves every hour, from the front door.', 'Sim, o ônibus sai de hora em hora, da porta da frente.'),
            line('Paula', 'Great. Is the museum open on Mondays?', 'Ótimo. O museu abre às segundas?'),
            line('Receptionist', 'No, it closes on Mondays. It opens at 9 on weekdays.', 'Não, fecha às segundas. Abre às 9 nos dias de semana.')
          ),
          chunks: [
            ch('Breakfast starts at 7.', 'O café começa às 7.', 'Breakfast starts at 7 and ends at 10.', '/ˈbrɛkfəst stɑrts æt ˈsɛvən/'),
            ch('The museum opens at 9.', 'O museu abre às 9.', 'The museum opens at 9 on weekdays.', '/ðə mjuˈziəm ˈoʊpənz æt naɪn/'),
            ch('The bus leaves every hour.', 'O ônibus sai de hora em hora.', 'The airport bus leaves every hour.', '/ðə bʌs livz ˈɛvri ˈaʊər/'),
            ch('Check-out is at noon.', 'O check-out é ao meio-dia.', 'Check-out is at noon, check-in at 2.', '/ˈtʃɛkˌaʊt ɪz æt nun/'),
            ch('It closes on Mondays.', 'Fecha às segundas.', 'The restaurant closes on Mondays.', '/ɪt ˈkloʊzɪz ɑn ˈmʌnˌdeɪz/')
          ],
          exercises: steps({
            recognize: mcq('Como Paula pergunta "Que horas começa o café da manhã?"', ['What time breakfast starts?', 'What time does breakfast start?', 'What time does breakfast starts?'], 1, 'SO', 'Pergunta na 3ª pessoa: does + verbo base (start).'),
            build: ord('Monte a fala do recepcionista: "O ônibus sai de hora em hora, da porta da frente."', 'The bus leaves every hour, from the front door.', 'TA', 'Horário fixo = Present Simple: the bus leaves.'),
            gap: [
              fill('Complete a fala do recepcionista: "The pool ___ at 10 PM." (verbo close)', 'closes', 'TA', 'Sujeito singular (the pool): closes.'),
              lis('Breakfast starts at 7 and ends at 10', 'TA', 'Horário fixo = Present Simple com -s.')
            ],
            fix: cor('No, it closes in Mondays.', 'in', 'on', 'CO', 'Dias da semana usam "on": on Mondays. O "na segunda" do português leva ao "in".'),
            produce: wr('Desafio final: um hóspede pergunta a você: "What time does breakfast start?" Responda em inglês com o horário de início e de fim.', [['starts', 'start', 'begins'], ['at'], ['ends', 'finishes', 'until']], 6, 'Breakfast starts at 7 and ends at 10.', 'TA', 'Horários fixos: starts at / ends at.')
          })
        },
        academic: {
          title: 'A rotina do laboratório',
          context: 'Você explica a um pesquisador visitante como o grupo trabalha durante a semana.',
          scene: scene(
            'Ines, pesquisadora visitante de Lisboa, pergunta ao Lucas como funciona a semana do laboratório.',
            line('Ines', 'How does the group work during the week?', 'Como o grupo trabalha durante a semana?'),
            line('Lucas', 'We meet every Tuesday. Our research group meets in room 4.', 'Nos reunimos toda terça. Nosso grupo de pesquisa se reúne na sala 4.'),
            line('Ines', 'And what do you do every day?', 'E o que você faz todo dia?'),
            line('Lucas', 'I collect data in the morning and write in the afternoon.', 'Coleto dados de manhã e escrevo à tarde.'),
            line('Ines', 'Who reviews your drafts?', 'Quem revisa seus rascunhos?'),
            line('Lucas', "My advisor reviews the drafts on Fridays. Dr. Costa supervises three master's students.", 'Meu orientador revisa os rascunhos às sextas. O Dr. Costa orienta três alunos de mestrado.'),
            line('Ines', 'Do you attend lectures too?', 'Você também assiste a aulas?'),
            line('Lucas', 'Yes, I attend lectures twice a week. The lab closes at 8 PM.', 'Sim, assisto a aulas duas vezes por semana. O laboratório fecha às 8 da noite.')
          ),
          chunks: [
            ch('We meet every Tuesday.', 'Nos reunimos toda terça.', 'Our research group meets every Tuesday.', '/wi mit ˈɛvri ˈtuzˌdeɪ/'),
            ch('I collect data in the morning.', 'Coleto dados de manhã.', 'I collect data in the morning and write in the afternoon.', '/aɪ kəˈlɛkt ˈdeɪtə ɪn ðə ˈmɔrnɪŋ/'),
            ch('She reviews the drafts.', 'Ela revisa os rascunhos.', 'My advisor reviews the drafts on Fridays.', '/ʃi rɪˈvjuz ðə dræfts/'),
            ch('I attend lectures.', 'Assisto/frequento aulas.', 'I attend lectures twice a week.', '/aɪ əˈtɛnd ˈlɛktʃərz/'),
            ch('The lab closes at 8.', 'O laboratório fecha às 8.', 'The lab closes at 8 PM.', '/ðə læb ˈkloʊzɪz æt eɪt/')
          ],
          exercises: steps({
            recognize: mcq('Lucas diz que assiste a aulas duas vezes por semana. Qual frase ele usa?', ['I assist lectures twice a week.', 'I attend lectures twice a week.', 'I watch lectures in twice a week.'], 1, 'FF', '"Assistir a aulas" = attend lectures. "Assist" = ajudar.'),
            build: ord('Monte a fala de Lucas: "Coleto dados de manhã e escrevo à tarde."', 'I collect data in the morning and write in the afternoon.', 'TA', 'Hábito = Present Simple. Partes do dia com "in the".'),
            gap: [
              fill('Complete a fala de Lucas: "Dr. Costa ___ three master\'s students." (verbo supervise)', 'supervises', 'TA', 'Sujeito singular: supervises.'),
              lis('My advisor reviews the drafts on Fridays', 'TA', 'Rotina na 3ª pessoa: reviews.')
            ],
            fix: cor("My advisor don't review drafts on Mondays.", "don't", "doesn't", 'SO', '"My advisor" = he/she: doesn\'t. Em português a negativa não tem auxiliar, então ele sai errado ou some.', ['does not']),
            produce: wr('Desafio final: Ines pergunta a você: "And what do you do every day?" Responda em inglês com sua rotina de estudo ou trabalho.', [['i'], ['every', 'in the morning', 'in the afternoon', 'at', 'usually', 'on']], 8, 'I collect data in the morning and I write in the afternoon.', 'TA', 'Rotina = Present Simple + quando (in the morning, on Fridays, every day).')
          })
        },
        pop: {
          title: 'Seu fim de semana típico',
          context: 'Numa conversa casual, você conta o que costuma fazer no tempo livre.',
          scene: scene(
            'No Discord, Max pergunta à Bia o que ela costuma fazer nos fins de semana.',
            line('Max', 'What do you usually do on weekends?', 'O que você costuma fazer nos fins de semana?'),
            line('Bia', 'I hang out with friends on Saturdays. On Sundays I binge-watch series.', 'Saio com amigos aos sábados. Aos domingos eu maratono séries.'),
            line('Max', 'Nice! My sister streams games every night.', 'Legal! Minha irmã faz live de games toda noite.'),
            line('Bia', 'How often do you play?', 'Com que frequência você joga?'),
            line('Max', 'I play on Fridays, but I never play online at night.', 'Jogo às sextas, mas nunca jogo online à noite.'),
            line('Bia', 'My brother watches anime every night!', 'Meu irmão assiste anime toda noite!'),
            line('Max', 'Do your friends play Minecraft?', 'Seus amigos jogam Minecraft?'),
            line('Bia', 'Yes, they do. They play every weekend.', 'Sim. Eles jogam todo fim de semana.')
          ),
          chunks: [
            ch('I binge-watch series.', 'Maratono séries.', 'I binge-watch series on Sundays.', '/aɪ ˈbɪndʒ wɑtʃ ˈsɪriz/'),
            ch('I hang out with friends.', 'Saio/passo tempo com amigos.', 'I hang out with friends on Saturdays.', '/aɪ hæŋ aʊt wɪð frɛndz/'),
            ch('She streams every night.', 'Ela faz live toda noite.', 'My sister streams games every night.', '/ʃi strimz ˈɛvri naɪt/'),
            ch('I never play online at night.', 'Nunca jogo online à noite.', 'I play on Fridays, but I never play online at night.', '/aɪ ˈnɛvər pleɪ ˈɑnˌlaɪn æt naɪt/'),
            ch('How often do you play?', 'Com que frequência você joga?', 'How often do you play online?', '/haʊ ˈɔfən du ju pleɪ/')
          ],
          exercises: steps({
            recognize: mcq('Max pergunta: "___ your friends play Minecraft?" Qual auxiliar ele usa?', ['Does', 'Do', 'Are'], 1, 'SO', '"Your friends" = they: Do.'),
            build: ord('Monte a fala de Max: "Eu nunca jogo online à noite."', 'I never play online at night.', 'SO', 'Advérbio de frequência (never) antes do verbo principal.'),
            gap: [
              fill('Complete a fala de Bia: "My brother ___ anime every night!" (verbo watch)', 'watches', 'TA', 'Verbos em -ch ganham -es: watches.'),
              lis('I hang out with friends on Saturdays', 'TA', '"Hang out" = sair, passar tempo junto.')
            ],
            fix: cor('On Sundays I make marathon of series.', 'make marathon of', 'binge-watch', 'CO', '"Maratonar séries" = binge-watch series. "Make marathon of" é tradução palavra por palavra.'),
            produce: wr('Desafio final: Max pergunta a você: "What do you usually do on weekends?" Responda em inglês com 2 hábitos.', [['i'], ['usually', 'always', 'never', 'often', 'on', 'every', 'sometimes']], 8, 'I hang out with friends on Saturdays and I usually watch series on Sundays.', 'TA', 'Hábitos = Present Simple + frequência (usually, never) ou dia (on Saturdays).')
          })
        }
      }
    },
    // ───────────────────────── A1.3 ─────────────────────────
    {
      code: 'A1.3',
      title: 'Perguntas estratégicas: Wh- e auxiliares',
      recap: 'Fórmula das perguntas: <strong>[Wh-] + [auxiliar] + [sujeito] + [verbo]</strong>. <em>Where <strong>do</strong> you work?</em> / <em>How much <strong>does</strong> it cost?</em>',
      core: {
        title: 'Pergunte do jeito certo',
        context: 'Você precisa pedir informações: horários, preços, procedimentos e quem é o responsável.',
        scene: scene(
          'Primeira semana de Marta numa empresa internacional. Ela tira dúvidas com o colega John.',
          line('Marta', 'Hi John. When is the deadline for the report?', 'Oi, John. Quando é o prazo do relatório?'),
          line('John', 'It is on Friday. Do you need help with the setup?', 'É na sexta. Você precisa de ajuda com a configuração?'),
          line('Marta', 'Yes, please. Where can I find the manual?', 'Sim, por favor. Onde posso encontrar o manual?'),
          line('John', 'It is on the shared drive.', 'Está na pasta compartilhada.'),
          line('Marta', 'Thanks. Who is in charge of the budget?', 'Obrigada. Quem é responsável pelo orçamento?'),
          line('John', 'Rosa is. She knows everything about it.', 'A Rosa. Ela sabe tudo sobre isso.'),
          line('Marta', 'Sorry, what does this word mean? "Invoice"?', 'Desculpa, o que significa esta palavra? "Invoice"?'),
          line('John', 'It means a bill for a client.', 'Significa uma fatura para um cliente.'),
          line('Marta', 'And how much does the new software cost?', 'E quanto custa o software novo?'),
          line('John', 'About fifty dollars a month.', 'Uns cinquenta dólares por mês.'),
          line('Marta', 'Sorry, could you repeat that, please?', 'Desculpa, pode repetir, por favor?')
        ),
        contrast: 'Em português basta mudar a entonação (<em>"Você entende?"</em>). Em inglês a pergunta exige <strong>inversão</strong> ou um <strong>auxiliar</strong> (do, does, can, are) antes do sujeito. Fórmula: <strong>[Wh- word] + [auxiliar] + [sujeito] + [verbo principal]</strong>: <em>Where <strong>do</strong> you work?</em> Exceção: quando o Wh- é o próprio sujeito, não há auxiliar (<em>Who works here?</em>).',
        chunks: [
          ch('What does this mean?', 'O que isso significa?', 'Sorry, what does this word mean?', '/wʌt dʌz ðɪs min/'),
          ch('When is the deadline?', 'Quando é o prazo final?', 'When is the deadline for the report?', '/wɛn ɪz ðə ˈdɛdˌlaɪn/'),
          ch('Where can I find...?', 'Onde posso encontrar...?', 'Where can I find the manual?', '/wɛr kæn aɪ faɪnd/'),
          ch('Who is in charge of...?', 'Quem é responsável por...?', 'Who is in charge of the budget?', '/hu ɪz ɪn tʃɑrdʒ əv/'),
          ch('How much does it cost?', 'Quanto custa?', 'How much does the new software cost?', '/haʊ mʌtʃ dʌz ɪt kɔst/'),
          ch('Could you repeat that, please?', 'Pode repetir, por favor?', 'Sorry, could you repeat that, please?', '/kʊd ju rɪˈpit ðæt pliz/'),
          ch('Do you need help?', 'Você precisa de ajuda?', 'Do you need help with the setup?', '/du ju nid hɛlp/')
        ],
        exercises: steps({
          recognize: [
            mcq('Qual pergunta Marta faz para saber onde está o manual?', ['Where I can find the manual?', 'Where can I find the manual?', 'Where do I can find the manual?'], 1, 'SO', 'Na pergunta, o modal "can" vai antes do sujeito: Where can I...?'),
            mcq('Como Marta pergunta "Quem é responsável pelo orçamento?"', ['Who is in charge of the budget?', 'Who does is responsible of the budget?', 'Who in charge the budget?'], 0, 'PT', '"In charge of" = responsável por. "Who" é o sujeito: sem "does".')
          ],
          build: ord('Monte a pergunta de John: "Você precisa de ajuda com a configuração?"', 'Do you need help with the setup?', 'SO', 'Pergunta no presente: Do + sujeito + verbo.'),
          gap: [
            fill('Complete a pergunta de Marta: "And how much ___ the new software cost?"', 'does', 'SO', '"The software" = it: auxiliar "does" e verbo base (cost).'),
            lis('Could you repeat that please', 'SO', 'Pedido educado de repetição.')
          ],
          fix: cor('Sorry, what means this word?', 'means this word', 'does this word mean', 'SO', 'Em português a pergunta é só entonação ("O que significa esta palavra?"). Em inglês entra o auxiliar: What does this word mean?'),
          produce: wr('Desafio final: você é o novo funcionário. Faça a John 2 perguntas em inglês: uma sobre um prazo e outra sobre um lugar.', [['when', 'what time'], ['where']], 6, 'When is the deadline? Where can I find the manual?', 'SO', 'Wh- + auxiliar (is, can, do, does) + sujeito.')
        })
      },
      practice: {
        tech: {
          title: 'Dúvidas na documentação técnica',
          context: 'Você está lendo a documentação de uma API e precisa tirar dúvidas com o time no chat.',
          scene: scene(
            'No chat do time, Rafa tira dúvidas com a Priya enquanto lê a documentação da API.',
            line('Rafa', 'Hi Priya, where is the documentation for v2?', 'Oi, Priya, onde está a documentação da v2?'),
            line('Priya', 'It is in the wiki, under API.', 'Está na wiki, na seção API.'),
            line('Rafa', 'Thanks. How does the API handle timeout errors?', 'Valeu. Como a API trata erros de timeout?'),
            line('Priya', 'It retries three times. Then it returns an error.', 'Ela tenta de novo três vezes. Depois retorna um erro.'),
            line('Rafa', 'Which version of Node do we use?', 'Qual versão do Node usamos?'),
            line('Priya', 'Version 20. Why?', 'A versão 20. Por quê?'),
            line('Rafa', 'Why does the test fail on Windows?', 'Por que o teste falha no Windows?'),
            line('Priya', 'No idea. Ask Ken. He owns the payment service.', 'Não faço ideia. Pergunta pro Ken. Ele é o dono do serviço de pagamentos.'),
            line('Rafa', 'OK. And where do the logs go?', 'Ok. E para onde vão os logs?'),
            line('Priya', 'The logs go to the monitoring dashboard.', 'Os logs vão para o painel de monitoramento.')
          ),
          chunks: [
            ch('How does the API handle errors?', 'Como a API trata erros?', 'How does the API handle timeout errors?', '/haʊ dʌz ði ˌeɪpiˈaɪ ˈhændəl ˈɛrərz/'),
            ch('Where is the documentation?', 'Onde está a documentação?', 'Where is the documentation for v2?', '/wɛr ɪz ðə ˌdɑkjəmɛnˈteɪʃən/'),
            ch('Which version do we use?', 'Qual versão usamos?', 'Which version of Node do we use?', '/wɪtʃ ˈvɜrʒən du wi juz/'),
            ch('Why does the test fail?', 'Por que o teste falha?', 'Why does the test fail on Windows?', '/waɪ dʌz ðə tɛst feɪl/'),
            ch('Who owns this service?', 'Quem é dono deste serviço?', 'Who owns the payment service?', '/hu oʊnz ðɪs ˈsɜrvɪs/')
          ],
          exercises: steps({
            recognize: mcq('Rafa pergunta: "Where ___ the logs go?" Qual auxiliar ele usa?', ['do', 'does', 'is'], 0, 'SO', '"The logs" é plural: do.'),
            build: ord('Monte a pergunta de Rafa: "Como a API trata erros de timeout?"', 'How does the API handle timeout errors?', 'SO', 'Wh- + does + sujeito + verbo base.'),
            gap: [
              fill('Complete a pergunta de Rafa: "Which version of Node ___ we use?"', 'do', 'SO', '"We" pede o auxiliar "do".'),
              lis('Who owns the payment service', 'SO', '"Who" é o sujeito: sem auxiliar, verbo com -s.')
            ],
            fix: cor('Why the test fails on Windows?', 'the test fails', 'does the test fail', 'SO', 'Falta o auxiliar: Why does the test fail? Em português basta a entonação ("Por que o teste falha?").'),
            produce: wr('Desafio final: escreva em inglês uma pergunta para o time sobre a documentação ou um serviço.', [['where', 'how', 'who', 'which', 'what', 'when', 'why'], ['is', 'does', 'do', 'can']], 4, 'Where is the documentation for the payment service?', 'SO', 'Wh- + auxiliar (is, does, do, can) + sujeito.')
          })
        },
        business: {
          title: 'Esclarecendo um contrato',
          context: 'Em call com um fornecedor, você pergunta sobre prazos, custos e responsáveis.',
          scene: scene(
            'Ana, da compra de software, faz uma call com Mr. Grant, o fornecedor, para esclarecer o contrato.',
            line('Ana', 'Mr. Grant, when is the first deliverable due?', 'Sr. Grant, quando vence a primeira entrega?'),
            line('Grant', 'It is due on March 10.', 'Vence em 10 de março.'),
            line('Ana', 'And how much does the license cost per month?', 'E quanto custa a licença por mês?'),
            line('Grant', 'It costs 300 dollars per month.', 'Custa 300 dólares por mês.'),
            line('Ana', 'What does the package include?', 'O que o pacote inclui?'),
            line('Grant', 'It includes support and training.', 'Inclui suporte e treinamento.'),
            line('Ana', 'Do you offer a discount for annual plans?', 'Vocês oferecem desconto para planos anuais?'),
            line('Grant', 'Yes, we do. Ten percent.', 'Sim. Dez por cento.'),
            line('Ana', 'Great. Who signs the contract on your side?', 'Ótimo. Quem assina o contrato do lado de vocês?'),
            line('Grant', 'Our CEO does. What does your company do, by the way?', 'Nosso CEO. Aliás, o que a sua empresa faz?')
          ),
          chunks: [
            ch('When is the deliverable due?', 'Quando vence a entrega?', 'When is the first deliverable due?', '/wɛn ɪz ðə dɪˈlɪvərəbəl du/'),
            ch('How much does it cost per month?', 'Quanto custa por mês?', 'How much does the license cost per month?', '/haʊ mʌtʃ dʌz ɪt kɔst pɜr mʌnθ/'),
            ch('Who signs the contract?', 'Quem assina o contrato?', 'Who signs the contract on your side?', '/hu saɪnz ðə ˈkɑntrækt/'),
            ch('What does it include?', 'O que está incluso?', 'What does the package include?', '/wʌt dʌz ɪt ɪnˈklud/'),
            ch('Do you offer a discount?', 'Vocês oferecem desconto?', 'Do you offer a discount for annual plans?', '/du ju ˈɔfər ə ˈdɪskaʊnt/')
          ],
          exercises: steps({
            recognize: mcq('Como Ana pergunta "Quando vence a primeira entrega?"', ['When the first deliverable is due?', 'When is the first deliverable due?', 'When does the first deliverable due?'], 1, 'SO', 'Com "to be", inverta: When is + sujeito.'),
            build: ord('Monte a pergunta de Ana: "Vocês oferecem desconto para planos anuais?"', 'Do you offer a discount for annual plans?', 'SO', 'Pergunta sim/não: Do + you + verbo.'),
            gap: [
              fill('Complete a pergunta de Grant: "What ___ your company do, by the way?"', 'does', 'SO', '"Your company" = it: does.'),
              lis('Who signs the contract on your side', 'SO', '"Who" é o sujeito: sem auxiliar.')
            ],
            fix: cor('And how much cost the license per month?', 'cost the license', 'does the license cost', 'SO', 'How much + does + sujeito + verbo base. Em português a ordem "quanto custa a licença" não serve.'),
            produce: wr('Desafio final: faça ao fornecedor 2 perguntas em inglês, uma sobre preço e outra sobre prazo.', [['how much'], ['when', 'what time', 'how long']], 6, 'How much does the license cost? When is the first deliverable due?', 'SO', 'How much does... cost? / When is... due?')
          })
        },
        travel: {
          title: 'Informações no aeroporto',
          context: 'No balcão de informações do aeroporto, você pergunta sobre portões, horários e preços.',
          scene: scene(
            'No aeroporto de Londres, Paula vai ao balcão de informações antes de voar para Lisboa.',
            line('Paula', 'Excuse me, where is gate 12?', 'Com licença, onde fica o portão 12?'),
            line('Agent', 'Go straight and turn left.', 'Siga em frente e vire à esquerda.'),
            line('Paula', 'What time does boarding start?', 'Que horas começa o embarque?'),
            line('Agent', 'Boarding starts at 2:30.', 'O embarque começa às 2h30.'),
            line('Paula', 'Do I need a printed boarding pass?', 'Preciso de cartão de embarque impresso?'),
            line('Agent', 'No, you can use your phone.', 'Não, pode usar o celular.'),
            line('Paula', 'How long is the layover in Lisbon?', 'Quanto tempo dura a escala em Lisboa?'),
            line('Agent', 'Two hours.', 'Duas horas.'),
            line('Paula', 'And how much does the airport bus cost in Lisbon?', 'E quanto custa o ônibus do aeroporto em Lisboa?'),
            line('Agent', 'About two euros. You can find taxis at the exit.', 'Uns dois euros. Você encontra táxis na saída.')
          ),
          chunks: [
            ch('Where is gate 12?', 'Onde fica o portão 12?', 'Excuse me, where is gate 12?', '/wɛr ɪz ɡeɪt twɛlv/'),
            ch('What time does boarding start?', 'Que horas começa o embarque?', 'What time does boarding start?', '/wʌt taɪm dʌz ˈbɔrdɪŋ stɑrt/'),
            ch('How long is the layover?', 'Quanto tempo dura a escala?', 'How long is the layover in Lisbon?', '/haʊ lɔŋ ɪz ðə ˈleɪˌoʊvər/'),
            ch('Where can I find a taxi?', 'Onde encontro um táxi?', 'Where can I find a taxi to downtown?', '/wɛr kæn aɪ faɪnd ə ˈtæksi/'),
            ch('Do I need a boarding pass?', 'Preciso de cartão de embarque?', 'Do I need a printed boarding pass?', '/du aɪ nid ə ˈbɔrdɪŋ pæs/')
          ],
          exercises: steps({
            recognize: mcq('Paula pergunta: "What time ___ boarding start?" Qual auxiliar ela usa?', ['do', 'does', 'is'], 1, 'SO', '"Boarding" = it: does + verbo base (start).'),
            build: ord('Monte a pergunta de Paula: "Preciso de cartão de embarque impresso?"', 'Do I need a printed boarding pass?', 'SO', 'Pergunta sim/não: Do + I + need.'),
            gap: [
              fill('Complete a pergunta de Paula: "How long ___ the layover in Lisbon?"', 'is', 'SO', 'Com "to be" não há do/does: How long is...?'),
              lis('Excuse me, where is gate 12', 'SO', '"Where is" + lugar. "Excuse me" abre o pedido com educação.')
            ],
            fix: cor('And how much costs the airport bus in Lisbon?', 'costs the airport bus', 'does the airport bus cost', 'SO', 'How much + does + sujeito + verbo base. "Quanto custa o ônibus" na ordem do português não funciona em inglês.'),
            produce: wr('Desafio final: no balcão, faça 2 perguntas em inglês: onde fica um lugar e que horas algo começa.', [['where'], ['what time', 'when']], 6, 'Where is gate 12? What time does boarding start?', 'SO', 'Where is...? / What time does... start?')
          })
        },
        academic: {
          title: 'Perguntas após a palestra',
          context: 'Na sessão de perguntas de um congresso, você quer entender melhor o método do palestrante.',
          scene: scene(
            'Sessão de perguntas num congresso em Leeds. Lívia faz perguntas à palestrante, Dr. Hall.',
            line('Host', 'Any questions? Yes, please.', 'Alguma pergunta? Sim, por favor.'),
            line('Lívia', 'Thank you. How do you measure student engagement?', 'Obrigada. Como vocês medem o engajamento dos alunos?'),
            line('Dr. Hall', 'We use a short survey every week.', 'Usamos um questionário curto toda semana.'),
            line('Lívia', 'Where do the data come from?', 'De onde vêm os dados?'),
            line('Dr. Hall', 'From five public schools in Leeds.', 'De cinco escolas públicas de Leeds.'),
            line('Lívia', 'What does this variable mean in your model?', 'O que essa variável significa no seu modelo?'),
            line('Dr. Hall', 'It means time on task.', 'Significa tempo dedicado à tarefa.'),
            line('Lívia', 'Can you clarify the second hypothesis?', 'Pode esclarecer a segunda hipótese?'),
            line('Dr. Hall', 'Sure. It says that feedback improves engagement.', 'Claro. Ela diz que o feedback melhora o engajamento.')
          ),
          chunks: [
            ch('How do you measure...?', 'Como você mede...?', 'How do you measure student engagement?', '/haʊ du ju ˈmɛʒər/'),
            ch('What does this variable mean?', 'O que essa variável significa?', 'What does this variable mean in your model?', '/wʌt dʌz ðɪs ˈvɛriəbəl min/'),
            ch('Where do the data come from?', 'De onde vêm os dados?', 'Where do the data come from?', '/wɛr du ðə ˈdeɪtə kʌm frʌm/'),
            ch('Can you clarify...?', 'Pode esclarecer...?', 'Can you clarify the second hypothesis?', '/kæn ju ˈklɛrəˌfaɪ/'),
            ch('Any questions?', 'Alguma pergunta?', 'Any questions? Yes, please.', '/ˈɛni ˈkwɛstʃənz/')
          ],
          exercises: steps({
            recognize: mcq('Como Lívia pergunta "Como vocês medem o engajamento dos alunos?"', ['How you measure student engagement?', 'How do you measure student engagement?', 'How does you measure student engagement?'], 1, 'SO', 'Com "you": auxiliar "do" antes do sujeito.'),
            build: ord('Monte a pergunta de Lívia: "Pode esclarecer a segunda hipótese?"', 'Can you clarify the second hypothesis?', 'SO', 'Modal (can) antes do sujeito.'),
            gap: [
              fill('Complete a pergunta de Lívia: "Where ___ the data come from?"', 'do', 'SO', 'Em textos acadêmicos "data" é plural: do.'),
              lis('What does this variable mean', 'SO', 'What + does + sujeito + verbo base.')
            ],
            fix: cor('What this variable means in your model?', 'this variable means', 'does this variable mean', 'SO', 'Pergunta com auxiliar: What does this variable mean? (verbo volta à forma base).'),
            produce: wr('Desafio final: faça à palestrante uma pergunta em inglês sobre o método ou os dados.', [['how', 'what', 'where', 'why', 'which', 'can', 'could'], ['do', 'does', 'did', 'is', 'are', 'can']], 5, 'How do you collect the data?', 'SO', 'Wh- + auxiliar + sujeito + verbo: How do you collect...?')
          })
        },
        pop: {
          title: 'Perguntando sobre a série',
          context: 'Um amigo gringo comenta uma série nova e você quer saber mais.',
          scene: scene(
            'No Discord, Max comenta uma série nova e Bia quer saber tudo sobre ela.',
            line('Max', 'Do you know "Night Shift"? It is a new series.', 'Você conhece "Night Shift"? É uma série nova.'),
            line('Bia', 'No! What is it about?', 'Não! É sobre o quê?'),
            line('Max', 'It is about a hospital at night.', 'É sobre um hospital à noite.'),
            line('Bia', 'Where can I watch it in Brazil?', 'Onde posso assistir no Brasil?'),
            line('Max', 'On a streaming app. Who plays the main character? Zoe Park!', 'Num app de streaming. Quem faz a protagonista? A Zoe Park!'),
            line('Bia', 'Cool! How many seasons are there?', 'Legal! Quantas temporadas tem?'),
            line('Max', 'Two.', 'Duas.'),
            line('Bia', 'When does the new season come out?', 'Quando sai a temporada nova?'),
            line('Max', 'In May. Do you like hospital shows?', 'Em maio. Você gosta de série de hospital?')
          ),
          chunks: [
            ch("What's it about?", 'É sobre o quê?', "What's the show about?", '/wʌts ɪt əˈbaʊt/'),
            ch('Where can I watch it?', 'Onde posso assistir?', 'Where can I watch it in Brazil?', '/wɛr kæn aɪ wɑtʃ ɪt/'),
            ch('Who plays the main character?', 'Quem faz o protagonista?', 'Who plays the main character?', '/hu pleɪz ðə meɪn ˈkɛrɪktər/'),
            ch('How many seasons are there?', 'Quantas temporadas tem?', 'How many seasons are there?', '/haʊ ˈmɛni ˈsizənz ɑr ðɛr/'),
            ch('Do you like it?', 'Você gosta?', 'Do you like it so far?', '/du ju laɪk ɪt/')
          ],
          exercises: steps({
            recognize: mcq('Bia pergunta: "When ___ the new season come out?" Qual auxiliar ela usa?', ['do', 'does', 'is'], 1, 'SO', '"The new season" = it: does.'),
            build: ord('Monte a pergunta de Max: "Quem faz a protagonista?"', 'Who plays the main character?', 'SO', '"Who" é o sujeito: sem auxiliar, verbo com -s.'),
            gap: [
              fill('Complete a pergunta de Bia: "How many seasons ___ there?"', 'are', 'SO', 'Plural: How many seasons are there?'),
              tr(lis('What is it about', 'SO', '"É sobre o quê?" = What is it about? A preposição fica no fim.'), 'É sobre o quê?')
            ],
            fix: cor('Where I can watch it in Brazil?', 'I can', 'can I', 'SO', 'Pergunta com modal: "can" antes do sujeito. Em português a ordem não muda ("Onde eu posso...?").'),
            produce: wr('Desafio final: Max quer saber da sua série favorita, mas primeiro faça a ele 2 perguntas em inglês sobre a série dele.', [['what', 'who', 'where', 'when', 'how'], ['is', 'does', 'do', 'can', 'are']], 6, 'What is it about? Where can I watch it?', 'SO', 'Wh- + auxiliar (is, does, can) + sujeito.')
          })
        }
      }
    },
    // ───────────────────────── A1.4 ─────────────────────────
    {
      code: 'A1.4',
      title: 'Existência (there is / there are), quantidades e posse',
      recap: 'Para dizer que algo <strong>existe</strong>, use <strong>There is</strong> (singular) / <strong>There are</strong> (plural). <em>Have</em> exige um dono: <em>We have a new feature</em>.',
      core: {
        title: 'Diga o que existe sem usar "have"',
        context: 'Você descreve o que existe num ambiente, num estoque, numa equipe ou num documento.',
        scene: scene(
          'Primeiro dia do Júlio no escritório. A gerente, Kate, mostra o lugar e conta o que tem por lá.',
          line('Kate', 'Welcome to the office! There is a kitchen on the left.', 'Bem-vindo ao escritório! Tem uma cozinha à esquerda.'),
          line('Júlio', 'Great. Is there any coffee left in the kitchen?', 'Ótimo. Ainda tem café na cozinha?'),
          line('Kate', 'Yes, there is. And there are two meeting rooms upstairs.', 'Tem, sim. E há duas salas de reunião no andar de cima.'),
          line('Júlio', 'Is there a meeting today?', 'Tem reunião hoje?'),
          line('Kate', "Yes. There is a meeting at 3 PM. We don't have much time, so let's go!", 'Sim. Há uma reunião às 3. Não temos muito tempo, então vamos!'),
          line('Júlio', 'Are there many people on the team?', 'Tem muita gente no time?'),
          line('Kate', 'There are twelve people. We have a new feature to launch, so there are several options for you.', 'São doze pessoas. Temos um recurso novo para lançar, então há várias opções para você.'),
          line('Júlio', 'And can I print my documents?', 'E posso imprimir meus documentos?'),
          line('Kate', 'Sorry, there is a problem with the printer today.', 'Desculpa, há um problema com a impressora hoje.')
        ),
        contrast: 'Erro clássico de brasileiros: usar <strong>have</strong> para existência (<em>"Have many people here"</em>, tradução de "Tem muita gente aqui"). Em inglês, <em>have</em> precisa de um dono (<em>We have a new feature</em>). Para existência use <strong>There is</strong> (singular/incontável) e <strong>There are</strong> (plural). Quantidade: <strong>many</strong> com contáveis (many bugs), <strong>much</strong> com incontáveis (much time), <strong>a lot of</strong> com os dois.',
        chunks: [
          ch('There is a problem with...', 'Há um problema com...', 'There is a problem with the printer.', '/ðɛr ɪz ə ˈprɑbləm wɪð/'),
          ch('There are several options.', 'Existem várias opções.', 'There are several options on the menu.', '/ðɛr ɑr ˈsɛvrəl ˈɑpʃənz/'),
          ch('Is there any coffee left?', 'Ainda tem café?', 'Is there any coffee left in the kitchen?', '/ɪz ðɛr ˈɛni ˈkɔfi lɛft/'),
          ch('We have a new feature.', 'Nós temos um novo recurso.', 'We have a new feature for you.', '/wi hæv ə nu ˈfitʃər/'),
          ch('A lot of / many / much', 'Muito(s)', "There isn't much time, but there are many ideas.", '/ə lɑt əv/ /ˈmɛni/ /mʌtʃ/'),
          ch('Are there many people?', 'Tem muita gente?', 'Are there many people on the team?', '/ɑr ðɛr ˈmɛni ˈpipəl/')
        ],
        exercises: steps({
          recognize: [
            mcq('Júlio pergunta: "___ any coffee left in the kitchen?"', ['Have', 'Is there', 'Are there'], 1, 'PT', 'Coffee é incontável: Is there any coffee? "Tem café?" não vira "Have coffee?".'),
            mcq('Kate diz: "We don\'t have ___ time."', ['many', 'much', 'a few'], 1, 'CO', '"Time" é incontável: much.')
          ],
          build: ord('Monte a fala de Kate: "Há uma reunião às 3."', 'There is a meeting at 3 PM.', 'PT', 'Existência no singular: There is.'),
          gap: [
            fill('Complete a fala de Kate: "And there ___ two meeting rooms upstairs."', 'are', 'SO', 'Plural (two meeting rooms): there are.'),
            lis('There are several options for you', 'PT', '"Existem várias opções" sem usar "have".')
          ],
          fix: cor('Sorry, have a problem with the printer today.', 'have', 'there is', 'PT', '"Tem um problema" = There is a problem. "Have" exige um dono (we have, I have).', ["there's"]),
          produce: wr('Desafio final: Júlio pergunta a você: "What is there in your office or your house?" Descreva 2 coisas em inglês com there is / there are.', [['there is', "there's", 'there are'], ['a', 'an', 'two', 'three', 'many', 'some', 'a lot of']], 8, 'There is a big kitchen and there are two meeting rooms.', 'PT', 'Existência = there is (singular) / there are (plural), nunca "have" sem dono.')
        })
      },
      practice: {
        tech: {
          title: 'Revisando o backlog',
          context: 'Na reunião de planejamento, você diz o que existe no backlog e no código legado.',
          scene: scene(
            'Reunião de planejamento da sprint. Priya pergunta ao time o que existe no backlog e no código.',
            line('Priya', 'OK, team. Are there any blockers today?', 'Ok, time. Há algum impedimento hoje?'),
            line('Rafa', 'Yes. There is a bottleneck in the database.', 'Sim. Há um gargalo no banco de dados.'),
            line('Priya', 'How many open tickets are there?', 'Quantos tickets abertos existem?'),
            line('Ken', 'There are five open tickets for this sprint.', 'Há cinco tickets abertos para esta sprint.'),
            line('Priya', 'And the old payment module?', 'E o módulo antigo de pagamento?'),
            line('Rafa', "There is a lot of legacy code in this module, and there aren't many tests.", 'Há muito código legado nesse módulo, e não há muitos testes.'),
            line('Ken', 'There is a bug in the login too.', 'Tem um bug no login também.'),
            line('Priya', "OK. We have a new feature next week, so let's fix the bug first.", 'Ok. Temos um recurso novo semana que vem, então vamos corrigir o bug primeiro.')
          ),
          chunks: [
            ch('There are five open tickets.', 'Há cinco tickets abertos.', 'There are five open tickets for this sprint.', '/ðɛr ɑr faɪv ˈoʊpən ˈtɪkɪts/'),
            ch('There is a bottleneck in...', 'Há um gargalo em...', 'There is a bottleneck in the database.', '/ðɛr ɪz ə ˈbɑtəlˌnɛk ɪn/'),
            ch('There is a lot of legacy code.', 'Há muito código legado.', 'There is a lot of legacy code in this module.', '/ðɛr ɪz ə lɑt əv ˈlɛɡəsi koʊd/'),
            ch('Are there any blockers?', 'Há algum impedimento?', 'Are there any blockers today?', '/ɑr ðɛr ˈɛni ˈblɑkərz/'),
            ch("There aren't many tests.", 'Não há muitos testes.', "There aren't many tests for this part.", '/ðɛr ɑrnt ˈmɛni tɛsts/')
          ],
          exercises: steps({
            recognize: mcq('Como Ken diz "Tem um bug no login também"?', ['Have a bug in the login too.', 'There is a bug in the login too.', 'There are a bug in the login too.'], 1, 'PT', 'Existência no singular: There is.'),
            build: ord('Monte a fala de Ken: "Há cinco tickets abertos para esta sprint."', 'There are five open tickets for this sprint.', 'PT', 'Existência no plural: There are.'),
            gap: [
              fill('Complete a pergunta de Priya: "___ there any blockers today?"', 'Are', 'SO', '"Blockers" é plural: Are there...?'),
              lis('There is a bottleneck in the database', 'PT', '"Bottleneck" = gargalo.')
            ],
            fix: cor('Have a lot of legacy code in this module.', 'Have', 'There is', 'PT', 'Existência: There is a lot of legacy code (code é incontável). "Tem muito código" não vira "Have".', ["There's"]),
            produce: wr('Desafio final: Priya pergunta a você: "Are there any blockers today?" Responda em inglês com there is / there are.', [['there is', "there's", 'there are', "there aren't", "there isn't"], ['bug', 'blocker', 'blockers', 'problem', 'issue', 'tickets', 'tests', 'bottleneck']], 5, 'Yes, there is a bug in the payment service.', 'PT', 'Existência = there is / there are.')
          })
        },
        business: {
          title: 'Status do estoque e da equipe',
          context: 'O diretor pergunta o que existe hoje em estoque, na equipe e na agenda.',
          scene: scene(
            'O diretor, Mr. Hayes, pede à Clara um resumo do que existe hoje na equipe, no orçamento e no estoque.',
            line('Hayes', 'Clara, what is the status today?', 'Clara, qual é a situação hoje?'),
            line('Clara', 'There are three new hires this month.', 'Há três contratações novas este mês.'),
            line('Hayes', 'Good. Is there a budget for training?', 'Bom. Há orçamento para treinamento?'),
            line('Clara', "Yes, there is. But there isn't much money left in the budget.", 'Há, sim. Mas não sobrou muito dinheiro no orçamento.'),
            line('Hayes', 'And the stock?', 'E o estoque?'),
            line('Clara', "We have enough stock for two weeks. There isn't much demand in January.", 'Temos estoque suficiente para duas semanas. Não há muita demanda em janeiro.'),
            line('Hayes', 'Is there a follow-up meeting?', 'Há uma reunião de acompanhamento?'),
            line('Clara', 'Yes. There is a follow-up meeting on Friday, at 3 PM.', 'Sim. Há uma reunião de acompanhamento na sexta, às 3.')
          ),
          chunks: [
            ch('There are three new hires.', 'Há três contratações novas.', 'There are three new hires this month.', '/ðɛr ɑr θri nu haɪərz/'),
            ch('There is a follow-up meeting.', 'Há uma reunião de acompanhamento.', 'There is a follow-up meeting on Friday.', '/ðɛr ɪz ə ˈfɑloʊˌʌp ˈmitɪŋ/'),
            ch('We have enough stock.', 'Temos estoque suficiente.', 'We have enough stock for two weeks.', '/wi hæv ɪˈnʌf stɑk/'),
            ch('Is there a budget for...?', 'Há orçamento para...?', 'Is there a budget for training?', '/ɪz ðɛr ə ˈbʌdʒɪt fɔr/'),
            ch("There isn't much demand.", 'Não há muita demanda.', "There isn't much demand in January.", '/ðɛr ˈɪzənt mʌtʃ dɪˈmænd/')
          ],
          exercises: steps({
            recognize: mcq('Clara fala das contratações. Qual frase ela usa?', ['Have three new hires this month.', 'There is three new hires this month.', 'There are three new hires this month.'], 2, 'PT', 'Plural (three new hires): There are.'),
            build: ord('Monte a fala de Clara: "Temos estoque suficiente para duas semanas."', 'We have enough stock for two weeks.', 'PT', 'Aqui "have" está certo: tem dono (we have).'),
            gap: [
              fill('Complete a fala de Clara: "But there isn\'t ___ money left in the budget." (muito)', 'much', 'CO', '"Money" é incontável: much.'),
              lis('Is there a budget for training', 'PT', 'Pergunta de existência: Is there...?')
            ],
            fix: cor('Have a follow-up meeting on Friday, at 3 PM.', 'Have', 'There is', 'PT', 'Existência: There is a meeting... (ou "We have a meeting", com dono).', ["There's", 'We have']),
            produce: wr('Desafio final: o diretor pergunta a você: "What is the status of your team?" Responda em inglês com 2 frases usando there is / there are ou we have.', [['there is', "there's", 'there are', 'we have'], ['new', 'meeting', 'budget', 'stock', 'people', 'hires', 'projects', 'clients']], 8, 'There are two new projects and we have a meeting on Monday.', 'PT', 'Existência = there is/are; posse com dono = we have.')
          })
        },
        travel: {
          title: 'O que tem no hotel?',
          context: 'Você pergunta na recepção o que existe no hotel e no bairro.',
          scene: scene(
            'Na recepção do hotel, Paula pergunta o que tem no quarto, no hotel e no bairro.',
            line('Paula', 'Hi! Is there wi-fi in the room?', 'Oi! Tem wi-fi no quarto?'),
            line('Receptionist', 'Yes, there is. The password is on the card.', 'Tem, sim. A senha está no cartão.'),
            line('Paula', 'Is there a pharmacy near here?', 'Tem farmácia aqui perto?'),
            line('Receptionist', 'Yes, there is one on the corner.', 'Tem uma na esquina.'),
            line('Paula', 'And is there a pool?', 'E tem piscina?'),
            line('Receptionist', 'The hotel has a pool on the roof, and there is complimentary breakfast until 10.', 'O hotel tem piscina no terraço, e há café da manhã cortesia até as 10.'),
            line('Paula', 'Is there a shuttle to the airport?', 'Tem traslado para o aeroporto?'),
            line('Receptionist', 'Yes, there is a free shuttle to the airport every hour.', 'Sim, há um traslado gratuito para o aeroporto de hora em hora.'),
            line('Paula', 'It is so busy here!', 'Está muito cheio aqui!'),
            line('Receptionist', 'Yes, there are a lot of tourists in July.', 'Sim, há muitos turistas em julho.')
          ),
          chunks: [
            ch('Is there a pharmacy near here?', 'Tem farmácia aqui perto?', 'Is there a pharmacy near here?', '/ɪz ðɛr ə ˈfɑrməsi nɪr hɪr/'),
            ch('There is complimentary breakfast.', 'Há café da manhã cortesia.', 'There is complimentary breakfast until 10.', '/ðɛr ɪz ˌkɑmpləˈmɛntəri ˈbrɛkfəst/'),
            ch('Is there wi-fi in the room?', 'Tem wi-fi no quarto?', 'Is there wi-fi in the room?', '/ɪz ðɛr ˈwaɪˌfaɪ ɪn ðə rum/'),
            ch('There is a shuttle to the airport.', 'Há traslado para o aeroporto.', 'There is a free shuttle to the airport.', '/ðɛr ɪz ə ˈʃʌtəl tu ði ˈɛrˌpɔrt/'),
            ch('The hotel has a pool.', 'O hotel tem piscina.', 'The hotel has a pool on the roof.', '/ðə hoʊˈtɛl hæz ə pul/')
          ],
          exercises: steps({
            recognize: [
              mcq('Como Paula pergunta "Tem wi-fi no quarto?"', ['Have wi-fi in the room?', 'Is there wi-fi in the room?', 'There is wi-fi in the room?'], 1, 'PT', 'Pergunta de existência: Is there...?'),
              mcq('Qual fala do recepcionista usa "have" corretamente (com dono)?', ['Have a pool on the roof.', 'The hotel has a pool on the roof.', 'Has a pool on the roof.'], 1, 'PT', '"Have/has" precisa de um dono: the hotel has.')
            ],
            build: ord('Monte a fala do recepcionista: "Há um traslado gratuito para o aeroporto."', 'There is a free shuttle to the airport.', 'PT', 'Existência no singular: There is.'),
            gap: [
              fill('Complete a fala do recepcionista: "Yes, there ___ a lot of tourists in July."', 'are', 'SO', '"Tourists" é plural: there are.'),
              lis('Is there a pharmacy near here', 'PT', '"Tem... aqui perto?" = Is there... near here?')
            ],
            fix: cor('Have complimentary breakfast until 10.', 'Have', 'There is', 'PT', '"Tem café da manhã" = There is breakfast. Sem dono, "have" é tradução literal.', ["There's"]),
            produce: wr('Desafio final: um amigo pergunta a você o que tem no seu hotel ideal. Responda em inglês com there is / there are.', [['there is', "there's", 'there are'], ['pool', 'breakfast', 'gym', 'wi-fi', 'shuttle', 'restaurant', 'bar', 'room', 'rooms', 'balcony', 'beach', 'pharmacy']], 6, 'There is a pool and there is free wi-fi in the rooms.', 'PT', 'Existência = there is / there are.')
          })
        },
        academic: {
          title: 'Descrevendo o corpus da pesquisa',
          context: 'Você apresenta os dados do seu estudo: quantos participantes, quantos textos, o que falta.',
          scene: scene(
            'Na reunião do grupo de pesquisa, Lívia apresenta os dados do estudo dela para Dr. Evans.',
            line('Dr. Evans', 'Lívia, tell us about your data.', 'Lívia, conte para nós sobre seus dados.'),
            line('Lívia', 'There are 40 participants in the study.', 'Há 40 participantes no estudo.'),
            line('Dr. Evans', 'How many participants are there in each school?', 'Quantos participantes há em cada escola?'),
            line('Lívia', 'There are ten in each school. The study has two parts.', 'Há dez em cada escola. O estudo tem duas partes.'),
            line('Dr. Evans', 'Is there much data on rural schools?', 'Há muitos dados sobre escolas rurais?'),
            line('Lívia', 'No. There is little data on rural schools. There is a gap in the literature.', 'Não. Há poucos dados sobre escolas rurais. Há uma lacuna na literatura.'),
            line('Dr. Evans', 'Are there any limitations?', 'Há limitações?'),
            line('Lívia', 'Yes. There are few studies on this subject, so the sample is small.', 'Sim. Há poucos estudos sobre esse assunto, então a amostra é pequena.')
          ),
          chunks: [
            ch('There are 40 participants.', 'Há 40 participantes.', 'There are 40 participants in the study.', '/ðɛr ɑr ˈfɔrti pɑrˈtɪsəpənts/'),
            ch('There is little data on...', 'Há poucos dados sobre...', 'There is little data on rural schools.', '/ðɛr ɪz ˈlɪtəl ˈdeɪtə ɑn/'),
            ch('There is a gap in the literature.', 'Há uma lacuna na literatura.', 'There is a gap in the literature on this topic.', '/ðɛr ɪz ə ɡæp ɪn ðə ˈlɪtərətʃər/'),
            ch('Are there any limitations?', 'Há limitações?', 'Are there any limitations in the sample?', '/ɑr ðɛr ˈɛni ˌlɪməˈteɪʃənz/'),
            ch('The study has two parts.', 'O estudo tem duas partes.', 'The study has two parts and a pilot.', '/ðə ˈstʌdi hæz tu pɑrts/')
          ],
          exercises: steps({
            recognize: mcq('Lívia diz: "___ a gap in the literature." Qual forma ela usa?', ['Has', 'There is', 'There are'], 1, 'PT', 'Existência no singular: There is.'),
            build: ord('Monte a fala de Lívia: "Há dez em cada escola."', 'There are ten in each school.', 'PT', 'Existência no plural: There are.'),
            gap: [
              fill('Complete a pergunta de Dr. Evans: "How ___ participants are there in each school?"', 'many', 'CO', '"Participants" é contável: many.'),
              lis('There are forty participants in the study', 'PT', 'Existência no plural.')
            ],
            fix: cor('Yes. Have few studies on this subject.', 'Have', 'There are', 'PT', 'Existência no plural: There are few studies. "Tem poucos estudos" não vira "Have".'),
            produce: wr('Desafio final: Dr. Evans pergunta a você: "Are there any limitations in your study?" Responda em inglês com there is / there are.', [['there is', "there's", 'there are', "there isn't", "there aren't"], ['data', 'studies', 'participants', 'limitation', 'limitations', 'time', 'gap', 'sample']], 6, 'Yes, there is little data and there are only ten participants.', 'PT', 'Existência = there is (incontável/singular) / there are (plural).')
          })
        },
        pop: {
          title: 'Compras e rolês',
          context: 'Você está num shopping nos EUA e conversa com um vendedor e com amigos.',
          scene: scene(
            'Bia e Max passeiam num shopping nos Estados Unidos. Bia quer comprar uma jaqueta.',
            line('Bia', 'Wow, there are a lot of people at the mall today!', 'Nossa, tem muita gente no shopping hoje!'),
            line('Max', 'Yes! And there is a great pizza place near here.', 'Pois é! E tem uma pizzaria ótima aqui perto.'),
            line('Bia', 'Wait, I like this jacket. Excuse me, is there a smaller size in black?', 'Espera, gostei dessa jaqueta. Com licença, tem um tamanho menor em preto?'),
            line('Clerk', "Sorry, it's out of stock.", 'Desculpe, está esgotado.'),
            line('Bia', 'Do you have this in blue?', 'Vocês têm essa em azul?'),
            line('Clerk', 'Yes, we do. Here you go.', 'Temos, sim. Aqui está.'),
            line('Max', 'Look, there is a new game in the store!', 'Olha, tem um jogo novo na loja!'),
            line('Bia', "Later! There is a food court. Let's grab a bite.", 'Depois! Tem uma praça de alimentação. Vamos comer alguma coisa.')
          ),
          chunks: [
            ch('Is there a smaller size?', 'Tem um tamanho menor?', 'Is there a smaller size in black?', '/ɪz ðɛr ə ˈsmɔlər saɪz/'),
            ch("It's out of stock.", 'Está esgotado.', "Sorry, it's out of stock.", '/ɪts aʊt əv stɑk/'),
            ch('There are a lot of people.', 'Tem muita gente.', 'There are a lot of people at the mall today.', '/ðɛr ɑr ə lɑt əv ˈpipəl/'),
            ch("Let's grab a bite.", 'Vamos comer alguma coisa.', "There is a food court. Let's grab a bite.", '/lɛts ɡræb ə baɪt/'),
            ch('Do you have this in blue?', 'Vocês têm isso em azul?', 'Do you have this in blue?', '/du ju hæv ðɪs ɪn blu/')
          ],
          exercises: steps({
            recognize: mcq('Como Bia diz "Tem muita gente no shopping hoje"?', ['Have many people at the mall today.', 'There are a lot of people at the mall today.', 'There is a lot of people at the mall today.'], 1, 'PT', '"People" é plural: There are.'),
            build: ord('Monte a pergunta de Bia: "Tem um tamanho menor em preto?"', 'Is there a smaller size in black?', 'PT', 'Pergunta de existência: Is there...?'),
            gap: [
              fill('Complete a fala de Max: "And there ___ a great pizza place near here."', 'is', 'SO', 'Singular: there is.', ["'s"]),
              lis('Do you have this in blue', 'PT', 'Aqui "have" está certo: a loja (you) é a dona.')
            ],
            fix: cor('Look, have a new game in the store!', 'have', 'there is', 'PT', '"Tem um jogo novo" = There is a new game. "Have" sem dono é tradução literal.', ["there's"]),
            produce: wr('Desafio final: Max pergunta a você: "What is there in your favorite mall?" Responda em inglês com there is / there are.', [['there is', "there's", 'there are'], ['store', 'stores', 'food', 'cinema', 'court', 'shop', 'shops', 'restaurant', 'games', 'people']], 6, 'There is a big cinema and there are a lot of stores.', 'PT', 'Existência = there is / there are.')
          })
        }
      }
    },
    // ───────────────────────── A1.5 ─────────────────────────
    {
      code: 'A1.5',
      title: 'Ações em andamento e planos imediatos (Present Continuous)',
      recap: 'Present Continuous = <strong>am/is/are + verbo-ing</strong> para o que acontece agora. Verbos de estado (know, understand, want, need) ficam no simples: <em>I <strong>understand</strong> now</em>.',
      core: {
        title: 'Conte o que está acontecendo agora',
        context: 'Você atualiza colegas ou amigos sobre o que está fazendo neste exato momento ou sobre um compromisso já marcado.',
        scene: scene(
          'No chat da empresa, a líder Ana pergunta ao Pedro o que ele está fazendo agora.',
          line('Ana', 'Hi Pedro, are you available now for a quick call?', 'Oi, Pedro, você está disponível agora para uma ligação rápida?'),
          line('Pedro', "Sorry, not right now. I'm currently working on the new report.", 'Desculpa, agora não. No momento estou trabalhando no relatório novo.'),
          line('Ana', 'OK. Is the technician fixing the server?', 'Ok. O técnico está consertando o servidor?'),
          line('Pedro', 'Yes, he is checking the server right now.', 'Sim, ele está verificando o servidor agora mesmo.'),
          line('Ana', 'And the client?', 'E o cliente?'),
          line('Pedro', "We are waiting for confirmation from the client. I'm looking into it.", 'Estamos aguardando a confirmação do cliente. Estou verificando isso.'),
          line('Ana', 'Do you need more time?', 'Você precisa de mais tempo?'),
          line('Pedro', "Yes, I need more time. I know the problem now. And I'm meeting Lia tomorrow at 10.", 'Sim, preciso de mais tempo. Agora eu sei qual é o problema. E vou me encontrar com a Lia amanhã às 10.'),
          line('Ana', "Great. Sorry, I'm running late for my next meeting!", 'Ótimo. Desculpa, estou atrasada para a minha próxima reunião!')
        ),
        contrast: 'Estrutura: <strong>sujeito + am/is/are + verbo-ing</strong> (<em>I am working</em>). Serve para ações em andamento e planos já marcados (<em>I\'m meeting Ana tomorrow</em>). Atenção aos <strong>stative verbs</strong> (estado mental ou posse: know, understand, want, need, like, have no sentido de posse): eles <strong>não</strong> vão para o -ing. Diga <em>I understand now</em>, nunca <em>I am understanding now</em>.',
        chunks: [
          ch("I'm currently working on...", 'No momento estou trabalhando em...', "I'm currently working on a new project.", '/aɪm ˈkɜrəntli ˈwɜrkɪŋ ɑn/'),
          ch('We are waiting for confirmation.', 'Estamos aguardando confirmação.', 'We are waiting for confirmation from the client.', '/wi ɑr ˈweɪtɪŋ fɔr ˌkɑnfərˈmeɪʃən/'),
          ch("I'm looking into it.", 'Estou verificando isso.', "Thanks for the report, I'm looking into it.", '/aɪm ˈlʊkɪŋ ˈɪntu ɪt/'),
          ch('Right now / At the moment', 'Agora mesmo / No momento', "She's in a meeting right now.", '/raɪt naʊ/ /æt ðə ˈmoʊmənt/'),
          ch('Are you available now?', 'Você está disponível agora?', 'Are you available now for a quick call?', '/ɑr ju əˈveɪləbəl naʊ/'),
          ch("I'm running late.", 'Estou atrasado.', "Sorry, I'm running late. Ten minutes!", '/aɪm ˈrʌnɪŋ leɪt/')
        ],
        exercises: steps({
          recognize: [
            mcq('Pedro diz que agora sabe qual é o problema. Qual frase está correta?', ['I am knowing the problem now.', 'I know the problem now.', 'I knowing the problem now.'], 1, 'TA', '"Know" é stative verb (estado mental): não vai para o -ing.'),
            mcq('Como Ana pergunta "Você está disponível agora?"', ['Are you available now?', 'You are available now?', 'Is you available now?'], 0, 'SO', 'Pergunta com to be: o verbo (are) vai antes do sujeito.')
          ],
          build: ord('Monte a fala de Pedro: "Estamos aguardando a confirmação do cliente."', 'We are waiting for confirmation from the client.', 'TA', 'Ação em andamento: are + waiting.'),
          gap: [
            fill('Complete a fala de Pedro: "Yes, he ___ the server right now." (verbo check)', 'is checking', 'TA', 'Ação acontecendo agora: is + checking.', ["'s checking"]),
            lis('I am looking into it', 'CO', '"Look into" = verificar, investigar.')
          ],
          fix: cor('Yes, I am needing more time.', 'am needing', 'need', 'TA', '"Need" é stative: I need more time. "Estou precisando" é comum em português, mas em inglês não vai para o -ing.'),
          produce: wr('Desafio final: Ana pergunta a você: "What are you working on right now?" Responda em inglês com o Present Continuous.', [["i'm", 'i am', "we're", 'we are'], ['-ing']], 6, "I'm working on a new project right now.", 'TA', 'am/is/are + verbo-ing para o que está em andamento.')
        })
      },
      practice: {
        tech: {
          title: 'Status no chat durante um incidente',
          context: 'O site está lento e o time quer saber, no chat, o que cada um está fazendo agora.',
          scene: scene(
            'O site está lento. No chat do incidente, Priya quer saber o que cada um está fazendo agora.',
            line('Priya', 'The site is slow! Is anyone working on this?', 'O site está lento! Alguém está trabalhando nisso?'),
            line('Rafa', "Yes, I'm troubleshooting the issue. The server isn't responding.", 'Sim, estou investigando o problema. O servidor não está respondendo.'),
            line('Ken', "I'm restarting the service, give me a minute.", 'Estou reiniciando o serviço, me dá um minuto.'),
            line('Priya', 'What is Ana doing?', 'O que a Ana está fazendo?'),
            line('Rafa', 'Ana is deploying the hotfix right now.', 'A Ana está fazendo deploy da correção agora.'),
            line('Priya', 'Is the hotfix working?', 'A correção está funcionando?'),
            line('Ken', 'No. We are rolling back the release now.', 'Não. Estamos revertendo a versão agora.'),
            line('Priya', 'OK. Do you understand the error?', 'Ok. Vocês entendem o erro?'),
            line('Rafa', "Yes, I understand the error now. It's the cache.", 'Sim, agora entendo o erro. É o cache.')
          ),
          chunks: [
            ch("I'm troubleshooting the issue.", 'Estou investigando o problema.', "I'm troubleshooting the login issue.", '/aɪm ˈtrʌbəlˌʃutɪŋ ði ˈɪʃu/'),
            ch("We're rolling back the release.", 'Estamos revertendo a versão.', "We're rolling back the release now.", '/wɪr ˈroʊlɪŋ bæk ðə rɪˈlis/'),
            ch("The server isn't responding.", 'O servidor não está respondendo.', "The server isn't responding again.", '/ðə ˈsɜrvər ˈɪzənt rɪˈspɑndɪŋ/'),
            ch("I'm restarting the service.", 'Estou reiniciando o serviço.', "I'm restarting the service, give me a minute.", '/aɪm riˈstɑrtɪŋ ðə ˈsɜrvɪs/'),
            ch('Is anyone working on this?', 'Alguém está trabalhando nisso?', 'Is anyone working on this ticket?', '/ɪz ˈɛniˌwʌn ˈwɜrkɪŋ ɑn ðɪs/')
          ],
          exercises: steps({
            recognize: mcq('Rafa diz que agora entende o erro. Qual frase ele usa?', ["I'm understanding the error now.", 'I understand the error now.', 'I understanding the error now.'], 1, 'TA', '"Understand" é stative verb: fica no simples.'),
            build: ord('Monte a fala de Ken: "Estou reiniciando o serviço, me dá um minuto."', "I'm restarting the service, give me a minute.", 'TA', 'am + verbo-ing para o que está acontecendo agora.'),
            gap: [
              fill('Complete a fala de Rafa: "Ana ___ the hotfix right now." (verbo deploy)', 'is deploying', 'TA', 'Agora: is + deploying.', ["'s deploying"]),
              lis('We are rolling back the release', 'TA', '"Roll back" = reverter.')
            ],
            fix: cor('Yes, I troubleshooting the issue.', 'I', "I'm", 'TA', 'Falta o verbo to be: I\'m troubleshooting. No português falado ("tô vendo") o "estar" encolhe, mas em inglês o am/is/are não pode sumir.', ['I am']),
            produce: wr('Desafio final: Priya pergunta a você no chat: "Is anyone working on this?" Responda em inglês dizendo o que você está fazendo agora.', [["i'm", 'i am', "we're", 'we are'], ['-ing']], 5, "Yes, I'm restarting the service now.", 'TA', 'am/is/are + verbo-ing.')
          })
        },
        business: {
          title: 'Atualizando o chefe por mensagem',
          context: 'Seu gestor pergunta como está a negociação e o que você está fazendo agora.',
          scene: scene(
            'O diretor, Mr. Hayes, manda mensagem para a Clara perguntando como está a negociação com a Acme.',
            line('Hayes', 'Hi Clara, how is the Acme deal going?', 'Oi, Clara, como está indo o negócio com a Acme?'),
            line('Clara', "I'm preparing the proposal for Acme right now.", 'Estou preparando a proposta para a Acme agora.'),
            line('Hayes', 'And the price?', 'E o preço?'),
            line('Clara', "We're negotiating the price this week. The client is reviewing the contract now.", 'Estamos negociando o preço esta semana. O cliente está revisando o contrato agora.'),
            line('Hayes', 'Is Legal checking it too?', 'O jurídico também está verificando?'),
            line('Clara', "Yes, Legal is reviewing the contract at the moment. I'm meeting them tomorrow at 10.", 'Sim, o jurídico está revisando o contrato no momento. Vou me encontrar com eles amanhã às 10.'),
            line('Hayes', 'Can we talk now?', 'Podemos conversar agora?'),
            line('Clara', "Can I call you back? I'm on a call. I want a better deal for us!", 'Posso te ligar depois? Estou numa ligação. Quero um acordo melhor para nós!')
          ),
          chunks: [
            ch("I'm preparing the proposal.", 'Estou preparando a proposta.', "I'm preparing the proposal for Acme.", '/aɪm prɪˈpɛrɪŋ ðə prəˈpoʊzəl/'),
            ch("We're negotiating the price.", 'Estamos negociando o preço.', "We're negotiating the price this week.", '/wɪr nɪˈɡoʊʃiˌeɪtɪŋ ðə praɪs/'),
            ch('The client is reviewing the contract.', 'O cliente está revisando o contrato.', 'The client is reviewing the contract now.', '/ðə ˈklaɪənt ɪz rɪˈvjuɪŋ ðə ˈkɑntrækt/'),
            ch("I'm meeting them tomorrow.", 'Vou me encontrar com eles amanhã.', "I'm meeting them tomorrow at 10.", '/aɪm ˈmitɪŋ ðɛm təˈmɑroʊ/'),
            ch("I'm on a call.", 'Estou numa ligação.', "Can I call you back? I'm on a call.", '/aɪm ɑn ə kɔl/')
          ],
          exercises: steps({
            recognize: mcq('Como Clara diz "Estou preparando a proposta"?', ["I'm preparing the proposal.", 'I preparing the proposal.', 'I am prepare the proposal.'], 0, 'TA', 'am + verbo-ing: I\'m preparing.'),
            build: ord('Monte a fala de Clara: "Vou me encontrar com eles amanhã às 10."', "I'm meeting them tomorrow at 10.", 'TA', 'Compromisso já marcado também usa Present Continuous.'),
            gap: [
              fill('Complete a fala de Clara: "Yes, Legal ___ the contract at the moment." (verbo review)', 'is reviewing', 'TA', '"Legal" (o jurídico) = it: is reviewing.', ["'s reviewing"]),
              lis('We are negotiating the price this week', 'TA', 'Ação em andamento neste período: are negotiating.')
            ],
            fix: cor('Can I call you back? I am wanting a better deal for us!', 'am wanting', 'want', 'TA', '"Want" é stative: I want a better deal. "Estou querendo" não vira "am wanting".'),
            produce: wr('Desafio final: o chefe pergunta a você: "What are you doing right now?" Responda em inglês com o Present Continuous.', [["i'm", 'i am', "we're", 'we are'], ['-ing']], 5, "I'm preparing a proposal for a new client.", 'TA', 'am/is/are + verbo-ing.')
          })
        },
        travel: {
          title: 'Mensagens durante a viagem',
          context: 'Você manda mensagens contando onde está e o que está fazendo na viagem.',
          scene: scene(
            'Paula troca mensagens com a irmã, Júlia, enquanto espera o voo de Londres para Lisboa.',
            line('Júlia', 'Hi! Where are you now?', 'Oi! Onde você está agora?'),
            line('Paula', "I'm waiting at the gate in London. It's raining here.", 'Estou esperando no portão em Londres. Está chovendo aqui.'),
            line('Júlia', 'Is the flight on time?', 'O voo está no horário?'),
            line('Paula', "Yes. Look, the flight is boarding. We're boarding now!", 'Sim. Olha, o voo está embarcando. Estamos embarcando agora!'),
            line('Júlia', 'Where are you staying in Lisbon?', 'Onde vocês vão ficar em Lisboa?'),
            line('Paula', "We're staying at a small hotel near the beach.", 'Estamos hospedadas num hotel pequeno perto da praia.'),
            line('Júlia', 'Do you have your passport?', 'Você está com o passaporte?'),
            line('Paula', 'Yes, I have my passport. Talk later!', 'Sim, estou com o passaporte. Falamos depois!')
          ),
          chunks: [
            ch("We're boarding now.", 'Estamos embarcando agora.', "We're boarding now. See you in Lisbon!", '/wɪr ˈbɔrdɪŋ naʊ/'),
            ch("I'm waiting at the gate.", 'Estou esperando no portão.', "I'm waiting at gate 5.", '/aɪm ˈweɪtɪŋ æt ðə ɡeɪt/'),
            ch("We're staying at...", 'Estamos hospedados no...', "We're staying at a hotel downtown.", '/wɪr ˈsteɪɪŋ æt/'),
            ch("It's raining here.", 'Está chovendo aqui.', "It's raining here in London.", '/ɪts ˈreɪnɪŋ hɪr/'),
            ch('The flight is boarding.', 'O voo está embarcando.', 'Flight 302 is now boarding.', '/ðə flaɪt ɪz ˈbɔrdɪŋ/')
          ],
          exercises: steps({
            recognize: mcq('Paula confirma que está com o passaporte. Qual frase está correta?', ['I am having my passport.', 'I have my passport.', 'I having my passport.'], 1, 'TA', '"Have" com sentido de posse não vai para o -ing.'),
            build: ord('Monte a fala de Paula: "Estou esperando no portão em Londres."', "I'm waiting at the gate in London.", 'TA', 'Ação em andamento: am + waiting.'),
            gap: [
              fill('Complete a fala de Paula: "We ___ at a small hotel near the beach." (verbo stay)', 'are staying', 'TA', 'Situação temporária: are staying.', ["'re staying"]),
              lis('We are boarding now', 'TA', 'Ação acontecendo agora: are boarding.')
            ],
            fix: cor("I'm waiting at the gate in London. It is rain here.", 'rain', 'raining', 'TA', 'is + verbo-ing: It is raining. Assim como "está chovendo" tem o -ndo, o inglês exige o -ing.'),
            produce: wr('Desafio final: sua irmã pergunta a você: "Where are you now and what are you doing?" Responda em inglês como se estivesse viajando.', [["i'm", 'i am', "we're", 'we are'], ['-ing']], 6, "I'm at the airport. I'm waiting at the gate.", 'TA', 'Present Continuous para o que está acontecendo agora.')
          })
        },
        academic: {
          title: 'O que você está pesquisando agora?',
          context: 'No café do congresso, alguém pergunta em que você está trabalhando neste semestre.',
          scene: scene(
            'No intervalo do congresso, Omar pergunta à Lívia em que ela está trabalhando neste semestre.',
            line('Omar', 'So, Lívia, what are you working on this semester?', 'Então, Lívia, em que você está trabalhando neste semestre?'),
            line('Lívia', "I'm writing my thesis this year. I'm analyzing the interview data now.", 'Estou escrevendo minha tese este ano. Agora estou analisando os dados das entrevistas.'),
            line('Omar', 'Interesting! Is your team collecting data too?', 'Interessante! Sua equipe também está coletando dados?'),
            line('Lívia', 'Yes, my team is collecting data in two schools this month.', 'Sim, minha equipe está coletando dados em duas escolas este mês.'),
            line('Omar', 'Are you testing a hypothesis?', 'Vocês estão testando alguma hipótese?'),
            line('Lívia', "We're testing a new hypothesis about feedback. I believe this method works.", 'Estamos testando uma hipótese nova sobre feedback. Acredito que esse método funciona.'),
            line('Omar', 'And your professors?', 'E seus professores?'),
            line('Lívia', 'Professor Lima is reading about research methods, and Dr. Evans is teaching statistics this semester.', 'O professor Lima está lendo sobre métodos de pesquisa, e a Dr. Evans está dando aula de estatística este semestre.')
          ),
          chunks: [
            ch("I'm writing my thesis.", 'Estou escrevendo minha tese.', "I'm writing my thesis this year.", '/aɪm ˈraɪtɪŋ maɪ ˈθisɪs/'),
            ch("I'm analyzing the data.", 'Estou analisando os dados.', "I'm analyzing the interview data.", '/aɪm ˈænəˌlaɪzɪŋ ðə ˈdeɪtə/'),
            ch("We're testing a hypothesis.", 'Estamos testando uma hipótese.', "We're testing a new hypothesis.", '/wɪr ˈtɛstɪŋ ə haɪˈpɑθəsɪs/'),
            ch("I'm reading about...", 'Estou lendo sobre...', "I'm reading about research methods.", '/aɪm ˈridɪŋ əˈbaʊt/'),
            ch("She's teaching this semester.", 'Ela está dando aula este semestre.', "She's teaching statistics this semester.", '/ʃiz ˈtitʃɪŋ ðɪs ˈsɛməstər/')
          ],
          exercises: steps({
            recognize: mcq('Lívia diz que acredita no método. Qual frase ela usa?', ['I am believing this method works.', 'I believe this method works.', 'I believing this method works.'], 1, 'TA', '"Believe" é stative verb: fica no simples.'),
            build: ord('Monte a fala de Lívia: "Agora estou analisando os dados das entrevistas."', "I'm analyzing the interview data now.", 'TA', 'am + verbo-ing. "Dados das entrevistas" = interview data (o substantivo que qualifica vem antes).'),
            gap: [
              fill('Complete a fala de Lívia: "Yes, my team ___ data in two schools this month." (verbo collect)', 'is collecting', 'TA', '"My team" = it: is collecting.', ["'s collecting", 'are collecting']),
              lis('I am writing my thesis this year', 'TA', 'Ação em andamento (período atual).')
            ],
            fix: cor("We're test a new hypothesis about feedback.", 'test', 'testing', 'TA', 'are + verbo-ing: we\'re testing. O -ing não pode faltar.'),
            produce: wr('Desafio final: Omar pergunta a você: "What are you working on this semester?" Responda em inglês com o Present Continuous.', [["i'm", 'i am', "we're", 'we are'], ['-ing']], 6, "I'm writing a report and I'm reading about teaching.", 'TA', 'am/is/are + verbo-ing para o período atual (this semester, this year).')
          })
        },
        pop: {
          title: 'O que você está fazendo?',
          context: 'Um amigo manda mensagem perguntando o que você está fazendo agora.',
          scene: scene(
            'Max manda mensagem para a Bia numa noite de sábado.',
            line('Max', 'Hey! What are you up to?', 'E aí! O que você está fazendo?'),
            line('Bia', "Nothing much, I'm just chilling. I'm watching the new season of Night Shift.", 'Nada de mais, só estou de boa. Estou vendo a nova temporada de Night Shift.'),
            line('Max', "Cool! I'm playing online with my cousins.", 'Legal! Estou jogando online com meus primos.'),
            line('Bia', 'My brother and I are watching the final episode now. Shh!', 'Meu irmão e eu estamos vendo o último episódio agora. Shh!'),
            line('Max', 'Haha. I love this show!', 'Haha. Eu amo essa série!'),
            line('Bia', "Me too! Oh, I'm heading out now. See you!", 'Eu também! Ah, estou saindo agora. Até mais!')
          ),
          chunks: [
            ch("I'm watching the new season.", 'Estou vendo a nova temporada.', "I'm watching the new season of Night Shift.", '/aɪm ˈwɑtʃɪŋ ðə nu ˈsizən/'),
            ch("I'm playing online.", 'Estou jogando online.', "I'm playing online with my cousins.", '/aɪm ˈpleɪɪŋ ˌɑnˈlaɪn/'),
            ch("I'm just chilling.", 'Só estou relaxando.', "Nothing much, I'm just chilling.", '/aɪm dʒʌst ˈtʃɪlɪŋ/'),
            ch("I'm heading out.", 'Estou saindo.', "I'm heading out now, see you!", '/aɪm ˈhɛdɪŋ aʊt/'),
            ch('What are you up to?', 'O que você está fazendo?', 'Hey! What are you up to?', '/wʌt ɑr ju ʌp tu/')
          ],
          exercises: steps({
            recognize: mcq('Max diz que ama a série. Qual frase está correta?', ['I am loving this show!', 'I love this show!', 'I loving this show!'], 1, 'TA', 'No inglês padrão "love" é stative (o slogan "I\'m lovin\' it" é publicidade).'),
            build: ord('Monte a fala de Max: "Estou jogando online com meus primos."', "I'm playing online with my cousins.", 'TA', 'am + verbo-ing para o que está acontecendo agora.'),
            gap: [
              fill('Complete a fala de Bia: "My brother and I ___ the final episode now." (verbo watch)', 'are watching', 'TA', '"My brother and I" = we: are watching.', ["'re watching"]),
              lis('What are you up to', 'CO', '"What are you up to?" = o que você está fazendo?')
            ],
            fix: cor('Nothing much, I just chilling.', 'I', "I'm", 'TA', 'Falta o verbo to be: I\'m just chilling. "Tô de boa" encolhe o "estar", mas em inglês o am não some.', ['I am']),
            produce: wr('Desafio final: Max pergunta a você: "What are you up to?" Responda em inglês dizendo o que você está fazendo agora.', [["i'm", 'i am'], ['-ing']], 4, "I'm watching a movie with my family.", 'TA', 'am + verbo-ing.')
          })
        }
      }
    }
  ],
  exam: {
    passScore: 75,
    questions: [
      tr(fill('Complete: "She ___ an analyst and she lives in London."', 'is', 'SO', 'Verbo to be com she: is.'), 'Ela é analista e mora em Londres.'),
      ord('Traduza montando a frase: "Existem dois arquivos na pasta."', 'There are two files in the folder.', 'PT', 'Existência no plural: There are.'),
      tr(mcq('Escolha: "What ___ your team do every morning?"', ['do', 'does', 'is'], 1, 'SO', '"Your team" = it: does.'), 'O que a sua equipe faz toda manhã?'),
      mcq('O que significa "I need to attend a conference"?', ['Preciso atender uma conferência.', 'Preciso participar de uma conferência.', 'Preciso organizar uma conferência.'], 1, 'FF', '"Attend" = participar/frequentar.'),
      tr(cor('Have a meeting at 3 PM.', 'Have', 'There is', 'PT', 'Existência: There is a meeting (ou We have a meeting).', ["There's", 'We have']), 'Tem uma reunião às 15h.'),
      tr(fill('Complete com "update": "Look! The system ___ automatically."', 'is updating', 'TA', 'Agora: is + updating.', ["'s updating"]), 'Olha! O sistema está atualizando sozinho.'),
      mcq('Qual opção está ERRADA?', ['I am 30 years old.', 'I have 30 years.', 'She is 25.'], 1, 'PT', 'Idade usa to be. "I have 30 years" é tradução literal.'),
      ord('Ordene a pergunta:', 'How much does it cost?', 'SO', 'Wh- + does + sujeito + verbo base.'),
      tr(fill('Complete com "not / understand": "They ___ the instructions yet."', "don't understand", 'TA', 'Negativa no presente com they: don\'t + verbo. Understand é stative.', ['do not understand']), 'Eles ainda não entendem as instruções.'),
      wr('Escreva 2 frases: seu nome, sua área e o que você está estudando agora.', [["i'm", 'i am', 'my name is'], ['work', 'study', 'student', 'developer', 'manager', 'engineer', 'analyst', 'researcher', 'teacher'], ['-ing']], 10, "I'm Carlos and I work in technology. I'm currently studying English.", 'TA', 'Precisa de: apresentação (I\'m / My name is), área (work / study...) e uma ação agora com -ing.')
    ]
  }
};
