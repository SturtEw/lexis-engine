import { mcq, fill, ord, cor, lis, wr, ch } from '../lib.mjs';

export default {
  level: 'A1',
  title: 'Iniciante: sobrevivência e estrutura nuclear',
  modules: [
    // ───────────────────────── A1.1 ─────────────────────────
    {
      code: 'A1.1',
      title: 'Identidade, funções e o verbo to be',
      recap: 'Lembre: em inglês o sujeito nunca some (<strong>I am</strong>, <strong>It is</strong>) e profissão no singular leva <strong>a/an</strong>: <em>I am <strong>a</strong> developer</em>, <em>She is <strong>an</strong> analyst</em>.',
      core: {
        title: 'Apresente-se sem tradução literal',
        context: 'Primeiro contato profissional ou de viagem: você diz seu nome, sua função, de onde é e como está agora.',
        contrast: 'Em português temos <strong>ser</strong> e <strong>estar</strong> e podemos omitir o sujeito (<em>"Sou brasileiro"</em>). Em inglês o sujeito <strong>nunca</strong> é omitido (<em>I am Brazilian</em>; "Am Brazilian" é erro grave) e um só verbo, <strong>to be</strong>, cobre estado permanente e temporário. Profissão no singular exige artigo: <em>I am <strong>a</strong> developer</em>, <em>She is <strong>an</strong> architect</em>. Idade também usa <strong>be</strong>, não <em>have</em>: <em>I am 28 years old</em>.',
        chunks: [
          ch("I'm based in...", 'Estou baseado em / Moro em...', "I'm based in São Paulo.", '/aɪm beɪst ɪn/'),
          ch('I work as a/an...', 'Eu trabalho como...', 'I work as an engineer.', '/aɪ wɜrk æz ə/ /ən/'),
          ch('Nice to meet you.', 'Prazer em conhecer você.', "Nice to meet you, I'm Ana.", '/naɪs tə mit ju/'),
          ch('Where are you from?', 'De onde você é?', "Where are you from? I'm from Brazil.", '/wɛr ɑr ju frʌm/'),
          ch("I'm responsible for...", 'Sou responsável por...', "I'm responsible for the reports.", '/aɪm rɪˈspɑnsəbəl fɔr/'),
          ch('Are you ready?', 'Você está pronto?', 'Are you ready? Let\'s start.', '/ɑr ju ˈrɛdi/'),
          ch("It's a pleasure.", 'É um prazer.', "It's a pleasure to work with you.", '/ɪts ə ˈplɛʒər/')
        ],
        exercises: [
          mcq('Como dizer corretamente "Ele é gerente de projetos"?', ['He is project manager.', 'He is a project manager.', 'Is a project manager.'], 1, 'PT', 'Profissão no singular leva artigo (a/an) e o sujeito "He" não pode sumir.'),
          fill('Complete: "Hi, my name ___ Lucas."', 'is', 'SO', '"My name" é terceira pessoa do singular: "is".'),
          fill('Complete: "I ___ based in São Paulo."', 'am', 'SO', 'Com "I" o verbo to be é "am" (contraído: I\'m).', ["'m"]),
          cor('Is very important for my work.', 'Is', 'It is', 'PT', 'Frase sem sujeito não existe em inglês: use o pronome neutro "It" (It is / It\'s).', ["It's"]),
          mcq('Como dizer "Tenho 28 anos"?', ['I have 28 years.', 'I am 28 years old.', 'I have 28 years old.'], 1, 'PT', 'Idade usa o verbo to be: "I am 28 (years old)". "Have" para idade é tradução literal.'),
          ord('Monte a frase: "Ela é arquiteta."', 'She is an architect.', 'PT', '"Architect" começa com som de vogal, então o artigo é "an".')
        ]
      },
      practice: {
        tech: {
          title: 'Primeiro daily stand-up no time',
          context: 'É seu primeiro dia numa empresa de software com time internacional. No daily stand-up, você se apresenta: nome, função e onde trabalha.',
          chunks: [
            ch("I'm a backend developer.", 'Sou desenvolvedor back-end.', "Hi, I'm Rafa. I'm a backend developer.", '/aɪm ə ˈbækˌɛnd dɪˈvɛləpər/'),
            ch("I'm on the platform team.", 'Estou no time de plataforma.', "I'm on the platform team with Ana.", '/aɪm ɑn ðə ˈplætfɔrm tim/'),
            ch('I work remotely.', 'Trabalho remotamente.', 'I work remotely from Recife.', '/aɪ wɜrk rɪˈmoʊtli/'),
            ch("I'm new here.", 'Sou novo aqui.', "I'm new here. Nice to meet you all.", '/aɪm nu hɪr/'),
            ch("What's your role?", 'Qual é a sua função?', "What's your role on the team?", '/wʌts jɔr roʊl/')
          ],
          exercises: [
            mcq('Escolha: "I am ___ engineer on the QA team."', ['a', 'an', 'the'], 1, 'PT', '"Engineer" começa com som de vogal: "an engineer".'),
            fill('Complete: "We ___ on the mobile team."', 'are', 'SO', 'Com "we" o verbo to be é "are".', ["'re"]),
            cor('I am a engineer at a startup.', 'a', 'an', 'PT', 'Antes de som de vogal o artigo é "an": an engineer.'),
            lis('I am a software developer', 'PT', 'Repare no artigo "a" antes da profissão.')
          ]
        },
        business: {
          title: 'Apresentação na reunião de kickoff',
          context: 'Reunião de abertura de projeto com um cliente estrangeiro. Cada pessoa diz nome, cargo e empresa.',
          chunks: [
            ch("I'm the sales manager.", 'Sou o gerente de vendas.', "I'm the sales manager at Nova.", '/aɪm ðə seɪlz ˈmænɪdʒər/'),
            ch('I work in finance.', 'Trabalho na área financeira.', 'I work in finance, in the Rio office.', '/aɪ wɜrk ɪn ˈfaɪnæns/'),
            ch("I'm the point of contact.", 'Sou o ponto de contato.', "I'm the point of contact for this account.", '/aɪm ðə pɔɪnt əv ˈkɑntækt/'),
            ch('Here is my card.', 'Aqui está meu cartão.', 'Here is my card, with my email.', '/hɪr ɪz maɪ kɑrd/'),
            ch("Who's the stakeholder?", 'Quem é a parte interessada?', "Who's the main stakeholder here?", '/huz ðə ˈsteɪkˌhoʊldər/')
          ],
          exercises: [
            mcq('Como dizer "Ela é consultora"?', ['She is consultant.', 'She is a consultant.', 'Is a consultant.'], 1, 'PT', 'Profissão no singular leva artigo: "a consultant".'),
            fill('Complete: "Mr. Silva ___ our CFO."', 'is', 'SO', 'Terceira pessoa do singular: "is".'),
            cor('She are the project sponsor.', 'are', 'is', 'SO', 'Com "she" o verbo to be é "is".'),
            lis('I am the account manager', 'PT', 'Cargo único na empresa costuma vir com "the".')
          ]
        },
        travel: {
          title: 'Check-in e primeiro contato',
          context: 'Você chega ao balcão do hotel em Londres e precisa se identificar e dizer de onde vem.',
          chunks: [
            ch('I have a reservation.', 'Tenho uma reserva.', 'Hi, I have a reservation for two nights.', '/aɪ hæv ə ˌrɛzərˈveɪʃən/'),
            ch('My name is...', 'Meu nome é...', 'My name is Paula Costa.', '/maɪ neɪm ɪz/'),
            ch("I'm from Brazil.", 'Sou do Brasil.', "I'm from Brazil, from Curitiba.", '/aɪm frʌm brəˈzɪl/'),
            ch("I'm here on vacation.", 'Estou aqui de férias.', "I'm here on vacation for a week.", '/aɪm hɪr ɑn veɪˈkeɪʃən/'),
            ch('Here is my passport.', 'Aqui está meu passaporte.', 'Here is my passport and my voucher.', '/hɪr ɪz maɪ ˈpæspɔrt/')
          ],
          exercises: [
            mcq('No check-in, como dizer "Estou cansado, mas feliz"?', ['Am tired, but happy.', "I'm tired, but happy.", 'I have tired, but happy.'], 1, 'PT', 'Estado temporário também usa to be, e o sujeito "I" é obrigatório.'),
            fill('Complete: "We ___ from Brazil."', 'are', 'SO', 'Com "we": "are".', ["'re"]),
            cor('I am here on vacation and is very hot.', 'is', "it's", 'PT', 'Falta o sujeito: "it is" (it\'s) very hot.', ['it is']),
            lis('We are here on vacation', 'PT', '"Estar de férias" = be on vacation.')
          ]
        },
        academic: {
          title: 'Apresentação em seminário internacional',
          context: 'Primeiro encontro de um grupo de pesquisa internacional. Você diz seu nome, universidade e área.',
          chunks: [
            ch("I'm a PhD student.", 'Sou aluno de doutorado.', "I'm a PhD student at USP.", '/aɪm ə ˌpiˌeɪtʃˈdi ˈstudənt/'),
            ch('My field is...', 'Minha área é...', 'My field is biology.', '/maɪ fild ɪz/'),
            ch("I'm a researcher at...", 'Sou pesquisador na...', "I'm a researcher at Unicamp.", '/aɪm ə ˈrisɜrtʃər æt/'),
            ch('My advisor is...', 'Meu orientador é...', 'My advisor is Professor Lima.', '/maɪ ədˈvaɪzər ɪz/'),
            ch('What is your research about?', 'Sobre o que é sua pesquisa?', 'What is your research about? It is about climate.', '/wʌt ɪz jɔr ˈrisɜrtʃ əˈbaʊt/')
          ],
          exercises: [
            mcq('Como dizer "Sou pesquisadora"?', ['I am researcher.', 'I am a researcher.', 'Am a researcher.'], 1, 'PT', 'Profissão leva artigo "a/an" e o sujeito não some.'),
            fill('Complete: "My research ___ about water quality."', 'is', 'SO', '"My research" = it: "is".'),
            cor('Is a new methodology.', 'Is', 'It is', 'PT', 'Sujeito obrigatório: "It is a new methodology."', ["It's"]),
            lis('My field is applied linguistics', 'PT', '"Minha área" = my field.')
          ]
        },
        pop: {
          title: 'Fazendo amigos online',
          context: 'Você entra num servidor de Discord de fãs de uma série e se apresenta para o grupo.',
          chunks: [
            ch("I'm a huge fan.", 'Sou muito fã.', "I'm a huge fan of this show.", '/aɪm ə hjudʒ fæn/'),
            ch("I'm into games.", 'Curto games.', "I'm into games and anime.", '/aɪm ˈɪntu ɡeɪmz/'),
            ch('What about you?', 'E você?', "I'm from Brazil. What about you?", '/wʌt əˈbaʊt ju/'),
            ch("I'm a student.", 'Sou estudante.', "I'm a student, I'm 19.", '/aɪm ə ˈstudənt/'),
            ch('No worries!', 'Sem problemas!', "Sorry, I'm late! No worries!", '/noʊ ˈwɜriz/')
          ],
          exercises: [
            mcq('Como dizer "Tenho 19 anos"?', ['I have 19 years.', "I'm 19.", 'I have 19.'], 1, 'PT', 'Idade usa "be": I\'m 19 (years old).'),
            fill('Complete: "My favorite show ___ Dark."', 'is', 'SO', 'Singular: "is".'),
            cor('I have 20 years old.', 'have', 'am', 'PT', 'Idade com "be": I am 20 years old.', ["'m"]),
            lis('I am a huge fan of this show', 'PT', '"Sou muito fã" = I am a huge fan.')
          ]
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
        contrast: 'O <strong>Present Simple</strong> não descreve o que acontece agora (isso é o Present Continuous): ele serve para <strong>fatos, hábitos e rotinas</strong>. Armadilha da 3ª pessoa (he, she, it): o verbo ganha <strong>-s/-es</strong> na afirmativa (<em>The system runs</em>), mas <strong>perde</strong> o -s na negativa e na pergunta, porque o auxiliar <strong>does/doesn\'t</strong> já carrega a marca (<em>Does the system run?</em>). E atenção ao falso cognato: <strong>attend</strong> = participar/frequentar, não "atender".',
        chunks: [
          ch('Every day / On weekdays', 'Todos os dias / Nos dias de semana', 'I study English every day.', '/ˈɛvri deɪ/ /ɑn ˈwikˌdeɪz/'),
          ch('First thing in the morning', 'Logo cedo, pela manhã', 'I check my messages first thing in the morning.', '/fɜrst θɪŋ ɪn ðə ˈmɔrnɪŋ/'),
          ch('Check emails', 'Checar e-mails', 'She checks her emails at 9.', '/tʃɛk ˈimeɪlz/'),
          ch('Attend meetings', 'Participar de reuniões', 'He attends two meetings a day.', '/əˈtɛnd ˈmitɪŋz/'),
          ch('Review documents', 'Revisar documentos', 'We review the documents on Fridays.', '/rɪˈvju ˈdɑkjəmənts/'),
          ch('Take a break', 'Fazer uma pausa', "Let's take a break at 3.", '/teɪk ə breɪk/'),
          ch('Wrap up the day', 'Encerrar o dia', 'I wrap up the day at 6 PM.', '/ræp ʌp ðə deɪ/')
        ],
        exercises: [
          fill('Complete com o verbo "review": "My manager ___ the reports every Friday."', 'reviews', 'TA', '3ª pessoa do singular na afirmativa: verbo + s.'),
          fill('Complete com "not / work": "He ___ on Saturdays."', "doesn't work", 'SO', 'Negativa na 3ª pessoa: doesn\'t + verbo sem -s.', ['does not work']),
          mcq('Qual frase significa "Eu participo de duas reuniões por dia"?', ['I attend two meetings a day.', 'I assist two meetings a day.', 'I answer two meetings a day.'], 0, 'FF', '"Attend" = participar/frequentar. "Assist" = ajudar.'),
          ord('Monte a frase: "Eu geralmente checo meus e-mails às 9h."', 'I usually check my emails at 9 AM.', 'SO', 'Advérbio de frequência (usually) vem antes do verbo principal.'),
          cor('Does she works on Mondays?', 'works', 'work', 'SO', 'Com "does" o verbo volta à forma base: Does she work?'),
          mcq('Escolha: "Water ___ at 100 degrees Celsius."', ['boil', 'boils', 'is boiling'], 1, 'TA', 'Fato geral, sujeito singular: Present Simple com -s.')
        ]
      },
      practice: {
        tech: {
          title: 'Como funciona o seu pipeline',
          context: 'Um novo colega pergunta como é a rotina do time: deploys, revisões de código e plantões.',
          chunks: [
            ch('We deploy on Thursdays.', 'Fazemos deploy às quintas.', 'We deploy on Thursdays, never on Fridays.', '/wi dɪˈplɔɪ ɑn ˈθɜrzˌdeɪz/'),
            ch('The pipeline runs tests.', 'O pipeline roda testes.', 'The pipeline runs tests on every commit.', '/ðə ˈpaɪpˌlaɪn rʌnz tɛsts/'),
            ch('I review pull requests.', 'Reviso pull requests.', 'I review pull requests after lunch.', '/aɪ rɪˈvju pʊl rɪˈkwɛsts/'),
            ch("I'm on call this week.", 'Estou de plantão esta semana.', "I'm on call this week, so I keep my phone on.", '/aɪm ɑn kɔl ðɪs wik/'),
            ch('It usually takes ten minutes.', 'Normalmente leva dez minutos.', 'The build usually takes ten minutes.', '/ɪt ˈjuʒuəli teɪks tɛn ˈmɪnəts/')
          ],
          exercises: [
            fill('Complete com "run": "The CI server ___ all tests every night."', 'runs', 'TA', 'Sujeito singular (the server): runs.'),
            mcq('Escolha: "___ the app support dark mode?"', ['Do', 'Does', 'Is'], 1, 'SO', '"The app" = it: pergunta com "Does".'),
            cor("The build don't fail very often.", "don't", "doesn't", 'SO', '"The build" = it: doesn\'t.', ['does not']),
            lis('We deploy every Thursday morning', 'TA', 'Rotina = Present Simple.')
          ]
        },
        business: {
          title: 'A semana típica do gestor',
          context: 'Em um almoço de networking, você descreve como é a semana da sua equipe.',
          chunks: [
            ch('We have a weekly meeting.', 'Temos uma reunião semanal.', 'We have a weekly meeting on Mondays.', '/wi hæv ə ˈwikli ˈmitɪŋ/'),
            ch('She handles the clients.', 'Ela cuida dos clientes.', 'She handles the key clients.', '/ʃi ˈhændəlz ðə ˈklaɪənts/'),
            ch('I follow up by email.', 'Faço o acompanhamento por e-mail.', 'I follow up by email after each call.', '/aɪ ˈfɑloʊ ʌp baɪ ˈimeɪl/'),
            ch('The report goes out on Fridays.', 'O relatório sai às sextas.', 'The sales report goes out on Fridays.', '/ðə rɪˈpɔrt ɡoʊz aʊt ɑn ˈfraɪˌdeɪz/'),
            ch('Our team meets every morning.', 'Nossa equipe se reúne toda manhã.', 'Our team meets every morning for 15 minutes.', '/ˈaʊər tim mits ˈɛvri ˈmɔrnɪŋ/')
          ],
          exercises: [
            fill('Complete com "approve": "The director ___ all budgets."', 'approves', 'TA', 'Sujeito singular: approves.'),
            mcq('Qual frase significa "Ela participa da conferência todo ano"?', ['She attends the conference every year.', 'She assists the conference every year.', 'She attends to the conference every year.'], 0, 'FF', '"Attend" = participar. "Attend to" = cuidar de.'),
            cor('Our CFO travel to New York every month.', 'travel', 'travels', 'TA', 'Sujeito singular: travels.'),
            lis('She handles the key accounts', 'TA', 'Rotina na 3ª pessoa: handles.')
          ]
        },
        travel: {
          title: 'Horários do hotel e da cidade',
          context: 'Você pergunta e explica horários: café da manhã, museus, transporte.',
          chunks: [
            ch('Breakfast starts at 7.', 'O café começa às 7.', 'Breakfast starts at 7 and ends at 10.', '/ˈbrɛkfəst stɑrts æt ˈsɛvən/'),
            ch('The museum opens at 9.', 'O museu abre às 9.', 'The museum opens at 9 on weekdays.', '/ðə mjuˈziəm ˈoʊpənz æt naɪn/'),
            ch('The bus leaves every hour.', 'O ônibus sai de hora em hora.', 'The airport bus leaves every hour.', '/ðə bʌs livz ˈɛvri ˈaʊər/'),
            ch('Check-out is at noon.', 'O check-out é ao meio-dia.', 'Check-out is at noon, check-in at 2.', '/ˈtʃɛkˌaʊt ɪz æt nun/'),
            ch('It closes on Mondays.', 'Fecha às segundas.', 'The restaurant closes on Mondays.', '/ɪt ˈkloʊzɪz ɑn ˈmʌnˌdeɪz/')
          ],
          exercises: [
            fill('Complete com "close": "The pool ___ at 10 PM."', 'closes', 'TA', 'Sujeito singular: closes.'),
            mcq('Escolha: "What time ___ the train leave?"', ['do', 'does', 'is'], 1, 'SO', 'Pergunta na 3ª pessoa: does + verbo base.'),
            cor('The shuttle leave every 30 minutes.', 'leave', 'leaves', 'TA', '"The shuttle" = it: leaves.'),
            lis('The bus leaves every hour', 'TA', 'Horário fixo = Present Simple.')
          ]
        },
        academic: {
          title: 'A rotina do laboratório',
          context: 'Você explica a um pesquisador visitante como o grupo trabalha durante a semana.',
          chunks: [
            ch('We meet every Tuesday.', 'Nos reunimos toda terça.', 'Our research group meets every Tuesday.', '/wi mit ˈɛvri ˈtuzˌdeɪ/'),
            ch('I collect data in the morning.', 'Coleto dados de manhã.', 'I collect data in the morning and write in the afternoon.', '/aɪ kəˈlɛkt ˈdeɪtə ɪn ðə ˈmɔrnɪŋ/'),
            ch('She reviews the drafts.', 'Ela revisa os rascunhos.', 'My advisor reviews the drafts on Fridays.', '/ʃi rɪˈvjuz ðə dræfts/'),
            ch('I attend lectures.', 'Assisto/frequento aulas.', 'I attend lectures twice a week.', '/aɪ əˈtɛnd ˈlɛktʃərz/'),
            ch('The lab closes at 8.', 'O laboratório fecha às 8.', 'The lab closes at 8 PM.', '/ðə læb ˈkloʊzɪz æt eɪt/')
          ],
          exercises: [
            fill('Complete com "supervise": "Dr. Costa ___ three master\'s students."', 'supervises', 'TA', 'Sujeito singular: supervises.'),
            mcq('Qual frase significa "Eu frequento um seminário às quartas"?', ['I attend a seminar on Wednesdays.', 'I assist a seminar on Wednesdays.', 'I watch a seminar in Wednesdays.'], 0, 'FF', '"Attend" = frequentar/participar.'),
            cor("My advisor don't work on weekends.", "don't", "doesn't", 'SO', 'Terceira pessoa: doesn\'t.', ['does not']),
            lis('I collect data every morning', 'TA', 'Hábito = Present Simple.')
          ]
        },
        pop: {
          title: 'Seu fim de semana típico',
          context: 'Numa conversa casual, você conta o que costuma fazer no tempo livre.',
          chunks: [
            ch('I binge-watch series.', 'Maratono séries.', 'I binge-watch series on Sundays.', '/aɪ ˈbɪndʒ wɑtʃ ˈsɪriz/'),
            ch('I hang out with friends.', 'Saio/passo tempo com amigos.', 'I hang out with friends on Saturdays.', '/aɪ hæŋ aʊt wɪð frɛndz/'),
            ch('She streams every night.', 'Ela faz live toda noite.', 'My sister streams games every night.', '/ʃi strimz ˈɛvri naɪt/'),
            ch("I don't usually go out.", 'Normalmente não saio.', "I don't usually go out on Mondays.", '/aɪ doʊnt ˈjuʒuəli ɡoʊ aʊt/'),
            ch('How often do you play?', 'Com que frequência você joga?', 'How often do you play online?', '/haʊ ˈɔfən du ju pleɪ/')
          ],
          exercises: [
            fill('Complete com "watch": "My brother ___ anime every night."', 'watches', 'TA', 'Verbos em -ch ganham -es: watches.'),
            mcq('Escolha: "___ your friends play Minecraft?"', ['Does', 'Do', 'Are'], 1, 'SO', '"Your friends" = they: Do.'),
            ord('Monte a frase: "Eu nunca jogo online à noite."', 'I never play online at night.', 'SO', 'Advérbio de frequência antes do verbo principal.'),
            lis('I hang out with friends on Saturdays', 'TA', '"Hang out" = sair, passar tempo junto.')
          ]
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
        contrast: 'Em português basta mudar a entonação (<em>"Você entende?"</em>). Em inglês a pergunta exige <strong>inversão</strong> ou um <strong>auxiliar</strong> (do, does, can, are) antes do sujeito. Fórmula: <strong>[Wh- word] + [auxiliar] + [sujeito] + [verbo principal]</strong>: <em>Where <strong>do</strong> you work?</em> Exceção: quando o Wh- é o próprio sujeito, não há auxiliar (<em>Who works here?</em>).',
        chunks: [
          ch('What does this mean?', 'O que isso significa?', 'Sorry, what does this word mean?', '/wʌt dʌz ðɪs min/'),
          ch('How does it work?', 'Como isso funciona?', 'How does the new system work?', '/haʊ dʌz ɪt wɜrk/'),
          ch('When is the deadline?', 'Quando é o prazo final?', 'When is the deadline for the report?', '/wɛn ɪz ðə ˈdɛdˌlaɪn/'),
          ch('Where can I find...?', 'Onde posso encontrar...?', 'Where can I find the manual?', '/wɛr kæn aɪ faɪnd/'),
          ch('Who is in charge of...?', 'Quem é responsável por...?', 'Who is in charge of security?', '/hu ɪz ɪn tʃɑrdʒ əv/'),
          ch('How much does it cost?', 'Quanto custa?', 'How much does this ticket cost?', '/haʊ mʌtʃ dʌz ɪt kɔst/'),
          ch('Could you repeat that, please?', 'Pode repetir, por favor?', 'Sorry, could you repeat that, please?', '/kʊd ju rɪˈpit ðæt pliz/')
        ],
        exercises: [
          mcq('Qual pergunta está correta?', ['Where you work?', 'Where do you work?', 'Where does you work?'], 1, 'SO', 'Com "you": auxiliar "do" antes do sujeito.'),
          ord('Transforme em pergunta: "You need help with the setup."', 'Do you need help with the setup?', 'SO', 'Pergunta no presente: Do + sujeito + verbo.'),
          fill('Complete: "How much ___ it cost?"', 'does', 'SO', '"It" pede o auxiliar "does".'),
          cor('What means this word?', 'means this word', 'does this word mean', 'SO', 'Pergunta com auxiliar: What does this word mean?'),
          mcq('Escolha a pergunta natural para "Quem é responsável pelo orçamento?"', ['Who is in charge of the budget?', 'Who does is responsible of the budget?', 'Who in charge the budget?'], 0, 'PT', '"In charge of" = responsável por. Wh- como sujeito, sem "does".'),
          lis('Could you repeat that please', 'SO', 'Pedido educado de repetição.')
        ]
      },
      practice: {
        tech: {
          title: 'Dúvidas na documentação técnica',
          context: 'Você está lendo a documentação de uma API e precisa tirar dúvidas com o time no chat.',
          chunks: [
            ch('How does the API handle errors?', 'Como a API trata erros?', 'How does the API handle timeout errors?', '/haʊ dʌz ði ˌeɪpiˈaɪ ˈhændəl ˈɛrərz/'),
            ch('Where is the documentation?', 'Onde está a documentação?', 'Where is the documentation for v2?', '/wɛr ɪz ðə ˌdɑkjəmɛnˈteɪʃən/'),
            ch('Which version do we use?', 'Qual versão usamos?', 'Which version of Node do we use?', '/wɪtʃ ˈvɜrʒən du wi juz/'),
            ch("What's the edge case here?", 'Qual é o caso extremo aqui?', "What's the edge case here? Empty lists?", '/wʌts ði ɛdʒ keɪs hɪr/'),
            ch('Who owns this service?', 'Quem é dono deste serviço?', 'Who owns the payment service?', '/hu oʊnz ðɪs ˈsɜrvɪs/')
          ],
          exercises: [
            mcq('Escolha: "Where ___ the logs go?"', ['do', 'does', 'is'], 0, 'SO', '"The logs" é plural: do.'),
            ord('Monte a pergunta: "Como funciona o rollback?"', 'How does the rollback work?', 'SO', 'Wh- + does + sujeito + verbo base.'),
            cor('Why the test fails on Windows?', 'the test fails', 'does the test fail', 'SO', 'Falta o auxiliar: Why does the test fail? (o verbo volta à forma base).'),
            lis('Who owns this service', 'SO', '"Who" é o sujeito: sem auxiliar.')
          ]
        },
        business: {
          title: 'Esclarecendo um contrato',
          context: 'Em call com um fornecedor, você pergunta sobre prazos, custos e responsáveis.',
          chunks: [
            ch('When is the deliverable due?', 'Quando vence a entrega?', 'When is the first deliverable due?', '/wɛn ɪz ðə dɪˈlɪvərəbəl du/'),
            ch('How much does it cost per month?', 'Quanto custa por mês?', 'How much does the license cost per month?', '/haʊ mʌtʃ dʌz ɪt kɔst pɜr mʌnθ/'),
            ch('Who signs the contract?', 'Quem assina o contrato?', 'Who signs the contract on your side?', '/hu saɪnz ðə ˈkɑntrækt/'),
            ch('What does it include?', 'O que está incluso?', 'What does the package include?', '/wʌt dʌz ɪt ɪnˈklud/'),
            ch('Do you offer a discount?', 'Vocês oferecem desconto?', 'Do you offer a discount for annual plans?', '/du ju ˈɔfər ə ˈdɪskaʊnt/')
          ],
          exercises: [
            mcq('Qual pergunta está correta?', ['When the payment is due?', 'When is the payment due?', 'When does the payment due?'], 1, 'SO', 'Com "to be", inverta: When is + sujeito.'),
            fill('Complete: "What ___ your company do?"', 'does', 'SO', '"Your company" = it: does.'),
            cor('How much cost the service?', 'cost the service', 'does the service cost', 'SO', 'How much does the service cost?'),
            lis('Do you offer a discount', 'SO', 'Pergunta sim/não com "Do".')
          ]
        },
        travel: {
          title: 'Informações no aeroporto',
          context: 'No balcão de informações do aeroporto, você pergunta sobre portões, horários e preços.',
          chunks: [
            ch('Where is gate 12?', 'Onde fica o portão 12?', 'Excuse me, where is gate 12?', '/wɛr ɪz ɡeɪt twɛlv/'),
            ch('What time does boarding start?', 'Que horas começa o embarque?', 'What time does boarding start?', '/wʌt taɪm dʌz ˈbɔrdɪŋ stɑrt/'),
            ch('How long is the layover?', 'Quanto tempo dura a escala?', 'How long is the layover in Lisbon?', '/haʊ lɔŋ ɪz ðə ˈleɪˌoʊvər/'),
            ch('Where can I find a taxi?', 'Onde encontro um táxi?', 'Where can I find a taxi to downtown?', '/wɛr kæn aɪ faɪnd ə ˈtæksi/'),
            ch('Do I need a boarding pass?', 'Preciso de cartão de embarque?', 'Do I need a printed boarding pass?', '/du aɪ nid ə ˈbɔrdɪŋ pæs/')
          ],
          exercises: [
            mcq('Escolha: "What time ___ the flight arrive?"', ['do', 'does', 'is'], 1, 'SO', '"The flight" = it: does.'),
            ord('Monte a pergunta: "Onde posso encontrar um táxi?"', 'Where can I find a taxi?', 'SO', 'Modal "can" vai antes do sujeito.'),
            mcq('Qual pergunta está correta?', ['How much costs a ticket to Oxford?', 'How much does a ticket to Oxford cost?', 'How much a ticket to Oxford costs?'], 1, 'SO', 'How much + does + sujeito + verbo base.'),
            lis('How long is the layover', 'SO', '"Layover" = escala/conexão.')
          ]
        },
        academic: {
          title: 'Perguntas após a palestra',
          context: 'Na sessão de perguntas de um congresso, você quer entender melhor o método do palestrante.',
          chunks: [
            ch('How do you measure...?', 'Como você mede...?', 'How do you measure student engagement?', '/haʊ du ju ˈmɛʒər/'),
            ch('What does this variable mean?', 'O que essa variável significa?', 'What does this variable mean in your model?', '/wʌt dʌz ðɪs ˈvɛriəbəl min/'),
            ch('Where do the data come from?', 'De onde vêm os dados?', 'Where do the data come from?', '/wɛr du ðə ˈdeɪtə kʌm frʌm/'),
            ch('Why did you choose...?', 'Por que você escolheu...?', 'Why did you choose this framework?', '/waɪ dɪd ju tʃuz/'),
            ch('Can you clarify...?', 'Pode esclarecer...?', 'Can you clarify the second hypothesis?', '/kæn ju ˈklɛrəˌfaɪ/')
          ],
          exercises: [
            mcq('Qual pergunta está correta?', ['How you collect the data?', 'How do you collect the data?', 'How does you collect the data?'], 1, 'SO', 'Com "you": do.'),
            fill('Complete: "What ___ the abstract say about the sample?"', 'does', 'SO', '"The abstract" = it: does.'),
            cor('What this term means?', 'this term means', 'does this term mean', 'SO', 'What does this term mean? (auxiliar + verbo base).'),
            lis('Where do the data come from', 'SO', 'Em textos acadêmicos "data" costuma ser plural.')
          ]
        },
        pop: {
          title: 'Perguntando sobre a série',
          context: 'Um amigo gringo comenta uma série nova e você quer saber mais.',
          chunks: [
            ch("What's it about?", 'É sobre o quê?', "What's the show about?", '/wʌts ɪt əˈbaʊt/'),
            ch('Where can I watch it?', 'Onde posso assistir?', 'Where can I watch it in Brazil?', '/wɛr kæn aɪ wɑtʃ ɪt/'),
            ch('Who plays the main character?', 'Quem faz o protagonista?', 'Who plays the main character?', '/hu pleɪz ðə meɪn ˈkɛrɪktər/'),
            ch('How many seasons are there?', 'Quantas temporadas tem?', 'How many seasons are there?', '/haʊ ˈmɛni ˈsizənz ɑr ðɛr/'),
            ch('Do you like it?', 'Você gosta?', 'Do you like it so far?', '/du ju laɪk ɪt/')
          ],
          exercises: [
            mcq('Escolha: "When ___ the new season come out?"', ['do', 'does', 'is'], 1, 'SO', '"The new season" = it: does.'),
            ord('Monte a pergunta: "Do que você gosta nesse jogo?"', 'What do you like about this game?', 'SO', 'Wh- + do + you + verbo.'),
            cor('Where you watch your shows?', 'you', 'do you', 'SO', 'Falta o auxiliar: Where do you watch your shows?'),
            lis('Where can I watch it', 'SO', 'Modal "can" antes do sujeito.')
          ]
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
        contrast: 'Erro clássico de brasileiros: usar <strong>have</strong> para existência (<em>"Have many people here"</em>, tradução de "Tem muita gente aqui"). Em inglês, <em>have</em> precisa de um dono (<em>We have a new feature</em>). Para existência use <strong>There is</strong> (singular/incontável) e <strong>There are</strong> (plural). Quantidade: <strong>many</strong> com contáveis (many bugs), <strong>much</strong> com incontáveis (much time), <strong>a lot of</strong> com os dois.',
        chunks: [
          ch('There is a problem with...', 'Há um problema com...', 'There is a problem with the printer.', '/ðɛr ɪz ə ˈprɑbləm wɪð/'),
          ch('There are several options.', 'Existem várias opções.', 'There are several options on the menu.', '/ðɛr ɑr ˈsɛvrəl ˈɑpʃənz/'),
          ch('Is there any update?', 'Há alguma atualização?', 'Is there any update on the order?', '/ɪz ðɛr ˈɛni ˈʌpˌdeɪt/'),
          ch('We have a new feature.', 'Nós temos um novo recurso.', 'We have a new feature for you.', '/wi hæv ə nu ˈfitʃər/'),
          ch('A lot of / many / much', 'Muito(s)', "There isn't much time, but there are many ideas.", '/ə lɑt əv/ /ˈmɛni/ /mʌtʃ/'),
          ch('Available / Out of stock', 'Disponível / Fora de estoque', 'This size is out of stock.', '/əˈveɪləbəl/ /aʊt əv stɑk/')
        ],
        exercises: [
          cor('Have three bugs in this code.', 'Have', 'There are', 'PT', 'Existência no plural: There are. "Have" exige um dono.'),
          mcq('Escolha: "___ any coffee left in the kitchen?"', ['Have', 'Is there', 'Are there'], 1, 'PT', 'Coffee é incontável: Is there any coffee?'),
          fill('Complete: "There ___ two files in the folder."', 'are', 'SO', 'Plural (two files): there are.'),
          mcq('Escolha: "We don\'t have ___ time."', ['many', 'much', 'a few'], 1, 'CO', '"Time" é incontável: much.'),
          ord('Monte a frase: "Há uma reunião às 3."', 'There is a meeting at 3 PM.', 'PT', 'Existência no singular: There is.'),
          lis('There are several options', 'PT', '"Existem várias opções" sem usar "have".')
        ]
      },
      practice: {
        tech: {
          title: 'Revisando o backlog',
          context: 'Na reunião de planejamento, você diz o que existe no backlog e no código legado.',
          chunks: [
            ch('There are five open tickets.', 'Há cinco tickets abertos.', 'There are five open tickets for this sprint.', '/ðɛr ɑr faɪv ˈoʊpən ˈtɪkɪts/'),
            ch('There is a bottleneck in...', 'Há um gargalo em...', 'There is a bottleneck in the database.', '/ðɛr ɪz ə ˈbɑtəlˌnɛk ɪn/'),
            ch('There is a lot of legacy code.', 'Há muito código legado.', 'There is a lot of legacy code in this module.', '/ðɛr ɪz ə lɑt əv ˈlɛɡəsi koʊd/'),
            ch('Are there any blockers?', 'Há algum impedimento?', 'Are there any blockers today?', '/ɑr ðɛr ˈɛni ˈblɑkərz/'),
            ch("There aren't many tests.", 'Não há muitos testes.', "There aren't many tests for this part.", '/ðɛr ɑrnt ˈmɛni tɛsts/')
          ],
          exercises: [
            mcq('Como dizer "Tem um bug no login"?', ['Have a bug in the login.', 'There is a bug in the login.', 'There are a bug in the login.'], 1, 'PT', 'Existência no singular: There is.'),
            fill('Complete: "___ there any blockers today?"', 'Are', 'SO', '"Blockers" é plural: Are there...?'),
            cor('Have a lot of legacy code here.', 'Have', 'There is', 'PT', 'Existência: There is a lot of legacy code (code é incontável).', ["There's"]),
            lis('There is a bottleneck in the database', 'PT', '"Bottleneck" = gargalo.')
          ]
        },
        business: {
          title: 'Status do estoque e da equipe',
          context: 'O diretor pergunta o que existe hoje em estoque, na equipe e na agenda.',
          chunks: [
            ch('There are three new hires.', 'Há três contratações novas.', 'There are three new hires this month.', '/ðɛr ɑr θri nu haɪərz/'),
            ch('There is a follow-up meeting.', 'Há uma reunião de acompanhamento.', 'There is a follow-up meeting on Friday.', '/ðɛr ɪz ə ˈfɑloʊˌʌp ˈmitɪŋ/'),
            ch('We have enough stock.', 'Temos estoque suficiente.', 'We have enough stock for two weeks.', '/wi hæv ɪˈnʌf stɑk/'),
            ch('Is there a budget for...?', 'Há orçamento para...?', 'Is there a budget for training?', '/ɪz ðɛr ə ˈbʌdʒɪt fɔr/'),
            ch("There isn't much demand.", 'Não há muita demanda.', "There isn't much demand in January.", '/ðɛr ˈɪzənt mʌtʃ dɪˈmænd/')
          ],
          exercises: [
            mcq('Escolha: "___ many items out of stock."', ['Have', 'There is', 'There are'], 2, 'PT', 'Plural: There are.'),
            fill('Complete: "There isn\'t ___ money left in the budget." (muito)', 'much', 'CO', '"Money" é incontável: much.'),
            cor('Have a meeting at 3 PM with the board.', 'Have', 'There is', 'PT', 'Existência: There is a meeting... (ou "We have a meeting", com dono).', ["There's", 'We have']),
            lis('Is there a budget for training', 'PT', 'Pergunta de existência: Is there...?')
          ]
        },
        travel: {
          title: 'O que tem no hotel?',
          context: 'Você pergunta na recepção o que existe no hotel e no bairro.',
          chunks: [
            ch('Is there a pharmacy near here?', 'Tem farmácia aqui perto?', 'Is there a pharmacy near here?', '/ɪz ðɛr ə ˈfɑrməsi nɪr hɪr/'),
            ch('There is complimentary breakfast.', 'Há café da manhã cortesia.', 'There is complimentary breakfast until 10.', '/ðɛr ɪz ˌkɑmpləˈmɛntəri ˈbrɛkfəst/'),
            ch('Are there any rooms available?', 'Há quartos disponíveis?', 'Are there any rooms available tonight?', '/ɑr ðɛr ˈɛni rumz əˈveɪləbəl/'),
            ch('There is a shuttle to the airport.', 'Há traslado para o aeroporto.', 'There is a free shuttle to the airport.', '/ðɛr ɪz ə ˈʃʌtəl tu ði ˈɛrˌpɔrt/'),
            ch('The room has a balcony.', 'O quarto tem varanda.', 'The room has a balcony and a minibar.', '/ðə rum hæz ə ˈbælkəni/')
          ],
          exercises: [
            mcq('Como perguntar "Tem wi-fi no quarto?"', ['Have wi-fi in the room?', 'Is there wi-fi in the room?', 'There is wi-fi in the room?'], 1, 'PT', 'Pergunta de existência: Is there...?'),
            mcq('Qual frase usa "have" corretamente (com dono)?', ['Have a pool here.', 'The hotel has a pool.', 'Has a pool in the hotel.'], 1, 'PT', '"Have/has" precisa de um dono: the hotel has.'),
            cor('Have a lot of tourists in July.', 'Have', 'There are', 'PT', 'Existência no plural: There are a lot of tourists.'),
            lis('Is there a pharmacy near here', 'PT', '"Tem... aqui perto?" = Is there... near here?')
          ]
        },
        academic: {
          title: 'Descrevendo o corpus da pesquisa',
          context: 'Você apresenta os dados do seu estudo: quantos participantes, quantos textos, o que falta.',
          chunks: [
            ch('There are 40 participants.', 'Há 40 participantes.', 'There are 40 participants in the study.', '/ðɛr ɑr ˈfɔrti pɑrˈtɪsəpənts/'),
            ch('There is little data on...', 'Há poucos dados sobre...', 'There is little data on rural schools.', '/ðɛr ɪz ˈlɪtəl ˈdeɪtə ɑn/'),
            ch('There is a gap in the literature.', 'Há uma lacuna na literatura.', 'There is a gap in the literature on this topic.', '/ðɛr ɪz ə ɡæp ɪn ðə ˈlɪtərətʃər/'),
            ch('Are there any limitations?', 'Há limitações?', 'Are there any limitations in the sample?', '/ɑr ðɛr ˈɛni ˌlɪməˈteɪʃənz/'),
            ch('The study has two parts.', 'O estudo tem duas partes.', 'The study has two parts and a pilot.', '/ðə ˈstʌdi hæz tu pɑrts/')
          ],
          exercises: [
            mcq('Escolha: "___ a gap in the literature on this topic."', ['Has', 'There is', 'There are'], 1, 'PT', 'Existência no singular: There is.'),
            fill('Complete: "How ___ participants are there?"', 'many', 'CO', '"Participants" é contável: many.'),
            cor('Have few studies on this subject.', 'Have', 'There are', 'PT', 'Existência no plural: There are few studies.'),
            lis('There are forty participants in the study', 'PT', 'Existência no plural.')
          ]
        },
        pop: {
          title: 'Compras e rolês',
          context: 'Você está num shopping nos EUA e conversa com um vendedor e com amigos.',
          chunks: [
            ch('Is there a smaller size?', 'Tem um tamanho menor?', 'Is there a smaller size in black?', '/ɪz ðɛr ə ˈsmɔlər saɪz/'),
            ch("It's out of stock.", 'Está esgotado.', "Sorry, it's out of stock.", '/ɪts aʊt əv stɑk/'),
            ch('There are a lot of people.', 'Tem muita gente.', 'There are a lot of people at the mall today.', '/ðɛr ɑr ə lɑt əv ˈpipəl/'),
            ch("Let's grab a bite.", 'Vamos comer alguma coisa.', "There is a food court. Let's grab a bite.", '/lɛts ɡræb ə baɪt/'),
            ch('Do you have this in blue?', 'Vocês têm isso em azul?', 'Do you have this in blue?', '/du ju hæv ðɪs ɪn blu/')
          ],
          exercises: [
            mcq('Como dizer "Tem muita gente aqui"?', ['Have many people here.', 'There are a lot of people here.', 'There is a lot of people here.'], 1, 'PT', '"People" é plural: There are.'),
            fill('Complete: "There ___ a great pizza place near here."', 'is', 'SO', 'Singular: there is.', ["'s"]),
            cor('Have a new game in the store.', 'Have', 'There is', 'PT', 'Existência: There is a new game...', ["There's"]),
            lis('There are a lot of people here', 'PT', 'Sem "have" para existência.')
          ]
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
        contrast: 'Estrutura: <strong>sujeito + am/is/are + verbo-ing</strong> (<em>I am working</em>). Serve para ações em andamento e planos já marcados (<em>I\'m meeting Ana tomorrow</em>). Atenção aos <strong>stative verbs</strong> (estado mental ou posse: know, understand, want, need, like, have no sentido de posse): eles <strong>não</strong> vão para o -ing. Diga <em>I understand now</em>, nunca <em>I am understanding now</em>.',
        chunks: [
          ch("I'm currently working on...", 'No momento estou trabalhando em...', "I'm currently working on a new project.", '/aɪm ˈkɜrəntli ˈwɜrkɪŋ ɑn/'),
          ch('We are waiting for confirmation.', 'Estamos aguardando confirmação.', 'We are waiting for confirmation from the client.', '/wi ɑr ˈweɪtɪŋ fɔr ˌkɑnfərˈmeɪʃən/'),
          ch("I'm looking into it.", 'Estou verificando isso.', "Thanks for the report, I'm looking into it.", '/aɪm ˈlʊkɪŋ ˈɪntu ɪt/'),
          ch('Right now / At the moment', 'Agora mesmo / No momento', "She's in a meeting right now.", '/raɪt naʊ/ /æt ðə ˈmoʊmənt/'),
          ch('Are you available now?', 'Você está disponível agora?', 'Are you available now for a quick call?', '/ɑr ju əˈveɪləbəl naʊ/'),
          ch("I'm running late.", 'Estou atrasado.', "Sorry, I'm running late. Ten minutes!", '/aɪm ˈrʌnɪŋ leɪt/')
        ],
        exercises: [
          mcq('Qual frase está correta?', ['I am knowing the answer now.', 'I know the answer now.', 'I knowing the answer now.'], 1, 'TA', '"Know" é stative verb: não vai para o -ing.'),
          fill('Complete com "check": "Please hold on, the technician ___ the server right now."', 'is checking', 'TA', 'Ação acontecendo agora: is + checking.', ["'s checking"]),
          cor('I am needing more time.', 'needing', 'need', 'TA', '"Need" é stative: I need more time.'),
          fill('Complete com "wait": "We ___ for confirmation."', 'are waiting', 'TA', 'Ação em andamento: are + waiting.', ["'re waiting"]),
          ord('Monte a frase: "Ela está falando com o cliente agora."', 'She is talking to the client now.', 'TA', 'is + verbo-ing.'),
          lis('I am looking into it', 'CO', '"Look into" = verificar, investigar.')
        ]
      },
      practice: {
        tech: {
          title: 'Status no chat durante um incidente',
          context: 'O site está lento e o time quer saber, no chat, o que cada um está fazendo agora.',
          chunks: [
            ch("I'm troubleshooting the issue.", 'Estou investigando o problema.', "I'm troubleshooting the login issue.", '/aɪm ˈtrʌbəlˌʃutɪŋ ði ˈɪʃu/'),
            ch("We're rolling back the release.", 'Estamos revertendo a versão.', "We're rolling back the release now.", '/wɪr ˈroʊlɪŋ bæk ðə rɪˈlis/'),
            ch("The server isn't responding.", 'O servidor não está respondendo.', "The server isn't responding again.", '/ðə ˈsɜrvər ˈɪzənt rɪˈspɑndɪŋ/'),
            ch("I'm restarting the service.", 'Estou reiniciando o serviço.', "I'm restarting the service, give me a minute.", '/aɪm riˈstɑrtɪŋ ðə ˈsɜrvɪs/'),
            ch('Is anyone working on this?', 'Alguém está trabalhando nisso?', 'Is anyone working on this ticket?', '/ɪz ˈɛniˌwʌn ˈwɜrkɪŋ ɑn ðɪs/')
          ],
          exercises: [
            fill('Complete com "deploy": "Wait, Ana ___ the hotfix right now."', 'is deploying', 'TA', 'Agora: is + deploying.', ["'s deploying"]),
            mcq('Qual frase está correta?', ["I'm understanding the error now.", 'I understand the error now.', 'I understanding the error now.'], 1, 'TA', '"Understand" é stative verb.'),
            cor('We is rolling back the release.', 'is', 'are', 'SO', 'Com "we": are rolling back.'),
            lis('We are rolling back the release', 'TA', '"Roll back" = reverter.')
          ]
        },
        business: {
          title: 'Atualizando o chefe por mensagem',
          context: 'Seu gestor pergunta como está a negociação e o que você está fazendo agora.',
          chunks: [
            ch("I'm preparing the proposal.", 'Estou preparando a proposta.', "I'm preparing the proposal for Acme.", '/aɪm prɪˈpɛrɪŋ ðə prəˈpoʊzəl/'),
            ch("We're negotiating the price.", 'Estamos negociando o preço.', "We're negotiating the price this week.", '/wɪr nɪˈɡoʊʃiˌeɪtɪŋ ðə praɪs/'),
            ch('The client is reviewing the contract.', 'O cliente está revisando o contrato.', 'The client is reviewing the contract now.', '/ðə ˈklaɪənt ɪz rɪˈvjuɪŋ ðə ˈkɑntrækt/'),
            ch("I'm meeting them tomorrow.", 'Vou me encontrar com eles amanhã.', "I'm meeting them tomorrow at 10.", '/aɪm ˈmitɪŋ ðɛm təˈmɑroʊ/'),
            ch("I'm on a call.", 'Estou numa ligação.', "Can I call you back? I'm on a call.", '/aɪm ɑn ə kɔl/')
          ],
          exercises: [
            fill('Complete com "review": "Legal ___ the contract at the moment."', 'is reviewing', 'TA', '"Legal" (o jurídico) = it: is reviewing.', ["'s reviewing"]),
            mcq('Escolha: "We ___ a new supplier this month." (plano em andamento)', ['are testing', 'testing', 'are test'], 0, 'TA', 'are + verbo-ing.'),
            cor('I am wanting a better deal.', 'wanting', 'want', 'TA', '"Want" é stative: I want a better deal.'),
            lis('I am meeting the client tomorrow', 'TA', 'Compromisso marcado também usa Present Continuous.')
          ]
        },
        travel: {
          title: 'Mensagens durante a viagem',
          context: 'Você manda mensagens contando onde está e o que está fazendo na viagem.',
          chunks: [
            ch("We're boarding now.", 'Estamos embarcando agora.', "We're boarding now. See you in Lisbon!", '/wɪr ˈbɔrdɪŋ naʊ/'),
            ch("I'm waiting at the gate.", 'Estou esperando no portão.', "I'm waiting at gate 5.", '/aɪm ˈweɪtɪŋ æt ðə ɡeɪt/'),
            ch("We're staying at...", 'Estamos hospedados no...', "We're staying at a hotel downtown.", '/wɪr ˈsteɪɪŋ æt/'),
            ch("It's raining here.", 'Está chovendo aqui.', "It's raining here in London.", '/ɪts ˈreɪnɪŋ hɪr/'),
            ch("The flight is boarding.", 'O voo está embarcando.', 'Flight 302 is now boarding.', '/ðə flaɪt ɪz ˈbɔrdɪŋ/')
          ],
          exercises: [
            fill('Complete com "stay": "We ___ at a small hotel near the beach."', 'are staying', 'TA', 'Situação temporária: are staying.', ["'re staying"]),
            mcq('Qual frase está correta?', ['I am having a passport.', 'I have a passport.', 'I having a passport.'], 1, 'TA', '"Have" com sentido de posse não vai para o -ing.'),
            cor('It is rain a lot today.', 'rain', 'raining', 'TA', 'is + verbo-ing: It is raining.'),
            lis('We are waiting at the gate', 'TA', 'Ação em andamento.')
          ]
        },
        academic: {
          title: 'O que você está pesquisando agora?',
          context: 'No café do congresso, alguém pergunta em que você está trabalhando neste semestre.',
          chunks: [
            ch("I'm writing my thesis.", 'Estou escrevendo minha tese.', "I'm writing my thesis this year.", '/aɪm ˈraɪtɪŋ maɪ ˈθisɪs/'),
            ch("I'm analyzing the data.", 'Estou analisando os dados.', "I'm analyzing the interview data.", '/aɪm ˈænəˌlaɪzɪŋ ðə ˈdeɪtə/'),
            ch("We're testing a hypothesis.", 'Estamos testando uma hipótese.', "We're testing a new hypothesis.", '/wɪr ˈtɛstɪŋ ə haɪˈpɑθəsɪs/'),
            ch("I'm reading about...", 'Estou lendo sobre...', "I'm reading about research methods.", '/aɪm ˈridɪŋ əˈbaʊt/'),
            ch("She's teaching this semester.", 'Ela está dando aula este semestre.', "She's teaching statistics this semester.", '/ʃiz ˈtitʃɪŋ ðɪs ˈsɛməstər/')
          ],
          exercises: [
            fill('Complete com "collect": "My team ___ data in two schools this month."', 'is collecting', 'TA', '"My team" = it: is collecting.', ["'s collecting", 'are collecting']),
            mcq('Qual frase está correta?', ['I am believing this method works.', 'I believe this method works.', 'I believing this method works.'], 1, 'TA', '"Believe" é stative verb.'),
            cor('We are test a new hypothesis.', 'test', 'testing', 'TA', 'are + verbo-ing: are testing.'),
            lis('I am writing my thesis this year', 'TA', 'Ação em andamento (período atual).')
          ]
        },
        pop: {
          title: 'O que você está fazendo?',
          context: 'Um amigo manda mensagem perguntando o que você está fazendo agora.',
          chunks: [
            ch("I'm watching the new season.", 'Estou vendo a nova temporada.', "I'm watching the new season of The Bear.", '/aɪm ˈwɑtʃɪŋ ðə nu ˈsizən/'),
            ch("I'm playing online.", 'Estou jogando online.', "I'm playing online with my cousins.", '/aɪm ˈpleɪɪŋ ˌɑnˈlaɪn/'),
            ch("I'm just chilling.", 'Só estou relaxando.', "Nothing much, I'm just chilling.", '/aɪm dʒʌst ˈtʃɪlɪŋ/'),
            ch("I'm heading out.", 'Estou saindo.', "I'm heading out now, see you!", '/aɪm ˈhɛdɪŋ aʊt/'),
            ch('What are you up to?', 'O que você está fazendo?', 'Hey! What are you up to?', '/wʌt ɑr ju ʌp tu/')
          ],
          exercises: [
            fill('Complete com "watch": "Shh! We ___ the final episode."', 'are watching', 'TA', 'Agora: are watching.', ["'re watching"]),
            mcq('Qual frase está correta?', ['I am loving this song.', 'I love this song.', 'I loving this song.'], 1, 'TA', 'No inglês padrão "love" é stative (o slogan "I\'m lovin\' it" é publicidade).'),
            cor('What you are doing now?', 'you are', 'are you', 'SO', 'Pergunta inverte: What are you doing now?'),
            lis('What are you up to', 'CO', '"What are you up to?" = o que você está fazendo?')
          ]
        }
      }
    }
  ],
  exam: {
    passScore: 75,
    questions: [
      fill('Complete: "She ___ an analyst and she lives in London."', 'is', 'SO', 'Verbo to be com she: is.'),
      ord('Traduza montando a frase: "Existem dois arquivos na pasta."', 'There are two files in the folder.', 'PT', 'Existência no plural: There are.'),
      mcq('Escolha: "What ___ your team do every morning?"', ['do', 'does', 'is'], 1, 'SO', '"Your team" = it: does.'),
      mcq('O que significa "I need to attend a conference"?', ['Preciso atender uma conferência.', 'Preciso participar de uma conferência.', 'Preciso organizar uma conferência.'], 1, 'FF', '"Attend" = participar/frequentar.'),
      cor('Have a meeting at 3 PM.', 'Have', 'There is', 'PT', 'Existência: There is a meeting (ou We have a meeting).', ["There's", 'We have']),
      fill('Complete com "update": "Look! The system ___ automatically."', 'is updating', 'TA', 'Agora: is + updating.', ["'s updating"]),
      mcq('Qual opção está ERRADA?', ['I am 30 years old.', 'I have 30 years.', 'She is 25.'], 1, 'PT', 'Idade usa to be. "I have 30 years" é tradução literal.'),
      ord('Ordene a pergunta:', 'How much does it cost?', 'SO', 'Wh- + does + sujeito + verbo base.'),
      fill('Complete com "not / understand": "They ___ the instructions yet."', "don't understand", 'TA', 'Negativa no presente com they: don\'t + verbo. Understand é stative.', ['do not understand']),
      wr('Escreva 2 frases: seu nome, sua área e o que você está estudando agora.', [["i'm", 'i am', 'my name is'], ['work', 'study', 'student', 'developer', 'manager', 'engineer', 'analyst', 'researcher', 'teacher'], ['-ing']], 10, "I'm Carlos and I work in technology. I'm currently studying English.", 'TA', 'Precisa de: apresentação (I\'m / My name is), área (work / study...) e uma ação agora com -ing.')
    ]
  }
};
