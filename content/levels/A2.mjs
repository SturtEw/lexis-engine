import { mcq, fill, ord, cor, lis, wr, ch, line, scene, steps, tr } from '../lib.mjs';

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
        scene: scene(
          'Na segunda de manhã, a gerente Kate pergunta ao Diego como foi a viagem a Chicago na semana passada.',
          line('Kate', 'Hi Diego! How was Chicago? What happened at the client meeting?', 'Oi, Diego! Como foi Chicago? O que aconteceu na reunião com o cliente?'),
          line('Diego', 'The meeting went well. We presented the new plan on Tuesday.', 'A reunião correu bem. Apresentamos o novo plano na terça.'),
          line('Kate', 'Great! Did they ask about the budget?', 'Ótimo! Eles perguntaram sobre o orçamento?'),
          line('Diego', 'Yes, they did. But we ran out of time before the last topic.', 'Perguntaram, sim. Mas ficamos sem tempo antes do último tópico.'),
          line('Kate', "I didn't receive the report. Did you send it?", 'Não recebi o relatório. Você enviou?'),
          line('Diego', 'I sent you the details two days ago. Check your spam folder.', 'Enviei os detalhes há dois dias. Olhe a pasta de spam.'),
          line('Kate', 'Oh, here it is! And the flight back?', 'Ah, aqui está! E o voo de volta?'),
          line('Diego', 'It was delayed, but we figured out a plan and caught another flight.', 'Atrasou, mas descobrimos uma solução e pegamos outro voo.')
        ),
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
        exercises: steps({
          recognize: [
            mcq('Kate pergunta: "What happened at the client meeting?" O que Diego responde?', ['The meeting went well.', 'The meeting goes well.', 'The meeting did went well.'], 0, 'TA', 'Fato concluído: Simple Past. "Go" é irregular: went.'),
            mcq('Como Kate pergunta se Diego enviou o relatório?', ['Did you sent it?', 'Did you send it?', 'You sended it?'], 1, 'TA', 'Com "did", o verbo volta à forma base: Did you send it?')
          ],
          build: ord('Monte a fala de Diego: "Enviei os detalhes há dois dias."', 'I sent you the details two days ago.', 'TA', '"Há dois dias" = two days ago, no fim da frase. Send → sent.'),
          gap: [
            fill('Complete a fala de Diego: "We ___ the new plan on Tuesday." (verbo present)', 'presented', 'TA', 'Passado regular: present + ed.'),
            fill('Complete a fala de Kate: "I ___ receive the report." (negativa)', "didn't", 'TA', 'Negativa no passado: didn\'t + verbo base.', ['did not'])
          ],
          fix: cor('But we run out of time before the last topic.', 'run', 'ran', 'TA', 'A reunião já aconteceu: passado. "Run" é irregular: ran. Em português "ficamos" já mostra o passado; em inglês o verbo precisa mudar.'),
          produce: wr('Desafio final: Kate pergunta a você: "What happened yesterday at work or at school?" Responda em inglês com 2 frases no passado.', [['yesterday', 'i', 'we'], ['went', 'worked', 'had', 'sent', 'finished', 'did', 'was', 'met', 'studied', 'called', 'fixed', 'talked']], 8, 'Yesterday I worked from home. I finished a report and called a client.', 'TA', 'Fatos concluídos = Simple Past: worked, finished, went.')
        })
      },
      practice: {
        tech: {
          title: 'O que aconteceu no deploy de ontem',
          context: 'No daily, você relata o que aconteceu com o deploy de ontem e como o time resolveu.',
          scene: scene(
            'No daily, a tech lead Priya pergunta ao Rafa o que aconteceu com o deploy de ontem.',
            line('Priya', 'Rafa, what happened with the deploy yesterday?', 'Rafa, o que aconteceu com o deploy ontem?'),
            line('Rafa', 'We deployed the new version at 5 PM, but the tests failed.', 'Fizemos o deploy da nova versão às 17h, mas os testes falharam.'),
            line('Priya', 'Did you roll back?', 'Vocês reverteram?'),
            line('Rafa', 'Yes, we rolled back after ten minutes.', 'Sim, revertemos depois de dez minutos.'),
            line('Priya', 'Did you find the root cause?', 'Vocês acharam a causa raiz?'),
            line('Rafa', 'Ken found it this morning. A config file was wrong.', 'O Ken achou hoje de manhã. Um arquivo de configuração estava errado.'),
            line('Rafa', 'I fixed the bug and pushed the code. The build passed.', 'Corrigi o bug e subi o código. O build passou.'),
            line('Priya', 'Great. How long did it take?', 'Ótimo. Quanto tempo levou?'),
            line('Rafa', 'It took two hours.', 'Levou duas horas.')
          ),
          chunks: [
            ch('We deployed the new version.', 'Fizemos o deploy da nova versão.', 'We deployed the new version at 5 PM.', '/wi dɪˈplɔɪd ðə nu ˈvɜrʒən/'),
            ch('The tests failed.', 'Os testes falharam.', 'The tests failed on the first try.', '/ðə tɛsts feɪld/'),
            ch('We rolled back.', 'Revertemos.', 'We rolled back after ten minutes.', '/wi roʊld bæk/'),
            ch('I fixed the bug.', 'Corrigi o bug.', 'I fixed the bug and pushed the code.', '/aɪ fɪkst ðə bʌɡ/'),
            ch('It took two hours.', 'Levou duas horas.', 'The migration took two hours.', '/ɪt tʊk tu ˈaʊərz/')
          ],
          exercises: steps({
            recognize: mcq('Rafa diz: "We rolled back after ten minutes." O que o time fez?', ['Reverteu a versão', 'Fez outro deploy', 'Rodou os testes de novo'], 0, 'CO', '"Roll back" = reverter para a versão anterior. Rolled = passado regular.'),
            build: ord('Monte a fala de Rafa: "Corrigi o bug e subi o código."', 'I fixed the bug and pushed the code.', 'TA', 'Passado regular: fix → fixed, push → pushed.'),
            gap: [
              fill('Complete a fala de Rafa: "Ken ___ it this morning." (verbo find)', 'found', 'TA', '"Find" é irregular: found.'),
              lis('It took two hours', 'TA', '"Take" é irregular: took. "Levou duas horas" = it took two hours.')
            ],
            fix: cor('Did you found the root cause?', 'found', 'find', 'TA', 'Com "did", o verbo fica na forma base: Did you find?'),
            produce: wr('Desafio final: Priya pergunta a você: "What did you do yesterday?" Conte em inglês 2 tarefas que você fez.', [['i', 'we'], ['fixed', 'deployed', 'tested', 'wrote', 'found', 'pushed', 'reviewed', 'worked', 'had', 'sent', 'finished']], 6, 'Yesterday I fixed a bug. We deployed the new version.', 'TA', 'Tarefas concluídas: Simple Past (fixed, deployed, wrote).')
          })
        },
        business: {
          title: 'Relatório da visita ao cliente',
          context: 'Você conta ao seu gestor como foi a visita ao cliente na semana passada.',
          scene: scene(
            'Na segunda, o diretor Mr. Hayes pergunta à Clara como foi a visita ao cliente na semana passada.',
            line('Mr. Hayes', 'How was the client visit last week?', 'Como foi a visita ao cliente semana passada?'),
            line('Clara', 'The presentation went well. They loved the demo.', 'A apresentação correu bem. Eles adoraram a demonstração.'),
            line('Mr. Hayes', 'Did they accept our proposal?', 'Eles aceitaram nossa proposta?'),
            line('Clara', 'Not yet. They asked for a ten percent discount.', 'Ainda não. Eles pediram dez por cento de desconto.'),
            line('Clara', 'I met the CEO on Tuesday, and I followed up by email on Friday.', 'Conheci o CEO na terça e fiz o acompanhamento por e-mail na sexta.'),
            line('Mr. Hayes', 'Did they sign the contract?', 'Eles assinaram o contrato?'),
            line('Clara', "No, they didn't sign it. But I sent the invoice for the pilot.", 'Não, não assinaram. Mas enviei a fatura do projeto piloto.'),
            line('Mr. Hayes', 'Good job, Clara.', 'Bom trabalho, Clara.')
          ),
          chunks: [
            ch('We closed the deal.', 'Fechamos o negócio.', 'We closed the deal on Friday.', '/wi kloʊzd ðə dil/'),
            ch('They asked for a discount.', 'Eles pediram desconto.', 'They asked for a 10% discount.', '/ðeɪ æskt fɔr ə ˈdɪskaʊnt/'),
            ch('I followed up last week.', 'Fiz o acompanhamento semana passada.', 'I followed up last week by email.', '/aɪ ˈfɑloʊd ʌp læst wik/'),
            ch('The presentation went well.', 'A apresentação correu bem.', 'The presentation went well, they loved it.', '/ðə ˌprɛzənˈteɪʃən wɛnt wɛl/'),
            ch("They didn't sign yet.", 'Eles ainda não assinaram.', "They liked it, but they didn't sign yet.", '/ðeɪ ˈdɪdənt saɪn jɛt/')
          ],
          exercises: steps({
            recognize: mcq('Mr. Hayes pergunta: "___ they accept our proposal?" Qual auxiliar ele usa?', ['Do', 'Did', 'Were'], 1, 'SO', 'Pergunta no passado: Did + sujeito + verbo base (accept).'),
            build: ord('Monte a fala de Clara: "Eles pediram dez por cento de desconto."', 'They asked for a ten percent discount.', 'TA', '"Pedir" algo = ask for. Passado regular: asked.'),
            gap: [
              fill('Complete a fala de Clara: "I ___ the CEO on Tuesday." (verbo meet)', 'met', 'TA', '"Meet" é irregular: met.'),
              lis('They loved the demo', 'TA', 'Passado regular: love → loved.')
            ],
            fix: cor('But I sended the invoice for the pilot.', 'sended', 'sent', 'TA', '"Send" é irregular: sent. Não existe "sended".'),
            produce: wr('Desafio final: Mr. Hayes pergunta: "What did you do last week?" Conte em inglês 2 coisas que você fez no trabalho ou nos estudos.', [['i', 'we'], ['met', 'sent', 'called', 'presented', 'finished', 'went', 'had', 'worked', 'studied', 'visited', 'wrote']], 6, 'Last week I met a new client. I sent two proposals.', 'TA', 'Semana passada = Simple Past: met, sent, presented.')
          })
        },
        travel: {
          title: 'Reclamação sobre a bagagem',
          context: 'Sua mala não chegou. No balcão da companhia aérea, você conta o que aconteceu.',
          scene: scene(
            'No balcão da companhia aérea em Lisboa, a Paula conta que a mala dela não chegou.',
            line('Agent', 'Good evening. How can I help you?', 'Boa noite. Como posso ajudar?'),
            line('Paula', "My bag didn't arrive. I was on flight 210 from São Paulo.", 'Minha mala não chegou. Eu estava no voo 210 de São Paulo.'),
            line('Agent', 'When did you land?', 'Quando você pousou?'),
            line('Paula', 'We landed an hour ago. The flight was delayed for three hours.', 'Pousamos há uma hora. O voo atrasou três horas.'),
            line('Agent', 'Did you check it in at São Paulo?', 'Você despachou em São Paulo?'),
            line('Paula', 'Yes, I checked it in at the airport at 8 PM. The plane left at 10.', 'Sim, despachei no aeroporto às 20h. O avião saiu às 22h.'),
            line('Agent', 'OK. What color is the bag?', 'Certo. De que cor é a mala?'),
            line('Paula', 'It is black. I bought it last year.', 'É preta. Comprei no ano passado.')
          ),
          chunks: [
            ch('My bag didn\'t arrive.', 'Minha mala não chegou.', "My bag didn't arrive on flight 210.", '/maɪ bæɡ ˈdɪdənt əˈraɪv/'),
            ch('I checked it in at...', 'Despachei em...', 'I checked it in at São Paulo.', '/aɪ tʃɛkt ɪt ɪn æt/'),
            ch('We landed an hour ago.', 'Pousamos há uma hora.', 'We landed an hour ago.', '/wi ˈlændɪd ən ˈaʊər əˈɡoʊ/'),
            ch('I lost my boarding pass.', 'Perdi meu cartão de embarque.', 'I lost my boarding pass at security.', '/aɪ lɔst maɪ ˈbɔrdɪŋ pæs/'),
            ch('The flight was delayed.', 'O voo atrasou.', 'The flight was delayed for three hours.', '/ðə flaɪt wʌz dɪˈleɪd/')
          ],
          exercises: steps({
            recognize: mcq('Paula diz: "We landed an hour ago." Quando ela pousou?', ['Há uma hora', 'Daqui a uma hora', 'Durante uma hora'], 0, 'TA', '"Ago" = há (tempo atrás). An hour ago = há uma hora.'),
            build: ord('Monte a fala de Paula: "O voo atrasou três horas."', 'The flight was delayed for three hours.', 'TA', '"Atrasar" (voo) = be delayed. No passado: was delayed.'),
            gap: [
              fill('Complete a fala de Paula: "The plane ___ at 10." (verbo leave)', 'left', 'TA', '"Leave" é irregular: left.'),
              lis('I checked it in at the airport', 'TA', '"Check in" (despachar) no passado: checked in.')
            ],
            fix: cor("My bag didn't arrived.", 'arrived', 'arrive', 'TA', 'Depois de didn\'t, o verbo volta à forma base: didn\'t arrive.'),
            produce: wr('Desafio final: o atendente pergunta: "What happened on your trip?" Conte em inglês 2 coisas que aconteceram na sua última viagem.', [['i', 'we', 'the', 'my'], ['landed', 'arrived', 'was', 'went', 'lost', 'missed', 'took', 'left', 'checked', 'stayed', 'visited']], 6, 'The flight was delayed. We landed at midnight and took a taxi.', 'TA', 'Fatos da viagem: Simple Past (was, landed, took).')
          })
        },
        academic: {
          title: 'Relatando um experimento',
          context: 'Na reunião do grupo, você conta o que fez na coleta de dados da semana passada.',
          scene: scene(
            'Na reunião do grupo de pesquisa, a orientadora Dr. Evans pergunta à Lívia sobre a coleta de dados.',
            line('Dr. Evans', 'Lívia, how did the data collection go last month?', 'Lívia, como foi a coleta de dados no mês passado?'),
            line('Lívia', 'It went well. We interviewed 20 teachers in three schools.', 'Foi bem. Entrevistamos 20 professores em três escolas.'),
            line('Dr. Evans', 'Did you run the analysis?', 'Você rodou a análise?'),
            line('Lívia', 'Yes, I ran it on Monday. The results surprised us.', 'Sim, rodei na segunda. Os resultados nos surpreenderam.'),
            line('Dr. Evans', 'Why?', 'Por quê?'),
            line('Lívia', "We didn't find any big difference between the schools.", 'Não encontramos nenhuma grande diferença entre as escolas.'),
            line('Dr. Evans', 'Interesting. When did you write the draft?', 'Interessante. Quando você escreveu o rascunho?'),
            line('Lívia', 'Omar and I wrote the first draft in May.', 'O Omar e eu escrevemos o primeiro rascunho em maio.')
          ),
          chunks: [
            ch('We interviewed 20 teachers.', 'Entrevistamos 20 professores.', 'Last month we interviewed 20 teachers.', '/wi ˈɪntərˌvjud ˈtwɛnti ˈtitʃərz/'),
            ch('I ran the analysis.', 'Rodei a análise.', 'I ran the analysis on Monday.', '/aɪ ræn ði əˈnæləsɪs/'),
            ch('The results surprised us.', 'Os resultados nos surpreenderam.', 'The results surprised the whole team.', '/ðə rɪˈzʌlts sərˈpraɪzd ʌs/'),
            ch('We wrote the first draft.', 'Escrevemos o primeiro rascunho.', 'We wrote the first draft in May.', '/wi roʊt ðə fɜrst dræft/'),
            ch('Nobody answered the survey.', 'Ninguém respondeu o questionário.', 'At first, nobody answered the survey.', '/ˈnoʊˌbɑdi ˈænsərd ðə ˈsɜrveɪ/')
          ],
          exercises: steps({
            recognize: mcq('Lívia diz: "The results surprised us." O que ela quer dizer?', ['Os resultados nos surpreenderam.', 'Os resultados vão nos surpreender.', 'Os resultados não nos surpreenderam.'], 0, 'TA', 'Surprised = passado regular (surpreenderam).'),
            build: ord('Monte a fala de Lívia: "Entrevistamos 20 professores em três escolas."', 'We interviewed 20 teachers in three schools.', 'TA', 'Passado regular: interview → interviewed.'),
            gap: [
              fill('Complete a fala de Lívia: "Omar and I ___ the first draft in May." (verbo write)', 'wrote', 'TA', '"Write" é irregular: wrote.'),
              lis('I ran it on Monday', 'TA', '"Run" é irregular: ran.')
            ],
            fix: cor("We didn't found any big difference between the schools.", 'found', 'find', 'TA', 'didn\'t + forma base: didn\'t find.'),
            produce: wr('Desafio final: Dr. Evans pergunta: "What did you do on your project last week?" Responda em inglês com 2 frases no passado.', [['i', 'we'], ['wrote', 'read', 'ran', 'interviewed', 'collected', 'found', 'finished', 'started', 'sent', 'met', 'analyzed']], 6, 'Last week I read three papers. We collected new data.', 'TA', 'Ações concluídas: Simple Past (read, wrote, collected).')
          })
        },
        pop: {
          title: 'Como foi o fim de semana?',
          context: 'Na segunda-feira, um amigo pergunta como foi seu fim de semana.',
          scene: scene(
            'Na segunda, a Bia pergunta ao Max como foi o fim de semana dele.',
            line('Bia', 'Hey Max! How was your weekend?', 'Oi, Max! Como foi seu fim de semana?'),
            line('Max', 'It was awesome! I went to a concert on Saturday.', 'Foi incrível! Fui a um show no sábado.'),
            line('Bia', 'Cool! Did you have fun?', 'Legal! Você se divertiu?'),
            line('Max', 'Yes! And on Sunday I stayed home. I bought the new game.', 'Sim! E no domingo fiquei em casa. Comprei o jogo novo.'),
            line('Bia', 'Did you play it all day?', 'Você jogou o dia todo?'),
            line('Max', 'No, my sister and I watched the whole season of a series.', 'Não, minha irmã e eu vimos a temporada inteira de uma série.'),
            line('Bia', 'Wow. Did you watch the final episode?', 'Nossa. Você viu o último episódio?'),
            line('Max', "Yes. I didn't like the ending!", 'Vi. Não gostei do final!')
          ),
          chunks: [
            ch('I went to a concert.', 'Fui a um show.', 'I went to a concert on Saturday.', '/aɪ wɛnt tu ə ˈkɑnsərt/'),
            ch('We watched the whole season.', 'Vimos a temporada inteira.', 'We watched the whole season in one day.', '/wi wɑtʃt ðə hoʊl ˈsizən/'),
            ch('It was awesome!', 'Foi incrível!', 'The show was awesome!', '/ɪt wʌz ˈɔsəm/'),
            ch('I stayed home.', 'Fiquei em casa.', 'I stayed home and slept a lot.', '/aɪ steɪd hoʊm/'),
            ch('Did you have fun?', 'Você se divertiu?', 'Did you have fun at the party?', '/dɪd ju hæv fʌn/')
          ],
          exercises: steps({
            recognize: mcq('Bia pergunta: "Did you ___ the final episode?" Qual forma do verbo ela usa?', ['watched', 'watch', 'watching'], 1, 'TA', 'Depois de "did": forma base (watch).'),
            build: ord('Monte a fala de Max: "Fui a um show no sábado."', 'I went to a concert on Saturday.', 'TA', '"Go" é irregular: went.'),
            gap: [
              fill('Complete a fala de Max: "I ___ the new game." (verbo buy)', 'bought', 'TA', '"Buy" é irregular: bought.'),
              lis('Did you have fun', 'SO', 'Pergunta no passado: Did + sujeito + forma base (have).')
            ],
            fix: cor("Yes. I didn't liked the ending!", 'liked', 'like', 'TA', 'Depois de didn\'t: forma base (like).'),
            produce: wr('Desafio final: Bia pergunta a você: "How was your weekend?" Responda em inglês com 2 coisas que você fez.', [['i', 'we', 'it'], ['went', 'watched', 'stayed', 'played', 'was', 'had', 'bought', 'saw', 'visited', 'slept', 'ate']], 6, 'It was great! I watched a movie and went to the beach.', 'TA', 'Fim de semana passado: Simple Past (went, watched, stayed).')
          })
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
        scene: scene(
          'Na sexta, a coordenadora Nina e o Caio alinham a semana que vem. No meio da conversa, o telefone toca.',
          line('Nina', 'So, Caio, what are your plans for next week?', 'Então, Caio, quais são seus planos para a semana que vem?'),
          line('Caio', "I'm going to visit the new client on Monday. I already booked the train.", 'Vou visitar o novo cliente na segunda. Já reservei o trem.'),
          line('Nina', 'Great. And the budget report?', 'Ótimo. E o relatório de orçamento?'),
          line('Caio', "Don't worry, I'll take care of it.", 'Não se preocupe, eu cuido disso.'),
          line('Nina', 'Oh, the phone is ringing.', 'Ah, o telefone está tocando.'),
          line('Caio', "I'll get it! ... It's the supplier. They need an answer about the price.", 'Eu atendo! ... É o fornecedor. Eles precisam de uma resposta sobre o preço.'),
          line('Nina', "Tell them I will get back to them soon. It won't take long.", 'Diga que eu retorno em breve. Não vai demorar.'),
          line('Caio', 'OK. Do you think we will grow next quarter?', 'Ok. Você acha que vamos crescer no próximo trimestre?'),
          line('Nina', 'I think we will grow. The numbers look good.', 'Acho que vamos crescer. Os números parecem bons.')
        ),
        contrast: 'Em português "vou fazer" serve para tudo. Em inglês: <strong>going to</strong> = plano decidido <em>antes</em> da fala ou evidência clara (<em>Look at the clouds, it\'s going to rain</em>). <strong>Will</strong> = decisão tomada <em>na hora</em>, oferta de ajuda, promessa ou previsão geral (<em>The phone is ringing. I\'ll get it!</em>). Depois de will, verbo na forma base e sem "to": <em>I will help</em>.',
        chunks: [
          ch("I'll take care of it.", 'Eu cuido disso.', "Don't worry, I'll take care of it.", '/aɪl teɪk kɛr əv ɪt/'),
          ch("We're going to implement...", 'Nós vamos implementar...', "We're going to implement the new plan in May.", '/wɪr ˈɡoʊɪŋ tu ˈɪmpləˌmɛnt/'),
          ch("I'll get back to you soon.", 'Retorno para você em breve.', "Let me check and I'll get back to you soon.", '/aɪl ɡɛt bæk tu ju sun/'),
          ch('Next quarter / In the near future', 'No próximo trimestre / Em breve', 'We will grow next quarter.', '/nɛkst ˈkwɔrtər/ /ɪn ðə nɪr ˈfjutʃər/'),
          ch("It won't take long.", 'Não vai demorar.', "Wait a minute, it won't take long.", '/ɪt woʊnt teɪk lɔŋ/'),
          ch("I'm going to...", 'Vou (plano)...', "I'm going to visit my parents next week.", '/aɪm ˈɡoʊɪŋ tu/')
        ],
        exercises: steps({
          recognize: [
            mcq('O telefone toca e Caio decide na hora atender. O que ele diz?', ["I'll get it!", "I'm going to get it!", 'I get it!'], 0, 'TA', 'Decisão tomada na hora: will (I\'ll).'),
            mcq('Caio já reservou o trem. Como ele conta o plano?', ["I'll visit the new client on Monday.", "I'm going to visit the new client on Monday.", 'I visit the new client on Monday.'], 1, 'TA', 'Plano decidido antes (já reservou): going to.')
          ],
          build: ord('Monte a fala de Caio: "Não se preocupe, eu cuido disso."', "Don't worry, I'll take care of it.", 'TA', 'Oferta na hora: I\'ll. "Cuidar de" = take care of.'),
          gap: [
            fill('Complete a fala de Nina: "It ___ take long." (negativa de will)', "won't", 'TA', 'Negativa de will: won\'t.', ['will not']),
            lis('I will get back to them soon', 'CO', '"Get back to someone" = dar retorno. Decisão na hora: will.')
          ],
          fix: cor('I think we will to grow.', 'to grow', 'grow', 'SO', 'Depois de will, verbo sem "to": will grow.'),
          produce: wr('Desafio final: Nina pergunta a você: "What are your plans for next week?" Responda em inglês com 1 plano decidido (going to) e 1 decisão na hora (I\'ll).', [['going to', 'gonna'], ["i'll", 'i will', 'will']], 8, "I'm going to visit my parents on Saturday. I'll call them tonight.", 'TA', 'Plano decidido: going to. Decisão/promessa na hora: will.')
        })
      },
      practice: {
        tech: {
          title: 'Planejando a próxima sprint',
          context: 'Na reunião de planejamento, o time define o que vai entregar e reage a imprevistos.',
          scene: scene(
            'Na reunião de planejamento, a Priya define as entregas com Rafa e Ken. De repente, o CI quebra.',
            line('Priya', "The roadmap is approved. We're going to launch the API in March.", 'O roadmap está aprovado. Vamos lançar a API em março.'),
            line('Ken', "And we're going to migrate to the cloud next month.", 'E vamos migrar para a nuvem no mês que vem.'),
            line('Rafa', 'Look at the logs. The build is failing again!', 'Olha os logs. O build está falhando de novo!'),
            line('Priya', 'Who can look at it?', 'Quem pode olhar?'),
            line('Rafa', "I'll look at it now. I will open a pull request with the fix.", 'Eu olho agora. Vou abrir um pull request com a correção.'),
            line('Ken', "I'll pair with you. The fix will take ten minutes.", 'Eu programo junto com você. A correção vai levar dez minutos.'),
            line('Priya', 'Thanks. Will the release be ready by Friday?', 'Valeu. A versão vai estar pronta até sexta?'),
            line('Rafa', 'Yes, it will. I promise.', 'Vai, sim. Prometo.')
          ),
          chunks: [
            ch("We're going to migrate to...", 'Vamos migrar para...', "We're going to migrate to the cloud next month.", '/wɪr ˈɡoʊɪŋ tu ˈmaɪˌɡreɪt tu/'),
            ch("I'll open a pull request.", 'Vou abrir um pull request.', "I'll open a pull request right now.", '/aɪl ˈoʊpən ə pʊl rɪˈkwɛst/'),
            ch("It's going to break.", 'Isso vai quebrar.', "Look at the logs, it's going to break.", '/ɪts ˈɡoʊɪŋ tu breɪk/'),
            ch("I'll pair with you.", 'Vou programar junto com você.', "I'll pair with you on this bug.", '/aɪl pɛr wɪð ju/'),
            ch('The release will be ready by...', 'A versão estará pronta até...', 'The release will be ready by Friday.', '/ðə rɪˈlis wɪl bi ˈrɛdi baɪ/')
          ],
          exercises: steps({
            recognize: mcq('O CI quebra e Priya pergunta quem pode olhar. Rafa diz: "I ___ look at it now."', ["'ll", "'m going to", 'look'], 0, 'TA', 'Oferta na hora: I\'ll.'),
            build: ord('Monte a fala de Priya: "Vamos lançar a API em março."', "We're going to launch the API in March.", 'TA', 'Plano já aprovado: going to.'),
            gap: [
              fill('Complete a fala de Ken: "We ___ migrate to the cloud next month." (plano)', 'are going to', 'TA', 'Plano decidido: are going to.', ["'re going to"]),
              lis('I will open a pull request with the fix', 'TA', 'Decisão na hora: will.')
            ],
            fix: cor('The fix will takes ten minutes.', 'takes', 'take', 'SO', 'will + forma base: will take.'),
            produce: wr('Desafio final: Priya pergunta: "What is the team going to do next sprint?" Responda em inglês com um plano (going to) e uma oferta (I\'ll).', [['going to', 'gonna'], ["i'll", 'i will']], 8, "We're going to fix the login bug. I'll write the tests.", 'TA', 'Plano: going to. Oferta: I\'ll.')
          })
        },
        business: {
          title: 'Próximos passos com o cliente',
          context: 'No fim da reunião, você resume os próximos passos e se oferece para tarefas.',
          scene: scene(
            'No fim da reunião com o cliente Peter, a Clara resume os próximos passos.',
            line('Peter', 'So, what are the next steps?', 'Então, quais são os próximos passos?'),
            line('Clara', "We're going to hire two analysts for your project. The board approved it.", 'Vamos contratar dois analistas para o seu projeto. A diretoria aprovou.'),
            line('Peter', 'Great. Can I get a copy of the contract?', 'Ótimo. Posso receber uma cópia do contrato?'),
            line('Clara', "Sure, I'll email it now.", 'Claro, eu mando por e-mail agora.'),
            line('Peter', 'And the minutes of this meeting?', 'E a ata desta reunião?'),
            line('Clara', "I'll send the minutes today, and I'll set up a call for Monday.", 'Envio a ata hoje e marco uma call para segunda.'),
            line('Peter', 'With these numbers, are we going to miss the target?', 'Com esses números, vamos perder a meta?'),
            line('Clara', "No, we won't. Sales are going up.", 'Não, não vamos. As vendas estão subindo.')
          ),
          chunks: [
            ch("I'll send the minutes.", 'Vou enviar a ata.', "I'll send the minutes today.", '/aɪl sɛnd ðə ˈmɪnəts/'),
            ch("We're going to hire...", 'Vamos contratar...', "We're going to hire two analysts.", '/wɪr ˈɡoʊɪŋ tu haɪər/'),
            ch("I'll set up a call.", 'Vou marcar uma call.', "I'll set up a call for Monday.", '/aɪl sɛt ʌp ə kɔl/'),
            ch("We're going to miss the target.", 'Vamos perder a meta.', "With these numbers, we're going to miss the target.", '/wɪr ˈɡoʊɪŋ tu mɪs ðə ˈtɑrɡɪt/'),
            ch('Next steps', 'Próximos passos', 'Let\'s agree on the next steps.', '/nɛkst stɛps/')
          ],
          exercises: steps({
            recognize: mcq('Peter pede uma cópia do contrato. Clara responde na hora: "Sure, I ___ email it now."', ["'ll", "'m going to", 'email'], 0, 'TA', 'Oferta na hora: I\'ll.'),
            build: ord('Monte a fala de Clara: "Envio a ata hoje."', "I'll send the minutes today.", 'CO', '"Minutes" = ata de reunião. Oferta/promessa: I\'ll.'),
            gap: [
              fill('Complete a fala de Clara: "We ___ hire two analysts for your project." (plano aprovado)', 'are going to', 'TA', 'Plano decidido: are going to.', ["'re going to"]),
              lis('I will set up a call for Monday', 'CO', '"Set up a call" = marcar uma call.')
            ],
            fix: cor('Sure, I will to email it now.', 'to email', 'email', 'SO', 'Depois de will, verbo sem "to": I will email.'),
            produce: wr('Desafio final: Peter pergunta: "What are the next steps?" Responda em inglês com 2 próximos passos.', [["i'll", 'i will', 'we will', "we'll", 'going to'], ['send', 'call', 'set up', 'email', 'hire', 'prepare', 'meet', 'share', 'review']], 6, "I'll send the proposal today. We're going to meet on Monday.", 'TA', 'Próximos passos: I\'ll (oferta) e going to (plano).')
          })
        },
        travel: {
          title: 'Roteiro da viagem',
          context: 'Você conta seu roteiro e resolve imprevistos no caminho.',
          scene: scene(
            'Em Roma, a Paula e a amiga Joana conversam sobre o roteiro. O céu está escurecendo.',
            line('Joana', "So, what's our itinerary for tomorrow?", 'E aí, qual é o nosso roteiro para amanhã?'),
            line('Paula', "We're going to visit the Colosseum in the morning. I already bought the tickets.", 'Vamos visitar o Coliseu de manhã. Já comprei os ingressos.'),
            line('Joana', 'And then Florence?', 'E depois Florença?'),
            line('Paula', "Yes, we booked the hotel. We're going to stay three nights.", 'Sim, reservamos o hotel. Vamos ficar três noites.'),
            line('Joana', "Look at the sky! It's going to rain.", 'Olha o céu! Vai chover.'),
            line('Paula', 'Then I will take a taxi back to the hotel.', 'Então vou pegar um táxi de volta ao hotel.'),
            line('Waiter', 'Are you ready to order?', 'Vocês já vão pedir?'),
            line('Paula', "Yes. I'll have the fish, please.", 'Sim. Vou querer o peixe, por favor.')
          ),
          chunks: [
            ch("We're going to visit...", 'Vamos visitar...', "We're going to visit Rome and Florence.", '/wɪr ˈɡoʊɪŋ tu ˈvɪzɪt/'),
            ch("I'll take a taxi.", 'Vou pegar um táxi.', "It's late. I'll take a taxi.", '/aɪl teɪk ə ˈtæksi/'),
            ch("It's going to rain.", 'Vai chover.', "Look at the sky! It's going to rain.", '/ɪts ˈɡoʊɪŋ tu reɪn/'),
            ch("I'll have the fish.", 'Vou querer o peixe.', "I'll have the fish, please.", '/aɪl hæv ðə fɪʃ/'),
            ch('Our itinerary', 'Nosso roteiro', 'Here is our itinerary for the week.', '/ˈaʊər aɪˈtɪnəˌrɛri/')
          ],
          exercises: steps({
            recognize: mcq('No restaurante, Paula decide na hora: "I ___ have the fish, please."', ["'ll", "'m going to", 'have'], 0, 'TA', 'Decisão na hora do pedido: I\'ll have...'),
            build: ord('Monte a fala de Paula: "Vamos ficar três noites."', "We're going to stay three nights.", 'TA', 'Plano já feito (hotel reservado): going to.'),
            gap: [
              fill('Complete a fala de Joana: "Look at the sky! It\'s ___ rain." (evidência)', 'going to', 'TA', 'Evidência clara (céu escuro): going to.', ['gonna']),
              lis('I will take a taxi back to the hotel', 'TA', 'Decisão na hora: will.')
            ],
            fix: cor('We are going visit the Colosseum in the morning.', 'visit', 'to visit', 'SO', 'Going to + verbo: o "to" é obrigatório (going to visit).'),
            produce: wr('Desafio final: Joana pergunta: "What are you going to do on your next trip?" Responda em inglês com 2 planos.', [['going to', 'gonna'], ['visit', 'stay', 'see', 'eat', 'go', 'take', 'try', 'travel', 'book']], 8, "I'm going to visit Lisbon. We're going to stay in a small hotel.", 'TA', 'Planos decididos: going to + verbo.')
          })
        },
        academic: {
          title: 'Plano de pesquisa do semestre',
          context: 'Você apresenta o cronograma do projeto ao orientador e responde a pedidos.',
          scene: scene(
            'A Lívia apresenta à Dr. Evans o cronograma do semestre.',
            line('Dr. Evans', "So, Lívia, what's your plan for this semester?", 'Então, Lívia, qual é o seu plano para este semestre?'),
            line('Lívia', "I'm going to collect data in March. The schedule is ready.", 'Vou coletar dados em março. O cronograma está pronto.'),
            line('Dr. Evans', 'What will the study focus on?', 'O estudo vai focar em quê?'),
            line('Lívia', 'The study will focus on public schools.', 'O estudo vai focar em escolas públicas.'),
            line('Dr. Evans', 'Chapter two needs a few changes.', 'O capítulo dois precisa de algumas mudanças.'),
            line('Lívia', "OK, I'll revise the chapter this week.", 'Ok, vou revisar o capítulo esta semana.'),
            line('Dr. Evans', 'And when are you going to submit the paper?', 'E quando você vai submeter o artigo?'),
            line('Lívia', 'Omar and I are going to submit it to a journal in June.', 'O Omar e eu vamos submeter para uma revista em junho.')
          ),
          chunks: [
            ch("I'm going to collect data in...", 'Vou coletar dados em...', "I'm going to collect data in March.", '/aɪm ˈɡoʊɪŋ tu kəˈlɛkt ˈdeɪtə ɪn/'),
            ch("I'll revise the chapter.", 'Vou revisar o capítulo.', "OK, I'll revise the chapter this week.", '/aɪl rɪˈvaɪz ðə ˈtʃæptər/'),
            ch('The study will focus on...', 'O estudo vai focar em...', 'The study will focus on public schools.', '/ðə ˈstʌdi wɪl ˈfoʊkəs ɑn/'),
            ch("We're going to submit to...", 'Vamos submeter para...', "We're going to submit to a journal in June.", '/wɪr ˈɡoʊɪŋ tu səbˈmɪt tu/'),
            ch('Further research will...', 'Pesquisas futuras vão...', 'Further research will test this idea.', '/ˈfɜrðər ˈrisɜrtʃ wɪl/')
          ],
          exercises: steps({
            recognize: mcq('A orientadora pede mudanças no capítulo. Lívia responde na hora: "OK, I ___ revise the chapter this week."', ["'ll", "'m going to", 'revise'], 0, 'TA', 'Resposta na hora a um pedido: I\'ll.'),
            build: ord('Monte a fala de Lívia: "Vou coletar dados em março."', "I'm going to collect data in March.", 'TA', 'Plano no cronograma: going to.'),
            gap: [
              fill('Complete a fala de Lívia: "Omar and I ___ submit it to a journal in June." (plano)', 'are going to', 'TA', 'Plano decidido: are going to.', ["'re going to"]),
              lis('The study will focus on public schools', 'TA', 'Descrição do futuro com will.')
            ],
            fix: cor('The study will focuses on public schools.', 'focuses', 'focus', 'SO', 'will + forma base: will focus.'),
            produce: wr('Desafio final: Dr. Evans pergunta: "What are you going to do this semester?" Responda em inglês com 2 planos de estudo.', [['going to', 'gonna', "i'll", 'i will'], ['read', 'write', 'study', 'collect', 'finish', 'submit', 'start', 'take', 'learn', 'practice']], 8, "I'm going to read two books. I'm going to finish my project in June.", 'TA', 'Planos: going to + verbo.')
          })
        },
        pop: {
          title: 'Combinando o rolê',
          context: 'No chat do grupo, vocês combinam o que vão fazer no sábado.',
          scene: scene(
            'No chat do grupo, Bia e Max combinam o sábado.',
            line('Bia', "Hey! I'm going to watch the finale at my place on Saturday. Want to come?", 'Oi! Vou assistir ao último episódio lá em casa no sábado. Quer vir?'),
            line('Max', 'Sure! I will bring snacks.', 'Claro! Eu levo petiscos.'),
            line('Bia', 'We need drinks too!', 'Precisamos de bebida também!'),
            line('Max', 'OK, I will buy some on the way.', 'Ok, eu compro algumas no caminho.'),
            line('Bia', "After the show, let's grab a bite.", 'Depois do episódio, vamos comer alguma coisa.'),
            line('Max', "Good idea. But I'm gonna be late, I have class until seven.", 'Boa ideia. Mas vou me atrasar, tenho aula até as sete.'),
            line('Bia', 'No problem!', 'Sem problema!'),
            line('Max', "I'll text you when I get there.", 'Te mando mensagem quando chegar.')
          ),
          chunks: [
            ch("I'm going to watch...", 'Vou assistir...', "I'm going to watch the finale tonight.", '/aɪm ˈɡoʊɪŋ tu wɑtʃ/'),
            ch("I'll bring snacks.", 'Eu levo petiscos.', "Sure, I'll bring snacks!", '/aɪl brɪŋ snæks/'),
            ch("I'm gonna be late.", 'Vou me atrasar.', "Sorry, I'm gonna be late.", '/aɪm ˈɡʌnə bi leɪt/'),
            ch("Let's grab a bite.", 'Vamos comer algo.', "Let's grab a bite after the movie.", '/lɛts ɡræb ə baɪt/'),
            ch("I'll text you.", 'Te mando mensagem.', "I'll text you when I get there.", '/aɪl tɛkst ju/')
          ],
          exercises: steps({
            recognize: mcq('Max escreve: "I\'m gonna be late." Na fala, "gonna" é a redução de:', ['going to', 'want to', 'got to'], 0, 'CO', '"Gonna" = going to (fala informal).'),
            build: ord('Monte a fala de Max: "Te mando mensagem quando chegar."', "I'll text you when I get there.", 'TA', 'Promessa: I\'ll. "Mandar mensagem" = text.'),
            gap: [
              fill('Complete a fala de Max: "Sure! I ___ snacks." (oferta na hora, verbo bring)', 'will bring', 'TA', 'Oferta espontânea: will bring (ou I\'ll bring).', ["'ll bring"]),
              lis('I will buy some on the way', 'TA', 'Oferta na hora: will.')
            ],
            fix: cor('OK, I will buying some on the way.', 'buying', 'buy', 'SO', 'will + forma base: will buy.'),
            produce: wr('Desafio final: Bia pergunta no grupo: "What are you going to do this weekend?" Responda em inglês com 1 plano e 1 oferta.', [['going to', 'gonna'], ["i'll", 'i will']], 8, "I'm going to watch a movie. I'll bring popcorn!", 'TA', 'Plano: going to. Oferta: I\'ll.')
          })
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
        scene: scene(
          'A gerente Kate e o Diego comparam a ferramenta atual do time com uma nova.',
          line('Kate', 'So, Diego, which tool should we choose?', 'Então, Diego, qual ferramenta devemos escolher?'),
          line('Diego', 'The new one is much faster than the old one.', 'A nova é muito mais rápida que a antiga.'),
          line('Kate', 'Is it more expensive?', 'Ela é mais cara?'),
          line('Diego', "A little, but it's more cost-effective than the old plan.", 'Um pouco, mas é mais custo-efetiva que o plano antigo.'),
          line('Kate', 'Is it easier to use?', 'É mais fácil de usar?'),
          line('Diego', "Yes, it's easier and less complex. The support is better too.", 'Sim, é mais fácil e menos complexa. O suporte também é melhor.'),
          line('Kate', 'And the worst case?', 'E o pior caso?'),
          line('Diego', 'In the worst case, we go back to the old tool. But this is the best approach so far.', 'No pior caso, voltamos para a ferramenta antiga. Mas essa é a melhor abordagem até agora.')
        ),
        contrast: 'Em português usamos sempre "mais" (mais rápido, mais eficiente). Em inglês, adjetivos <strong>curtos</strong> (1 sílaba, ou 2 terminando em -y) recebem <strong>-er</strong>: <em>faster, cheaper, easier</em>. Adjetivos <strong>longos</strong> usam <strong>more</strong>: <em>more efficient, more reliable</em>. Nunca junte os dois (<em>more faster</em> é erro). Irregulares: <strong>good → better → the best</strong>, <strong>bad → worse → the worst</strong>. "Do que" = <strong>than</strong> (não "that").',
        chunks: [
          ch('More cost-effective than...', 'Mais custo-efetivo do que...', 'This plan is more cost-effective than the old one.', '/mɔr kɔst ɪˈfɛktɪv ðæn/'),
          ch('Much faster than...', 'Muito mais rápido que...', 'The new version is much faster than the previous one.', '/mʌtʃ ˈfæstər ðæn/'),
          ch('The best approach so far', 'A melhor abordagem até agora', 'This is the best approach so far.', '/ðə bɛst əˈproʊtʃ soʊ fɑr/'),
          ch('As good as...', 'Tão bom quanto...', "It's as good as the original.", '/æz ɡʊd æz/'),
          ch('Less complex', 'Menos complexo', 'We need a less complex solution.', '/lɛs ˈkɑmplɛks/'),
          ch('The worst case', 'O pior caso', 'In the worst case, we start again.', '/ðə wɜrst keɪs/')
        ],
        exercises: steps({
          recognize: [
            mcq('Como Diego diz que a ferramenta nova é muito mais rápida?', ['The new one is much more fast than the old one.', 'The new one is much faster than the old one.', 'The new one is much faster that the old one.'], 1, 'PT', 'Adjetivo curto: faster (sem "more"). "Do que" = than.'),
            mcq('Diego diz: "it\'s more cost-effective than the old plan." Por que ele usa "more"?', ['Porque cost-effective é um adjetivo longo', 'Porque é uma comparação negativa', 'Porque é um superlativo'], 0, 'PT', 'Adjetivos longos usam more: more cost-effective, more reliable.')
          ],
          build: ord('Monte a fala de Diego: "Essa é a melhor abordagem até agora."', 'This is the best approach so far.', 'CO', 'Superlativo irregular: good → the best.'),
          gap: [
            fill('Complete a fala de Diego: "Yes, it\'s ___ and less complex." (adjetivo easy)', 'easier', 'PT', 'Adjetivo em -y: easy → easier.'),
            fill('Complete a fala de Diego: "In the ___ case, we go back to the old tool." (adjetivo bad)', 'worst', 'CO', 'Superlativo irregular: bad → the worst.')
          ],
          fix: cor('The support is more good too.', 'more good', 'better', 'PT', 'Irregular: good → better. Nunca "more good".'),
          produce: wr('Desafio final: Kate pergunta: "Which is better for you: studying in the morning or at night?" Responda em inglês comparando as duas opções.', [['better', 'easier', 'faster', 'more', 'less', 'worse', 'quieter', 'harder'], ['than']], 8, 'The morning is better for me. It is quieter than the night.', 'PT', 'Comparativo: adjetivo + -er ou more + than.')
        })
      },
      practice: {
        tech: {
          title: 'Escolhendo um framework',
          context: 'O time compara duas tecnologias para o novo projeto e precisa justificar a escolha.',
          scene: scene(
            'Rafa e Ken comparam duas linguagens para o novo serviço. A Priya vai decidir.',
            line('Priya', 'So, Go or Python for the new service?', 'E aí, Go ou Python para o novo serviço?'),
            line('Ken', 'Go is faster than Python, and it scales better under heavy load.', 'Go é mais rápido que Python e escala melhor com carga alta.'),
            line('Rafa', "But Python is easier to read. For us, it's the easiest to maintain.", 'Mas Python é mais fácil de ler. Para nós, é o mais fácil de manter.'),
            line('Priya', 'What about security?', 'E a segurança?'),
            line('Ken', 'This new library is more secure than the old one.', 'Esta biblioteca nova é mais segura que a antiga.'),
            line('Rafa', 'And the cloud region in São Paulo has lower latency for Brazil.', 'E a região da nuvem em São Paulo tem latência menor para o Brasil.'),
            line('Priya', 'Is it the cheapest plan?', 'É o plano mais barato?'),
            line('Ken', "No, but it's the most reliable.", 'Não, mas é o mais confiável.')
          ),
          chunks: [
            ch('It scales better.', 'Escala melhor.', 'Option B scales better under heavy load.', '/ɪt skeɪlz ˈbɛtər/'),
            ch('Lower latency', 'Latência menor', 'This region has lower latency for Brazil.', '/ˈloʊər ˈleɪtənsi/'),
            ch('More secure than...', 'Mais seguro que...', 'This library is more secure than the old one.', '/mɔr sɪˈkjʊr ðæn/'),
            ch('The easiest to maintain', 'O mais fácil de manter', 'React is the easiest to maintain for us.', '/ði ˈiziəst tu meɪnˈteɪn/'),
            ch('Scalability', 'Escalabilidade', 'Scalability is our main concern.', '/ˌskeɪləˈbɪləti/')
          ],
          exercises: steps({
            recognize: mcq('Ken diz que Go é mais rápido que Python. Qual frase ele usa?', ['Go is more fast than Python.', 'Go is faster than Python.', 'Go is fastest than Python.'], 1, 'PT', 'Adjetivo curto: faster.'),
            build: ord('Monte a fala de Rafa: "Python é mais fácil de ler."', 'Python is easier to read.', 'PT', 'easy → easier.'),
            gap: [
              fill('Complete a fala de Ken: "This new library is ___ than the old one." (adjetivo secure)', 'more secure', 'CO', 'Adjetivo longo: more secure.'),
              lis('It scales better under heavy load', 'CO', 'Better = comparativo de good/well.')
            ],
            fix: cor("No, but it's the more reliable.", 'more', 'most', 'CO', 'Superlativo: the most reliable.'),
            produce: wr('Desafio final: Priya pergunta: "Which tool or app do you prefer for your work, and why?" Responda em inglês com uma comparação.', [['better', 'faster', 'easier', 'cheaper', 'more', 'less', 'simpler'], ['than']], 8, 'I prefer VS Code. It is faster and simpler than the old editor.', 'PT', 'Comparativo + than.')
          })
        },
        business: {
          title: 'Comparando fornecedores',
          context: 'Você apresenta à diretoria a comparação entre dois fornecedores.',
          scene: scene(
            'A Clara apresenta ao Mr. Hayes a comparação entre dois fornecedores.',
            line('Mr. Hayes', 'Which supplier is better, A or B?', 'Qual fornecedor é melhor, o A ou o B?'),
            line('Clara', 'Supplier A offers a better ROI. Their prices are higher, but the quality is better.', 'O fornecedor A oferece um retorno melhor. Os preços deles são mais altos, mas a qualidade é melhor.'),
            line('Mr. Hayes', 'And Supplier B?', 'E o fornecedor B?'),
            line('Clara', "They are cheaper, but slower. And they're not as flexible as our current partner.", 'Eles são mais baratos, porém mais lentos. E não são tão flexíveis quanto o nosso parceiro atual.'),
            line('Mr. Hayes', 'Is plan A more expensive than plan B?', 'O plano A é mais caro que o plano B?'),
            line('Clara', "Yes. Plan A is more expensive, but it's the most competitive offer.", 'Sim. O plano A é mais caro, mas é a oferta mais competitiva.'),
            line('Mr. Hayes', "So, what's the bottom line?", 'Então, qual é o resumo?'),
            line('Clara', 'The bottom line is: A is the best option for us.', 'O resumo é: A é a melhor opção para nós.')
          ),
          chunks: [
            ch('A better ROI', 'Um retorno melhor', 'Supplier A offers a better ROI.', '/ə ˈbɛtər ˌɑrˌoʊˈaɪ/'),
            ch('Cheaper, but slower', 'Mais barato, porém mais lento', "They are cheaper, but slower.", '/ˈtʃipər bʌt ˈsloʊər/'),
            ch('The most competitive offer', 'A oferta mais competitiva', 'This is the most competitive offer.', '/ðə moʊst kəmˈpɛtətɪv ˈɔfər/'),
            ch('Not as flexible as...', 'Não tão flexível quanto...', "They're not as flexible as our current partner.", '/nɑt æz ˈflɛksəbəl æz/'),
            ch('The bottom line', 'O resultado final / o essencial', 'The bottom line is: B is cheaper.', '/ðə ˈbɑtəm laɪn/')
          ],
          exercises: steps({
            recognize: mcq('Clara diz: "Their prices are ___, but the quality is better." Qual forma ela usa?', ['more high', 'higher', 'highest'], 1, 'PT', 'Adjetivo curto: high → higher.'),
            build: ord('Monte a fala de Clara: "Eles são mais baratos, porém mais lentos."', 'They are cheaper, but slower.', 'PT', 'Curtos: cheap → cheaper, slow → slower.'),
            gap: [
              fill('Complete a fala de Clara: "Plan A is ___, but it\'s the most competitive offer." (adjetivo expensive)', 'more expensive', 'CO', 'Adjetivo longo: more expensive.'),
              lis('It is the most competitive offer', 'CO', 'Superlativo de adjetivo longo: the most.')
            ],
            fix: cor('Supplier A offers a more good ROI.', 'more good', 'better', 'PT', 'Irregular: good → better.'),
            produce: wr('Desafio final: Mr. Hayes pede: "Compare two companies, brands or stores you know." Responda em inglês com uma comparação e um superlativo.', [['better', 'cheaper', 'faster', 'more', 'less', 'bigger', 'worse'], ['the best', 'the most', 'the cheapest', 'the biggest', 'the fastest', 'the worst']], 10, 'Store A is cheaper than store B, but store C has the best service.', 'CO', 'Comparativo (than) + superlativo (the best / the most).')
          })
        },
        travel: {
          title: 'Escolhendo o hotel',
          context: 'Você compara hotéis e voos para fechar a viagem da família.',
          scene: scene(
            'A Paula e a Joana escolhem o hotel e o transporte da viagem.',
            line('Joana', 'Which hotel do you like more?', 'De qual hotel você gosta mais?'),
            line('Paula', 'The Plaza is closer to the center, but the Garden is more comfortable.', 'O Plaza é mais perto do centro, mas o Garden é mais confortável.'),
            line('Joana', 'And which one has the best view?', 'E qual tem a melhor vista?'),
            line('Paula', 'The Garden. Room 12 has the best view of the beach.', 'O Garden. O quarto 12 tem a melhor vista da praia.'),
            line('Joana', 'We need a bigger room for four people.', 'Precisamos de um quarto maior para quatro pessoas.'),
            line('Paula', 'OK. And the cheapest flight has a layover.', 'Ok. E o voo mais barato tem uma escala.'),
            line('Joana', "Let's take the train. It's more convenient than the plane for short trips.", 'Vamos de trem. É mais prático que o avião para viagens curtas.'),
            line('Paula', "Good idea. And it's the most beautiful route!", 'Boa ideia. E é a rota mais bonita!')
          ),
          chunks: [
            ch('Closer to the center', 'Mais perto do centro', 'This hotel is closer to the center.', '/ˈkloʊsər tu ðə ˈsɛntər/'),
            ch('The cheapest flight', 'O voo mais barato', 'The cheapest flight has a layover.', '/ðə ˈtʃipəst flaɪt/'),
            ch('More comfortable than...', 'Mais confortável que...', 'The train is more comfortable than the bus.', '/mɔr ˈkʌmftərbəl ðæn/'),
            ch('The best view', 'A melhor vista', 'Room 12 has the best view.', '/ðə bɛst vju/'),
            ch('Accommodation', 'Hospedagem', 'Accommodation is cheaper in May.', '/əˌkɑməˈdeɪʃən/')
          ],
          exercises: steps({
            recognize: mcq('Joana diz que o trem é mais prático. Qual frase ela usa?', ["It's more convenient than the plane.", "It's convenienter than the plane.", "It's the most convenient than the plane."], 0, 'CO', 'Adjetivo longo: more convenient + than.'),
            build: ord('Monte a fala de Paula: "O Plaza é mais perto do centro."', 'The Plaza is closer to the center.', 'CO', 'close → closer.'),
            gap: [
              fill('Complete a fala de Joana: "We need a ___ room for four people." (adjetivo big)', 'bigger', 'CO', 'Curto com consoante dobrada: big → bigger.'),
              lis('The cheapest flight has a layover', 'CO', 'Superlativo curto: the cheapest.')
            ],
            fix: cor("Good idea. And it's the more beautiful route!", 'more', 'most', 'CO', 'Superlativo: the most beautiful.'),
            produce: wr('Desafio final: Joana pergunta: "Beach or mountains: which is better for a vacation?" Responda em inglês com uma comparação.', [['better', 'cheaper', 'quieter', 'more', 'less', 'hotter', 'colder', 'nicer', 'warmer'], ['than']], 8, 'The beach is better for me. It is warmer than the mountains.', 'CO', 'Comparativo + than.')
          })
        },
        academic: {
          title: 'Comparando resultados',
          context: 'Você compara os resultados de dois grupos num estudo e escreve a conclusão.',
          scene: scene(
            'Lívia e Omar comparam os resultados dos dois grupos do estudo.',
            line('Omar', 'So, how did group A compare to group B?', 'Então, como o grupo A se saiu comparado ao grupo B?'),
            line('Lívia', 'Group A performed better. Scores were significantly higher.', 'O grupo A teve desempenho melhor. As notas foram significativamente maiores.'),
            line('Omar', 'And the costs?', 'E os custos?'),
            line('Lívia', 'Costs were slightly lower in the pilot.', 'Os custos foram ligeiramente menores no piloto.'),
            line('Omar', 'Is the new model more accurate than the old one?', 'O novo modelo é mais preciso que o antigo?'),
            line('Lívia', 'Yes, the new model is more accurate, and the results were clearer in the second test.', 'Sim, o novo modelo é mais preciso, e os resultados foram mais claros no segundo teste.'),
            line('Omar', 'Great. Compared to 2020, results improved a lot.', 'Ótimo. Em comparação a 2020, os resultados melhoraram muito.'),
            line('Lívia', 'And our study has the largest sample so far.', 'E nosso estudo tem a maior amostra até agora.')
          ),
          chunks: [
            ch('Significantly higher', 'Significativamente maior', 'Scores were significantly higher in group A.', '/sɪɡˈnɪfɪkəntli ˈhaɪər/'),
            ch('Slightly lower', 'Ligeiramente menor', 'Costs were slightly lower in the pilot.', '/ˈslaɪtli ˈloʊər/'),
            ch('More accurate than...', 'Mais preciso que...', 'The new model is more accurate than the old one.', '/mɔr ˈækjərət ðæn/'),
            ch('The largest sample', 'A maior amostra', 'This study has the largest sample so far.', '/ðə ˈlɑrdʒəst ˈsæmpəl/'),
            ch('Compared to...', 'Em comparação a...', 'Compared to 2020, results improved.', '/kəmˈpɛrd tu/')
          ],
          exercises: steps({
            recognize: mcq('Lívia diz que o grupo A teve desempenho melhor. Qual frase ela usa?', ['Group A performed more well.', 'Group A performed better.', 'Group A performed gooder.'], 1, 'PT', 'Irregular: well → better.'),
            build: ord('Monte a fala de Lívia: "Os custos foram ligeiramente menores no piloto."', 'Costs were slightly lower in the pilot.', 'CO', '"Ligeiramente menor" = slightly lower.'),
            gap: [
              fill('Complete a fala de Lívia: "And our study has the ___ sample so far." (adjetivo large)', 'largest', 'CO', 'Superlativo curto: the largest.'),
              lis('The new model is more accurate', 'CO', 'Adjetivo longo: more accurate.')
            ],
            fix: cor('The results were more clear in the second test.', 'more clear', 'clearer', 'CO', 'Curto: clear → clearer.'),
            produce: wr('Desafio final: Omar pergunta: "Compare two ways to study English. Which one works better for you?" Responda em inglês.', [['better', 'faster', 'easier', 'more', 'less', 'harder'], ['than']], 8, 'Watching series works better for me. It is more fun than reading grammar books.', 'PT', 'Comparativo + than.')
          })
        },
        pop: {
          title: 'Qual série é melhor?',
          context: 'Você e seus amigos discutem qual série, filme ou jogo é melhor.',
          scene: scene(
            'Bia e Max discutem qual temporada da série favorita é melhor.',
            line('Bia', 'Did you finish the series? Season 2 is way better than season 1!', 'Você terminou a série? A temporada 2 é muito melhor que a 1!'),
            line('Max', 'No way. Season 2 is not as good as season 1.', 'De jeito nenhum. A temporada 2 não é tão boa quanto a 1.'),
            line('Bia', 'But Leo is the funniest character in the show.', 'Mas o Leo é o personagem mais engraçado da série.'),
            line('Max', 'True. But the middle part is kind of boring.', 'Verdade. Mas a parte do meio é meio chata.'),
            line('Bia', 'And the ending?', 'E o final?'),
            line('Max', 'That was the worst ending ever!', 'Aquele foi o pior final de todos!'),
            line('Bia', 'Well, the book is way better than the series.', 'Bom, o livro é muito melhor que a série.'),
            line('Max', 'And the new game is more fun than both!', 'E o jogo novo é mais divertido que os dois!')
          ),
          chunks: [
            ch('Way better than...', 'Muito melhor que...', 'The book is way better than the movie.', '/weɪ ˈbɛtər ðæn/'),
            ch('The funniest character', 'O personagem mais engraçado', 'He is the funniest character in the show.', '/ðə ˈfʌniəst ˈkɛrɪktər/'),
            ch('Not as good as...', 'Não tão bom quanto...', 'Season 2 is not as good as season 1.', '/nɑt æz ɡʊd æz/'),
            ch('The worst ending ever', 'O pior final de todos', 'That was the worst ending ever!', '/ðə wɜrst ˈɛndɪŋ ˈɛvər/'),
            ch('Kind of boring', 'Meio chato', 'The middle part is kind of boring.', '/kaɪnd əv ˈbɔrɪŋ/')
          ],
          exercises: steps({
            recognize: mcq('Max diz que o jogo é mais divertido. Qual frase ele usa?', ['The new game is funer than both!', 'The new game is more fun than both!', 'The new game is the most fun than both!'], 1, 'CO', '"Fun" é exceção: more fun.'),
            build: ord('Monte a fala de Max: "A temporada 2 não é tão boa quanto a 1."', 'Season 2 is not as good as season 1.', 'CO', '"Não tão... quanto" = not as ... as.'),
            gap: [
              fill('Complete a fala de Max: "That was the ___ ending ever!" (adjetivo bad)', 'worst', 'CO', 'Superlativo irregular: the worst.'),
              lis('The book is way better than the series', 'CO', '"Way better" = muito melhor (informal).')
            ],
            fix: cor('Season 2 is more better than season 1!', 'more better', 'better', 'PT', '"More better" é redundante: better (ou way better).', ['way better', 'much better', 'far better']),
            produce: wr('Desafio final: Bia pergunta: "What is the best series or movie you watched this year?" Responda em inglês com um superlativo e uma comparação.', [['the best', 'the funniest', 'the most', 'the worst', 'the scariest'], ['than', 'as good as', 'better', 'worse']], 8, 'The best series this year is Dark Days. It is better than the book.', 'CO', 'Superlativo (the best) + comparativo (better than).')
          })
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
        scene: scene(
          'No primeiro dia da Júlia na empresa, o gerente Mark explica as regras e dá dicas.',
          line('Júlia', 'Hi Mark. Can I ask a question?', 'Oi, Mark. Posso fazer uma pergunta?'),
          line('Mark', 'Sure. Could you please close the door first?', 'Claro. Você poderia fechar a porta primeiro, por favor?'),
          line('Júlia', 'Of course. Do I have to come to the office every day?', 'Claro. Eu tenho que vir ao escritório todo dia?'),
          line('Mark', "No, you don't have to. You can work from home on Fridays.", 'Não, não precisa. Você pode trabalhar de casa às sextas.'),
          line('Júlia', 'And the security rules?', 'E as regras de segurança?'),
          line('Mark', "Users must authenticate first. And you mustn't share your password with anyone.", 'Os usuários devem se autenticar primeiro. E você não pode compartilhar sua senha com ninguém.'),
          line('Júlia', 'Should we create a backup of our files?', 'Deveríamos criar um backup dos nossos arquivos?'),
          line('Mark', "Yes, we should double-check the backups every week. But you don't have to worry about the cost.", 'Sim, deveríamos conferir os backups toda semana. Mas você não precisa se preocupar com o custo.')
        ),
        contrast: 'Modais (can, could, should, must) <strong>nunca</strong> levam <em>to</em> depois (<em>You should go</em>, não "should to go") e <strong>nunca</strong> ganham -s na 3ª pessoa (<em>He must check</em>). Cuidado com o falso paralelo: <strong>mustn\'t</strong> = <strong>proibição</strong> (<em>You mustn\'t share your password</em>), enquanto <strong>don\'t have to</strong> = <strong>não é obrigatório</strong> (<em>You don\'t have to come tomorrow</em>). <strong>Could you...?</strong> é o pedido educado padrão.',
        chunks: [
          ch('Could you please clarify...?', 'Poderia, por favor, esclarecer...?', 'Could you please clarify the last point?', '/kʊd ju pliz ˈklɛrəˌfaɪ/'),
          ch('We should double-check...', 'Deveríamos conferir de novo...', 'We should double-check the numbers.', '/wi ʃʊd ˈdʌbəl tʃɛk/'),
          ch("You don't have to worry about...", 'Você não precisa se preocupar com...', "You don't have to worry about the cost.", '/ju doʊnt hæv tu ˈwɜri əˈbaʊt/'),
          ch('Users must authenticate first.', 'Os usuários devem se autenticar primeiro.', 'All users must authenticate first.', '/ˈjuzərz mʌst ɔˈθɛntɪˌkeɪt fɜrst/'),
          ch('Can I...?', 'Posso...?', 'Can I ask a question?', '/kæn aɪ/'),
          ch('You mustn\'t...', 'Você não pode (é proibido)...', "You mustn't park here.", '/ju ˈmʌsənt/')
        ],
        exercises: steps({
          recognize: [
            mcq('Júlia pergunta se tem que vir todo dia. Mark responde: "No, you don\'t have to." O que isso significa?', ['Não é obrigatório vir todo dia.', 'É proibido vir ao escritório.', 'Ela deveria vir todo dia.'], 0, 'FF', '"Don\'t have to" = não é obrigatório. "Mustn\'t" = proibido.'),
            mcq('Como Mark pede com educação para Júlia fechar a porta?', ['Must you close the door first?', 'Could you please close the door first?', 'Should you close the door first?'], 1, 'CO', '"Could you...?" é o pedido educado padrão.')
          ],
          build: ord('Monte a pergunta de Júlia: "Deveríamos criar um backup dos nossos arquivos?"', 'Should we create a backup of our files?', 'SO', 'Pergunta com modal: modal + sujeito + verbo.'),
          gap: [
            fill('Complete a fala de Mark: "You ___ share your password with anyone." (proibido)', "mustn't", 'FF', 'Proibição: mustn\'t.', ['must not']),
            fill('Complete a fala de Mark: "You ___ work from home on Fridays." (permissão)', 'can', 'CO', 'Permissão: can.', ['could'])
          ],
          fix: cor('We should to double-check the backups every week.', 'to double-check', 'double-check', 'SO', 'Depois de modal, sem "to": should double-check.'),
          produce: wr('Desafio final: Júlia pergunta a você: "What are the rules at your work or school?" Responda em inglês com 1 obrigação e 1 coisa que não é obrigatória.', [['must', 'have to', 'has to'], ["don't have to", "doesn't have to", 'do not have to', 'does not have to']], 10, "We have to arrive at 9. We don't have to wear a suit.", 'FF', 'Obrigação: must/have to. Não obrigatório: don\'t have to.')
        })
      },
      practice: {
        tech: {
          title: 'Regras de segurança do repositório',
          context: 'Você explica para um estagiário as regras do repositório e boas práticas.',
          scene: scene(
            'O Ken explica ao estagiário Leo as regras do repositório.',
            line('Leo', 'Can I push directly to main?', 'Posso fazer push direto na main?'),
            line('Ken', 'No. Every PR must have at least one review.', 'Não. Todo PR deve ter pelo menos uma revisão.'),
            line('Ken', 'And you must not commit secrets to the repo.', 'E você não pode commitar segredos no repositório.'),
            line('Leo', 'Do I have to deploy after the merge?', 'Eu tenho que fazer deploy depois do merge?'),
            line('Ken', "You don't have to deploy. The pipeline does it.", 'Você não precisa fazer deploy. O pipeline faz isso.'),
            line('Ken', 'You should write tests for every feature.', 'Você deveria escrever testes para cada funcionalidade.'),
            line('Leo', 'Can you review my PR when you have time?', 'Pode revisar meu PR quando tiver tempo?'),
            line('Ken', 'Sure. I fixed the config, so it should work now.', 'Claro. Corrigi a configuração, então deve funcionar agora.')
          ),
          chunks: [
            ch('You must not commit secrets.', 'Você não pode commitar segredos.', 'You must not commit secrets to the repo.', '/ju mʌst nɑt kəˈmɪt ˈsikrəts/'),
            ch('You should write tests.', 'Você deveria escrever testes.', 'You should write tests for every feature.', '/ju ʃʊd raɪt tɛsts/'),
            ch("You don't have to deploy.", 'Você não precisa fazer deploy.', "You don't have to deploy, the pipeline does it.", '/ju doʊnt hæv tu dɪˈplɔɪ/'),
            ch('Can you review my PR?', 'Pode revisar meu PR?', 'Can you review my PR when you have time?', '/kæn ju rɪˈvju maɪ ˌpiˈɑr/'),
            ch('It should work now.', 'Deve funcionar agora.', 'I fixed the config. It should work now.', '/ɪt ʃʊd wɜrk naʊ/')
          ],
          exercises: steps({
            recognize: mcq('Ken diz: "You don\'t have to deploy. The pipeline does it." Isso significa que Leo:', ["mustn't deploy manually", "doesn't have to deploy manually", "shouldn't to deploy"], 1, 'FF', 'Não é obrigatório: don\'t/doesn\'t have to.'),
            build: ord('Monte a fala de Ken: "Você deveria escrever testes para cada funcionalidade."', 'You should write tests for every feature.', 'CO', 'Recomendação: should + verbo.'),
            gap: [
              fill('Complete a fala de Ken: "Every PR ___ have at least one review." (obrigatório)', 'must', 'CO', 'Regra obrigatória: must.', ['has to']),
              lis('Can you review my PR when you have time', 'CO', 'Pedido: Can you...?')
            ],
            fix: cor('I fixed the config, so it shoulds work now.', 'shoulds', 'should', 'SO', 'Modal sem -s: should.'),
            produce: wr('Desafio final: Leo pergunta: "What should I do before a code review?" Responda em inglês com 2 recomendações (should / must).', [['should', 'must', 'have to'], ['test', 'write', 'check', 'run', 'read', 'review', 'commit', 'push', 'fix']], 8, 'You should run the tests. You must check the code style.', 'CO', 'Recomendação: should. Regra: must.')
          })
        },
        business: {
          title: 'Política de reembolso de despesas',
          context: 'Você explica a política de despesas da empresa para um novo funcionário.',
          scene: scene(
            'A Clara explica a política de despesas ao novo analista Tiago.',
            line('Tiago', 'Can I claim taxis on business trips?', 'Posso pedir reembolso de táxi em viagens de trabalho?'),
            line('Clara', 'Yes, you can claim taxis after 10 PM.', 'Sim, você pode pedir reembolso de táxis depois das 22h.'),
            line('Clara', 'But you have to keep all the receipts.', 'Mas você tem que guardar todos os recibos.'),
            line('Tiago', 'Do managers have to approve the trips?', 'Os gestores têm que aprovar as viagens?'),
            line('Clara', 'Yes. Approval is mandatory for trips abroad.', 'Sim. A aprovação é obrigatória para viagens ao exterior.'),
            line('Clara', "And you mustn't use the company card for personal expenses.", 'E você não pode usar o cartão da empresa para gastos pessoais.'),
            line('Tiago', 'Could you send me the policy by email?', 'Você poderia me mandar a política por e-mail?'),
            line('Clara', 'Sure. And we should align on your budget first.', 'Claro. E deveríamos alinhar o seu orçamento primeiro.')
          ),
          chunks: [
            ch('You have to keep the receipts.', 'Você tem que guardar os recibos.', 'You have to keep all the receipts.', '/ju hæv tu kip ðə rɪˈsits/'),
            ch('You can claim...', 'Você pode pedir reembolso de...', 'You can claim taxis after 10 PM.', '/ju kæn kleɪm/'),
            ch('Could we postpone...?', 'Poderíamos adiar...?', 'Could we postpone the meeting?', '/kʊd wi poʊstˈpoʊn/'),
            ch('We should align on...', 'Deveríamos alinhar sobre...', 'We should align on the budget first.', '/wi ʃʊd əˈlaɪn ɑn/'),
            ch('Approval is mandatory.', 'A aprovação é obrigatória.', 'Approval is mandatory for trips abroad.', '/əˈpruvəl ɪz ˈmændəˌtɔri/')
          ],
          exercises: steps({
            recognize: mcq('Clara diz: "you mustn\'t use the company card for personal expenses." O que isso significa?', ['É proibido usar o cartão para gastos pessoais.', 'Não é obrigatório usar o cartão.', 'Você deveria usar o cartão.'], 0, 'FF', 'Mustn\'t = proibição.'),
            build: ord('Monte a fala de Clara: "Você tem que guardar todos os recibos."', 'You have to keep all the receipts.', 'CO', 'Obrigação: have to.'),
            gap: [
              fill('Complete a pergunta de Tiago: "___ you send me the policy by email?" (pedido educado)', 'Could', 'CO', 'Pedido educado: Could you...?', ['Can']),
              lis('Approval is mandatory for trips abroad', 'CO', '"Mandatory" = obrigatório.')
            ],
            fix: cor('Managers must to approve the trips.', 'to approve', 'approve', 'SO', 'must + verbo sem "to".'),
            produce: wr('Desafio final: Tiago pergunta: "What can I do and what mustn\'t I do here?" Responda em inglês com 1 permissão (can) e 1 proibição (mustn\'t / can\'t).', [['can', 'could'], ["mustn't", "can't", 'must not', 'cannot']], 8, "You can work from home on Fridays. You mustn't share client data.", 'FF', 'Permissão: can. Proibição: mustn\'t / can\'t.')
          })
        },
        travel: {
          title: 'Regras do aeroporto e do hotel',
          context: 'Você entende e explica as regras de bagagem, embarque e do hotel.',
          scene: scene(
            'No aeroporto e depois no hotel, a Paula pergunta sobre as regras.',
            line('Paula', 'Do I have to print my boarding pass?', 'Eu tenho que imprimir meu cartão de embarque?'),
            line('Agent', "No, you don't have to print it. It's on your phone.", 'Não, não precisa imprimir. Ele está no seu celular.'),
            line('Agent', 'But you must show your passport at the gate.', 'Mas você deve mostrar o passaporte no portão.'),
            line('Paula', 'Can I take this water bottle?', 'Posso levar esta garrafa de água?'),
            line('Agent', "Sorry, you can't take liquids over 100 ml. And you should arrive two hours early next time.", 'Desculpe, você não pode levar líquidos acima de 100 ml. E deveria chegar duas horas antes da próxima vez.'),
            line('Receptionist', "Welcome! Please note: you mustn't smoke in the room.", 'Bem-vinda! Atenção: é proibido fumar no quarto.'),
            line('Paula', 'OK. Should I leave the key at the desk when I go out?', 'Ok. Devo deixar a chave na recepção quando sair?'),
            line('Receptionist', 'Yes, guests should leave the key at the desk.', 'Sim, os hóspedes devem deixar a chave na recepção.')
          ),
          chunks: [
            ch('You must show your passport.', 'Você deve mostrar o passaporte.', 'You must show your passport at the gate.', '/ju mʌst ʃoʊ jɔr ˈpæspɔrt/'),
            ch("You can't take liquids.", 'Não pode levar líquidos.', "You can't take liquids over 100 ml.", '/ju kænt teɪk ˈlɪkwɪdz/'),
            ch('You should arrive early.', 'Você deveria chegar cedo.', 'You should arrive two hours early.', '/ju ʃʊd əˈraɪv ˈɜrli/'),
            ch('Can I get a refund?', 'Posso ter reembolso?', 'Can I get a refund for this ticket?', '/kæn aɪ ɡɛt ə ˈriˌfʌnd/'),
            ch("You don't have to print it.", 'Não precisa imprimir.', "You don't have to print your boarding pass.", '/ju doʊnt hæv tu prɪnt ɪt/')
          ],
          exercises: steps({
            recognize: mcq('O atendente diz: "you don\'t have to print it." O que isso significa?', ['Não precisa imprimir.', 'É proibido imprimir.', 'Você deve imprimir.'], 0, 'FF', 'Opcional: don\'t have to.'),
            build: ord('Monte a fala do atendente: "Você deve mostrar o passaporte no portão."', 'You must show your passport at the gate.', 'CO', 'Obrigação (regra): must.'),
            gap: [
              fill('Complete a fala da recepcionista: "You ___ smoke in the room." (proibido)', "mustn't", 'FF', 'Proibição: mustn\'t (ou can\'t).', ["can't", 'must not', 'cannot']),
              lis('You should arrive two hours early', 'CO', 'Recomendação: should.')
            ],
            fix: cor('Can I to take this water bottle?', 'to take', 'take', 'SO', 'can + verbo sem "to".'),
            produce: wr('Desafio final: um amigo vai viajar pela primeira vez e pergunta: "Any tips for the airport?" Responda em inglês com 2 dicas (should / must / don\'t have to).', [['should', 'must', 'have to', "don't have to"], ['arrive', 'show', 'take', 'bring', 'check', 'print', 'pack', 'keep']], 8, 'You should arrive early. You must show your passport.', 'CO', 'Dicas: should. Regras: must.')
          })
        },
        academic: {
          title: 'Normas de submissão',
          context: 'Você lê as normas de submissão de um periódico e explica ao coautor.',
          scene: scene(
            'A Lívia lê com o coautor Omar as normas de submissão da revista.',
            line('Omar', 'What are the rules for the abstract?', 'Quais são as regras para o resumo?'),
            line('Lívia', 'The abstract must not exceed 250 words.', 'O resumo não deve passar de 250 palavras.'),
            line('Omar', 'Do we have to pay a fee?', 'Temos que pagar uma taxa?'),
            line('Lívia', "No, we don't have to pay a submission fee. It's a peer-reviewed journal.", 'Não, não precisamos pagar taxa de submissão. É uma revista revisada por pares.'),
            line('Lívia', 'The manuscript must follow APA style.', 'O manuscrito deve seguir o estilo APA.'),
            line('Lívia', 'And authors should include a data statement.', 'E os autores devem incluir uma declaração de dados.'),
            line('Omar', 'Should we cite the original study too?', 'Devemos citar o estudo original também?'),
            line('Lívia', 'Yes. Could you send me your comments by Monday?', 'Sim. Você poderia me enviar seus comentários até segunda?')
          ),
          chunks: [
            ch('The abstract must not exceed...', 'O resumo não deve passar de...', 'The abstract must not exceed 250 words.', '/ði ˈæbˌstrækt mʌst nɑt ɪkˈsid/'),
            ch('Authors should include...', 'Os autores devem incluir...', 'Authors should include a data statement.', '/ˈɔθərz ʃʊd ɪnˈklud/'),
            ch("You don't have to pay a fee.", 'Não precisa pagar taxa.', "You don't have to pay a submission fee.", '/ju doʊnt hæv tu peɪ ə fi/'),
            ch('Could you send me your comments?', 'Poderia me enviar seus comentários?', 'Could you send me your comments by Monday?', '/kʊd ju sɛnd mi jɔr ˈkɑmɛnts/'),
            ch('Peer-reviewed', 'Revisado por pares', 'It is a peer-reviewed journal.', '/pɪr rɪˈvjud/')
          ],
          exercises: steps({
            recognize: mcq('Lívia diz: "we don\'t have to pay a submission fee." Isso significa que os autores:', ["mustn't pay", "don't have to pay", "can't pay"], 1, 'FF', 'Opcional: don\'t have to.'),
            build: ord('Monte a fala de Lívia: "O resumo não deve passar de 250 palavras."', 'The abstract must not exceed 250 words.', 'CO', 'Regra: must not.'),
            gap: [
              fill('Complete a fala de Lívia: "The manuscript ___ follow APA style." (obrigatório)', 'must', 'CO', 'Regra: must.', ['has to']),
              lis('Authors should include a data statement', 'CO', 'Recomendação: should.')
            ],
            fix: cor('Should we to cite the original study too?', 'to cite', 'cite', 'SO', 'Modal + verbo sem "to": Should we cite...?'),
            produce: wr('Desafio final: Omar pergunta: "What are the rules for your next assignment or report?" Responda em inglês com 1 regra (must) e 1 recomendação (should).', [['must', 'have to'], ['should']], 8, 'The report must have 10 pages. We should include charts.', 'CO', 'Regra: must. Recomendação: should.')
          })
        },
        pop: {
          title: 'Regras da casa e dicas',
          context: 'Você recebe um intercambista em casa e explica as regras e dá dicas da cidade.',
          scene: scene(
            'A Bia recebe em casa o intercambista alemão Lukas e explica as regras.',
            line('Bia', 'Welcome, Lukas! You can use the kitchen anytime.', 'Bem-vindo, Lukas! Você pode usar a cozinha quando quiser.'),
            line('Lukas', 'Thanks! Can I borrow your charger?', 'Obrigado! Posso pegar seu carregador emprestado?'),
            line('Bia', 'Sure. Oh, one rule: no shoes inside, please.', 'Claro. Ah, uma regra: sem sapatos dentro de casa, por favor.'),
            line('Lukas', 'Fair enough.', 'Justo.'),
            line('Bia', "You should try pão de queijo. Let's go to the bakery.", 'Você deveria experimentar pão de queijo. Vamos à padaria.'),
            line('Lukas', 'Great! How much is it?', 'Ótimo! Quanto custa?'),
            line('Bia', "It's my treat, you don't have to pay.", 'É por minha conta, você não precisa pagar.'),
            line('Bia', "And you should watch this series. It's amazing!", 'E você deveria assistir a esta série. É incrível!')
          ),
          chunks: [
            ch('You can use the kitchen.', 'Você pode usar a cozinha.', 'You can use the kitchen anytime.', '/ju kæn juz ðə ˈkɪtʃən/'),
            ch('You should try...', 'Você deveria experimentar...', 'You should try pão de queijo!', '/ju ʃʊd traɪ/'),
            ch("You don't have to pay.", 'Não precisa pagar.', "It's my treat, you don't have to pay.", '/ju doʊnt hæv tu peɪ/'),
            ch('Can I borrow...?', 'Posso pegar emprestado...?', 'Can I borrow your charger?', '/kæn aɪ ˈbɑroʊ/'),
            ch('Fair enough.', 'Justo. / Faz sentido.', 'No shoes inside? Fair enough.', '/fɛr ɪˈnʌf/')
          ],
          exercises: steps({
            recognize: mcq('Bia diz: "It\'s my treat, you don\'t have to pay." O que ela quer dizer?', ['Você não precisa pagar.', 'Você não pode pagar.', 'Você deve pagar.'], 0, 'FF', 'Não obrigatório: don\'t have to.'),
            build: ord('Monte a pergunta de Lukas: "Posso pegar seu carregador emprestado?"', 'Can I borrow your charger?', 'CO', 'Pedido de permissão: Can I...? "Borrow" = pegar emprestado.'),
            gap: [
              fill('Complete a fala de Bia: "You ___ use the kitchen anytime." (permissão)', 'can', 'CO', 'Permissão: can.'),
              lis('You do not have to pay', 'FF', 'Não obrigatório: don\'t have to.')
            ],
            fix: cor('And you should to watch this series.', 'to watch', 'watch', 'SO', 'should + verbo sem "to".'),
            produce: wr('Desafio final: Lukas pergunta: "What should I do in your city?" Responda em inglês com 2 dicas.', [['should', 'can', 'must'], ['try', 'visit', 'go', 'see', 'eat', 'walk', 'watch', 'take']], 8, 'You should try the local food. You can visit the old market.', 'CO', 'Dicas: should / can + verbo.')
          })
        }
      }
    },
    {
      code: 'A2.5',
      title: 'Preposições de tempo e lugar: in, on, at',
      recap: 'Pirâmide invertida: <strong>IN</strong> (amplo: meses, anos, países, cidades) → <strong>ON</strong> (dias, datas, telas/plataformas) → <strong>AT</strong> (horas exatas, pontos específicos).',
      core: {
        title: 'In, on, at sem decoreba',
        context: 'Você marca reuniões, prazos, endereços e encontros em plataformas digitais.',
        scene: scene(
          'A Rita, de São Paulo, marca um workshop com o John, que vem de Londres.',
          line('Rita', 'Hi John! The workshop starts on Monday, May 10th, at 9 AM.', 'Oi, John! O workshop começa na segunda, 10 de maio, às 9h.'),
          line('John', 'Great. Where is it?', 'Ótimo. Onde é?'),
          line('Rita', 'At our office on Paulista Avenue, in São Paulo.', 'No nosso escritório na Avenida Paulista, em São Paulo.'),
          line('John', 'Perfect. I land at the airport on Sunday night.', 'Perfeito. Eu pouso no aeroporto no domingo à noite.'),
          line('Rita', 'The online session is on Zoom, at noon.', 'A sessão online é no Zoom, ao meio-dia.'),
          line('John', 'Where can I find the link?', 'Onde encontro o link?'),
          line('Rita', 'The link is on the website. See you on Monday!', 'O link está no site. Até segunda!')
        ),
        contrast: 'Em português, "em" serve para tudo. Em inglês, pense numa <strong>pirâmide invertida</strong>: <strong>IN</strong> = amplo/dentro de limites (meses, anos, séculos, países, cidades: <em>in 2026, in July, in Brazil</em>). <strong>ON</strong> = específico, dias e superfícies/telas (<em>on Monday, on May 10th, on Zoom, on the website</em>). <strong>AT</strong> = pontual/exato (<em>at 3:30 PM, at the office, at the airport</em>). Traduzir "em" ao pé da letra (<em>in Monday</em>) é interferência do português.',
        chunks: [
          ch('In July / in 2026', 'Em julho / em 2026', 'The course starts in July.', '/ɪn dʒʊˈlaɪ/ /ɪn ˌtwɛnti ˌtwɛnti ˈsɪks/'),
          ch('On Monday / on May 10th', 'Na segunda / em 10 de maio', 'See you on Monday.', '/ɑn ˈmʌnˌdeɪ/ /ɑn meɪ tɛnθ/'),
          ch('At 3:30 PM / at noon', 'Às 15h30 / ao meio-dia', "Let's meet at noon.", '/æt θri ˈθɜrti ˌpiˈɛm/ /æt nun/'),
          ch('On Zoom / on the website', 'No Zoom / no site', 'The link is on the website.', '/ɑn zum/ /ɑn ðə ˈwɛbˌsaɪt/'),
          ch('At the office / at the airport', 'No escritório / no aeroporto', "I'm at the airport now.", '/æt ði ˈɔfɪs/ /æt ði ˈɛrˌpɔrt/'),
          ch('In São Paulo / in Brazil', 'Em São Paulo / no Brasil', 'Our office is in São Paulo.', '/ɪn ˌsaʊ ˈpaʊloʊ/ /ɪn brəˈzɪl/')
        ],
        exercises: steps({
          recognize: [
            mcq('Rita diz: "The workshop starts ___ Monday, May 10th, ___ 9 AM." Quais preposições ela usa?', ['in / on', 'on / at', 'at / in'], 1, 'PT', 'Dia e data: on. Hora exata: at.'),
            mcq('Onde é o workshop, segundo a Rita?', ['At our office on Paulista Avenue.', 'In our office at Paulista Avenue.', 'On our office in Paulista Avenue.'], 0, 'PT', 'Ponto específico: at the office. Rua: on Paulista Avenue.')
          ],
          build: ord('Monte a fala de Rita: "O link está no site."', 'The link is on the website.', 'PT', 'Telas e sites: on.'),
          gap: [
            fill('Complete a fala de John: "I land at the airport ___ Sunday night."', 'on', 'PT', 'Dia da semana: on.'),
            lis('See you on Monday', 'PT', 'On + dia.')
          ],
          fix: cor('The online session is in Zoom, at noon.', 'in Zoom', 'on Zoom', 'PT', 'Plataformas e telas: on Zoom. "Em" não vira sempre "in".'),
          produce: wr('Desafio final: John pergunta: "When and where is your next meeting?" Responda em inglês com dia (on), hora (at) e lugar.', [['on'], ['at'], ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday']], 8, 'My next meeting is on Tuesday at 10 AM, at the office.', 'PT', 'Dia: on. Hora: at. Lugar específico: at.')
        })
      },
      practice: {
        tech: {
          title: 'Agendando a janela de manutenção',
          context: 'Você comunica ao time global quando e onde acontece a manutenção do sistema.',
          scene: scene(
            'A Priya avisa o time global sobre a manutenção do sistema; o Ken tem dúvidas.',
            line('Priya', 'Heads-up: the maintenance window is on Sunday at 2 AM UTC.', 'Atenção: a janela de manutenção é no domingo às 2h UTC.'),
            line('Ken', 'Where can we follow the updates?', 'Onde podemos acompanhar as atualizações?'),
            line('Priya', 'On the status page. And ping me on Slack if anything breaks.', 'Na página de status. E me chama no Slack se algo quebrar.'),
            line('Ken', 'Is the login fix in this release?', 'A correção do login está nesta versão?'),
            line('Priya', "No, it's in the next release. We plan it in March.", 'Não, está na próxima versão. Planejamos para março.'),
            line('Ken', 'And the deploy is on Friday?', 'E o deploy é na sexta?'),
            line('Priya', 'Yes, on Friday at 6 PM.', 'Sim, na sexta às 18h.')
          ),
          chunks: [
            ch('The maintenance window is on Sunday.', 'A janela de manutenção é no domingo.', 'The maintenance window is on Sunday at 2 AM.', '/ðə ˈmeɪntənəns ˈwɪndoʊ ɪz ɑn ˈsʌnˌdeɪ/'),
            ch('At 2 AM UTC', 'Às 2h UTC', 'It starts at 2 AM UTC.', '/æt tu ˌeɪˈɛm ˌjuˌtiˈsi/'),
            ch('On the status page', 'Na página de status', 'Check the updates on the status page.', '/ɑn ðə ˈsteɪtəs peɪdʒ/'),
            ch('In the next release', 'Na próxima versão', 'This fix is in the next release.', '/ɪn ðə nɛkst rɪˈlis/'),
            ch('On Slack', 'No Slack', 'Ping me on Slack.', '/ɑn slæk/')
          ],
          exercises: steps({
            recognize: mcq('Priya diz: "Ping me ___ Slack if anything breaks." Qual preposição?', ['in', 'on', 'at'], 1, 'PT', 'Plataformas: on.'),
            build: ord('Monte a fala de Priya: "A janela de manutenção é no domingo."', 'The maintenance window is on Sunday.', 'PT', 'Dia: on.'),
            gap: [
              fill('Complete a fala de Priya: "We plan the release ___ March."', 'in', 'PT', 'Meses: in.'),
              lis('Check the updates on the status page', 'PT', 'Páginas e telas: on.')
            ],
            fix: cor('And the deploy is at Friday?', 'at Friday', 'on Friday', 'PT', 'Dias: on Friday.'),
            produce: wr('Desafio final: Ken pergunta: "When is the next deploy, and where can I follow it?" Responda em inglês com dia (on), hora (at) e uma plataforma (on).', [['on'], ['at'], ['slack', 'status page', 'teams', 'dashboard', 'jira', 'email']], 8, 'The deploy is on Friday at 6 PM. Follow it on the status page.', 'PT', 'Dia e plataforma: on. Hora: at.')
          })
        },
        business: {
          title: 'Marcando reuniões entre fusos',
          context: 'Você marca uma reunião com parceiros em outro país, considerando data, hora e local.',
          scene: scene(
            'A Clara marca uma reunião com o Peter, parceiro em Londres.',
            line('Clara', 'Hi Peter, does Tuesday at 10 work for you?', 'Oi, Peter, terça às 10 funciona para você?'),
            line('Peter', "That's 2 PM here. I'm in London this week.", 'São 14h aqui. Estou em Londres esta semana.'),
            line('Clara', "No problem. Let's meet on Teams.", 'Sem problema. Vamos nos reunir no Teams.'),
            line('Peter', 'Great. And the quarterly review?', 'Ótimo. E a revisão trimestral?'),
            line('Clara', "It's on June 30th, at our headquarters.", 'É em 30 de junho, na nossa sede.'),
            line('Peter', 'Perfect. We launch the new product in Q3.', 'Perfeito. Lançamos o novo produto no terceiro trimestre.'),
            line('Clara', "Sorry, I don't have the bandwidth on Friday.", 'Desculpe, não tenho disponibilidade na sexta.')
          ),
          chunks: [
            ch('Does Tuesday at 10 work for you?', 'Terça às 10 funciona para você?', 'Does Tuesday at 10 work for you?', '/dʌz ˈtuzˌdeɪ æt tɛn wɜrk fɔr ju/'),
            ch('On Teams', 'No Teams', "Let's meet on Teams.", '/ɑn timz/'),
            ch('At our headquarters', 'Na nossa sede', 'The board meets at our headquarters.', '/æt ˈaʊər ˈhɛdˌkwɔrtərz/'),
            ch('In Q3', 'No terceiro trimestre', 'We launch in Q3.', '/ɪn ˌkjuˈθri/'),
            ch('Bandwidth', 'Disponibilidade (de tempo)', "I don't have the bandwidth on Friday.", '/ˈbændˌwɪdθ/')
          ],
          exercises: steps({
            recognize: mcq('Clara pergunta: "Does Tuesday at 10 work for you?" O que ela quer saber?', ['Se terça às 10 funciona para o Peter.', 'Se o Peter trabalha na terça às 10.', 'Se o Peter trabalhou na terça.'], 0, 'FF', '"Does ... work for you?" = funciona para você? (não é "trabalhar").'),
            build: ord('Monte a fala de Clara: "É em 30 de junho, na nossa sede."', "It's on June 30th, at our headquarters.", 'PT', 'Data: on. Lugar específico: at.'),
            gap: [
              fill('Complete a fala de Clara: "Let\'s meet ___ Teams."', 'on', 'PT', 'Plataforma: on.'),
              lis('Does Tuesday at ten work for you', 'PT', 'Proposta de horário: at + hora.')
            ],
            fix: cor("That's 2 PM here. I'm on London this week.", 'on London', 'in London', 'PT', 'Cidades: in London.'),
            produce: wr('Desafio final: Peter pergunta: "When can we meet next week?" Proponha em inglês dia (on), hora (at) e plataforma ou lugar.', [['on'], ['at'], ['monday', 'tuesday', 'wednesday', 'thursday', 'friday']], 8, 'Can we meet on Wednesday at 3 PM? We can talk on Teams.', 'PT', 'Dia: on. Hora: at. Plataforma: on.')
          })
        },
        travel: {
          title: 'Horários e lugares do roteiro',
          context: 'Você confirma horários de voo, hotel e passeios.',
          scene: scene(
            'A Paula liga para o hotel em Lisboa para confirmar a chegada.',
            line('Paula', 'Hi, I arrive in Lisbon on Saturday.', 'Oi, eu chego em Lisboa no sábado.'),
            line('Receptionist', 'Welcome! What time does your flight land?', 'Bem-vinda! A que horas seu voo pousa?'),
            line('Paula', 'It lands at 7:45 AM. Can I check in early?', 'Pousa às 7h45. Posso fazer check-in cedo?'),
            line('Receptionist', 'You can check in at 2 PM. The tourist tax is paid on arrival.', 'Você pode fazer check-in às 14h. A taxa turística é paga na chegada.'),
            line('Paula', 'Okay. Where can I wait?', 'Certo. Onde posso esperar?'),
            line('Receptionist', 'You can wait in the lobby. We have coffee.', 'Você pode esperar no saguão. Temos café.'),
            line('Paula', 'Great! Last time I left my jacket on the plane, so I need a warm room.', 'Ótimo! Da última vez esqueci meu casaco no avião, então preciso de um quarto quente.')
          ),
          chunks: [
            ch('At the airport', 'No aeroporto', "I'll be at the airport at 6.", '/æt ði ˈɛrˌpɔrt/'),
            ch('On the plane', 'No avião', "I can't sleep on the plane.", '/ɑn ðə pleɪn/'),
            ch('In the lobby', 'No saguão', "Let's meet in the lobby.", '/ɪn ðə ˈlɑbi/'),
            ch('On arrival', 'Na chegada', 'Pay the tax on arrival.', '/ɑn əˈraɪvəl/'),
            ch('Check in at 2 PM', 'Fazer check-in às 14h', 'You can check in at 2 PM.', '/tʃɛk ɪn æt tu ˌpiˈɛm/')
          ],
          exercises: steps({
            recognize: mcq('Paula diz: "I arrive ___ Lisbon ___ Saturday." Quais preposições?', ['in / on', 'at / in', 'on / at'], 0, 'PT', 'Cidade: in. Dia: on.'),
            build: ord('Monte a fala da recepcionista: "Você pode fazer check-in às 14h."', 'You can check in at 2 PM.', 'PT', 'Hora exata: at.'),
            gap: [
              fill('Complete a fala de Paula: "It lands ___ 7:45 AM."', 'at', 'PT', 'Hora exata: at.'),
              lis('You can wait in the lobby', 'PT', 'Dentro de um espaço: in.')
            ],
            fix: cor('Last time I left my jacket in the plane.', 'in the plane', 'on the plane', 'PT', 'Transporte público: on the plane/bus/train.'),
            produce: wr('Desafio final: a recepcionista pergunta: "When do you arrive, and where should we meet you?" Responda em inglês usando in, on e at.', [['in'], ['on'], ['at']], 8, 'I arrive in Lisbon on Friday at 6 PM. Meet me in the lobby.', 'PT', 'Cidade/espaço: in. Dia: on. Hora: at.')
          })
        },
        academic: {
          title: 'Datas do congresso',
          context: 'Você organiza sua ida a um congresso: datas, local e sessões.',
          scene: scene(
            'A Lívia e o Omar organizam a ida a um congresso no Porto.',
            line('Omar', 'When is the deadline for the abstract?', 'Quando é o prazo do resumo?'),
            line('Lívia', 'The deadline is on March 15th.', 'O prazo é em 15 de março.'),
            line('Omar', 'And when is your talk?', 'E quando é a sua apresentação?'),
            line('Lívia', "It's in the morning session, at 11 AM.", 'É na sessão da manhã, às 11h.'),
            line('Omar', 'The conference is in Porto, right?', 'O congresso é no Porto, certo?'),
            line('Lívia', 'Yes. I met Professor Silva at the conference last year.', 'Sim. Conheci o professor Silva no congresso no ano passado.'),
            line('Lívia', 'His paper was published in 2024. See the table on page 12.', 'O artigo dele foi publicado em 2024. Veja a tabela na página 12.')
          ),
          chunks: [
            ch('The deadline is on...', 'O prazo é em...', 'The deadline is on March 15th.', '/ðə ˈdɛdˌlaɪn ɪz ɑn/'),
            ch('At the conference', 'No congresso', 'I met her at the conference.', '/æt ðə ˈkɑnfərəns/'),
            ch('In the morning session', 'Na sessão da manhã', 'I present in the morning session.', '/ɪn ðə ˈmɔrnɪŋ ˈsɛʃən/'),
            ch('Published in 2024', 'Publicado em 2024', 'The paper was published in 2024.', '/ˈpʌblɪʃt ɪn ˌtwɛntiˈtwɛntiˈfɔr/'),
            ch('On page 12', 'Na página 12', 'See the table on page 12.', '/ɑn peɪdʒ twɛlv/')
          ],
          exercises: steps({
            recognize: mcq('Lívia diz: "See the table ___ page 12." Qual preposição?', ['in', 'on', 'at'], 1, 'PT', 'Página (superfície): on.'),
            build: ord('Monte a fala de Lívia: "O prazo é em 15 de março."', 'The deadline is on March 15th.', 'PT', 'Data completa: on.'),
            gap: [
              fill('Complete a fala de Lívia: "His paper was published ___ 2024."', 'in', 'PT', 'Anos: in.'),
              lis('I met Professor Silva at the conference', 'PT', 'Evento/ponto específico: at.')
            ],
            fix: cor("It's in the morning session, on 11 AM.", 'on 11 AM', 'at 11 AM', 'PT', 'Hora exata: at.'),
            produce: wr('Desafio final: Omar pergunta: "When is your next important deadline or exam?" Responda em inglês com data (on) ou mês (in) e hora (at).', [['on', 'in'], ['at'], ['deadline', 'exam', 'test', 'presentation', 'talk', 'class']], 8, 'My next exam is on May 20th at 9 AM.', 'PT', 'Data: on. Mês: in. Hora: at.')
          })
        },
        pop: {
          title: 'Combinando o encontro',
          context: 'Você marca de encontrar amigos para um show e um jogo online.',
          scene: scene(
            'A Bia combina com o Max de ir a um show e jogar online.',
            line('Bia', 'The concert is on Saturday night!', 'O show é no sábado à noite!'),
            line('Max', 'Cool! Where do we meet?', 'Legal! Onde a gente se encontra?'),
            line('Bia', 'Meet me at the entrance at 8. I have the tickets on my phone.', 'Me encontra na entrada às 8. Estou com os ingressos no celular.'),
            line('Max', 'Is the band good live?', 'A banda é boa ao vivo?'),
            line('Bia', 'Yes! I saw it on YouTube.', 'Sim! Eu vi no YouTube.'),
            line('Max', 'Do you want to play online on Sunday?', 'Quer jogar online no domingo?'),
            line('Bia', 'Sure, but at night. I sleep in the morning on weekends.', 'Claro, mas à noite. Eu durmo de manhã nos fins de semana.')
          ),
          chunks: [
            ch('On Saturday night', 'No sábado à noite', "Let's go out on Saturday night.", '/ɑn ˈsætərˌdeɪ naɪt/'),
            ch('At the entrance', 'Na entrada', 'Meet me at the entrance.', '/æt ði ˈɛntrəns/'),
            ch('On my phone', 'No meu celular', 'I have the tickets on my phone.', '/ɑn maɪ foʊn/'),
            ch('In the morning', 'De manhã', 'I sleep in the morning on weekends.', '/ɪn ðə ˈmɔrnɪŋ/'),
            ch('At night', 'À noite', 'I play online at night.', '/æt naɪt/')
          ],
          exercises: steps({
            recognize: mcq('Bia diz: "I sleep ___ the morning on weekends." Qual preposição?', ['in', 'on', 'at'], 0, 'PT', 'Expressão fixa: in the morning (mas at night).'),
            build: ord('Monte a fala de Bia: "Estou com os ingressos no celular."', 'I have the tickets on my phone.', 'PT', 'Telas e aparelhos: on.'),
            gap: [
              fill('Complete a fala de Bia: "The concert is ___ Saturday night!"', 'on', 'PT', 'Dia: on.'),
              lis('Meet me at the entrance', 'PT', 'Ponto específico: at.')
            ],
            fix: cor('Yes! I saw it in YouTube.', 'in YouTube', 'on YouTube', 'PT', 'Plataformas: on YouTube.'),
            produce: wr('Desafio final: Max pergunta: "When and where can we meet this weekend?" Responda em inglês com dia (on), hora (at) e lugar.', [['on'], ['at'], ['saturday', 'sunday', 'friday', 'weekend']], 8, "Let's meet on Saturday at 7 PM at the mall.", 'PT', 'Dia: on. Hora e ponto específico: at.')
          })
        }
      }
    }
  ],
  exam: {
    passScore: 75,
    questions: [
      fill('Complete com o passado de "find": "We ___ the bug and fixed it yesterday."', 'found', 'TA', '"Find" é irregular: found.'),
      tr(mcq('Escolha: "Did you ___ the client?"', ['called', 'call'], 1, 'TA', 'Depois de "did": forma base.'), 'Você ligou para o cliente?'),
      fill('"I forgot my keys!" "Don\'t worry, I ___ you." (help, decisão na hora)', 'will help', 'TA', 'Oferta espontânea: will.', ["'ll help"]),
      cor('Python is more easy to read than C++.', 'more easy', 'easier', 'PT', 'Adjetivo curto em -y: easier (sem "more").'),
      tr(mcq('"You don\'t have to sign this today" indica:', ['É proibido assinar hoje.', 'Não é obrigatório assinar hoje.', 'Você deve assinar hoje.'], 1, 'FF', '"Don\'t have to" = não é obrigatório.'), 'Você não precisa assinar isto hoje.'),
      mcq('Preposições: "See you ___ Friday ___ 2 PM!"', ['on / at', 'in / on', 'at / in'], 0, 'PT', 'Dia: on. Hora: at.'),
      mcq('O que significa "Actually, I disagree"?', ['Atualmente, eu discordo.', 'Na verdade, eu discordo.', 'Eu sempre discordo.'], 1, 'FF', '"Actually" = na verdade (não "atualmente", que é "currently").'),
      fill('Complete com "bad": "This is ___ outage we ever had."', 'the worst', 'CO', 'Superlativo irregular: the worst.'),
      ord('Ordene a pergunta:', 'Should we create a backup?', 'SO', 'Modal antes do sujeito na pergunta.'),
      wr('Escreva 3 frases: algo que você fez ontem e um plano para amanhã.', [['yesterday', 'last night'], ['tomorrow'], ['going to', "i'll", 'i will', 'gonna']], 15, "Yesterday I worked from home and finished a report. Tomorrow I'm going to visit a client. I think I'll take a taxi.", 'TA', 'Precisa de: "yesterday" com verbo no passado, "tomorrow" e um futuro (going to / will).')
    ]
  }
};
