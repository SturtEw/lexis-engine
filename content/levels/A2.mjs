import { mcq, fill, ord, cor, lis, wr, ch } from '../lib.mjs';

export default {
  level: 'A2',
  title: 'Básico: passado, futuro e comparações',
  modules: [
    // ───────────────────────── A2.1 ─────────────────────────
    {
      code: 'A2.1',
      title: 'Relatando eventos concluídos (Simple Past)',
      recap: 'No Simple Past o verbo não muda com a pessoa (<em>I went, she went</em>). Em perguntas e negativas, <strong>did/didn\'t</strong> leva o passado e o verbo volta à forma base: <em>Did you <strong>send</strong> it?</em>',
      core: {
        title: 'Conte o que aconteceu',
        context: 'Você relata o que aconteceu ontem, na última reunião ou na viagem passada.',
        contrast: 'No Simple Past o verbo <strong>não muda</strong> conforme a pessoa (<em>I went, she went, they went</em>), ao contrário do português (fui, foi, foram). Em perguntas e negativas, o auxiliar <strong>did / didn\'t</strong> absorve o passado e o verbo principal volta à <strong>forma base</strong>: <em>Did you <strong>send</strong> the email?</em> (nunca "Did you sent"). Marcadores de tempo fechado pedem Simple Past: <em>yesterday, last week, two days ago, in 2022</em>.',
        chunks: [
          ch('Yesterday / Last week / Two days ago', 'Ontem / Semana passada / Há dois dias', 'I called her two days ago.', '/ˈjɛstərˌdeɪ/ /læst wik/ /tu deɪz əˈɡoʊ/'),
          ch('We figured out the issue.', 'Descobrimos/resolvemos o problema.', 'After an hour, we figured out the issue.', '/wi ˈfɪɡjərd aʊt ði ˈɪʃu/'),
          ch('I sent you the details.', 'Enviei os detalhes para você.', 'I sent you the details this morning.', '/aɪ sɛnt ju ðə ˈditeɪlz/'),
          ch('The meeting went well.', 'A reunião correu bem.', 'Good news: the meeting went well.', '/ðə ˈmitɪŋ wɛnt wɛl/'),
          ch('What happened?', 'O que aconteceu?', 'What happened yesterday?', '/wʌt ˈhæpənd/'),
          ch("I didn't receive the file.", 'Não recebi o arquivo.', "Sorry, I didn't receive the file.", '/aɪ ˈdɪdənt rɪˈsiv ðə faɪl/'),
          ch('We ran out of time.', 'Ficamos sem tempo.', 'We ran out of time before the last topic.', '/wi ræn aʊt əv taɪm/')
        ],
        exercises: [
          fill('Complete: "Why ___ you join the call yesterday?" (negativa)', "didn't", 'TA', 'Negativa no passado: didn\'t + verbo base.', ['did not']),
          mcq('Qual frase está correta?', ["She didn't went.", "She didn't go.", "She don't went."], 1, 'TA', 'Depois de didn\'t, verbo na forma base: go.'),
          fill('Complete com o passado de "send": "I ___ you the report last night."', 'sent', 'TA', '"Send" é irregular: send, sent, sent.'),
          cor('Did you received my message?', 'received', 'receive', 'TA', 'Com "did", o verbo fica na forma base.'),
          ord('Monte a frase: "O que aconteceu na reunião?"', 'What happened in the meeting?', 'SO', '"What" é o sujeito: sem "did".'),
          lis('We ran out of time', 'CO', '"Run out of" = ficar sem.')
        ]
      },
      practice: {
        tech: {
          title: 'O que aconteceu no deploy de ontem',
          context: 'No daily, você relata o que aconteceu com o deploy de ontem e como o time resolveu.',
          chunks: [
            ch('We deployed the new version.', 'Fizemos o deploy da nova versão.', 'We deployed the new version at 5 PM.', '/wi dɪˈplɔɪd ðə nu ˈvɜrʒən/'),
            ch('The tests failed.', 'Os testes falharam.', 'The tests failed on the first try.', '/ðə tɛsts feɪld/'),
            ch('We rolled back.', 'Revertemos.', 'We rolled back after ten minutes.', '/wi roʊld bæk/'),
            ch('I fixed the bug.', 'Corrigi o bug.', 'I fixed the bug and pushed the code.', '/aɪ fɪkst ðə bʌɡ/'),
            ch('It took two hours.', 'Levou duas horas.', 'The migration took two hours.', '/ɪt tʊk tu ˈaʊərz/')
          ],
          exercises: [
            mcq('Escolha: "We ___ the new system yesterday, and everything worked smoothly."', ['deployed', 'have deployed', 'deploy'], 0, 'TA', '"Yesterday" (tempo fechado) pede Simple Past.'),
            fill('Complete com o passado de "find": "We ___ the root cause this morning."', 'found', 'TA', '"Find" é irregular: found.'),
            cor("The build didn't passed last night.", 'passed', 'pass', 'TA', 'didn\'t + verbo base: didn\'t pass.'),
            lis('We rolled back the release yesterday', 'TA', 'Simple Past regular: rolled.')
          ]
        },
        business: {
          title: 'Relatório da visita ao cliente',
          context: 'Você conta ao seu gestor como foi a visita ao cliente na semana passada.',
          chunks: [
            ch('We closed the deal.', 'Fechamos o negócio.', 'We closed the deal on Friday.', '/wi kloʊzd ðə dil/'),
            ch('They asked for a discount.', 'Eles pediram desconto.', 'They asked for a 10% discount.', '/ðeɪ æskt fɔr ə ˈdɪskaʊnt/'),
            ch('I followed up last week.', 'Fiz o acompanhamento semana passada.', 'I followed up last week by email.', '/aɪ ˈfɑloʊd ʌp læst wik/'),
            ch('The presentation went well.', 'A apresentação correu bem.', 'The presentation went well, they loved it.', '/ðə ˌprɛzənˈteɪʃən wɛnt wɛl/'),
            ch("They didn't sign yet.", 'Eles ainda não assinaram.', "They liked it, but they didn't sign yet.", '/ðeɪ ˈdɪdənt saɪn jɛt/')
          ],
          exercises: [
            fill('Complete com o passado de "meet": "I ___ the CEO last Tuesday."', 'met', 'TA', '"Meet" é irregular: met.'),
            mcq('Escolha: "___ they accept our proposal?"', ['Do', 'Did', 'Were'], 1, 'SO', 'Pergunta no passado: Did + sujeito + verbo base.'),
            cor('We sended the invoice on Monday.', 'sended', 'sent', 'TA', '"Send" é irregular: sent.'),
            lis('We closed the deal on Friday', 'TA', 'Simple Past regular: closed.')
          ]
        },
        travel: {
          title: 'Reclamação sobre a bagagem',
          context: 'Sua mala não chegou. No balcão da companhia aérea, você conta o que aconteceu.',
          chunks: [
            ch('My bag didn\'t arrive.', 'Minha mala não chegou.', "My bag didn't arrive on flight 210.", '/maɪ bæɡ ˈdɪdənt əˈraɪv/'),
            ch('I checked it in at...', 'Despachei em...', 'I checked it in at São Paulo.', '/aɪ tʃɛkt ɪt ɪn æt/'),
            ch('We landed an hour ago.', 'Pousamos há uma hora.', 'We landed an hour ago.', '/wi ˈlændɪd ən ˈaʊər əˈɡoʊ/'),
            ch('I lost my boarding pass.', 'Perdi meu cartão de embarque.', 'I lost my boarding pass at security.', '/aɪ lɔst maɪ ˈbɔrdɪŋ pæs/'),
            ch('The flight was delayed.', 'O voo atrasou.', 'The flight was delayed for three hours.', '/ðə flaɪt wʌz dɪˈleɪd/')
          ],
          exercises: [
            fill('Complete com o passado de "leave": "The plane ___ São Paulo at 10 PM."', 'left', 'TA', '"Leave" é irregular: left.'),
            mcq('Qual frase está correta?', ["My suitcase didn't arrived.", "My suitcase didn't arrive.", "My suitcase don't arrived."], 1, 'TA', 'didn\'t + forma base.'),
            cor('We arrive in Paris two days ago.', 'arrive', 'arrived', 'TA', '"Two days ago" pede passado: arrived.'),
            lis('The flight was delayed for three hours', 'TA', 'Passado de "be": was.')
          ]
        },
        academic: {
          title: 'Relatando um experimento',
          context: 'Na reunião do grupo, você conta o que fez na coleta de dados da semana passada.',
          chunks: [
            ch('We interviewed 20 teachers.', 'Entrevistamos 20 professores.', 'Last month we interviewed 20 teachers.', '/wi ˈɪntərˌvjud ˈtwɛnti ˈtitʃərz/'),
            ch('I ran the analysis.', 'Rodei a análise.', 'I ran the analysis on Monday.', '/aɪ ræn ði əˈnæləsɪs/'),
            ch('The results surprised us.', 'Os resultados nos surpreenderam.', 'The results surprised the whole team.', '/ðə rɪˈzʌlts sərˈpraɪzd ʌs/'),
            ch('We wrote the first draft.', 'Escrevemos o primeiro rascunho.', 'We wrote the first draft in May.', '/wi roʊt ðə fɜrst dræft/'),
            ch('Nobody answered the survey.', 'Ninguém respondeu o questionário.', 'At first, nobody answered the survey.', '/ˈnoʊˌbɑdi ˈænsərd ðə ˈsɜrveɪ/')
          ],
          exercises: [
            fill('Complete com o passado de "write": "She ___ the abstract yesterday."', 'wrote', 'TA', '"Write" é irregular: wrote.'),
            mcq('Escolha: "When ___ you submit the paper?"', ['did', 'do', 'were'], 0, 'SO', 'Pergunta no passado: did.'),
            cor("We didn't found any significant difference.", 'found', 'find', 'TA', 'didn\'t + forma base: find.'),
            lis('I ran the analysis on Monday', 'TA', '"Run" é irregular: ran.')
          ]
        },
        pop: {
          title: 'Como foi o fim de semana?',
          context: 'Na segunda-feira, um amigo pergunta como foi seu fim de semana.',
          chunks: [
            ch('I went to a concert.', 'Fui a um show.', 'I went to a concert on Saturday.', '/aɪ wɛnt tu ə ˈkɑnsərt/'),
            ch('We watched the whole season.', 'Vimos a temporada inteira.', 'We watched the whole season in one day.', '/wi wɑtʃt ðə hoʊl ˈsizən/'),
            ch('It was awesome!', 'Foi incrível!', 'The show was awesome!', '/ɪt wʌz ˈɔsəm/'),
            ch('I stayed home.', 'Fiquei em casa.', 'I stayed home and slept a lot.', '/aɪ steɪd hoʊm/'),
            ch('Did you have fun?', 'Você se divertiu?', 'Did you have fun at the party?', '/dɪd ju hæv fʌn/')
          ],
          exercises: [
            fill('Complete com o passado de "buy": "I ___ the new game on Friday."', 'bought', 'TA', '"Buy" é irregular: bought.'),
            mcq('Escolha: "Did you ___ the final episode?"', ['watched', 'watch', 'watching'], 1, 'TA', 'Depois de "did": forma base.'),
            cor('I goed to the movies last night.', 'goed', 'went', 'TA', '"Go" é irregular: went.'),
            lis('Did you have fun at the party', 'SO', 'Pergunta no passado com did.')
          ]
        }
      }
    },
    // ───────────────────────── A2.2 ─────────────────────────
    {
      code: 'A2.2',
      title: 'Planos, previsões e decisões (going to vs. will)',
      recap: '<strong>Going to</strong> = plano já decidido ou evidência. <strong>Will</strong> = decisão na hora, oferta de ajuda, promessa, previsão geral.',
      core: {
        title: 'Planos decididos vs. decisões na hora',
        context: 'Você alinha próximos passos, faz promessas rápidas e conta seus planos.',
        contrast: 'Em português "vou fazer" serve para tudo. Em inglês: <strong>going to</strong> = plano decidido <em>antes</em> da fala ou evidência clara (<em>Look at the clouds, it\'s going to rain</em>). <strong>Will</strong> = decisão tomada <em>na hora</em>, oferta de ajuda, promessa ou previsão geral (<em>The phone is ringing. I\'ll get it!</em>). Depois de will, verbo na forma base e sem "to": <em>I will help</em>.',
        chunks: [
          ch("I'll take care of it.", 'Eu cuido disso.', "Don't worry, I'll take care of it.", '/aɪl teɪk kɛr əv ɪt/'),
          ch("We're going to implement...", 'Nós vamos implementar...', "We're going to implement the new plan in May.", '/wɪr ˈɡoʊɪŋ tu ˈɪmpləˌmɛnt/'),
          ch("I'll get back to you soon.", 'Retorno para você em breve.', "Let me check and I'll get back to you soon.", '/aɪl ɡɛt bæk tu ju sun/'),
          ch('Next quarter / In the near future', 'No próximo trimestre / Em breve', 'We will grow next quarter.', '/nɛkst ˈkwɔrtər/ /ɪn ðə nɪr ˈfjutʃər/'),
          ch("It won't take long.", 'Não vai demorar.', "Wait a minute, it won't take long.", '/ɪt woʊnt teɪk lɔŋ/'),
          ch("I'm going to...", 'Vou (plano)...', "I'm going to visit my parents next week.", '/aɪm ˈɡoʊɪŋ tu/')
        ],
        exercises: [
          mcq('O telefone toca na sua mesa. Você diz: "I ___ answer it!"', ['will', 'am going to', 'answer'], 0, 'TA', 'Decisão espontânea, tomada na hora: will.'),
          mcq('"We already bought the tickets. We ___ travel to Berlin next week."', ['will', 'are going to', 'go to'], 1, 'TA', 'Plano decidido antes (já compraram): going to.'),
          cor('I will to send it tomorrow.', 'to send', 'send', 'SO', 'Depois de "will" não vem "to": I will send it.'),
          fill('Complete: "It ___ take long, I promise." (negativa de will)', "won't", 'TA', 'Negativa de will: won\'t.', ['will not']),
          ord('Monte a frase: "Vou retornar para você amanhã."', "I'll get back to you tomorrow.", 'CO', '"Get back to someone" = dar retorno.'),
          lis('I will take care of it', 'TA', 'Oferta/decisão na hora: will.')
        ]
      },
      practice: {
        tech: {
          title: 'Planejando a próxima sprint',
          context: 'Na reunião de planejamento, o time define o que vai entregar e reage a imprevistos.',
          chunks: [
            ch("We're going to migrate to...", 'Vamos migrar para...', "We're going to migrate to the cloud next month.", '/wɪr ˈɡoʊɪŋ tu ˈmaɪˌɡreɪt tu/'),
            ch("I'll open a pull request.", 'Vou abrir um pull request.', "I'll open a pull request right now.", '/aɪl ˈoʊpən ə pʊl rɪˈkwɛst/'),
            ch("It's going to break.", 'Isso vai quebrar.', "Look at the logs, it's going to break.", '/ɪts ˈɡoʊɪŋ tu breɪk/'),
            ch("I'll pair with you.", 'Vou programar junto com você.', "I'll pair with you on this bug.", '/aɪl pɛr wɪð ju/'),
            ch('The release will be ready by...', 'A versão estará pronta até...', 'The release will be ready by Friday.', '/ðə rɪˈlis wɪl bi ˈrɛdi baɪ/')
          ],
          exercises: [
            mcq('O CI quebrou e alguém pergunta quem pode olhar. Você: "I ___ look at it."', ["'ll", "'m going to", 'look'], 0, 'TA', 'Oferta na hora: I\'ll.'),
            mcq('"The roadmap is approved. We ___ launch the API in March."', ['will', 'are going to', 'launch'], 1, 'TA', 'Plano decidido: going to.'),
            cor('The fix will takes ten minutes.', 'takes', 'take', 'SO', 'will + forma base: will take.'),
            lis('I will open a pull request now', 'TA', 'Decisão na hora: will.')
          ]
        },
        business: {
          title: 'Próximos passos com o cliente',
          context: 'No fim da reunião, você resume os próximos passos e se oferece para tarefas.',
          chunks: [
            ch("I'll send the minutes.", 'Vou enviar a ata.', "I'll send the minutes today.", '/aɪl sɛnd ðə ˈmɪnəts/'),
            ch("We're going to hire...", 'Vamos contratar...', "We're going to hire two analysts.", '/wɪr ˈɡoʊɪŋ tu haɪər/'),
            ch("I'll set up a call.", 'Vou marcar uma call.', "I'll set up a call for Monday.", '/aɪl sɛt ʌp ə kɔl/'),
            ch("We're going to miss the target.", 'Vamos perder a meta.', "With these numbers, we're going to miss the target.", '/wɪr ˈɡoʊɪŋ tu mɪs ðə ˈtɑrɡɪt/'),
            ch('Next steps', 'Próximos passos', 'Let\'s agree on the next steps.', '/nɛkst stɛps/')
          ],
          exercises: [
            mcq('O cliente pede uma cópia do contrato. Você: "Sure, I ___ email it now."', ["'ll", "'m going to", 'email'], 0, 'TA', 'Oferta na hora: I\'ll.'),
            fill('Complete: "The board approved it. We ___ open a new office in Lisbon." (plano)', 'are going to', 'TA', 'Plano decidido: are going to.', ["'re going to"]),
            cor("Don't worry, I will to call them.", 'to call', 'call', 'SO', 'will + verbo sem "to".'),
            lis('I will send the minutes today', 'CO', '"Minutes" = ata de reunião.')
          ]
        },
        travel: {
          title: 'Roteiro da viagem',
          context: 'Você conta seu roteiro e resolve imprevistos no caminho.',
          chunks: [
            ch("We're going to visit...", 'Vamos visitar...', "We're going to visit Rome and Florence.", '/wɪr ˈɡoʊɪŋ tu ˈvɪzɪt/'),
            ch("I'll take a taxi.", 'Vou pegar um táxi.', "It's late. I'll take a taxi.", '/aɪl teɪk ə ˈtæksi/'),
            ch("It's going to rain.", 'Vai chover.', "Look at the sky! It's going to rain.", '/ɪts ˈɡoʊɪŋ tu reɪn/'),
            ch("I'll have the fish.", 'Vou querer o peixe.', "I'll have the fish, please.", '/aɪl hæv ðə fɪʃ/'),
            ch('Our itinerary', 'Nosso roteiro', 'Here is our itinerary for the week.', '/ˈaʊər aɪˈtɪnəˌrɛri/')
          ],
          exercises: [
            mcq('No restaurante, você decide na hora: "I ___ have the soup, please."', ["'ll", "'m going to", 'have'], 0, 'TA', 'Decisão na hora do pedido: I\'ll have...'),
            mcq('"We booked the hotel. We ___ stay three nights."', ['will', 'are going to', 'stay'], 1, 'TA', 'Plano já feito: going to.'),
            cor('Look at those clouds. It will rains.', 'rains', 'rain', 'SO', 'will + forma base. (Com evidência, o mais natural é "It\'s going to rain".)'),
            lis('We are going to visit Rome', 'TA', 'Plano decidido: going to.')
          ]
        },
        academic: {
          title: 'Plano de pesquisa do semestre',
          context: 'Você apresenta o cronograma do projeto ao orientador e responde a pedidos.',
          chunks: [
            ch("I'm going to collect data in...", 'Vou coletar dados em...', "I'm going to collect data in March.", '/aɪm ˈɡoʊɪŋ tu kəˈlɛkt ˈdeɪtə ɪn/'),
            ch("I'll revise the chapter.", 'Vou revisar o capítulo.', "OK, I'll revise the chapter this week.", '/aɪl rɪˈvaɪz ðə ˈtʃæptər/'),
            ch('The study will focus on...', 'O estudo vai focar em...', 'The study will focus on public schools.', '/ðə ˈstʌdi wɪl ˈfoʊkəs ɑn/'),
            ch("We're going to submit to...", 'Vamos submeter para...', "We're going to submit to a journal in June.", '/wɪr ˈɡoʊɪŋ tu səbˈmɪt tu/'),
            ch('Further research will...', 'Pesquisas futuras vão...', 'Further research will test this idea.', '/ˈfɜrðər ˈrisɜrtʃ wɪl/')
          ],
          exercises: [
            mcq('O orientador pede uma correção. Você: "Sure, I ___ fix it today."', ["'ll", "'m going to", 'fix'], 0, 'TA', 'Resposta na hora: I\'ll.'),
            fill('Complete: "The schedule is ready. I ___ defend my thesis in December." (plano)', 'am going to', 'TA', 'Plano decidido: am going to.', ["'m going to"]),
            cor('This chapter will discusses the method.', 'discusses', 'discuss', 'SO', 'will + forma base.'),
            lis('The study will focus on public schools', 'TA', 'Previsão/descrição futura com will.')
          ]
        },
        pop: {
          title: 'Combinando o rolê',
          context: 'No chat do grupo, vocês combinam o que vão fazer no sábado.',
          chunks: [
            ch("I'm going to watch...", 'Vou assistir...', "I'm going to watch the finale tonight.", '/aɪm ˈɡoʊɪŋ tu wɑtʃ/'),
            ch("I'll bring snacks.", 'Eu levo petiscos.', "Sure, I'll bring snacks!", '/aɪl brɪŋ snæks/'),
            ch("I'm gonna be late.", 'Vou me atrasar.', "Sorry, I'm gonna be late.", '/aɪm ˈɡʌnə bi leɪt/'),
            ch("Let's grab a bite.", 'Vamos comer algo.', "Let's grab a bite after the movie.", '/lɛts ɡræb ə baɪt/'),
            ch("I'll text you.", 'Te mando mensagem.', "I'll text you when I get there.", '/aɪl tɛkst ju/')
          ],
          exercises: [
            mcq('Alguém diz: "We need drinks!" Você: "OK, I ___ buy some."', ["'ll", "'m going to", 'buy'], 0, 'TA', 'Oferta espontânea: I\'ll.'),
            mcq('Na fala, "gonna" é a redução de:', ['going to', 'want to', 'got to'], 0, 'CO', '"Gonna" = going to (fala informal).'),
            cor('I will texting you later.', 'texting', 'text', 'SO', 'will + forma base: will text.'),
            lis('I will text you when I get there', 'TA', 'Promessa: will.')
          ]
        }
      }
    },
    // ───────────────────────── A2.3 ─────────────────────────
    {
      code: 'A2.3',
      title: 'Comparativos, superlativos e tomada de decisão',
      recap: 'Curtos: <strong>-er / the -est</strong> (faster, the fastest). Longos: <strong>more / the most</strong>. Irregulares: <strong>good → better → the best</strong>, <strong>bad → worse → the worst</strong>. Nunca "more faster".',
      core: {
        title: 'Compare opções com precisão',
        context: 'Você compara ferramentas, fornecedores, custos, cidades ou estratégias para tomar uma decisão.',
        contrast: 'Em português usamos sempre "mais" (mais rápido, mais eficiente). Em inglês, adjetivos <strong>curtos</strong> (1 sílaba, ou 2 terminando em -y) recebem <strong>-er</strong>: <em>faster, cheaper, easier</em>. Adjetivos <strong>longos</strong> usam <strong>more</strong>: <em>more efficient, more reliable</em>. Nunca junte os dois (<em>more faster</em> é erro). Irregulares: <strong>good → better → the best</strong>, <strong>bad → worse → the worst</strong>. "Do que" = <strong>than</strong> (não "that").',
        chunks: [
          ch('More cost-effective than...', 'Mais custo-efetivo do que...', 'This plan is more cost-effective than the old one.', '/mɔr kɔst ɪˈfɛktɪv ðæn/'),
          ch('Much faster than...', 'Muito mais rápido que...', 'The new version is much faster than the previous one.', '/mʌtʃ ˈfæstər ðæn/'),
          ch('The best approach so far', 'A melhor abordagem até agora', 'This is the best approach so far.', '/ðə bɛst əˈproʊtʃ soʊ fɑr/'),
          ch('As good as...', 'Tão bom quanto...', "It's as good as the original.", '/æz ɡʊd æz/'),
          ch('Less complex', 'Menos complexo', 'We need a less complex solution.', '/lɛs ˈkɑmplɛks/'),
          ch('The worst case', 'O pior caso', 'In the worst case, we start again.', '/ðə wɜrst keɪs/')
        ],
        exercises: [
          cor('This new database is more fast than the old one.', 'more fast', 'faster', 'PT', 'Adjetivo curto: faster (sem "more").'),
          mcq('Escolha: "Python is ___ to read than C++."', ['more easy', 'easier', 'more easier'], 1, 'PT', 'Adjetivo em -y: easy → easier.'),
          fill('Complete com "good": "This tool is ___ than the old one."', 'better', 'CO', 'Irregular: good → better.'),
          fill('Complete com "bad": "This is ___ outage we ever had."', 'the worst', 'CO', 'Superlativo irregular: bad → the worst.'),
          mcq('Escolha: "This option is more reliable ___ the other."', ['that', 'than', 'then'], 1, 'PT', '"Do que" em comparações = than.'),
          lis('This is the best approach so far', 'CO', 'Superlativo irregular: the best.')
        ]
      },
      practice: {
        tech: {
          title: 'Escolhendo um framework',
          context: 'O time compara duas tecnologias para o novo projeto e precisa justificar a escolha.',
          chunks: [
            ch('It scales better.', 'Escala melhor.', 'Option B scales better under heavy load.', '/ɪt skeɪlz ˈbɛtər/'),
            ch('Lower latency', 'Latência menor', 'This region has lower latency for Brazil.', '/ˈloʊər ˈleɪtənsi/'),
            ch('More secure than...', 'Mais seguro que...', 'This library is more secure than the old one.', '/mɔr sɪˈkjʊr ðæn/'),
            ch('The easiest to maintain', 'O mais fácil de manter', 'React is the easiest to maintain for us.', '/ði ˈiziəst tu meɪnˈteɪn/'),
            ch('Scalability', 'Escalabilidade', 'Scalability is our main concern.', '/ˌskeɪləˈbɪləti/')
          ],
          exercises: [
            mcq('Escolha: "Go is ___ than Python for this service."', ['more fast', 'faster', 'fastest'], 1, 'PT', 'Curto: faster.'),
            fill('Complete com "reliable": "PostgreSQL is ___ than our old setup."', 'more reliable', 'CO', 'Adjetivo longo: more reliable.'),
            cor('This is the most cheap cloud plan.', 'most cheap', 'cheapest', 'PT', 'Curto: the cheapest (sem "most").'),
            lis('This framework scales better', 'CO', 'Better = comparativo de good/well.')
          ]
        },
        business: {
          title: 'Comparando fornecedores',
          context: 'Você apresenta à diretoria a comparação entre dois fornecedores.',
          chunks: [
            ch('A better ROI', 'Um retorno melhor', 'Supplier A offers a better ROI.', '/ə ˈbɛtər ˌɑrˌoʊˈaɪ/'),
            ch('Cheaper, but slower', 'Mais barato, porém mais lento', "They are cheaper, but slower.", '/ˈtʃipər bʌt ˈsloʊər/'),
            ch('The most competitive offer', 'A oferta mais competitiva', 'This is the most competitive offer.', '/ðə moʊst kəmˈpɛtətɪv ˈɔfər/'),
            ch('Not as flexible as...', 'Não tão flexível quanto...', "They're not as flexible as our current partner.", '/nɑt æz ˈflɛksəbəl æz/'),
            ch('The bottom line', 'O resultado final / o essencial', 'The bottom line is: B is cheaper.', '/ðə ˈbɑtəm laɪn/')
          ],
          exercises: [
            mcq('Escolha: "Their prices are ___ than ours."', ['more high', 'higher', 'highest'], 1, 'PT', 'Curto: higher.'),
            fill('Complete com "expensive": "Plan B is ___ than Plan A."', 'more expensive', 'CO', 'Longo: more expensive.'),
            cor('Their service is more good than ours.', 'more good', 'better', 'PT', 'Irregular: better (sem "more").'),
            lis('This is the most competitive offer', 'CO', 'Superlativo de adjetivo longo: the most.')
          ]
        },
        travel: {
          title: 'Escolhendo o hotel',
          context: 'Você compara hotéis e voos para fechar a viagem da família.',
          chunks: [
            ch('Closer to the center', 'Mais perto do centro', 'This hotel is closer to the center.', '/ˈkloʊsər tu ðə ˈsɛntər/'),
            ch('The cheapest flight', 'O voo mais barato', 'The cheapest flight has a layover.', '/ðə ˈtʃipəst flaɪt/'),
            ch('More comfortable than...', 'Mais confortável que...', 'The train is more comfortable than the bus.', '/mɔr ˈkʌmftərbəl ðæn/'),
            ch('The best view', 'A melhor vista', 'Room 12 has the best view.', '/ðə bɛst vju/'),
            ch('Accommodation', 'Hospedagem', 'Accommodation is cheaper in May.', '/əˌkɑməˈdeɪʃən/')
          ],
          exercises: [
            mcq('Escolha: "The train is ___ than the plane for short trips."', ['more convenient', 'convenienter', 'most convenient'], 0, 'CO', 'Longo: more convenient.'),
            fill('Complete com "big": "We need a ___ room."', 'bigger', 'CO', 'Curto com consoante dobrada: big → bigger.'),
            cor('This is the more beautiful beach in Bahia.', 'more', 'most', 'CO', 'Superlativo: the most beautiful.'),
            lis('This hotel is closer to the center', 'CO', 'Close → closer.')
          ]
        },
        academic: {
          title: 'Comparando resultados',
          context: 'Você compara os resultados de dois grupos num estudo e escreve a conclusão.',
          chunks: [
            ch('Significantly higher', 'Significativamente maior', 'Scores were significantly higher in group A.', '/sɪɡˈnɪfɪkəntli ˈhaɪər/'),
            ch('Slightly lower', 'Ligeiramente menor', 'Costs were slightly lower in the pilot.', '/ˈslaɪtli ˈloʊər/'),
            ch('More accurate than...', 'Mais preciso que...', 'The new model is more accurate than the old one.', '/mɔr ˈækjərət ðæn/'),
            ch('The largest sample', 'A maior amostra', 'This study has the largest sample so far.', '/ðə ˈlɑrdʒəst ˈsæmpəl/'),
            ch('Compared to...', 'Em comparação a...', 'Compared to 2020, results improved.', '/kəmˈpɛrd tu/')
          ],
          exercises: [
            mcq('Escolha: "Group A performed ___ than group B."', ['more well', 'better', 'gooder'], 1, 'PT', 'Irregular: well/good → better.'),
            fill('Complete com "large": "This is the ___ sample in the literature."', 'largest', 'CO', 'Superlativo curto: the largest.'),
            cor('The results were more clear in the second test.', 'more clear', 'clearer', 'CO', 'Curto: clearer.'),
            lis('The new model is more accurate', 'CO', 'Longo: more accurate.')
          ]
        },
        pop: {
          title: 'Qual série é melhor?',
          context: 'Você e seus amigos discutem qual série, filme ou jogo é melhor.',
          chunks: [
            ch('Way better than...', 'Muito melhor que...', 'The book is way better than the movie.', '/weɪ ˈbɛtər ðæn/'),
            ch('The funniest character', 'O personagem mais engraçado', 'He is the funniest character in the show.', '/ðə ˈfʌniəst ˈkɛrɪktər/'),
            ch('Not as good as...', 'Não tão bom quanto...', 'Season 2 is not as good as season 1.', '/nɑt æz ɡʊd æz/'),
            ch('The worst ending ever', 'O pior final de todos', 'That was the worst ending ever!', '/ðə wɜrst ˈɛndɪŋ ˈɛvər/'),
            ch('Kind of boring', 'Meio chato', 'The middle part is kind of boring.', '/kaɪnd əv ˈbɔrɪŋ/')
          ],
          exercises: [
            mcq('Escolha: "This game is ___ than the last one."', ['more fun', 'funer', 'most fun'], 0, 'CO', '"Fun" é exceção: more fun.'),
            fill('Complete com "bad": "That was the ___ episode of the season."', 'worst', 'CO', 'Superlativo irregular: the worst.'),
            cor('The sequel is more better than the original.', 'more better', 'better', 'PT', '"More better" é redundante: better (ou much better).', ['much better', 'way better', 'far better']),
            lis('The book is way better than the movie', 'CO', '"Way better" = muito melhor (informal).')
          ]
        }
      }
    },
    // ───────────────────────── A2.4 ─────────────────────────
    {
      code: 'A2.4',
      title: 'Modais essenciais: can, could, should, must, have to',
      recap: 'Modais nunca levam <strong>to</strong> depois nem <strong>-s</strong> na 3ª pessoa: <em>He <strong>must check</strong></em>. <strong>Mustn\'t</strong> = proibido; <strong>don\'t have to</strong> = não é obrigatório.',
      core: {
        title: 'Peça, recomende e obrigue com educação',
        context: 'Você pede permissões com educação, dá recomendações e explica regras.',
        contrast: 'Modais (can, could, should, must) <strong>nunca</strong> levam <em>to</em> depois (<em>You should go</em>, não "should to go") e <strong>nunca</strong> ganham -s na 3ª pessoa (<em>He must check</em>). Cuidado com o falso paralelo: <strong>mustn\'t</strong> = <strong>proibição</strong> (<em>You mustn\'t share your password</em>), enquanto <strong>don\'t have to</strong> = <strong>não é obrigatório</strong> (<em>You don\'t have to come tomorrow</em>). <strong>Could you...?</strong> é o pedido educado padrão.',
        chunks: [
          ch('Could you please clarify...?', 'Poderia, por favor, esclarecer...?', 'Could you please clarify the last point?', '/kʊd ju pliz ˈklɛrəˌfaɪ/'),
          ch('We should double-check...', 'Deveríamos conferir de novo...', 'We should double-check the numbers.', '/wi ʃʊd ˈdʌbəl tʃɛk/'),
          ch("You don't have to worry about...", 'Você não precisa se preocupar com...', "You don't have to worry about the cost.", '/ju doʊnt hæv tu ˈwɜri əˈbaʊt/'),
          ch('Users must authenticate first.', 'Os usuários devem se autenticar primeiro.', 'All users must authenticate first.', '/ˈjuzərz mʌst ɔˈθɛntɪˌkeɪt fɜrst/'),
          ch('Can I...?', 'Posso...?', 'Can I ask a question?', '/kæn aɪ/'),
          ch('You mustn\'t...', 'Você não pode (é proibido)...', "You mustn't park here.", '/ju ˈmʌsənt/')
        ],
        exercises: [
          mcq('Qual frase significa "Você não precisa pagar agora (é opcional)"?', ["You mustn't pay now.", "You don't have to pay now.", "You shouldn't to pay now."], 1, 'FF', '"Don\'t have to" = não é obrigatório. "Mustn\'t" = proibido.'),
          cor('She should to call the client.', 'to call', 'call', 'SO', 'Depois de modal, sem "to": should call.'),
          cor('He musts finish it today.', 'musts', 'must', 'SO', 'Modais não ganham -s.'),
          mcq('Escolha a forma mais educada de pedir: "___ you send me the file?"', ['Must', 'Could', 'Should'], 1, 'CO', '"Could you...?" é o pedido educado padrão.'),
          fill('Complete: "You ___ share your password with anyone." (proibido)', "mustn't", 'FF', 'Proibição: mustn\'t.', ['must not']),
          ord('Monte a pergunta: "Deveríamos criar um backup?"', 'Should we create a backup?', 'SO', 'Pergunta com modal: modal + sujeito + verbo.')
        ]
      },
      practice: {
        tech: {
          title: 'Regras de segurança do repositório',
          context: 'Você explica para um estagiário as regras do repositório e boas práticas.',
          chunks: [
            ch('You must not commit secrets.', 'Você não pode commitar segredos.', 'You must not commit secrets to the repo.', '/ju mʌst nɑt kəˈmɪt ˈsikrəts/'),
            ch('You should write tests.', 'Você deveria escrever testes.', 'You should write tests for every feature.', '/ju ʃʊd raɪt tɛsts/'),
            ch("You don't have to deploy.", 'Você não precisa fazer deploy.', "You don't have to deploy, the pipeline does it.", '/ju doʊnt hæv tu dɪˈplɔɪ/'),
            ch('Can you review my PR?', 'Pode revisar meu PR?', 'Can you review my PR when you have time?', '/kæn ju rɪˈvju maɪ ˌpiˈɑr/'),
            ch('It should work now.', 'Deve funcionar agora.', 'I fixed the config. It should work now.', '/ɪt ʃʊd wɜrk naʊ/')
          ],
          exercises: [
            mcq('"O pipeline faz o deploy sozinho" significa que você:', ["mustn't deploy manually", "doesn't have to deploy manually", "shouldn't to deploy"], 1, 'FF', 'Não é obrigatório: don\'t/doesn\'t have to.'),
            fill('Complete: "Every PR ___ have at least one review." (obrigatório)', 'must', 'CO', 'Regra obrigatória: must.'),
            cor('The function cans handle null values.', 'cans', 'can', 'SO', 'Modal sem -s: can.'),
            lis('You should write tests for every feature', 'CO', 'Recomendação: should.')
          ]
        },
        business: {
          title: 'Política de reembolso de despesas',
          context: 'Você explica a política de despesas da empresa para um novo funcionário.',
          chunks: [
            ch('You have to keep the receipts.', 'Você tem que guardar os recibos.', 'You have to keep all the receipts.', '/ju hæv tu kip ðə rɪˈsits/'),
            ch('You can claim...', 'Você pode pedir reembolso de...', 'You can claim taxis after 10 PM.', '/ju kæn kleɪm/'),
            ch('Could we postpone...?', 'Poderíamos adiar...?', 'Could we postpone the meeting?', '/kʊd wi poʊstˈpoʊn/'),
            ch('We should align on...', 'Deveríamos alinhar sobre...', 'We should align on the budget first.', '/wi ʃʊd əˈlaɪn ɑn/'),
            ch('Approval is mandatory.', 'A aprovação é obrigatória.', 'Approval is mandatory for trips abroad.', '/əˈpruvəl ɪz ˈmændəˌtɔri/')
          ],
          exercises: [
            mcq('Qual frase significa "É proibido usar o cartão para gastos pessoais"?', ["You don't have to use the card for personal expenses.", "You mustn't use the card for personal expenses.", "You couldn't use the card for personal expenses."], 1, 'FF', 'Proibição: mustn\'t.'),
            fill('Complete: "___ you send me the report by Friday?" (pedido educado)', 'Could', 'CO', 'Pedido educado: Could you...?', ['Can']),
            cor('Managers must to approve all trips.', 'to approve', 'approve', 'SO', 'must + verbo sem "to".'),
            lis('You have to keep all the receipts', 'CO', 'Obrigação: have to.')
          ]
        },
        travel: {
          title: 'Regras do aeroporto e do hotel',
          context: 'Você entende e explica as regras de bagagem, embarque e do hotel.',
          chunks: [
            ch('You must show your passport.', 'Você deve mostrar o passaporte.', 'You must show your passport at the gate.', '/ju mʌst ʃoʊ jɔr ˈpæspɔrt/'),
            ch("You can't take liquids.", 'Não pode levar líquidos.', "You can't take liquids over 100 ml.", '/ju kænt teɪk ˈlɪkwɪdz/'),
            ch('You should arrive early.', 'Você deveria chegar cedo.', 'You should arrive two hours early.', '/ju ʃʊd əˈraɪv ˈɜrli/'),
            ch('Can I get a refund?', 'Posso ter reembolso?', 'Can I get a refund for this ticket?', '/kæn aɪ ɡɛt ə ˈriˌfʌnd/'),
            ch("You don't have to print it.", 'Não precisa imprimir.', "You don't have to print your boarding pass.", '/ju doʊnt hæv tu prɪnt ɪt/')
          ],
          exercises: [
            mcq('"Você não precisa imprimir o cartão de embarque" =', ["You mustn't print your boarding pass.", "You don't have to print your boarding pass.", "You can't print your boarding pass."], 1, 'FF', 'Opcional: don\'t have to.'),
            fill('Complete: "You ___ smoke in the room." (proibido)', "mustn't", 'FF', 'Proibição: mustn\'t (ou can\'t).', ["can't", 'must not', 'cannot']),
            cor('Guests should to leave the key at the desk.', 'to leave', 'leave', 'SO', 'should + verbo sem "to".'),
            lis('Can I get a refund for this ticket', 'CO', '"Refund" = reembolso.')
          ]
        },
        academic: {
          title: 'Normas de submissão',
          context: 'Você lê as normas de submissão de um periódico e explica ao coautor.',
          chunks: [
            ch('The abstract must not exceed...', 'O resumo não deve passar de...', 'The abstract must not exceed 250 words.', '/ði ˈæbˌstrækt mʌst nɑt ɪkˈsid/'),
            ch('Authors should include...', 'Os autores devem incluir...', 'Authors should include a data statement.', '/ˈɔθərz ʃʊd ɪnˈklud/'),
            ch("You don't have to pay a fee.", 'Não precisa pagar taxa.', "You don't have to pay a submission fee.", '/ju doʊnt hæv tu peɪ ə fi/'),
            ch('Could you send me your comments?', 'Poderia me enviar seus comentários?', 'Could you send me your comments by Monday?', '/kʊd ju sɛnd mi jɔr ˈkɑmɛnts/'),
            ch('Peer-reviewed', 'Revisado por pares', 'It is a peer-reviewed journal.', '/pɪr rɪˈvjud/')
          ],
          exercises: [
            mcq('"A taxa é opcional" significa que os autores:', ["mustn't pay", "don't have to pay", "can't pay"], 1, 'FF', 'Opcional: don\'t have to.'),
            fill('Complete: "The manuscript ___ follow APA style." (obrigatório)', 'must', 'CO', 'Regra: must.', ['has to']),
            cor('The author shoulds cite the original study.', 'shoulds', 'should', 'SO', 'Modal sem -s.'),
            lis('Authors should include a data statement', 'CO', 'Recomendação: should.')
          ]
        },
        pop: {
          title: 'Regras da casa e dicas',
          context: 'Você recebe um intercambista em casa e explica as regras e dá dicas da cidade.',
          chunks: [
            ch('You can use the kitchen.', 'Você pode usar a cozinha.', 'You can use the kitchen anytime.', '/ju kæn juz ðə ˈkɪtʃən/'),
            ch('You should try...', 'Você deveria experimentar...', 'You should try pão de queijo!', '/ju ʃʊd traɪ/'),
            ch("You don't have to pay.", 'Não precisa pagar.', "It's my treat, you don't have to pay.", '/ju doʊnt hæv tu peɪ/'),
            ch('Can I borrow...?', 'Posso pegar emprestado...?', 'Can I borrow your charger?', '/kæn aɪ ˈbɑroʊ/'),
            ch('Fair enough.', 'Justo. / Faz sentido.', 'No shoes inside? Fair enough.', '/fɛr ɪˈnʌf/')
          ],
          exercises: [
            mcq('"É por minha conta, você não precisa pagar" =', ["You mustn't pay.", "You don't have to pay.", "You can't pay."], 1, 'FF', 'Não obrigatório: don\'t have to.'),
            fill('Complete: "You ___ watch this series. It\'s amazing!" (recomendação)', 'should', 'CO', 'Recomendação: should.'),
            cor('Can I to borrow your headphones?', 'to borrow', 'borrow', 'SO', 'can + verbo sem "to".'),
            lis('Can I borrow your charger', 'CO', '"Borrow" = pegar emprestado.')
          ]
        }
      }
    },
    // ───────────────────────── A2.5 ─────────────────────────
    {
      code: 'A2.5',
      title: 'Preposições de tempo e lugar: in, on, at',
      recap: 'Pirâmide invertida: <strong>IN</strong> (amplo: meses, anos, países, cidades) → <strong>ON</strong> (dias, datas, telas/plataformas) → <strong>AT</strong> (horas exatas, pontos específicos).',
      core: {
        title: 'In, on, at sem decoreba',
        context: 'Você marca reuniões, prazos, endereços e encontros em plataformas digitais.',
        contrast: 'Em português, "em" serve para tudo. Em inglês, pense numa <strong>pirâmide invertida</strong>: <strong>IN</strong> = amplo/dentro de limites (meses, anos, séculos, países, cidades: <em>in 2026, in July, in Brazil</em>). <strong>ON</strong> = específico, dias e superfícies/telas (<em>on Monday, on May 10th, on Zoom, on the website</em>). <strong>AT</strong> = pontual/exato (<em>at 3:30 PM, at the office, at the airport</em>). Traduzir "em" ao pé da letra (<em>in Monday</em>) é interferência do português.',
        chunks: [
          ch('In July / in 2026', 'Em julho / em 2026', 'The course starts in July.', '/ɪn dʒʊˈlaɪ/ /ɪn ˌtwɛnti ˌtwɛnti ˈsɪks/'),
          ch('On Monday / on May 10th', 'Na segunda / em 10 de maio', 'See you on Monday.', '/ɑn ˈmʌnˌdeɪ/ /ɑn meɪ tɛnθ/'),
          ch('At 3:30 PM / at noon', 'Às 15h30 / ao meio-dia', "Let's meet at noon.", '/æt θri ˈθɜrti ˌpiˈɛm/ /æt nun/'),
          ch('On Zoom / on the website', 'No Zoom / no site', 'The link is on the website.', '/ɑn zum/ /ɑn ðə ˈwɛbˌsaɪt/'),
          ch('At the office / at the airport', 'No escritório / no aeroporto', "I'm at the airport now.", '/æt ði ˈɔfɪs/ /æt ði ˈɛrˌpɔrt/'),
          ch('In São Paulo / in Brazil', 'Em São Paulo / no Brasil', 'Our office is in São Paulo.', '/ɪn ˌsaʊ ˈpaʊloʊ/ /ɪn brəˈzɪl/')
        ],
        exercises: [
          fill('Complete: "The workshop starts ___ Monday."', 'on', 'PT', 'Dias da semana: on.'),
          fill('Complete: "It starts at 9 AM ___ São Paulo."', 'in', 'PT', 'Cidades: in.'),
          mcq('Escolha: "See you ___ Friday ___ 2 PM!"', ['in / at', 'on / at', 'at / on'], 1, 'PT', 'Dia: on. Hora exata: at.'),
          cor('The meeting is in Monday.', 'in', 'on', 'PT', 'Dias da semana: on Monday.'),
          mcq('Escolha: "I found the information ___ the website."', ['in', 'on', 'at'], 1, 'PT', 'Telas e plataformas: on.'),
          lis('See you on Monday at noon', 'PT', 'On + dia; at + hora.')
        ]
      },
      practice: {
        tech: {
          title: 'Agendando a janela de manutenção',
          context: 'Você comunica ao time global quando e onde acontece a manutenção do sistema.',
          chunks: [
            ch('The maintenance window is on Sunday.', 'A janela de manutenção é no domingo.', 'The maintenance window is on Sunday at 2 AM.', '/ðə ˈmeɪntənəns ˈwɪndoʊ ɪz ɑn ˈsʌnˌdeɪ/'),
            ch('At 2 AM UTC', 'Às 2h UTC', 'It starts at 2 AM UTC.', '/æt tu ˌeɪˈɛm ˌjuˌtiˈsi/'),
            ch('On the status page', 'Na página de status', 'Check the updates on the status page.', '/ɑn ðə ˈsteɪtəs peɪdʒ/'),
            ch('In the next release', 'Na próxima versão', 'This fix is in the next release.', '/ɪn ðə nɛkst rɪˈlis/'),
            ch('On Slack', 'No Slack', 'Ping me on Slack.', '/ɑn slæk/')
          ],
          exercises: [
            fill('Complete: "The release is planned ___ March."', 'in', 'PT', 'Meses: in.'),
            mcq('Escolha: "Ping me ___ Slack if it breaks."', ['in', 'on', 'at'], 1, 'PT', 'Plataformas: on.'),
            cor('The deploy is at Friday.', 'at', 'on', 'PT', 'Dias: on Friday.'),
            lis('The maintenance window is on Sunday', 'PT', 'On + dia.')
          ]
        },
        business: {
          title: 'Marcando reuniões entre fusos',
          context: 'Você marca uma reunião com parceiros em outro país, considerando data, hora e local.',
          chunks: [
            ch('Does Tuesday at 10 work for you?', 'Terça às 10 funciona para você?', 'Does Tuesday at 10 work for you?', '/dʌz ˈtuzˌdeɪ æt tɛn wɜrk fɔr ju/'),
            ch('On Teams', 'No Teams', "Let's meet on Teams.", '/ɑn timz/'),
            ch('At our headquarters', 'Na nossa sede', 'The board meets at our headquarters.', '/æt ˈaʊər ˈhɛdˌkwɔrtərz/'),
            ch('In Q3', 'No terceiro trimestre', 'We launch in Q3.', '/ɪn ˌkjuˈθri/'),
            ch('Bandwidth', 'Disponibilidade (de tempo)', "I don't have the bandwidth on Friday.", '/ˈbændˌwɪdθ/')
          ],
          exercises: [
            fill('Complete: "The quarterly review is ___ June 30th."', 'on', 'PT', 'Datas completas: on.'),
            mcq('Escolha: "We have a call ___ 4 PM ___ Teams."', ['at / on', 'in / at', 'on / in'], 0, 'PT', 'Hora: at. Plataforma: on.'),
            cor('Our office is on London.', 'on', 'in', 'PT', 'Cidades: in London.'),
            lis('Does Tuesday at ten work for you', 'PT', 'Proposta de horário.')
          ]
        },
        travel: {
          title: 'Horários e lugares do roteiro',
          context: 'Você confirma horários de voo, hotel e passeios.',
          chunks: [
            ch('At the airport', 'No aeroporto', "I'll be at the airport at 6.", '/æt ði ˈɛrˌpɔrt/'),
            ch('On the plane', 'No avião', "I can't sleep on the plane.", '/ɑn ðə pleɪn/'),
            ch('In the lobby', 'No saguão', "Let's meet in the lobby.", '/ɪn ðə ˈlɑbi/'),
            ch('On arrival', 'Na chegada', 'Pay the tax on arrival.', '/ɑn əˈraɪvəl/'),
            ch('Check in at 2 PM', 'Fazer check-in às 14h', 'You can check in at 2 PM.', '/tʃɛk ɪn æt tu ˌpiˈɛm/')
          ],
          exercises: [
            fill('Complete: "Our flight lands ___ 7:45 AM."', 'at', 'PT', 'Hora exata: at.'),
            mcq('Escolha: "We arrive ___ Lisbon ___ Saturday."', ['in / on', 'at / in', 'on / at'], 0, 'PT', 'Cidade: in. Dia: on.'),
            cor('I left my jacket in the plane.', 'in', 'on', 'PT', 'Meios de transporte públicos: on the plane/bus/train.'),
            lis('Meet me in the lobby', 'PT', 'Dentro de um espaço: in.')
          ]
        },
        academic: {
          title: 'Datas do congresso',
          context: 'Você organiza sua ida a um congresso: datas, local e sessões.',
          chunks: [
            ch('The deadline is on...', 'O prazo é em...', 'The deadline is on March 15th.', '/ðə ˈdɛdˌlaɪn ɪz ɑn/'),
            ch('At the conference', 'No congresso', 'I met her at the conference.', '/æt ðə ˈkɑnfərəns/'),
            ch('In the morning session', 'Na sessão da manhã', 'I present in the morning session.', '/ɪn ðə ˈmɔrnɪŋ ˈsɛʃən/'),
            ch('Published in 2024', 'Publicado em 2024', 'The paper was published in 2024.', '/ˈpʌblɪʃt ɪn ˌtwɛntiˈtwɛntiˈfɔr/'),
            ch('On page 12', 'Na página 12', 'See the table on page 12.', '/ɑn peɪdʒ twɛlv/')
          ],
          exercises: [
            fill('Complete: "The paper was published ___ 2023."', 'in', 'PT', 'Anos: in.'),
            mcq('Escolha: "The results are ___ page 8."', ['in', 'on', 'at'], 1, 'PT', 'Página (superfície): on.'),
            cor('My talk is on 11 AM.', 'on', 'at', 'PT', 'Hora exata: at.'),
            lis('The deadline is on March fifteenth', 'PT', 'Data completa: on.')
          ]
        },
        pop: {
          title: 'Combinando o encontro',
          context: 'Você marca de encontrar amigos para um show e um jogo online.',
          chunks: [
            ch('On Saturday night', 'No sábado à noite', "Let's go out on Saturday night.", '/ɑn ˈsætərˌdeɪ naɪt/'),
            ch('At the entrance', 'Na entrada', 'Meet me at the entrance.', '/æt ði ˈɛntrəns/'),
            ch('On my phone', 'No meu celular', 'I have the tickets on my phone.', '/ɑn maɪ foʊn/'),
            ch('In the morning', 'De manhã', 'I sleep in the morning on weekends.', '/ɪn ðə ˈmɔrnɪŋ/'),
            ch('At night', 'À noite', 'I play online at night.', '/æt naɪt/')
          ],
          exercises: [
            fill('Complete: "The concert is ___ Saturday."', 'on', 'PT', 'Dia: on.'),
            mcq('Escolha: "I usually game ___ night."', ['in', 'on', 'at'], 2, 'PT', 'Expressão fixa: at night (mas in the morning).'),
            cor('I saw the trailer in YouTube.', 'in', 'on', 'PT', 'Plataformas: on YouTube.'),
            lis('Meet me at the entrance', 'PT', 'Ponto específico: at.')
          ]
        }
      }
    }
  ],
  exam: {
    passScore: 75,
    questions: [
      fill('Complete com o passado de "find": "We ___ the bug and fixed it yesterday."', 'found', 'TA', '"Find" é irregular: found.'),
      mcq('Escolha: "Did you ___ the client?"', ['called', 'call'], 1, 'TA', 'Depois de "did": forma base.'),
      fill('"I forgot my keys!" "Don\'t worry, I ___ you." (help, decisão na hora)', 'will help', 'TA', 'Oferta espontânea: will.', ["'ll help"]),
      cor('Python is more easy to read than C++.', 'more easy', 'easier', 'PT', 'Adjetivo curto em -y: easier (sem "more").'),
      mcq('"You don\'t have to sign this today" indica:', ['É proibido assinar hoje.', 'Não é obrigatório assinar hoje.', 'Você deve assinar hoje.'], 1, 'FF', '"Don\'t have to" = não é obrigatório.'),
      mcq('Preposições: "See you ___ Friday ___ 2 PM!"', ['on / at', 'in / on', 'at / in'], 0, 'PT', 'Dia: on. Hora: at.'),
      mcq('O que significa "Actually, I disagree"?', ['Atualmente, eu discordo.', 'Na verdade, eu discordo.', 'Eu sempre discordo.'], 1, 'FF', '"Actually" = na verdade (não "atualmente", que é "currently").'),
      fill('Complete com "bad": "This is ___ outage we ever had."', 'the worst', 'CO', 'Superlativo irregular: the worst.'),
      ord('Ordene a pergunta:', 'Should we create a backup?', 'SO', 'Modal antes do sujeito na pergunta.'),
      wr('Escreva 3 frases: algo que você fez ontem e um plano para amanhã.', [['yesterday', 'last night'], ['tomorrow'], ['going to', "i'll", 'i will', 'gonna']], 15, "Yesterday I worked from home and finished a report. Tomorrow I'm going to visit a client. I think I'll take a taxi.", 'TA', 'Precisa de: "yesterday" com verbo no passado, "tomorrow" e um futuro (going to / will).')
    ]
  }
};
