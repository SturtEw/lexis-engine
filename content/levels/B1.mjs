import { mcq, fill, ord, cor, lis, wr, ch } from '../lib.mjs';

export default {
  level: 'B1',
  title: 'Intermediário: conexão de ideias e fluência operacional',
  modules: [
    // ───────────────────────── B1.1 ─────────────────────────
    {
      code: 'B1.1',
      title: 'A ponte entre passado e presente (Present Perfect)',
      recap: 'Tempo <strong>fechado</strong> (yesterday, in 2022) = Simple Past. Tempo <strong>aberto</strong>, experiência ou resultado que importa agora = <strong>have/has + particípio</strong>. Duração até hoje: <strong>for</strong> (período) / <strong>since</strong> (ponto de partida).',
      core: {
        title: 'Present Perfect sem medo',
        context: 'Você atualiza o status de projetos, fala de experiências e de resultados recentes sem dizer a data.',
        contrast: 'Este é o maior gargalo de quem fala português: não temos um tempo equivalente. Use <strong>Simple Past</strong> quando o tempo está <strong>morto/fechado</strong> (<em>yesterday, in 2022, last night</em>). Use <strong>Present Perfect (have/has + particípio)</strong> quando: 1) a ação ocorreu em tempo <strong>indefinido</strong> (<em>I have visited Tokyo</em>); 2) começou no passado e <strong>continua agora</strong> (<em>We have used this tool for 3 years</em>, onde o português diz "usamos há 3 anos"); 3) acabou de acontecer com impacto no agora (<em>I\'ve just finished the report</em>). <strong>For</strong> = duração (for five years); <strong>since</strong> = ponto de partida (since 2023).',
        chunks: [
          ch('Have you ever...?', 'Você já... (alguma vez)?', 'Have you ever worked abroad?', '/hæv ju ˈɛvər/'),
          ch("We've just deployed...", 'Acabamos de lançar...', "We've just deployed the new version.", '/wiv dʒʌst dɪˈplɔɪd/'),
          ch("I haven't had the chance to... yet.", 'Ainda não tive a chance de...', "I haven't had the chance to read it yet.", '/aɪ ˈhævənt hæd ðə tʃæns tu ... jɛt/'),
          ch("So far, we've achieved...", 'Até agora, alcançamos...', "So far, we've achieved 80% of the goal.", '/soʊ fɑr wiv əˈtʃivd/'),
          ch('Since last month / For two weeks', 'Desde o mês passado / Há duas semanas', "I've been here since last month.", '/sɪns læst mʌnθ/ /fɔr tu wiks/'),
          ch('Already / Yet', 'Já / Ainda (não)', "Have you finished yet? Yes, I've already finished.", '/ɔlˈrɛdi/ /jɛt/')
        ],
        exercises: [
          fill('Complete com "work": "I ___ here since 2023." (ainda trabalho)', 'have worked', 'TA', 'Começou no passado e continua: have worked.', ["'ve worked", 'have been working', "'ve been working"]),
          fill('Complete com "lead": "...and last year I ___ two major projects."', 'led', 'TA', '"Last year" é tempo fechado: Simple Past (led).'),
          cor('I live in this city since five years.', 'live', 'have lived', 'PT', 'Ação que continua: Present Perfect. E duração usa "for": I have lived here for five years.', ["'ve lived"]),
          mcq('Escolha: "I have lived here ___ five years."', ['since', 'for', 'during'], 1, 'PT', 'Duração (um período): for. Since = ponto de partida.'),
          mcq('Qual frase está correta?', ['I have seen that movie yesterday.', 'I saw that movie yesterday.', 'I have saw that movie yesterday.'], 1, 'TA', '"Yesterday" (tempo fechado) pede Simple Past.'),
          lis('Have you ever worked abroad', 'TA', 'Experiência de vida: Present Perfect com "ever".')
        ]
      },
      practice: {
        tech: {
          title: 'Status do sprint no meio da semana',
          context: 'No meio da sprint, o gerente pergunta o que o time já entregou e o que ainda falta.',
          chunks: [
            ch("We've merged the pull request.", 'Já fizemos o merge do PR.', "We've merged the pull request for the login.", '/wiv mɜrdʒd ðə pʊl rɪˈkwɛst/'),
            ch("I haven't tested it yet.", 'Ainda não testei.', "I haven't tested it on Android yet.", '/aɪ ˈhævənt ˈtɛstɪd ɪt jɛt/'),
            ch('The bug has come back.', 'O bug voltou.', 'The timeout bug has come back.', '/ðə bʌɡ hæz kʌm bæk/'),
            ch("We've used Kubernetes for two years.", 'Usamos Kubernetes há dois anos.', "We've used Kubernetes for two years.", '/wiv juzd ˌkubərˈnɛtɪs fɔr tu jɪrz/'),
            ch('Has anyone seen this error?', 'Alguém já viu esse erro?', 'Has anyone seen this error before?', '/hæz ˈɛniˌwʌn sin ðɪs ˈɛrər/')
          ],
          exercises: [
            mcq('Escolha: "We ___ this library since 2021."', ['use', 'have used', 'used'], 1, 'PT', 'Continua até hoje: have used. Em português, "usamos desde 2021" (presente).'),
            fill('Complete com "fix": "Good news: Ana ___ just ___ the bug." (use: has ... fixed)', 'has fixed', 'TA', 'Resultado recente: has (just) fixed.', ['has just fixed', "'s just fixed", "'s fixed"]),
            cor('We have deployed the hotfix last night.', 'have deployed', 'deployed', 'TA', '"Last night" é tempo fechado: Simple Past.'),
            lis('Has anyone seen this error before', 'TA', 'Experiência indefinida: Present Perfect.')
          ]
        },
        business: {
          title: 'Atualização para os investidores',
          context: 'Você abre a reunião trimestral resumindo o que a empresa conquistou até agora.',
          chunks: [
            ch("We've grown 30% this year.", 'Crescemos 30% este ano.', "We've grown 30% this year so far.", '/wiv ɡroʊn ˈθɜrti pərˈsɛnt ðɪs jɪr/'),
            ch("We've signed three new clients.", 'Fechamos três novos clientes.', "This quarter we've signed three new clients.", '/wiv saɪnd θri nu ˈklaɪənts/'),
            ch("Sales haven't picked up yet.", 'As vendas ainda não reagiram.', "Sales in Europe haven't picked up yet.", '/seɪlz ˈhævənt pɪkt ʌp jɛt/'),
            ch('Since we launched...', 'Desde que lançamos...', 'Since we launched, revenue has doubled.', '/sɪns wi lɔntʃt/'),
            ch('Our bottom line has improved.', 'Nosso resultado final melhorou.', 'Our bottom line has improved since May.', '/ˈaʊər ˈbɑtəm laɪn hæz ɪmˈpruvd/')
          ],
          exercises: [
            mcq('Escolha: "Revenue ___ since we launched the new plan."', ['doubled', 'has doubled', 'doubles'], 1, 'TA', '"Since" + resultado até hoje: has doubled.'),
            fill('Complete: "How long ___ you worked with this supplier?"', 'have', 'TA', 'Duração até agora: How long have you worked...?'),
            cor('I work in this company for ten years.', 'work', 'have worked', 'PT', 'Duração até hoje: I have worked here for ten years.', ["'ve worked", 'have been working']),
            lis('We have signed three new clients this quarter', 'TA', '"This quarter" ainda não acabou: Present Perfect.')
          ]
        },
        travel: {
          title: 'Experiências de viagem',
          context: 'No hostel, outros viajantes perguntam por onde você já passou.',
          chunks: [
            ch('Have you ever been to...?', 'Você já foi a...?', 'Have you ever been to Japan?', '/hæv ju ˈɛvər bɪn tu/'),
            ch("I've never tried...", 'Nunca experimentei...', "I've never tried Ethiopian food.", '/aɪv ˈnɛvər traɪd/'),
            ch("We've just checked in.", 'Acabamos de fazer check-in.', "We've just checked in, the room is great.", '/wiv dʒʌst tʃɛkt ɪn/'),
            ch("I've lost my wallet.", 'Perdi minha carteira.', "Help! I've lost my wallet.", '/aɪv lɔst maɪ ˈwɑlɪt/'),
            ch("We've been here for a week.", 'Estamos aqui há uma semana.', "We've been here for a week now.", '/wiv bɪn hɪr fɔr ə wik/')
          ],
          exercises: [
            mcq('Como dizer "Estamos aqui há três dias"?', ['We are here for three days.', 'We have been here for three days.', 'We are here since three days.'], 1, 'PT', 'Continua até agora: have been... for.'),
            fill('Complete com "be": "Have you ever ___ to Peru?"', 'been', 'TA', 'Experiência de viagem: have been to.'),
            cor('I have went to Rome twice.', 'went', 'been', 'TA', 'Particípio: have been (ou have gone).', ['gone']),
            lis('I have never tried Ethiopian food', 'TA', 'Experiência: Present Perfect com never.')
          ]
        },
        academic: {
          title: 'Revisão de literatura',
          context: 'No capítulo de revisão, você resume o que a pesquisa já mostrou até hoje.',
          chunks: [
            ch('Several studies have shown...', 'Vários estudos mostraram...', 'Several studies have shown a strong link.', '/ˈsɛvrəl ˈstʌdiz hæv ʃoʊn/'),
            ch('Little research has examined...', 'Poucas pesquisas examinaram...', 'Little research has examined rural areas.', '/ˈlɪtəl ˈrisɜrtʃ hæz ɪɡˈzæmɪnd/'),
            ch('Since the 1990s', 'Desde os anos 1990', 'Since the 1990s, the field has grown.', '/sɪns ðə ˌnaɪnˈtinˈnaɪntiz/'),
            ch('To date', 'Até o momento', 'To date, no study has tested this.', '/tu deɪt/'),
            ch('Findings', 'Resultados / achados', 'These findings have changed the debate.', '/ˈfaɪndɪŋz/')
          ],
          exercises: [
            mcq('Escolha: "To date, no study ___ this effect in children."', ['tested', 'has tested', 'tests'], 1, 'TA', '"To date" = até hoje: Present Perfect.'),
            fill('Complete: "Research on this topic has grown ___ 2010."', 'since', 'PT', 'Ponto de partida: since.'),
            cor('Smith has published the first study in 1998.', 'has published', 'published', 'TA', 'Data fechada (1998): Simple Past.'),
            lis('Several studies have shown a strong link', 'TA', 'Resultado acumulado: have shown.')
          ]
        },
        pop: {
          title: 'Você já viu essa série?',
          context: 'Amigos conversam sobre séries, filmes e jogos que já viram (ou não).',
          chunks: [
            ch('Have you seen...?', 'Você já viu...?', 'Have you seen the new Dune?', '/hæv ju sin/'),
            ch("I haven't watched it yet.", 'Ainda não assisti.', "No spoilers, I haven't watched it yet!", '/aɪ ˈhævənt wɑtʃt ɪt jɛt/'),
            ch("I've just finished...", 'Acabei de terminar...', "I've just finished season 3.", '/aɪv dʒʌst ˈfɪnɪʃt/'),
            ch("I've been a fan since...", 'Sou fã desde...', "I've been a fan since the first album.", '/aɪv bɪn ə fæn sɪns/'),
            ch('Plot twist', 'Reviravolta', 'That plot twist was crazy!', '/plɑt twɪst/')
          ],
          exercises: [
            mcq('Como dizer "Sou fã dessa banda há dez anos"?', ["I'm a fan of this band for ten years.", "I've been a fan of this band for ten years.", "I was a fan of this band since ten years."], 1, 'PT', 'Continua até hoje: have been... for.'),
            fill('Complete com "finish": "I\'ve just ___ the game!"', 'finished', 'TA', 'Particípio regular: finished.'),
            cor('Did you ever play Zelda?', 'Did you ever play', 'Have you ever played', 'TA', 'Experiência de vida: Have you ever played...?'),
            lis('I have not watched it yet', 'TA', '"Yet" no fim de negativas e perguntas.')
          ]
        }
      }
    },
    // ───────────────────────── B1.2 ─────────────────────────
    {
      code: 'B1.2',
      title: 'Narrativas e interrupções (Past Continuous + Simple Past)',
      recap: 'Ação longa de fundo: <strong>was/were + -ing</strong>. Ação curta que interrompe: <strong>Simple Past</strong>. <em>We <strong>were testing</strong> the gateway when the API <strong>crashed</strong>.</em>',
      core: {
        title: 'Conte o que estava acontecendo',
        context: 'Você explica o contexto de uma falha, um acidente ou uma situação inesperada.',
        contrast: 'O português usa o imperfeito (<em>"estávamos testando"</em>) e o perfeito (<em>"caiu"</em>). Em inglês: ação longa de fundo = <strong>Past Continuous</strong> (<em>was/were + -ing</em>); ação pontual que interrompe = <strong>Simple Past</strong>. <em>We were testing the payment gateway when the API crashed.</em> Use <strong>while</strong> com a ação longa e <strong>when</strong> com a pontual. Stative verbs continuam sem -ing (<em>I knew</em>, não "I was knowing").',
        chunks: [
          ch('While we were discussing...', 'Enquanto discutíamos...', 'While we were discussing the budget, the CEO came in.', '/waɪl wi wɜr dɪˈskʌsɪŋ/'),
          ch('All of a sudden / Suddenly', 'De repente', 'All of a sudden, the lights went out.', '/ɔl əv ə ˈsʌdən/ /ˈsʌdənli/'),
          ch('As soon as', 'Assim que', 'As soon as I saw the email, I called you.', '/æz sun æz/'),
          ch('By the time', 'Quando / no momento em que', 'By the time we arrived, the show was over.', '/baɪ ðə taɪm/'),
          ch('I was in the middle of...', 'Eu estava no meio de...', 'I was in the middle of a call when it happened.', '/aɪ wʌz ɪn ðə ˈmɪdəl əv/'),
          ch('What were you doing when...?', 'O que você estava fazendo quando...?', 'What were you doing when the alarm rang?', '/wʌt wɜr ju ˈduɪŋ wɛn/')
        ],
        exercises: [
          fill('Complete com "drive": "I ___ home when you called me."', 'was driving', 'TA', 'Ação de fundo: was driving; interrupção: called.'),
          mcq('Escolha: "We were testing the gateway when the API ___."', ['was crashing', 'crashed', 'crashes'], 1, 'TA', 'Ação pontual que interrompe: Simple Past.'),
          mcq('Escolha: "___ I was cooking, my phone rang."', ['While', 'During', 'When'], 0, 'SO', '"While" + ação longa (was cooking).'),
          cor('When I arrived, they were have dinner.', 'were have', 'were having', 'TA', 'Past Continuous: were + verbo-ing.'),
          ord('Monte a frase: "O que você estava fazendo quando a luz acabou?"', 'What were you doing when the power went out?', 'SO', 'Pergunta: What + were + sujeito + -ing.'),
          lis('All of a sudden the lights went out', 'CO', '"All of a sudden" = de repente.')
        ]
      },
      practice: {
        tech: {
          title: 'Post-mortem: a linha do tempo da queda',
          context: 'Você reconstrói a linha do tempo do incidente para o relatório pós-incidente.',
          chunks: [
            ch('We were running a migration when...', 'Estávamos rodando uma migração quando...', 'We were running a migration when the disk filled up.', '/wi wɜr ˈrʌnɪŋ ə maɪˈɡreɪʃən wɛn/'),
            ch('The alerts went off.', 'Os alertas dispararam.', 'At 3 AM the alerts went off.', '/ði əˈlɜrts wɛnt ɔf/'),
            ch('Traffic was spiking.', 'O tráfego estava disparando.', 'Traffic was spiking because of a campaign.', '/ˈtræfɪk wʌz ˈspaɪkɪŋ/'),
            ch('The database stopped responding.', 'O banco parou de responder.', 'Suddenly, the database stopped responding.', '/ðə ˈdeɪtəˌbeɪs stɑpt rɪˈspɑndɪŋ/'),
            ch('Timeline', 'Linha do tempo', "Let's build the incident timeline.", '/ˈtaɪmˌlaɪn/')
          ],
          exercises: [
            fill('Complete com "deploy": "We ___ the new version when the alerts went off."', 'were deploying', 'TA', 'Ação de fundo: were deploying.'),
            mcq('Escolha: "While the team ___ the logs, the CTO joined the call."', ['checked', 'was checking', 'checks'], 1, 'TA', 'Ação longa com "while": was checking.'),
            cor('The server was crash while we were sleeping.', 'was crash', 'crashed', 'TA', 'Ação pontual: Simple Past (crashed).'),
            lis('Traffic was spiking when the database stopped', 'TA', 'Fundo (was spiking) + interrupção (stopped).')
          ]
        },
        business: {
          title: 'O que aconteceu na negociação',
          context: 'Você conta ao diretor como uma negociação mudou de repente.',
          chunks: [
            ch('We were closing the deal when...', 'Estávamos fechando o negócio quando...', 'We were closing the deal when they asked for more.', '/wi wɜr ˈkloʊzɪŋ ðə dil wɛn/'),
            ch('They changed their mind.', 'Eles mudaram de ideia.', 'At the last minute, they changed their mind.', '/ðeɪ tʃeɪndʒd ðɛr maɪnd/'),
            ch('While I was presenting...', 'Enquanto eu apresentava...', 'While I was presenting, the CFO left.', '/waɪl aɪ wʌz prɪˈzɛntɪŋ/'),
            ch('Out of the blue', 'Do nada', 'Out of the blue, they cut the budget.', '/aʊt əv ðə blu/'),
            ch('Deal-breaker', 'Fator decisivo para desistir', 'The price was a deal-breaker.', '/dil ˈbreɪkər/')
          ],
          exercises: [
            fill('Complete com "present": "I ___ the numbers when the CFO interrupted me."', 'was presenting', 'TA', 'Ação de fundo: was presenting.'),
            mcq('Escolha: "They ___ the contract when the lawyer found a problem."', ['were reviewing', 'reviewed', 'review'], 0, 'TA', 'Ação longa interrompida: were reviewing.'),
            cor('While we negotiated, the client was call.', 'was call', 'called', 'TA', 'Interrupção pontual: called.'),
            lis('Out of the blue they changed their mind', 'CO', '"Out of the blue" = do nada.')
          ]
        },
        travel: {
          title: 'Relatando um problema na viagem',
          context: 'Você explica para a polícia turística como sua mochila foi roubada.',
          chunks: [
            ch('I was waiting for the bus when...', 'Eu estava esperando o ônibus quando...', 'I was waiting for the bus when a man took my bag.', '/aɪ wʌz ˈweɪtɪŋ fɔr ðə bʌs wɛn/'),
            ch('Someone took my backpack.', 'Alguém levou minha mochila.', 'Someone took my backpack from the chair.', '/ˈsʌmˌwʌn tʊk maɪ ˈbækˌpæk/'),
            ch("I wasn't paying attention.", 'Eu não estava prestando atenção.', "I wasn't paying attention to my things.", '/aɪ ˈwʌzənt ˈpeɪɪŋ əˈtɛnʃən/'),
            ch('It happened around 8 PM.', 'Aconteceu por volta das 20h.', 'It happened around 8 PM near the station.', '/ɪt ˈhæpənd əˈraʊnd eɪt ˌpiˈɛm/'),
            ch('File a report', 'Registrar uma ocorrência', 'I need to file a report.', '/faɪl ə rɪˈpɔrt/')
          ],
          exercises: [
            fill('Complete com "take": "I was looking at the map when someone ___ my phone."', 'took', 'TA', 'Interrupção pontual: took.'),
            mcq('Escolha: "It ___ heavily when we landed."', ['rained', 'was raining', 'rains'], 1, 'TA', 'Cenário de fundo: was raining.'),
            cor('We was walking to the hotel when it started.', 'was', 'were', 'SO', '"We" pede "were".'),
            lis('I was waiting for the bus when it happened', 'TA', 'Fundo + interrupção.')
          ]
        },
        academic: {
          title: 'Narrando o trabalho de campo',
          context: 'Você descreve, num relatório, um imprevisto durante a coleta de dados.',
          chunks: [
            ch('We were collecting samples when...', 'Estávamos coletando amostras quando...', 'We were collecting samples when the storm began.', '/wi wɜr kəˈlɛktɪŋ ˈsæmpəlz wɛn/'),
            ch('The participants were completing...', 'Os participantes estavam preenchendo...', 'The participants were completing the survey.', '/ðə pɑrˈtɪsəpənts wɜr kəmˈplitɪŋ/'),
            ch('An unexpected issue arose.', 'Surgiu um problema inesperado.', 'During the pilot, an unexpected issue arose.', '/ən ˌʌnɪkˈspɛktɪd ˈɪʃu əˈroʊz/'),
            ch('During the interviews', 'Durante as entrevistas', 'During the interviews, two people left.', '/ˈdʊrɪŋ ði ˈɪntərˌvjuz/'),
            ch('Field notes', 'Notas de campo', 'I wrote it in my field notes.', '/fild noʊts/')
          ],
          exercises: [
            fill('Complete com "record": "We ___ the interview when the battery died."', 'were recording', 'TA', 'Ação de fundo: were recording.'),
            mcq('Escolha: "While the students ___ the test, the fire alarm rang."', ['took', 'were taking', 'take'], 1, 'TA', 'Ação longa com "while".'),
            cor('During we were analyzing the data, we found an error.', 'During', 'While', 'SO', '"During" + substantivo; "while" + oração (sujeito + verbo).'),
            lis('An unexpected issue arose during the pilot', 'TA', '"Arise" (arose) = surgir.')
          ]
        },
        pop: {
          title: 'Contando uma história engraçada',
          context: 'No grupo de amigos, você conta uma situação engraçada que aconteceu num show.',
          chunks: [
            ch('So, I was standing there when...', 'Então, eu estava lá parado quando...', 'So, I was standing there when the singer looked at me.', '/soʊ aɪ wʌz ˈstændɪŋ ðɛr wɛn/'),
            ch('You won\'t believe what happened.', 'Você não vai acreditar no que aconteceu.', "You won't believe what happened at the show.", '/ju woʊnt bɪˈliv wʌt ˈhæpənd/'),
            ch('Out of nowhere', 'Do nada', 'Out of nowhere, it started to rain.', '/aʊt əv ˈnoʊˌwɛr/'),
            ch('We were having a blast.', 'Estávamos nos divertindo muito.', 'We were having a blast until the power went out.', '/wi wɜr ˈhævɪŋ ə blæst/'),
            ch('I was like...', 'Eu fiquei tipo...', "And I was like, 'No way!'", '/aɪ wʌz laɪk/')
          ],
          exercises: [
            fill('Complete com "sing": "We ___ along when the sound stopped."', 'were singing', 'TA', 'Ação de fundo: were singing.'),
            mcq('Escolha: "I was taking a selfie when I ___ my phone."', ['was dropping', 'dropped', 'drop'], 1, 'TA', 'Ação pontual: dropped.'),
            cor('We were have a blast at the party.', 'were have', 'were having', 'TA', '"Have a blast" no contínuo: were having.'),
            lis('You will not believe what happened', 'CO', 'Abertura típica de história.')
          ]
        }
      }
    },
    // ───────────────────────── B1.3 ─────────────────────────
    {
      code: 'B1.3',
      title: 'Condicionais reais e hipotéticas (1st e 2nd conditionals)',
      recap: '1ª: <strong>If + presente, will + verbo</strong> (real). 2ª: <strong>If + passado, would + verbo</strong> (hipotética). Nunca <em>will</em> depois de <em>if</em>. Conselho: <strong>If I were you</strong>.',
      core: {
        title: 'Negocie cenários com if',
        context: 'Você negocia cenários ("se fizermos X, acontece Y") e propõe hipóteses ("se tivéssemos mais recursos...").',
        contrast: 'Em português dizemos "se você <strong>vier</strong> amanhã" (subjuntivo futuro). Em inglês, a oração com <strong>if</strong> fica no presente: <strong>1ª condicional (real/provável)</strong> = <em>If + Present Simple, ... will + verbo</em> (<em>If it rains, we will stay</em>). Nunca use <em>will</em> dentro da oração com if. <strong>2ª condicional (imaginária)</strong> = <em>If + Simple Past, ... would + verbo</em> (<em>If we had more budget, we would hire</em>). Conselho: <strong>If I were you</strong> (were para todas as pessoas no inglês padrão). <strong>Unless</strong> = a menos que (if... not).',
        chunks: [
          ch('If I were in your shoes...', 'Se eu estivesse no seu lugar...', "If I were in your shoes, I'd accept the offer.", '/ɪf aɪ wɜr ɪn jɔr ʃuz/'),
          ch('Unless we address this now...', 'A menos que resolvamos isso agora...', 'Unless we address this now, it will get worse.', '/ənˈlɛs wi əˈdrɛs ðɪs naʊ/'),
          ch('Provided that / As long as', 'Contanto que / Desde que', 'You can use it, as long as you credit us.', '/prəˈvaɪdɪd ðæt/ /æz lɔŋ æz/'),
          ch('What would happen if...?', 'O que aconteceria se...?', 'What would happen if we doubled the price?', '/wʌt wʊd ˈhæpən ɪf/'),
          ch("If so, ... / If not, ...", 'Se sim, ... / Se não, ...', "Is it ready? If so, let's ship it.", '/ɪf soʊ/ /ɪf nɑt/'),
          ch("I'd rather...", 'Eu preferiria...', "I'd rather wait until Monday.", '/aɪd ˈræðər/')
        ],
        exercises: [
          fill('Complete com "have": "If we ___ a bigger budget, we would hire two more engineers."', 'had', 'TA', '2ª condicional: if + passado.'),
          cor('If I will see him tomorrow, I will tell him.', 'will see', 'see', 'SO', 'Na oração com "if", presente: If I see him...'),
          mcq('Escolha: "We won\'t launch the product ___ all tests pass."', ['if', 'unless', 'when'], 1, 'SO', '"Unless" = a menos que (if... not).'),
          mcq('Escolha o conselho padrão: "If I ___ you, I would call them."', ['was', 'were', 'am'], 1, 'TA', 'Conselho: If I were you.'),
          fill('Complete com "help": "If you need anything, I ___ you." (promessa)', 'will help', 'TA', '1ª condicional: will + verbo.', ["'ll help"]),
          lis('What would happen if we doubled the price', 'TA', '2ª condicional: hipótese.')
        ]
      },
      practice: {
        tech: {
          title: 'Plano de contingência',
          context: 'O time define o que fazer se algo der errado no lançamento e discute hipóteses de arquitetura.',
          chunks: [
            ch('If the server goes down...', 'Se o servidor cair...', 'If the server goes down, we will switch regions.', '/ɪf ðə ˈsɜrvər ɡoʊz daʊn/'),
            ch('We will trigger the rollback.', 'Vamos acionar o rollback.', 'If errors pass 5%, we will trigger the rollback.', '/wi wɪl ˈtrɪɡər ðə ˈroʊlˌbæk/'),
            ch('If we had more servers...', 'Se tivéssemos mais servidores...', 'If we had more servers, we would scale faster.', '/ɪf wi hæd mɔr ˈsɜrvərz/'),
            ch('Unless the tests pass', 'A menos que os testes passem', "We won't merge unless the tests pass.", '/ənˈlɛs ðə tɛsts pæs/'),
            ch('Edge case', 'Caso extremo', 'What happens in this edge case?', '/ɛdʒ keɪs/')
          ],
          exercises: [
            mcq('Escolha: "If the server ___ down again, we will trigger the backup protocol."', ['goes', 'will go', 'went'], 0, 'SO', '1ª condicional: if + presente.'),
            fill('Complete com "rewrite": "If we had more time, we ___ the legacy code."', 'would rewrite', 'TA', '2ª condicional: would + verbo.', ["'d rewrite"]),
            cor('If the build will fail, nobody can deploy.', 'will fail', 'fails', 'SO', 'Nunca "will" depois de "if".'),
            lis('We will not merge unless the tests pass', 'SO', '"Unless" = a menos que.')
          ]
        },
        business: {
          title: 'Negociando condições',
          context: 'Você negocia preço e prazo com um fornecedor usando condições.',
          chunks: [
            ch('If you sign today, we will...', 'Se você assinar hoje, nós...', "If you sign today, we'll give you 10% off.", '/ɪf ju saɪn təˈdeɪ wi wɪl/'),
            ch('As long as you pay on time', 'Desde que vocês paguem em dia', 'We can extend it, as long as you pay on time.', '/æz lɔŋ æz ju peɪ ɑn taɪm/'),
            ch('If I were you, I would...', 'Se eu fosse você, eu...', "If I were you, I'd ask for a longer contract.", '/ɪf aɪ wɜr ju aɪ wʊd/'),
            ch('Leverage', 'Poder de barganha', 'We have more leverage if we buy in volume.', '/ˈlɛvərɪdʒ/'),
            ch('Would you consider...?', 'Vocês considerariam...?', 'Would you consider a two-year deal?', '/wʊd ju kənˈsɪdər/')
          ],
          exercises: [
            fill('Complete com "order": "If you ___ 500 units, we will offer free shipping."', 'order', 'SO', 'If + presente.'),
            mcq('Escolha: "If we ___ a bigger team, we would open an office in Mexico."', ['have', 'had', 'will have'], 1, 'TA', '2ª condicional: if + passado.'),
            cor('If I was you, I would negotiate the price.', 'was', 'were', 'TA', 'Conselho no padrão formal: If I were you.'),
            lis('As long as you pay on time', 'CO', '"As long as" = desde que.')
          ]
        },
        travel: {
          title: 'Planos B na viagem',
          context: 'Você e um amigo planejam o que fazer se o voo atrasar ou se ganharem uma noite extra.',
          chunks: [
            ch('If the flight is delayed...', 'Se o voo atrasar...', "If the flight is delayed, we'll miss the connection.", '/ɪf ðə flaɪt ɪz dɪˈleɪd/'),
            ch('We will ask for a refund.', 'Vamos pedir reembolso.', "If they cancel it, we'll ask for a refund.", '/wi wɪl æsk fɔr ə ˈriˌfʌnd/'),
            ch('If we had an extra day...', 'Se tivéssemos um dia a mais...', 'If we had an extra day, we would go to Sintra.', '/ɪf wi hæd ən ˈɛkstrə deɪ/'),
            ch('In case it rains', 'Caso chova', 'Take an umbrella in case it rains.', '/ɪn keɪs ɪt reɪnz/'),
            ch('Voucher', 'Vale / voucher', 'They gave us a meal voucher.', '/ˈvaʊtʃər/')
          ],
          exercises: [
            mcq('Escolha: "If we ___ the train, we will take a taxi."', ['miss', 'will miss', 'missed'], 0, 'SO', '1ª condicional: if + presente.'),
            fill('Complete com "stay": "If we had more money, we ___ in a better hotel."', 'would stay', 'TA', '2ª condicional.', ["'d stay"]),
            cor('If it will rain, we will visit the museum.', 'will rain', 'rains', 'SO', 'If + presente: If it rains.'),
            lis('If the flight is delayed we will miss the connection', 'TA', '1ª condicional.')
          ]
        },
        academic: {
          title: 'Hipóteses de pesquisa',
          context: 'Você discute hipóteses e cenários do estudo com o orientador.',
          chunks: [
            ch('If the hypothesis is correct...', 'Se a hipótese estiver correta...', 'If the hypothesis is correct, scores will rise.', '/ɪf ðə haɪˈpɑθəsɪs ɪz kəˈrɛkt/'),
            ch('If we had a larger sample...', 'Se tivéssemos uma amostra maior...', 'If we had a larger sample, the results would be stronger.', '/ɪf wi hæd ə ˈlɑrdʒər ˈsæmpəl/'),
            ch('Provided that the data are reliable', 'Desde que os dados sejam confiáveis', 'Provided that the data are reliable, we can publish.', '/prəˈvaɪdɪd ðæt ðə ˈdeɪtə ɑr rɪˈlaɪəbəl/'),
            ch('Bias', 'Viés', 'If the sample is small, there will be bias.', '/ˈbaɪəs/'),
            ch('Otherwise', 'Caso contrário', 'Check the data; otherwise, the model fails.', '/ˈʌðərˌwaɪz/')
          ],
          exercises: [
            mcq('Escolha: "If the results ___ significant, we will submit the paper."', ['are', 'will be', 'were'], 0, 'SO', '1ª condicional: if + presente.'),
            fill('Complete com "be": "If we had more funding, the study ___ longer." (would + verbo)', 'would be', 'TA', '2ª condicional.', ["'d be"]),
            cor('If the sample will be biased, the conclusions will be weak.', 'will be', 'is', 'SO', 'If + presente: If the sample is biased.'),
            lis('If we had a larger sample the results would be stronger', 'TA', '2ª condicional.')
          ]
        },
        pop: {
          title: 'E se...?',
          context: 'Numa conversa descontraída, vocês brincam de "e se" com superpoderes, prêmios e viagens.',
          chunks: [
            ch('What would you do if...?', 'O que você faria se...?', 'What would you do if you won the lottery?', '/wʌt wʊd ju du ɪf/'),
            ch('If I could..., I would...', 'Se eu pudesse..., eu...', 'If I could fly, I would never take a bus again.', '/ɪf aɪ kʊd aɪ wʊd/'),
            ch("If it's sunny, let's...", 'Se fizer sol, vamos...', "If it's sunny, let's go to the beach.", '/ɪf ɪts ˈsʌni lɛts/'),
            ch('No way!', 'De jeito nenhum! / Não acredito!', 'You met the cast? No way!', '/noʊ weɪ/'),
            ch('I guess I would...', 'Acho que eu...', 'I guess I would travel the world.', '/aɪ ɡɛs aɪ wʊd/')
          ],
          exercises: [
            fill('Complete com "win": "If I ___ the lottery, I would buy a house."', 'won', 'TA', '2ª condicional: if + passado.'),
            mcq('Escolha: "If you finish early, we ___ play online."', ['would', 'will', 'are'], 1, 'TA', '1ª condicional (real): will.'),
            cor('If I would have superpowers, I would fly.', 'would have', 'had', 'SO', 'Na oração com if: passado simples (had).'),
            lis('What would you do if you won the lottery', 'TA', '2ª condicional.')
          ]
        }
      }
    },
    // ───────────────────────── B1.4 ─────────────────────────
    {
      code: 'B1.4',
      title: 'Phrasal verbs essenciais no trabalho e no dia a dia',
      recap: 'Nativos preferem <strong>phrasal verbs</strong> na fala: <em>look into</em> (investigar), <em>put off</em> (adiar), <em>call off</em> (cancelar), <em>figure out</em> (descobrir/resolver), <em>make up for</em> (compensar), <em>cut down on</em> (reduzir).',
      core: {
        title: 'Troque o verbo latino pelo phrasal verb',
        context: 'Você quer entender nativos (que preferem phrasal verbs na fala) e soar natural.',
        contrast: 'Brasileiros tendem a usar palavras de origem latina porque parecem com o português (<em>postpone, cancel, investigate, solve</em>). Elas estão certas, mas soam formais demais numa conversa. Nativos usam <strong>phrasal verbs</strong>: <strong>investigate → look into</strong>; <strong>postpone → put off</strong>; <strong>cancel → call off</strong>; <strong>solve/understand → figure out</strong>; <strong>compensate → make up for</strong>; <strong>reduce → cut down on</strong>. A partícula muda o sentido: <em>put off</em> (adiar) ≠ <em>call off</em> (cancelar) ≠ <em>take off</em> (decolar).',
        chunks: [
          ch('Look into', 'Investigar / verificar', "We'll look into the problem.", '/lʊk ˈɪntu/'),
          ch('Put off', 'Adiar', "Let's put off the meeting until Monday.", '/pʊt ɔf/'),
          ch('Call off', 'Cancelar', 'They called off the event.', '/kɔl ɔf/'),
          ch('Figure out', 'Descobrir / entender / resolver', "I can't figure out this error.", '/ˈfɪɡjər aʊt/'),
          ch('Make up for', 'Compensar', "I'll make up for the delay.", '/meɪk ʌp fɔr/'),
          ch('Cut down on', 'Reduzir', 'We need to cut down on costs.', '/kʌt daʊn ɑn/'),
          ch('Follow up on', 'Dar seguimento a', "I'll follow up on your request.", '/ˈfɑloʊ ʌp ɑn/')
        ],
        exercises: [
          fill('Substitua "investigate": "We need to ___ why the server is slow." (2 palavras)', 'look into', 'CO', 'Investigate → look into.'),
          mcq('"They decided to cancel the meeting." Melhor phrasal verb:', ['put off', 'call off', 'take off'], 1, 'CO', 'Cancelar = call off. Put off = adiar.'),
          mcq('"Let\'s ___ the decision until we have more data." (adiar)', ['put off', 'call off', 'look into'], 0, 'CO', 'Adiar = put off.'),
          fill('Complete: "I finally ___ out how to fix it."', 'figured', 'CO', 'Figure out (passado: figured out) = descobrir.'),
          cor('We need to cut down in sugar.', 'in', 'on', 'CO', 'O phrasal é "cut down on".'),
          lis('I will look into it and get back to you', 'CO', 'Look into = verificar; get back to = dar retorno.')
        ]
      },
      practice: {
        tech: {
          title: 'Phrasal verbs no dia a dia de TI',
          context: 'Em uma conversa de time, os devs usam phrasal verbs o tempo todo.',
          chunks: [
            ch('Roll out', 'Lançar gradualmente', "We'll roll out the feature to 10% of users.", '/roʊl aʊt/'),
            ch('Back up', 'Fazer backup', 'Back up the database before the migration.', '/bæk ʌp/'),
            ch('Set up', 'Configurar', 'Can you set up the dev environment?', '/sɛt ʌp/'),
            ch('Shut down', 'Desligar', 'We shut down the old servers.', '/ʃʌt daʊn/'),
            ch('Break down', 'Quebrar / dividir em partes', "Let's break down this task.", '/breɪk daʊn/')
          ],
          exercises: [
            mcq('"Vamos dividir essa história em tarefas menores":', ["Let's break down this story.", "Let's break up this story.", "Let's break out this story."], 0, 'CO', 'Break down = dividir em partes.'),
            fill('Complete: "Remember to ___ up the files before formatting the drive."', 'back', 'CO', 'Back up = fazer backup.'),
            cor('We will roll in the new version on Monday.', 'in', 'out', 'CO', 'Roll out = lançar.'),
            lis('Can you set up the dev environment', 'CO', 'Set up = configurar.')
          ]
        },
        business: {
          title: 'Reunião sem "postpone" e "cancel"',
          context: 'Você reorganiza a agenda da semana com a equipe.',
          chunks: [
            ch('Push back', 'Adiar / empurrar (prazo)', 'Can we push back the deadline to Friday?', '/pʊʃ bæk/'),
            ch('Bring up', 'Mencionar / levantar (assunto)', 'I want to bring up the budget issue.', '/brɪŋ ʌp/'),
            ch('Take over', 'Assumir', 'Maria will take over the account.', '/teɪk ˈoʊvər/'),
            ch('Carry on', 'Continuar', "Let's carry on with the agenda.", '/ˈkɛri ɑn/'),
            ch('Sort out', 'Resolver / organizar', "We'll sort out the invoices today.", '/sɔrt aʊt/')
          ],
          exercises: [
            mcq('O que significa "I need to push back on that idea"?', ['Preciso puxar essa ideia de volta.', 'Preciso questionar/resistir a essa ideia.', 'Preciso promover essa ideia.'], 1, 'FF', '"Push back on" = questionar, resistir. Push = empurrar, não "puxar".'),
            fill('Complete: "Who will ___ over when you go on vacation?"', 'take', 'CO', 'Take over = assumir.'),
            cor('I would like to bring on a new topic.', 'on', 'up', 'CO', 'Bring up = mencionar um assunto.'),
            lis('We will sort out the invoices today', 'CO', 'Sort out = resolver.')
          ]
        },
        travel: {
          title: 'Phrasal verbs de viagem',
          context: 'Do aeroporto ao hotel, vários phrasal verbs aparecem nas instruções.',
          chunks: [
            ch('Check in / Check out', 'Fazer check-in / check-out', 'We check out at noon.', '/tʃɛk ɪn/ /tʃɛk aʊt/'),
            ch('Take off', 'Decolar', 'The plane takes off at 9.', '/teɪk ɔf/'),
            ch('Pick up', 'Buscar', "I'll pick you up at the airport.", '/pɪk ʌp/'),
            ch('Drop off', 'Deixar (alguém/algo)', 'Can you drop me off at the hotel?', '/drɑp ɔf/'),
            ch('Get on / Get off', 'Embarcar / Descer', 'Get off at the third stop.', '/ɡɛt ɑn/ /ɡɛt ɔf/')
          ],
          exercises: [
            mcq('"O avião decola às 9" =', ['The plane takes off at 9.', 'The plane puts off at 9.', 'The plane calls off at 9.'], 0, 'CO', 'Take off = decolar.'),
            fill('Complete: "Get ___ the bus at the next stop." (descer)', 'off', 'CO', 'Get off = descer do transporte.'),
            cor('Could you pick me in at 7?', 'in', 'up', 'CO', 'Pick up = buscar alguém.'),
            lis('I will pick you up at the airport', 'CO', 'Pick someone up.')
          ]
        },
        academic: {
          title: 'Phrasal verbs na pesquisa',
          context: 'Em conversa com colegas, você descreve as etapas da pesquisa com phrasal verbs.',
          chunks: [
            ch('Carry out', 'Realizar / conduzir', 'We carried out 30 interviews.', '/ˈkɛri aʊt/'),
            ch('Point out', 'Apontar / observar', 'The reviewer pointed out a flaw.', '/pɔɪnt aʊt/'),
            ch('Come up with', 'Criar / ter (uma ideia)', 'We came up with a new model.', '/kʌm ʌp wɪð/'),
            ch('Rule out', 'Descartar', 'We cannot rule out other causes.', '/rul aʊt/'),
            ch('Back up (a claim)', 'Sustentar (uma afirmação)', 'The data back up this claim.', '/bæk ʌp ə kleɪm/')
          ],
          exercises: [
            mcq('"Não podemos descartar outras causas" =', ['We cannot rule out other causes.', 'We cannot carry out other causes.', 'We cannot point out other causes.'], 0, 'CO', 'Rule out = descartar.'),
            fill('Complete: "The study was carried ___ in three cities."', 'out', 'CO', 'Carry out = realizar.'),
            cor('The reviewer pointed up two problems.', 'up', 'out', 'CO', 'Point out = apontar.'),
            lis('We came up with a new model', 'CO', 'Come up with = criar.')
          ]
        },
        pop: {
          title: 'Phrasal verbs de conversa casual',
          context: 'No dia a dia com amigos, os phrasal verbs são a regra.',
          chunks: [
            ch('Hang out', 'Sair / passar tempo junto', "Let's hang out this weekend.", '/hæŋ aʊt/'),
            ch('Figure out', 'Entender / descobrir', "I can't figure out this puzzle.", '/ˈfɪɡjər aʊt/'),
            ch('Give up', 'Desistir', "Don't give up, you're almost there!", '/ɡɪv ʌp/'),
            ch('Catch up', 'Colocar o papo em dia / alcançar', "Let's catch up over coffee.", '/kætʃ ʌp/'),
            ch('Show up', 'Aparecer', "He didn't show up at the party.", '/ʃoʊ ʌp/')
          ],
          exercises: [
            mcq('"Ele não apareceu na festa" =', ["He didn't show up at the party.", "He didn't show off at the party.", "He didn't give up at the party."], 0, 'CO', 'Show up = aparecer.'),
            fill('Complete: "This boss is so hard! I give ___."', 'up', 'CO', 'Give up = desistir.'),
            cor("Let's catch on over coffee soon.", 'on', 'up', 'CO', 'Catch up = colocar o papo em dia.'),
            lis('Let us hang out this weekend', 'CO', "Let's = let us.")
          ]
        }
      }
    },
    // ───────────────────────── B1.5 ─────────────────────────
    {
      code: 'B1.5',
      title: 'Conectivos lógicos e coesão',
      recap: '<strong>Despite / In spite of</strong> + substantivo ou -ing (nunca "despite of"). <strong>Although / Even though</strong> + oração completa. <strong>Therefore</strong> = portanto. <strong>Whereas</strong> = enquanto que.',
      core: {
        title: 'Conecte ideias como um nativo',
        context: 'Você estrutura argumentos com contraste, causa e consequência em e-mails e reuniões.',
        contrast: 'Em português, "apesar de" aceita quase tudo. Em inglês: <strong>Despite / In spite of</strong> + <strong>substantivo ou verbo-ing</strong> (<em>Despite the delay...</em>, <em>Despite being late...</em>). Nunca "despite <s>of</s>" (só <em>in spite of</em> leva "of"). <strong>Although / Even though</strong> + <strong>oração completa</strong> (<em>Although it was expensive, ...</em>). <strong>Therefore / Consequently</strong> = portanto. <strong>Whereas / While</strong> = enquanto que (contraste direto). <strong>However</strong> começa frase e leva vírgula: <em>However, ...</em>',
        chunks: [
          ch('Despite the delay...', 'Apesar do atraso...', 'Despite the delay, we finished on time.', '/dɪˈspaɪt ðə dɪˈleɪ/'),
          ch('Although it was expensive...', 'Embora fosse caro...', 'Although it was expensive, it was worth it.', '/ɔlˈðoʊ ɪt wʌz ɪkˈspɛnsɪv/'),
          ch('Therefore', 'Portanto', 'Costs rose; therefore, prices went up.', '/ˈðɛrˌfɔr/'),
          ch('However', 'No entanto', 'The plan is good. However, it is risky.', '/haʊˈɛvər/'),
          ch('Whereas', 'Enquanto que', 'Plan A is cheap, whereas plan B is fast.', '/wɛrˈæz/'),
          ch('As a result', 'Como resultado', 'As a result, sales improved.', '/æz ə rɪˈzʌlt/'),
          ch('Furthermore', 'Além disso', 'Furthermore, the tool is free.', '/ˈfɜrðərˌmɔr/')
        ],
        exercises: [
          mcq('Escolha: "___ the heavy rain, the event started on time."', ['Although', 'Despite', 'Despite of'], 1, 'PT', 'Despite + substantivo. "Despite of" não existe.'),
          mcq('Escolha: "___ it was raining, the event started on time."', ['Despite', 'Although', 'In spite of'], 1, 'SO', 'Oração completa (it was raining) pede although.'),
          cor('Despite of the problems, we launched.', 'Despite of', 'Despite', 'PT', '"Despite" não leva "of" (ou use "In spite of").', ['In spite of']),
          fill('Complete: "Costs went up; ___, we raised prices." (portanto)', 'therefore', 'CO', 'Consequência: therefore.', ['consequently', 'as a result', 'so']),
          mcq('Escolha: "Ana prefers email, ___ Leo prefers calls."', ['whereas', 'despite', 'therefore'], 0, 'CO', 'Contraste direto: whereas.'),
          lis('Despite the delay we finished on time', 'SO', 'Despite + substantivo.')
        ]
      },
      practice: {
        tech: {
          title: 'Escrevendo a documentação técnica',
          context: 'Você escreve a seção de "decisões de arquitetura" do README e precisa conectar argumentos.',
          chunks: [
            ch('Although it adds complexity...', 'Embora acrescente complexidade...', 'Although it adds complexity, caching is worth it.', '/ɔlˈðoʊ ɪt ædz kəmˈplɛksəti/'),
            ch('As a result, latency dropped.', 'Como resultado, a latência caiu.', 'We added a cache. As a result, latency dropped.', '/æz ə rɪˈzʌlt ˈleɪtənsi drɑpt/'),
            ch('Whereas the old API...', 'Enquanto a API antiga...', 'The new API is async, whereas the old API was not.', '/wɛrˈæz ði oʊld ˌeɪpiˈaɪ/'),
            ch('Despite being stable...', 'Apesar de estável...', 'Despite being stable, the library is outdated.', '/dɪˈspaɪt ˈbiɪŋ ˈsteɪbəl/'),
            ch('Trade-off', 'Compromisso / troca', 'The trade-off is speed versus cost.', '/ˈtreɪdˌɔf/')
          ],
          exercises: [
            mcq('Escolha: "___ being fast, the framework is hard to learn."', ['Although', 'Despite', 'However'], 1, 'SO', 'Despite + -ing.'),
            fill('Complete: "The service was slow. ___, we added a cache." (portanto)', 'Therefore', 'CO', 'Consequência: Therefore.', ['Consequently', 'As a result', 'So']),
            cor('The tests passed, however the build failed.', 'however', 'but', 'SO', '"However" não liga duas orações com vírgula; use "but" (ou "; however,").'),
            lis('As a result latency dropped by half', 'CO', 'Conectivo de consequência.')
          ]
        },
        business: {
          title: 'E-mail executivo bem conectado',
          context: 'Você escreve um e-mail para a diretoria justificando um aumento de orçamento.',
          chunks: [
            ch('In spite of the crisis...', 'Apesar da crise...', 'In spite of the crisis, we grew 12%.', '/ɪn spaɪt əv ðə ˈkraɪsɪs/'),
            ch('Even though costs rose...', 'Mesmo que os custos tenham subido...', 'Even though costs rose, margins held.', '/ˈivən ðoʊ kɔsts roʊz/'),
            ch('Consequently', 'Consequentemente', 'Consequently, we need more budget.', '/ˈkɑnsəkwəntli/'),
            ch('On the other hand', 'Por outro lado', 'On the other hand, the risk is low.', '/ɑn ði ˈʌðər hænd/'),
            ch('In addition', 'Além disso', 'In addition, we will hire two people.', '/ɪn əˈdɪʃən/')
          ],
          exercises: [
            mcq('Escolha: "___ costs rose, our margins held."', ['Despite', 'Even though', 'In spite of'], 1, 'SO', 'Oração completa: even though.'),
            fill('Complete: "In spite ___ the crisis, we grew."', 'of', 'SO', '"In spite of" leva "of".'),
            cor('Although the delay, the client was happy.', 'Although', 'Despite', 'PT', 'Antes de substantivo (the delay): despite.', ['In spite of']),
            lis('On the other hand the risk is low', 'CO', 'Contraste: on the other hand.')
          ]
        },
        travel: {
          title: 'Escrevendo uma avaliação do hotel',
          context: 'Você escreve uma avaliação equilibrada de um hotel num site de reservas.',
          chunks: [
            ch('Although the room was small...', 'Embora o quarto fosse pequeno...', 'Although the room was small, it was clean.', '/ɔlˈðoʊ ðə rum wʌz smɔl/'),
            ch('Despite the noise...', 'Apesar do barulho...', 'Despite the noise, we slept well.', '/dɪˈspaɪt ðə nɔɪz/'),
            ch('However, the breakfast...', 'Porém, o café da manhã...', 'However, the breakfast was disappointing.', '/haʊˈɛvər ðə ˈbrɛkfəst/'),
            ch('Overall', 'De modo geral', 'Overall, I recommend it.', '/ˌoʊvərˈɔl/'),
            ch('Complimentary', 'Cortesia / grátis', 'The water was complimentary.', '/ˌkɑmpləˈmɛntəri/')
          ],
          exercises: [
            mcq('Escolha: "___ the noise, we slept well."', ['Although', 'Despite', 'Whereas'], 1, 'SO', 'Despite + substantivo.'),
            fill('Complete: "The location is great. ___, the rooms are old." (no entanto)', 'However', 'CO', 'Contraste no início de frase: However,', ['Nevertheless']),
            cor('Despite it was cheap, the hotel was nice.', 'Despite', 'Although', 'SO', 'Oração completa (it was cheap): although.', ['Even though']),
            lis('Overall I recommend this hotel', 'CO', '"Overall" = de modo geral.')
          ]
        },
        academic: {
          title: 'Coesão no texto acadêmico',
          context: 'Você revisa a discussão do seu artigo para conectar melhor os parágrafos.',
          chunks: [
            ch('Nevertheless', 'Ainda assim', 'The sample was small. Nevertheless, the trend is clear.', '/ˌnɛvərðəˈlɛs/'),
            ch('Whereas previous studies...', 'Enquanto estudos anteriores...', 'Whereas previous studies used surveys, we used interviews.', '/wɛrˈæz ˈpriviəs ˈstʌdiz/'),
            ch('Thus', 'Assim / portanto', 'Thus, the hypothesis is supported.', '/ðʌs/'),
            ch('In contrast', 'Em contraste', 'In contrast, group B improved.', '/ɪn ˈkɑnˌtræst/'),
            ch('Moreover', 'Além disso', 'Moreover, the effect lasted a year.', '/mɔrˈoʊvər/')
          ],
          exercises: [
            mcq('Escolha: "Previous studies used surveys, ___ we used interviews."', ['whereas', 'despite', 'thus'], 0, 'CO', 'Contraste direto: whereas.'),
            fill('Complete: "The data were limited. ___, the trend is clear." (ainda assim)', 'Nevertheless', 'CO', 'Concessão: Nevertheless / However.', ['However', 'Nonetheless', 'Still']),
            cor('Despite of these limitations, the results are robust.', 'Despite of', 'Despite', 'PT', 'Sem "of" depois de despite.', ['In spite of']),
            lis('In contrast group B improved', 'CO', 'Conectivo de contraste.')
          ]
        },
        pop: {
          title: 'Opinando sobre o filme',
          context: 'Você escreve um comentário sobre um filme que dividiu opiniões.',
          chunks: [
            ch('Even though it was long...', 'Mesmo sendo longo...', 'Even though it was long, I loved it.', '/ˈivən ðoʊ ɪt wʌz lɔŋ/'),
            ch('Despite the hype...', 'Apesar do hype...', 'Despite the hype, it was just OK.', '/dɪˈspaɪt ðə haɪp/'),
            ch('Plus', 'Além disso (informal)', 'Plus, the soundtrack is amazing.', '/plʌs/'),
            ch('Anyway', 'Enfim / de qualquer forma', 'Anyway, you should watch it.', '/ˈɛniˌweɪ/'),
            ch('Kind of', 'Meio que / tipo', 'The ending was kind of weird.', '/kaɪnd əv/')
          ],
          exercises: [
            mcq('Escolha: "___ it was long, I loved it."', ['Despite', 'Even though', 'In spite'], 1, 'SO', 'Oração completa: even though.'),
            fill('Complete: "The plot is weak. ___, the actors are great." (no entanto)', 'However', 'CO', 'Contraste: However.', ['But', 'Still']),
            cor('Despite of the hype, it was boring.', 'Despite of', 'Despite', 'PT', 'Sem "of".', ['In spite of']),
            lis('Despite the hype it was just OK', 'SO', 'Despite + substantivo.')
          ]
        }
      }
    }
  ],
  exam: {
    passScore: 75,
    questions: [
      mcq('Escolha: "She ___ to Europe, but she visited Canada in 2024."', ['has never been', 'never was', 'has never gone'], 0, 'TA', 'Experiência de vida: has never been (to).'),
      fill('Complete com "hire": "If we had a bigger budget, we ___ two more engineers."', 'would hire', 'TA', '2ª condicional: would + verbo.', ["'d hire"]),
      mcq('Escolha: "___ the heavy rain, the event started on time."', ['Although', 'Despite', 'Despite of'], 1, 'PT', 'Despite + substantivo; "despite of" não existe.'),
      fill('Substitua por phrasal verb: "They decided to ___ the meeting." (cancelar)', 'call off', 'CO', 'Cancelar = call off.'),
      fill('Complete com "drive": "I ___ home when you called me."', 'was driving', 'TA', 'Ação de fundo interrompida: Past Continuous.'),
      cor('If I will see him tomorrow, I will tell him.', 'will see', 'see', 'SO', 'Nunca "will" depois de "if".'),
      mcq('"I\'ve worked here for five years" vs. "I worked here for five years":', ['As duas dizem que ainda trabalho aqui.', 'A primeira: ainda trabalho aqui. A segunda: não trabalho mais.', 'A primeira: não trabalho mais. A segunda: ainda trabalho.'], 1, 'TA', 'Present Perfect liga ao presente; Simple Past fecha o período.'),
      mcq('O que significa "I need to push back on that idea"?', ['Puxar essa ideia de volta', 'Questionar/resistir a essa ideia', 'Apoiar essa ideia'], 1, 'FF', '"Push back on" = questionar ou resistir.'),
      fill('Complete: "We won\'t launch the product ___ all tests pass."', 'unless', 'SO', '"Unless" = a menos que.'),
      wr('Escreva um parágrafo (4 linhas) sobre um desafio que você já enfrentou e como resolveu. Use Present Perfect, Simple Past e um conectivo de contraste.', [['have', "i've", "we've", 'has'], ['although', 'however', 'despite', 'even though', 'but', 'whereas', 'in spite of']], 35, "I have faced many challenges at work, but one was really hard. Last year our main client cancelled a big project. Although we were worried, we contacted other companies and signed two new contracts. Since then, I have learned to plan for risks.", 'TA', 'Precisa de: Present Perfect (have/has + particípio), um conectivo de contraste e pelo menos 35 palavras.')
    ]
  }
};
