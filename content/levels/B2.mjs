import { mcq, fill, ord, cor, lis, wr, ch } from '../lib.mjs';

export default {
  level: 'B2',
  title: 'Intermediário superior: precisão, voz passiva e registro',
  modules: [
    // ───────────────────────── B2.1 ─────────────────────────
    {
      code: 'B2.1',
      title: 'Voz passiva estratégica e impessoalidade',
      recap: 'Passiva = <strong>be (no tempo certo) + particípio</strong>: <em>is fixed, was fixed, has been fixed, is being fixed</em>. Impessoal: <strong>It is believed that...</strong> / <strong>X is said to be...</strong>',
      core: {
        title: 'Relatórios sem apontar culpados',
        context: 'Você escreve relatórios técnicos, comunicados de incidentes e textos impessoais.',
        contrast: 'Em português usamos muito o "se" apassivador (<em>"Decidiu-se que..."</em>, <em>"Corrigiu-se o erro"</em>). Em inglês essa impessoalidade vem com <strong>It is/was + particípio + that</strong> (<em>It was decided that...</em>) ou trazendo o objeto para o início: <em>The bug <strong>was fixed</strong></em>. O verbo <strong>be</strong> carrega o tempo: <em>is being upgraded</em> (agora), <em>has been patched</em> (resultado), <em>will be released</em> (futuro). Estrutura de reportagem: <em>This algorithm <strong>is said to be</strong> unbeatable</em>.',
        chunks: [
          ch('It is widely believed that...', 'Acredita-se amplamente que...', 'It is widely believed that prices will fall.', '/ɪt ɪz ˈwaɪdli bɪˈlivd ðæt/'),
          ch('Measures are being taken to...', 'Medidas estão sendo tomadas para...', 'Measures are being taken to prevent it.', '/ˈmɛʒərz ɑr ˈbiɪŋ ˈteɪkən tu/'),
          ch('The issue has been resolved.', 'O problema foi resolvido.', 'Good news: the issue has been resolved.', '/ði ˈɪʃu hæz bɪn rɪˈzɑlvd/'),
          ch('It should be noted that...', 'Deve-se notar que...', 'It should be noted that the data are partial.', '/ɪt ʃʊd bi ˈnoʊtɪd ðæt/'),
          ch('It was decided that...', 'Decidiu-se que...', 'It was decided that the launch would wait.', '/ɪt wʌz dɪˈsaɪdɪd ðæt/'),
          ch('...is said to be...', '...dizem que é...', 'The new model is said to be faster.', '/ɪz sɛd tu bi/')
        ],
        exercises: [
          ord('Passe para a passiva: "Engineers are currently upgrading the database."', 'The database is currently being upgraded by engineers.', 'TA', 'Passiva contínua: is being + particípio.'),
          fill('Reescreva: "People say that this algorithm is unbeatable." → "This algorithm is said ___ unbeatable."', 'to be', 'SO', 'Estrutura: be said to + verbo.'),
          cor('The report was wrote last week.', 'wrote', 'written', 'TA', 'Passiva usa o particípio: was written.'),
          mcq('Escolha o equivalente de "Corrigiu-se o erro ontem":', ['The error was fixed yesterday.', 'It fixed the error yesterday.', 'The error fixed yesterday.'], 0, 'PT', 'O "se" apassivador vira passiva com be + particípio.'),
          fill('Complete com "release": "The new version will ___ next week."', 'be released', 'TA', 'Passiva no futuro: will be + particípio.'),
          lis('Measures are being taken to fix the issue', 'TA', 'Passiva contínua: are being taken.')
        ]
      },
      practice: {
        tech: {
          title: 'Relatório de incidente (post-mortem)',
          context: 'Você redige o post-mortem do incidente de ontem, sem culpar pessoas.',
          chunks: [
            ch('The root cause was identified.', 'A causa raiz foi identificada.', 'The root cause was identified at 4 AM.', '/ðə rut kɔz wʌz aɪˈdɛntəˌfaɪd/'),
            ch('A patch has been deployed.', 'Um patch foi implantado.', 'A patch has been deployed to all regions.', '/ə pætʃ hæz bɪn dɪˈplɔɪd/'),
            ch('Users were not affected.', 'Os usuários não foram afetados.', 'Most users were not affected.', '/ˈjuzərz wɜr nɑt əˈfɛktɪd/'),
            ch('Logs are being reviewed.', 'Os logs estão sendo revisados.', 'All logs are being reviewed.', '/lɔɡz ɑr ˈbiɪŋ rɪˈvjud/'),
            ch('Post-mortem', 'Análise pós-incidente', 'The post-mortem will be shared on Friday.', '/ˌpoʊst ˈmɔrtəm/')
          ],
          exercises: [
            mcq('Escolha: "The vulnerability ___ by the security team."', ['has already been patched', 'was already patch', 'already has been patching'], 0, 'TA', 'Passiva no Present Perfect: has been + particípio.'),
            fill('Complete com "restore": "Service was ___ at 5:10 AM."', 'restored', 'TA', 'Passiva: was + particípio.'),
            cor('The logs are being review right now.', 'review', 'reviewed', 'TA', 'Passiva contínua: being + particípio.'),
            lis('A patch has been deployed to all regions', 'TA', 'Passiva no Present Perfect.')
          ]
        },
        business: {
          title: 'Comunicado oficial aos acionistas',
          context: 'Você escreve um comunicado formal sobre uma reestruturação.',
          chunks: [
            ch('It has been decided that...', 'Ficou decidido que...', 'It has been decided that the plant will close.', '/ɪt hæz bɪn dɪˈsaɪdɪd ðæt/'),
            ch('The deal is expected to close...', 'Espera-se que o negócio feche...', 'The deal is expected to close in May.', '/ðə dil ɪz ɪkˈspɛktɪd tu kloʊz/'),
            ch('Employees will be notified.', 'Os funcionários serão notificados.', 'All employees will be notified today.', '/ɪmˈplɔɪiz wɪl bi ˈnoʊtəˌfaɪd/'),
            ch('Costs have been reduced.', 'Os custos foram reduzidos.', 'Costs have been reduced by 15%.', '/kɔsts hæv bɪn rɪˈdust/'),
            ch('Stakeholders', 'Partes interessadas', 'Stakeholders will be informed.', '/ˈsteɪkˌhoʊldərz/')
          ],
          exercises: [
            fill('Complete: "The merger is expected ___ close in Q3."', 'to', 'SO', 'be expected to + verbo.'),
            mcq('Escolha: "All clients ___ by email yesterday."', ['were informed', 'have informed', 'informed'], 0, 'TA', 'Passiva no passado: were + particípio.'),
            cor('It was decide that the office would close.', 'decide', 'decided', 'TA', 'It was + particípio: decided.'),
            lis('All employees will be notified today', 'TA', 'Passiva no futuro.')
          ]
        },
        travel: {
          title: 'Avisos e regulamentos',
          context: 'Você lê e escreve avisos de aeroporto e hotel, todos na voz passiva.',
          chunks: [
            ch('Passengers are requested to...', 'Solicita-se aos passageiros que...', 'Passengers are requested to remain seated.', '/ˈpæsəndʒərz ɑr rɪˈkwɛstɪd tu/'),
            ch('Smoking is not permitted.', 'Não é permitido fumar.', 'Smoking is not permitted in the rooms.', '/ˈsmoʊkɪŋ ɪz nɑt pərˈmɪtɪd/'),
            ch('Breakfast is served from...', 'O café é servido a partir das...', 'Breakfast is served from 6:30.', '/ˈbrɛkfəst ɪz sɜrvd frʌm/'),
            ch('Your flight has been cancelled.', 'Seu voo foi cancelado.', 'We regret that your flight has been cancelled.', '/jɔr flaɪt hæz bɪn ˈkænsəld/'),
            ch('Refunds will be issued.', 'Os reembolsos serão emitidos.', 'Refunds will be issued within 7 days.', '/ˈriˌfʌndz wɪl bi ˈɪʃud/')
          ],
          exercises: [
            mcq('Escolha: "Breakfast ___ from 7 to 10."', ['serves', 'is served', 'is serving'], 1, 'TA', 'Passiva no presente: is served.'),
            fill('Complete com "cancel": "Your flight has been ___."', 'cancelled', 'TA', 'Particípio: cancelled (canceled no inglês americano).', ['canceled']),
            cor('Pets are not allow in the hotel.', 'allow', 'allowed', 'TA', 'Passiva: are not allowed.'),
            lis('Passengers are requested to remain seated', 'TA', 'Aviso formal na passiva.')
          ]
        },
        academic: {
          title: 'Seção de métodos',
          context: 'Você escreve a seção de métodos de um artigo, em linguagem impessoal.',
          chunks: [
            ch('Data were collected...', 'Os dados foram coletados...', 'Data were collected between 2023 and 2024.', '/ˈdeɪtə wɜr kəˈlɛktɪd/'),
            ch('Participants were recruited...', 'Os participantes foram recrutados...', 'Participants were recruited online.', '/pɑrˈtɪsəpənts wɜr rɪˈkrutɪd/'),
            ch('It is argued that...', 'Argumenta-se que...', 'It is argued that the effect is small.', '/ɪt ɪz ˈɑrɡjud ðæt/'),
            ch('The interviews were transcribed.', 'As entrevistas foram transcritas.', 'All interviews were transcribed verbatim.', '/ði ˈɪntərˌvjuz wɜr trænˈskraɪbd/'),
            ch('Methodology', 'Metodologia', 'The methodology is described below.', '/ˌmɛθəˈdɑlədʒi/')
          ],
          exercises: [
            mcq('Escolha para a seção de métodos: "Os participantes foram divididos em dois grupos."', ['Participants divided in two groups.', 'Participants were divided into two groups.', 'It divided participants in two groups.'], 1, 'PT', 'Passiva: were divided (into).'),
            fill('Complete com "analyze": "The data were ___ with R."', 'analyzed', 'TA', 'Particípio: analyzed (analysed no britânico).', ['analysed']),
            cor('The survey was answer by 300 students.', 'answer', 'answered', 'TA', 'Passiva: was answered.'),
            lis('Data were collected between 2023 and 2024', 'TA', 'Passiva no passado.')
          ]
        },
        pop: {
          title: 'Notícias do mundo pop',
          context: 'Você comenta notícias de cultura pop que usam muito a voz passiva.',
          chunks: [
            ch('The show was renewed.', 'A série foi renovada.', 'The show was renewed for a third season.', '/ðə ʃoʊ wʌz rɪˈnud/'),
            ch('It is rumored that...', 'Há rumores de que...', 'It is rumored that the band will return.', '/ɪt ɪz ˈrumərd ðæt/'),
            ch('The game has been delayed.', 'O jogo foi adiado.', 'The game has been delayed again.', '/ðə ɡeɪm hæz bɪn dɪˈleɪd/'),
            ch('It was filmed in...', 'Foi filmado em...', 'It was filmed in Iceland.', '/ɪt wʌz fɪlmd ɪn/'),
            ch('The trailer was leaked.', 'O trailer vazou.', 'The trailer was leaked online.', '/ðə ˈtreɪlər wʌz likt/')
          ],
          exercises: [
            mcq('Escolha: "The series ___ in Brazil last year."', ['filmed', 'was filmed', 'has filmed'], 1, 'TA', 'Passiva no passado: was filmed.'),
            fill('Complete: "The band is said ___ be working on a new album."', 'to', 'SO', 'be said to + verbo.'),
            cor('The movie was direct by a Brazilian.', 'direct', 'directed', 'TA', 'Passiva: was directed.'),
            lis('The show was renewed for a third season', 'TA', 'Passiva no passado.')
          ]
        }
      }
    },
    // ───────────────────────── B2.2 ─────────────────────────
    {
      code: 'B2.2',
      title: 'Arrependimentos e deduções: modal + have + particípio',
      recap: '<strong>should have</strong> + particípio = deveria ter (e não fez). <strong>must have</strong> = deve ter (dedução). <strong>could have</strong> = poderia ter. <strong>can\'t have</strong> = não pode ter.',
      core: {
        title: 'Analise o que (não) foi feito',
        context: 'Você analisa falhas passadas, faz deduções sobre o que provavelmente aconteceu e avalia alternativas.',
        contrast: 'Em português, "deveria ter feito" e "deve ter acontecido" usam infinitivo composto. Em inglês: <strong>modal + have + particípio</strong>. <strong>Should have done</strong> = deveria ter feito (crítica/arrependimento). <strong>Must have happened</strong> = deve ter acontecido (dedução quase certa). <strong>Could have been</strong> = poderia ter sido (possibilidade que não se realizou). <strong>Can\'t have</strong> = não pode ter (dedução negativa). Na fala, <em>should have</em> soa "should\'ve" (/ʃʊdəv/), nunca "should of".',
        chunks: [
          ch('We should have tested this earlier.', 'Deveríamos ter testado isso antes.', 'We should have tested this earlier.', '/wi ʃʊdəv ˈtɛstɪd ðɪs ˈɜrliər/'),
          ch('The connection must have dropped.', 'A conexão deve ter caído.', 'The call ended. The connection must have dropped.', '/ðə kəˈnɛkʃən mʌstəv drɑpt/'),
          ch('That could have been a disaster.', 'Isso poderia ter sido um desastre.', 'That could have been a disaster.', '/ðæt kʊdəv bɪn ə dɪˈzæstər/'),
          ch("She can't have known.", 'Ela não pode ter sabido.', "She can't have known about it.", '/ʃi kænt həv noʊn/'),
          ch('I shouldn\'t have said that.', 'Eu não deveria ter dito aquilo.', "Sorry, I shouldn't have said that.", '/aɪ ˈʃʊdənt həv sɛd ðæt/'),
          ch('In hindsight', 'Olhando para trás', 'In hindsight, we should have waited.', '/ɪn ˈhaɪndˌsaɪt/')
        ],
        exercises: [
          fill('Complete com "leave": "The lights are off and the door is locked. Everyone ___ already." (dedução)', 'must have left', 'TA', 'Dedução sobre o passado: must have + particípio.', ["must've left"]),
          fill('Complete: "We ___ the files before formatting the drive." (should / back up)', 'should have backed up', 'TA', 'Arrependimento: should have + particípio.', ["should've backed up"]),
          mcq('"Isso poderia ter sido um desastre" =', ['That could be a disaster.', 'That could have been a disaster.', 'That must have been a disaster.'], 1, 'TA', 'Possibilidade não realizada: could have been.'),
          cor('You should of called me.', 'of', 'have', 'TA', '"Should of" é erro de escrita (vem do som). O certo: should have.'),
          mcq('"Ela não pode ter visto a mensagem; estava sem celular" =', ["She can't have seen the message.", "She mustn't see the message.", "She shouldn't have seen the message."], 0, 'TA', 'Dedução negativa: can\'t have + particípio.'),
          lis('In hindsight we should have waited', 'TA', '"In hindsight" = olhando para trás.')
        ]
      },
      practice: {
        tech: {
          title: 'Retrospectiva da sprint',
          context: 'Na retrospectiva, o time analisa o que deu errado e deduz as causas.',
          chunks: [
            ch('We should have added more tests.', 'Deveríamos ter adicionado mais testes.', 'We should have added more tests.', '/wi ʃʊdəv ˈædɪd mɔr tɛsts/'),
            ch('The cache must have expired.', 'O cache deve ter expirado.', 'The cache must have expired overnight.', '/ðə kæʃ mʌstəv ɪkˈspaɪərd/'),
            ch('It could have been worse.', 'Poderia ter sido pior.', 'We lost an hour, but it could have been worse.', '/ɪt kʊdəv bɪn wɜrs/'),
            ch("The script can't have run.", 'O script não pode ter rodado.', "The logs are empty, so the script can't have run.", '/ðə skrɪpt kænt həv rʌn/'),
            ch('Lessons learned', 'Lições aprendidas', 'Here are the lessons learned.', '/ˈlɛsənz lɜrnd/')
          ],
          exercises: [
            mcq('Os logs estão vazios. "The cron job ___ ."', ["can't have run", "should have run", "must run"], 0, 'TA', 'Dedução negativa: can\'t have run.'),
            fill('Complete com "review": "Someone ___ the PR before merging." (deveria ter)', 'should have reviewed', 'TA', 'should have + particípio.', ["should've reviewed"]),
            cor('The deploy must has failed.', 'has', 'have', 'TA', 'Modal + have (nunca "has").'),
            lis('The cache must have expired overnight', 'TA', 'Dedução: must have.')
          ]
        },
        business: {
          title: 'Por que perdemos o cliente?',
          context: 'A diretoria analisa a perda de um grande cliente.',
          chunks: [
            ch('We should have listened to them.', 'Deveríamos tê-los ouvido.', 'We should have listened to their complaints.', '/wi ʃʊdəv ˈlɪsənd tu ðɛm/'),
            ch('They must have found a cheaper option.', 'Devem ter encontrado opção mais barata.', 'They must have found a cheaper option.', '/ðeɪ mʌstəv faʊnd ə ˈtʃipər ˈɑpʃən/'),
            ch('We could have offered a discount.', 'Poderíamos ter oferecido desconto.', 'We could have offered a discount.', '/wi kʊdəv ˈɔfərd ə ˈdɪskaʊnt/'),
            ch('It might have been the price.', 'Pode ter sido o preço.', 'It might have been the price.', '/ɪt maɪtəv bɪn ðə praɪs/'),
            ch('Churn', 'Perda de clientes', 'Our churn rate went up.', '/tʃɜrn/')
          ],
          exercises: [
            fill('Complete com "call": "We ___ them as soon as the problem started." (deveríamos ter)', 'should have called', 'TA', 'should have + particípio.', ["should've called"]),
            mcq('"Eles devem ter assinado com o concorrente" =', ['They must sign with the competitor.', 'They must have signed with the competitor.', 'They should have signed with the competitor.'], 1, 'TA', 'Dedução: must have signed.'),
            cor('We could have offer a better price.', 'offer', 'offered', 'TA', 'could have + particípio.'),
            lis('We should have listened to their complaints', 'TA', 'Arrependimento: should have.')
          ]
        },
        travel: {
          title: 'O que deu errado na viagem',
          context: 'Você e um amigo analisam por que perderam o voo de conexão.',
          chunks: [
            ch('We should have left earlier.', 'Deveríamos ter saído mais cedo.', 'We should have left the hotel earlier.', '/wi ʃʊdəv lɛft ˈɜrliər/'),
            ch('I must have left it in the taxi.', 'Devo ter deixado no táxi.', 'My phone! I must have left it in the taxi.', '/aɪ mʌstəv lɛft ɪt ɪn ðə ˈtæksi/'),
            ch('We could have taken the train.', 'Poderíamos ter pegado o trem.', 'We could have taken the train instead.', '/wi kʊdəv ˈteɪkən ðə treɪn/'),
            ch("They can't have closed already.", 'Não podem ter fechado já.', "It's 5 PM. They can't have closed already.", '/ðeɪ kænt həv kloʊzd ɔlˈrɛdi/'),
            ch('Missed connection', 'Conexão perdida', 'We had a missed connection in Madrid.', '/mɪst kəˈnɛkʃən/')
          ],
          exercises: [
            mcq('Não acho meu passaporte. "I ___ it at the hotel."', ['must have left', 'should leave', 'must leave'], 0, 'TA', 'Dedução: must have left.'),
            fill('Complete com "book": "We ___ a direct flight." (deveríamos ter)', 'should have booked', 'TA', 'should have + particípio.', ["should've booked"]),
            cor('We should have took the train.', 'took', 'taken', 'TA', 'Particípio de take: taken.'),
            lis('I must have left it in the taxi', 'TA', 'Dedução.')
          ]
        },
        academic: {
          title: 'Limitações do estudo',
          context: 'Na seção de limitações, você reconhece o que poderia ter sido feito diferente.',
          chunks: [
            ch('A larger sample would have...', 'Uma amostra maior teria...', 'A larger sample would have increased power.', '/ə ˈlɑrdʒər ˈsæmpəl wʊdəv/'),
            ch('The results may have been affected by...', 'Os resultados podem ter sido afetados por...', 'The results may have been affected by fatigue.', '/ðə rɪˈzʌlts meɪ həv bɪn əˈfɛktɪd baɪ/'),
            ch('Participants must have misunderstood...', 'Os participantes devem ter entendido mal...', 'Some participants must have misunderstood item 4.', '/pɑrˈtɪsəpənts mʌstəv ˌmɪsʌndərˈstʊd/'),
            ch('We could have controlled for...', 'Poderíamos ter controlado...', 'We could have controlled for age.', '/wi kʊdəv kənˈtroʊld fɔr/'),
            ch('Limitation', 'Limitação', 'This is the main limitation of the study.', '/ˌlɪməˈteɪʃən/')
          ],
          exercises: [
            mcq('"Os resultados podem ter sido afetados pelo horário" =', ['The results may be affected by the time.', 'The results may have been affected by the time.', 'The results must affect the time.'], 1, 'TA', 'Possibilidade no passado (passiva): may have been + particípio.'),
            fill('Complete com "include": "We ___ a control group." (deveríamos ter)', 'should have included', 'TA', 'should have + particípio.', ["should've included"]),
            cor('The participants can have misunderstood the question.', 'can', 'may', 'TA', 'Possibilidade no passado: may/might/could have (não "can have").', ['might', 'could']),
            lis('We could have controlled for age', 'TA', 'could have + particípio.')
          ]
        },
        pop: {
          title: 'Fofoca e arrependimento',
          context: 'Você e amigos comentam a final de um reality e decisões ruins dos participantes.',
          chunks: [
            ch('He should have won!', 'Ele deveria ter ganhado!', 'Come on, he should have won!', '/hi ʃʊdəv wʌn/'),
            ch('She must have been nervous.', 'Ela deve ter ficado nervosa.', 'She must have been so nervous.', '/ʃi mʌstəv bɪn ˈnɜrvəs/'),
            ch('I shouldn\'t have watched the spoilers.', 'Não devia ter visto os spoilers.', "I shouldn't have watched the spoilers!", '/aɪ ˈʃʊdənt həv wɑtʃt ðə ˈspɔɪlərz/'),
            ch('It could have ended differently.', 'Poderia ter terminado diferente.', 'It could have ended differently.', '/ɪt kʊdəv ˈɛndɪd ˈdɪfərəntli/'),
            ch('No way he did that!', 'Não acredito que ele fez isso!', 'No way he did that on live TV!', '/noʊ weɪ hi dɪd ðæt/')
          ],
          exercises: [
            fill('Complete com "vote": "You ___ for her!" (deveria ter)', 'should have voted', 'TA', 'should have + particípio.', ["should've voted"]),
            mcq('Ela chorou muito. "She ___ really upset."', ['must have been', 'should have been', 'must be'], 0, 'TA', 'Dedução sobre o passado: must have been.'),
            cor('I shouldn\'t have eat so much popcorn.', 'eat', 'eaten', 'TA', 'Particípio de eat: eaten.'),
            lis('He should have won the final', 'TA', 'should have + particípio.')
          ]
        }
      }
    },
    // ───────────────────────── B2.3 ─────────────────────────
    {
      code: 'B2.3',
      title: 'Discurso indireto (reported speech)',
      recap: 'Verbo introdutório no passado: o tempo <strong>recua</strong> (am → was, will → would). <strong>Say</strong> sem pessoa (<em>He said that...</em>); <strong>tell</strong> com pessoa (<em>He told me that...</em>).',
      core: {
        title: 'Repasse o que foi dito',
        context: 'Você repassa para a equipe ou para o gestor o que um cliente, parceiro ou diretor disse.',
        contrast: 'Quando o verbo introdutório está no passado (<em>said, told, mentioned</em>), os tempos <strong>recuam um passo</strong> (backshift): <em>"I am ready"</em> → <em>He said he <strong>was</strong> ready</em>; <em>"We will deliver it"</em> → <em>They told us they <strong>would</strong> deliver it</em>; <em>"I finished"</em> → <em>She said she <strong>had finished</strong></em>. Atenção: <strong>say</strong> não leva a pessoa direto (<em>He said <s>me</s> that...</em> é erro; use <em>said to me</em>), enquanto <strong>tell exige a pessoa</strong> (<em>He told me that...</em>, nunca "He told that"). Perguntas indiretas não invertem: <em>She asked where I <strong>worked</strong></em>.',
        chunks: [
          ch('He said (that)...', 'Ele disse que...', 'He said that he was busy.', '/hi sɛd ðæt/'),
          ch('She told me (that)...', 'Ela me disse que...', 'She told me that the report was ready.', '/ʃi toʊld mi ðæt/'),
          ch('They asked whether...', 'Eles perguntaram se...', 'They asked whether we could start earlier.', '/ðeɪ æskt ˈwɛðər/'),
          ch('He mentioned that...', 'Ele mencionou que...', 'He mentioned that prices would rise.', '/hi ˈmɛnʃənd ðæt/'),
          ch('She asked me to...', 'Ela me pediu para...', 'She asked me to send the file.', '/ʃi æskt mi tu/'),
          ch('According to...', 'Segundo...', 'According to the client, it was urgent.', '/əˈkɔrdɪŋ tu/')
        ],
        exercises: [
          cor('She told that the project was delayed.', 'told', 'said', 'SO', '"Tell" exige a pessoa: She told me/us that... Ou use said.', ['told me', 'told us']),
          fill('"I am ready." → He said he ___ ready.', 'was', 'TA', 'Backshift: am → was.'),
          fill('"We will deliver it." → They told us they ___ deliver it.', 'would', 'TA', 'Backshift: will → would.'),
          mcq('Pergunta indireta: "Where do you work?" → She asked me ___', ['where do I work.', 'where I worked.', 'where did I work.'], 1, 'SO', 'Pergunta indireta não inverte e recua o tempo.'),
          cor('He said me that he was tired.', 'said me', 'told me', 'SO', 'Say + pessoa não existe; use told me (ou said to me).', ['said to me', 'said']),
          lis('She asked me to send the file', 'SO', 'Pedido indireto: asked + pessoa + to.')
        ]
      },
      practice: {
        tech: {
          title: 'Repassando o feedback do cliente',
          context: 'Depois da call com o cliente, você repassa os pedidos dele ao time no Slack.',
          chunks: [
            ch('The client said the app was slow.', 'O cliente disse que o app estava lento.', 'The client said the app was slow on Android.', '/ðə ˈklaɪənt sɛd ði æp wʌz sloʊ/'),
            ch('He asked us to prioritize...', 'Ele pediu para priorizarmos...', 'He asked us to prioritize the search bug.', '/hi æskt ʌs tu praɪˈɔrəˌtaɪz/'),
            ch('They told us they would test it.', 'Disseram que testariam.', 'They told us they would test it tomorrow.', '/ðeɪ toʊld ʌs ðeɪ wʊd tɛst ɪt/'),
            ch('She wanted to know if...', 'Ela queria saber se...', 'She wanted to know if the API was stable.', '/ʃi ˈwɑntɪd tu noʊ ɪf/'),
            ch('Feature request', 'Pedido de funcionalidade', 'He sent three feature requests.', '/ˈfitʃər rɪˈkwɛst/')
          ],
          exercises: [
            fill('"The build is broken." → She said the build ___ broken.', 'was', 'TA', 'Backshift: is → was.'),
            mcq('"Can you fix it today?" → He asked ___', ['if we could fix it that day.', 'can we fix it today.', 'if could we fix it today.'], 0, 'SO', 'Pergunta indireta: if + sujeito + verbo; can → could; today → that day.'),
            cor('The PM told that the release was ready.', 'told', 'said', 'SO', 'Sem a pessoa, use said (ou told us).', ['told us', 'told me']),
            lis('He asked us to prioritize the search bug', 'SO', 'asked + pessoa + to.')
          ]
        },
        business: {
          title: 'Resumo da reunião com o diretor',
          context: 'Você envia à equipe um resumo do que o diretor disse na reunião.',
          chunks: [
            ch('The director said that...', 'O diretor disse que...', 'The director said that the budget was approved.', '/ðə dəˈrɛktər sɛd ðæt/'),
            ch('She made it clear that...', 'Ela deixou claro que...', 'She made it clear that we had to cut costs.', '/ʃi meɪd ɪt klɪr ðæt/'),
            ch('He promised he would...', 'Ele prometeu que...', 'He promised he would hire two people.', '/hi ˈprɑmɪst hi wʊd/'),
            ch('They wanted to know when...', 'Queriam saber quando...', 'They wanted to know when we would launch.', '/ðeɪ ˈwɑntɪd tu noʊ wɛn/'),
            ch('Action items', 'Itens de ação', 'Here are the action items from the meeting.', '/ˈækʃən ˈaɪtəmz/')
          ],
          exercises: [
            fill('"We have closed the deal." → She said they ___ closed the deal.', 'had', 'TA', 'Backshift: have closed → had closed.'),
            mcq('"When will you send the proposal?" → They asked when ___', ['will we send the proposal.', 'we would send the proposal.', 'would we send the proposal.'], 1, 'SO', 'Sem inversão; will → would.'),
            cor('He told to us that sales were down.', 'told to us', 'told us', 'SO', 'Tell + pessoa direto, sem "to".', ['said to us', 'said']),
            lis('She made it clear that we had to cut costs', 'TA', 'Reported speech com backshift.')
          ]
        },
        travel: {
          title: 'O que a companhia aérea disse',
          context: 'Você conta à família o que o atendente disse sobre o voo cancelado.',
          chunks: [
            ch('The agent said that...', 'O atendente disse que...', 'The agent said that the flight was full.', '/ði ˈeɪdʒənt sɛd ðæt/'),
            ch('She told us to wait.', 'Ela nos disse para esperar.', 'She told us to wait at gate 9.', '/ʃi toʊld ʌs tu weɪt/'),
            ch('He asked if we had...', 'Ele perguntou se tínhamos...', 'He asked if we had any bags.', '/hi æskt ɪf wi hæd/'),
            ch('They promised they would rebook us.', 'Prometeram nos remarcar.', 'They promised they would rebook us.', '/ðeɪ ˈprɑmɪst ðeɪ wʊd riˈbʊk ʌs/'),
            ch('Rebook', 'Remarcar', 'Can you rebook me on the next flight?', '/riˈbʊk/')
          ],
          exercises: [
            fill('"The next flight leaves at 6." → She said the next flight ___ at 6.', 'left', 'TA', 'Backshift: leaves → left.'),
            mcq('"Do you have a reservation?" → He asked ___', ['if I had a reservation.', 'do I have a reservation.', 'if did I have a reservation.'], 0, 'SO', 'Pergunta sim/não indireta: if + sujeito + verbo no passado.'),
            cor('The agent said us to go to gate 12.', 'said us', 'told us', 'SO', 'Ordem a alguém: told us to...'),
            lis('They promised they would rebook us', 'TA', 'will → would.')
          ]
        },
        academic: {
          title: 'Citando outros autores',
          context: 'Você relata, no seu texto, o que outros pesquisadores afirmaram.',
          chunks: [
            ch('Smith (2020) argued that...', 'Smith (2020) argumentou que...', 'Smith (2020) argued that the effect was small.', '/smɪθ ˈɑrɡjud ðæt/'),
            ch('The authors claimed that...', 'Os autores afirmaram que...', 'The authors claimed that the model was robust.', '/ði ˈɔθərz kleɪmd ðæt/'),
            ch('She suggested that...', 'Ela sugeriu que...', 'She suggested that further research was needed.', '/ʃi səɡˈdʒɛstɪd ðæt/'),
            ch('They reported that...', 'Eles relataram que...', 'They reported that scores had improved.', '/ðeɪ rɪˈpɔrtɪd ðæt/'),
            ch('Further research', 'Pesquisas futuras', 'Further research is needed.', '/ˈfɜrðər ˈrisɜrtʃ/')
          ],
          exercises: [
            fill('"Scores have improved." → They reported that scores ___ improved.', 'had', 'TA', 'Backshift: have → had.'),
            mcq('Qual verbo introduz uma opinião defendida com argumentos?', ['argued', 'told', 'said me'], 0, 'CO', '"Argue" = defender um argumento (não "brigar" neste contexto).'),
            cor('Lee told that the method was flawed.', 'told', 'stated', 'SO', '"Tell" exige pessoa. Em texto acadêmico: stated / argued / said.', ['said', 'argued', 'claimed']),
            lis('The authors claimed that the model was robust', 'TA', 'Reported speech acadêmico.')
          ]
        },
        pop: {
          title: 'Ele disse o quê?',
          context: 'Você conta para um amigo o que outra pessoa falou numa entrevista ou numa conversa.',
          chunks: [
            ch('She said she was tired of...', 'Ela disse que estava cansada de...', 'She said she was tired of touring.', '/ʃi sɛd ʃi wʌz ˈtaɪərd əv/'),
            ch('He told me not to...', 'Ele me disse para não...', 'He told me not to watch the trailer.', '/hi toʊld mi nɑt tu/'),
            ch('She asked me what...', 'Ela me perguntou o que...', 'She asked me what I thought of the show.', '/ʃi æskt mi wʌt/'),
            ch('Apparently...', 'Pelo jeito... / Parece que...', 'Apparently, he said he would quit.', '/əˈpɛrəntli/'),
            ch('He was like, "..."', 'Ele foi tipo, "..."', 'And he was like, "No way!"', '/hi wʌz laɪk/')
          ],
          exercises: [
            fill('"I will release a new album." → She said she ___ release a new album.', 'would', 'TA', 'will → would.'),
            mcq('"Don\'t tell anyone!" → He told me ___', ['not tell anyone.', 'not to tell anyone.', "don't tell anyone."], 1, 'SO', 'Ordem negativa indireta: told me not to...'),
            cor('She asked me what was I watching.', 'was I', 'I was', 'SO', 'Pergunta indireta não inverte: what I was watching.'),
            lis('He told me not to watch the trailer', 'SO', 'told + pessoa + not to.')
          ]
        }
      }
    },
    // ───────────────────────── B2.4 ─────────────────────────
    {
      code: 'B2.4',
      title: 'Collocations de alta frequência',
      recap: '<strong>Make</strong> a decision / a mistake / progress / sense. <strong>Do</strong> research / business / damage / a favor. <strong>Miss</strong> a flight / an opportunity. <strong>Waste</strong> time / money. <strong>Draw</strong> a conclusion.',
      core: {
        title: 'Elimine o inglês traduzido',
        context: 'Você troca o "inglês traduzido do português" por pares de palavras que os nativos usam automaticamente.',
        contrast: 'Em português dizemos <em>"fazer uma decisão"</em>, <em>"fazer uma pergunta"</em>, <em>"fazer um erro"</em>, <em>"perder o ônibus"</em>, <em>"perder tempo"</em>. Em inglês cada substantivo tem seu verbo: <strong>make</strong> a decision / a mistake / progress / sense / an effort; <strong>do</strong> research / business / damage / a favor / homework; <strong>ask</strong> a question; <strong>miss</strong> a flight / an opportunity / the point ("perder" algo que passou); <strong>lose</strong> a game / your keys ("perder" posse ou disputa); <strong>waste</strong> time / money (desperdiçar); <strong>draw</strong> a conclusion / attention; <strong>take</strong> a decision também existe no inglês britânico.',
        chunks: [
          ch('Make a decision', 'Tomar uma decisão', 'We need to make a decision today.', '/meɪk ə dɪˈsɪʒən/'),
          ch('Do research', 'Fazer pesquisa', 'I did some research before buying.', '/du ˈrisɜrtʃ/'),
          ch('Ask a question', 'Fazer uma pergunta', 'Can I ask a question?', '/æsk ə ˈkwɛstʃən/'),
          ch('Miss an opportunity', 'Perder uma oportunidade', "Don't miss this opportunity.", '/mɪs ən ˌɑpərˈtunəti/'),
          ch('Waste time', 'Perder (desperdiçar) tempo', "Let's not waste time.", '/weɪst taɪm/'),
          ch('Draw a conclusion', 'Tirar uma conclusão', "It's too early to draw a conclusion.", '/drɔ ə kənˈkluʒən/'),
          ch('Make progress', 'Fazer progresso', "We're making good progress.", '/meɪk ˈprɑɡrɛs/')
        ],
        exercises: [
          mcq('Escolha: "We need to ___ more research before we ___ a final decision."', ['make / do', 'do / make', 'do / do'], 1, 'CO', 'Do research; make a decision.'),
          fill('Complete: "Don\'t ___ time arguing; let\'s focus on the solution."', 'waste', 'CO', 'Desperdiçar tempo: waste time.'),
          cor('Can I make a question?', 'make', 'ask', 'PT', '"Fazer uma pergunta" = ask a question.'),
          mcq('"Perdi o voo" =', ['I lost the flight.', 'I missed the flight.', 'I wasted the flight.'], 1, 'CO', 'Perder algo que passou (voo, ônibus, chance): miss.'),
          cor('I did a mistake in the report.', 'did', 'made', 'CO', 'Make a mistake.'),
          lis('It is too early to draw a conclusion', 'CO', 'Draw a conclusion.')
        ]
      },
      practice: {
        tech: {
          title: 'Collocations do mundo dev',
          context: 'Code reviews e reuniões técnicas têm suas próprias combinações fixas.',
          chunks: [
            ch('Run a test', 'Rodar um teste', 'Run the tests before you push.', '/rʌn ə tɛst/'),
            ch('Raise an issue', 'Levantar um problema', 'I raised an issue on GitHub.', '/reɪz ən ˈɪʃu/'),
            ch('Meet a deadline', 'Cumprir um prazo', "We can't meet the deadline.", '/mit ə ˈdɛdˌlaɪn/'),
            ch('Pay off technical debt', 'Quitar dívida técnica', "Let's pay off some technical debt.", '/peɪ ɔf ˈtɛknɪkəl dɛt/'),
            ch('Make a trade-off', 'Fazer uma escolha de compromisso', 'We made a trade-off between speed and cost.', '/meɪk ə ˈtreɪdˌɔf/')
          ],
          exercises: [
            mcq('"Cumprir o prazo" =', ['make the deadline', 'meet the deadline', 'do the deadline'], 1, 'CO', 'Meet a deadline.'),
            fill('Complete: "Please ___ the tests locally first."', 'run', 'CO', 'Run a test.'),
            cor('I opened a question in the repo.', 'opened a question', 'raised an issue', 'CO', 'No GitHub se abre/levanta uma "issue": raise (ou open) an issue.', ['opened an issue']),
            lis('We made a trade-off between speed and cost', 'CO', 'Make a trade-off.')
          ]
        },
        business: {
          title: 'Collocations de negócios',
          context: 'Em reuniões e e-mails, você usa as combinações que soam profissionais.',
          chunks: [
            ch('Do business with', 'Fazer negócios com', 'We do business with ten countries.', '/du ˈbɪznəs wɪð/'),
            ch('Close a deal', 'Fechar um negócio', 'We closed the deal yesterday.', '/kloʊz ə dil/'),
            ch('Set a goal', 'Definir uma meta', "Let's set a realistic goal.", '/sɛt ə ɡoʊl/'),
            ch('Reach an agreement', 'Chegar a um acordo', 'We reached an agreement.', '/ritʃ ən əˈɡrimənt/'),
            ch('Make a profit', 'Ter lucro', 'We made a profit this year.', '/meɪk ə ˈprɑfɪt/')
          ],
          exercises: [
            mcq('"Chegamos a um acordo" =', ['We arrived at an agreement.', 'We reached an agreement.', 'We made an agreement arrive.'], 1, 'CO', 'Reach an agreement.'),
            fill('Complete: "Did the company ___ a profit last year?"', 'make', 'CO', 'Make a profit.'),
            cor('We need to make business with Asian partners.', 'make', 'do', 'CO', 'Do business.'),
            lis('We reached an agreement yesterday', 'CO', 'Reach an agreement.')
          ]
        },
        travel: {
          title: 'Collocations de viagem',
          context: 'Reservas, voos e passeios: as combinações que todo viajante usa.',
          chunks: [
            ch('Make a reservation', 'Fazer uma reserva', 'I made a reservation for 8 PM.', '/meɪk ə ˌrɛzərˈveɪʃən/'),
            ch('Catch a flight', 'Pegar um voo', 'I have to catch a flight at 6.', '/kætʃ ə flaɪt/'),
            ch('Take a tour', 'Fazer um passeio guiado', "Let's take a tour of the old town.", '/teɪk ə tʊr/'),
            ch('Go sightseeing', 'Passear / fazer turismo', 'We went sightseeing all day.', '/ɡoʊ ˈsaɪtˌsiɪŋ/'),
            ch('Miss the connection', 'Perder a conexão', 'We missed the connection in Paris.', '/mɪs ðə kəˈnɛkʃən/')
          ],
          exercises: [
            mcq('"Fazer uma reserva" =', ['do a reservation', 'make a reservation', 'take a reservation'], 1, 'CO', 'Make a reservation.'),
            fill('Complete: "We have to ___ a flight at 6 AM." (pegar)', 'catch', 'CO', 'Catch a flight/bus/train.', ['take']),
            cor('We lost the bus and arrived late.', 'lost', 'missed', 'CO', 'Perder um transporte: miss.'),
            lis('I made a reservation for eight', 'CO', 'Make a reservation.')
          ]
        },
        academic: {
          title: 'Collocations acadêmicas',
          context: 'Você revisa seu artigo para usar as combinações típicas da escrita acadêmica.',
          chunks: [
            ch('Conduct a study', 'Realizar um estudo', 'We conducted a study in 2024.', '/kənˈdʌkt ə ˈstʌdi/'),
            ch('Draw conclusions', 'Tirar conclusões', 'We can draw two conclusions.', '/drɔ kənˈkluʒənz/'),
            ch('Raise a question', 'Levantar uma questão', 'These results raise a question.', '/reɪz ə ˈkwɛstʃən/'),
            ch('Play a role', 'Desempenhar um papel', 'Context plays a key role.', '/pleɪ ə roʊl/'),
            ch('Shed light on', 'Esclarecer / lançar luz sobre', 'This study sheds light on the issue.', '/ʃɛd laɪt ɑn/')
          ],
          exercises: [
            mcq('"Realizar um estudo" (registro acadêmico) =', ['make a study', 'conduct a study', 'realize a study'], 1, 'FF', '"Realize" = perceber, não "realizar". Use conduct/carry out.'),
            fill('Complete: "Motivation ___ a key role in learning." (desempenha)', 'plays', 'CO', 'Play a role.'),
            cor('We did several conclusions from the data.', 'did', 'drew', 'CO', 'Draw conclusions (passado: drew).'),
            lis('This study sheds light on the issue', 'CO', 'Shed light on.')
          ]
        },
        pop: {
          title: 'Collocations do dia a dia',
          context: 'Em conversas casuais, algumas combinações denunciam o "inglês traduzido".',
          chunks: [
            ch('Make friends', 'Fazer amigos', 'I made friends at the gym.', '/meɪk frɛndz/'),
            ch('Take a photo', 'Tirar uma foto', 'Can you take a photo of us?', '/teɪk ə ˈfoʊtoʊ/'),
            ch('Have fun', 'Divertir-se', 'Have fun at the concert!', '/hæv fʌn/'),
            ch('Do me a favor', 'Faça-me um favor', 'Can you do me a favor?', '/du mi ə ˈfeɪvər/'),
            ch('Make sense', 'Fazer sentido', 'That makes sense.', '/meɪk sɛns/')
          ],
          exercises: [
            mcq('"Tirar uma foto" =', ['take a photo', 'remove a photo', 'make a picture out'], 0, 'PT', 'Take a photo (não "remove").'),
            fill('Complete: "Can you ___ me a favor?"', 'do', 'CO', 'Do someone a favor.'),
            cor("That doesn't do sense.", 'do', 'make', 'CO', 'Make sense.'),
            lis('Can you take a photo of us', 'CO', 'Take a photo.')
          ]
        }
      }
    },
    // ───────────────────────── B2.5 ─────────────────────────
    {
      code: 'B2.5',
      title: 'Orações relativas e preposição no final',
      recap: '<strong>Defining</strong> (sem vírgulas, essencial): who / that / which. <strong>Non-defining</strong> (entre vírgulas, extra): who / which, nunca "that". Preposição no fim é natural: <em>the tool <strong>that</strong> we rely <strong>on</strong></em>. <strong>Whose</strong> = cujo.',
      core: {
        title: 'Defina e acrescente informações',
        context: 'Você dá definições precisas e acrescenta informações extras em textos mais complexos.',
        contrast: 'Em português a preposição vem antes do pronome (<em>"a ferramenta <strong>da qual</strong> dependemos"</em>). No inglês natural ela costuma ir para o <strong>final</strong>: <em>The tool <strong>that</strong> we rely <strong>on</strong></em>; <em>The client I spoke <strong>to</strong></em> (bem mais natural na fala que "the tool on which we rely"). <strong>Defining</strong> (sem vírgula) identifica: <em>The engineer who fixed it</em>. <strong>Non-defining</strong> (com vírgulas) acrescenta: <em>Ana, who leads QA, ...</em>; aqui não se usa <em>that</em>. <strong>Whose</strong> = cujo(a), para pessoas e coisas: <em>a company whose revenue grew 40%</em>.',
        chunks: [
          ch('The tool (that) we rely on', 'A ferramenta da qual dependemos', 'This is the tool we rely on.', '/ðə tul ðæt wi rɪˈlaɪ ɑn/'),
          ch('The person I spoke to', 'A pessoa com quem falei', "She's the person I spoke to.", '/ðə ˈpɜrsən aɪ spoʊk tu/'),
          ch('A company whose...', 'Uma empresa cujo...', 'A company whose revenue grew 40%.', '/ə ˈkʌmpəni huz/'),
          ch('..., which means that...', '..., o que significa que...', 'The server is down, which means that we wait.', '/wɪtʃ minz ðæt/'),
          ch('The reason why...', 'O motivo pelo qual...', "That's the reason why I called.", '/ðə ˈrizən waɪ/'),
          ch('Everything (that) you need', 'Tudo de que você precisa', 'Here is everything you need.', '/ˈɛvriˌθɪŋ ju nid/')
        ],
        exercises: [
          fill('Complete: "That\'s the framework I was telling you ___."', 'about', 'SO', 'Tell someone about something: a preposição vai para o fim.'),
          mcq('Escolha: "Ana, ___ leads the QA team, will join us."', ['that', 'who', 'which'], 1, 'SO', 'Non-defining (entre vírgulas) sobre pessoa: who. Nunca "that".'),
          mcq('Escolha: "It\'s a startup ___ founders are Brazilian."', ['who', 'whose', "who's"], 1, 'SO', 'Posse: whose (cujos).'),
          cor('The client with who I spoke was angry.', 'who', 'whom', 'SO', 'Depois de preposição, formal: with whom. Natural: the client I spoke with.'),
          ord('Monte: "Esta é a ferramenta da qual dependemos."', 'This is the tool we rely on.', 'PT', 'Preposição no final, pronome omitido.'),
          lis('Here is everything you need', 'SO', 'Pronome relativo omitido (that).')
        ]
      },
      practice: {
        tech: {
          title: 'Explicando a arquitetura',
          context: 'Você explica a arquitetura do sistema para um novo dev, definindo cada parte.',
          chunks: [
            ch('The service that handles payments', 'O serviço que cuida dos pagamentos', 'This is the service that handles payments.', '/ðə ˈsɜrvɪs ðæt ˈhændəlz ˈpeɪmənts/'),
            ch('The library we depend on', 'A biblioteca da qual dependemos', 'The library we depend on is outdated.', '/ðə ˈlaɪˌbrɛri wi dɪˈpɛnd ɑn/'),
            ch('..., which is written in Go', '..., que é escrito em Go', 'The gateway, which is written in Go, is fast.', '/wɪtʃ ɪz ˈrɪtən ɪn ɡoʊ/'),
            ch('A module whose tests fail', 'Um módulo cujos testes falham', 'Avoid modules whose tests fail.', '/ə ˈmɑdʒul huz tɛsts feɪl/'),
            ch('Legacy code', 'Código legado', 'This is legacy code nobody wants to touch.', '/ˈlɛɡəsi koʊd/')
          ],
          exercises: [
            fill('Complete: "This is the API the mobile app talks ___."', 'to', 'SO', 'Talk to: preposição no fim.'),
            mcq('Escolha: "The gateway, ___ was rewritten last year, is stable now."', ['that', 'which', 'who'], 1, 'SO', 'Non-defining sobre coisa: which.'),
            cor('This is the bug who broke production.', 'who', 'that', 'SO', 'Coisa: that/which (who é para pessoas).', ['which']),
            lis('The library we depend on is outdated', 'SO', 'Preposição no fim.')
          ]
        },
        business: {
          title: 'Apresentando parceiros e clientes',
          context: 'Você apresenta à diretoria os parceiros e clientes de um novo mercado.',
          chunks: [
            ch('The partner we work with', 'O parceiro com quem trabalhamos', 'The partner we work with in Chile is reliable.', '/ðə ˈpɑrtnər wi wɜrk wɪð/'),
            ch('A client whose contract expires...', 'Um cliente cujo contrato vence...', 'A client whose contract expires in May.', '/ə ˈklaɪənt huz ˈkɑntrækt ɪkˈspaɪərz/'),
            ch('..., who joined us in 2022,', '..., que entrou em 2022,', 'Paula, who joined us in 2022, leads sales.', '/hu dʒɔɪnd ʌs ɪn ˌtwɛnti ˌtwɛnti ˈtu/'),
            ch('The market we are looking at', 'O mercado que estamos avaliando', 'The market we are looking at is Mexico.', '/ðə ˈmɑrkɪt wi ɑr ˈlʊkɪŋ æt/'),
            ch('Deliverable', 'Entregável', 'The deliverable we agreed on is late.', '/dɪˈlɪvərəbəl/')
          ],
          exercises: [
            fill('Complete: "This is the deliverable we agreed ___."', 'on', 'SO', 'Agree on: preposição no fim.'),
            mcq('Escolha: "We need a supplier ___ prices are stable."', ['who', 'whose', 'which'], 1, 'SO', 'Posse: whose.'),
            cor('Our CEO, that founded the company, will speak.', 'that', 'who', 'SO', 'Non-defining (entre vírgulas): who, nunca that.'),
            lis('The partner we work with in Chile is reliable', 'SO', 'Preposição no fim.')
          ]
        },
        travel: {
          title: 'Recomendando lugares',
          context: 'Você recomenda a um amigo lugares da sua última viagem.',
          chunks: [
            ch('The hotel we stayed at', 'O hotel em que ficamos', 'The hotel we stayed at was lovely.', '/ðə hoʊˈtɛl wi steɪd æt/'),
            ch('The guide who showed us around', 'O guia que nos mostrou a cidade', 'The guide who showed us around was funny.', '/ðə ɡaɪd hu ʃoʊd ʌs əˈraʊnd/'),
            ch('A town whose streets...', 'Uma cidade cujas ruas...', 'A town whose streets are full of art.', '/ə taʊn huz strits/'),
            ch('..., which was amazing', '..., o que foi incrível', 'We saw the sunrise, which was amazing.', '/wɪtʃ wʌz əˈmeɪzɪŋ/'),
            ch('The place I told you about', 'O lugar de que te falei', 'This is the place I told you about.', '/ðə pleɪs aɪ toʊld ju əˈbaʊt/')
          ],
          exercises: [
            fill('Complete: "The hostel we stayed ___ was cheap and clean."', 'at', 'SO', 'Stay at: preposição no fim.', ['in']),
            mcq('Escolha: "We visited Ouro Preto, ___ is a historic town."', ['that', 'which', 'who'], 1, 'SO', 'Non-defining: which.'),
            cor('The guide which showed us the city was great.', 'which', 'who', 'SO', 'Pessoa: who (ou that).', ['that']),
            lis('This is the place I told you about', 'SO', 'Tell you about: preposição no fim.')
          ]
        },
        academic: {
          title: 'Definições precisas no artigo',
          context: 'Você define conceitos e apresenta estudos anteriores com orações relativas.',
          chunks: [
            ch('A framework which explains...', 'Um modelo teórico que explica...', 'A framework which explains motivation.', '/ə ˈfreɪmˌwɜrk wɪtʃ ɪkˈspleɪnz/'),
            ch('Studies whose samples were small', 'Estudos cujas amostras eram pequenas', 'Studies whose samples were small were excluded.', '/ˈstʌdiz huz ˈsæmpəlz wɜr smɔl/'),
            ch('The theory on which this study is based', 'A teoria na qual este estudo se baseia', 'The theory on which this study is based is old.', '/ðə ˈθɪri ɑn wɪtʃ ðɪs ˈstʌdi ɪz beɪst/'),
            ch('Participants who completed...', 'Participantes que concluíram...', 'Only participants who completed both tests were included.', '/pɑrˈtɪsəpənts hu kəmˈplitɪd/'),
            ch('..., which suggests that...', '..., o que sugere que...', 'Scores rose, which suggests that it worked.', '/wɪtʃ səɡˈdʒɛsts ðæt/')
          ],
          exercises: [
            mcq('Escolha (registro formal): "The theory ___ this study is based is Vygotsky\'s."', ['on which', 'which on', 'that on'], 0, 'SO', 'No formal, a preposição pode vir antes de which: on which.'),
            fill('Complete: "We excluded studies ___ data were incomplete." (cujos)', 'whose', 'SO', 'Posse: whose.'),
            cor('Scores rose, what suggests that the method worked.', 'what', 'which', 'PT', '"O que" retomando a frase inteira: which (não "what").'),
            lis('Only participants who completed both tests were included', 'SO', 'Defining relative clause.')
          ]
        },
        pop: {
          title: 'Falando de personagens',
          context: 'Você descreve personagens e episódios para alguém que ainda não viu a série.',
          chunks: [
            ch('The character who...', 'O personagem que...', 'The character who dies first is my favorite.', '/ðə ˈkɛrɪktər hu/'),
            ch('The episode where...', 'O episódio em que...', 'The episode where they meet is great.', '/ði ˈɛpəˌsoʊd wɛr/'),
            ch('The actor whose voice...', 'O ator cuja voz...', 'The actor whose voice you love is in it.', '/ði ˈæktər huz vɔɪs/'),
            ch('The song I was talking about', 'A música de que eu estava falando', 'This is the song I was talking about.', '/ðə sɔŋ aɪ wʌz ˈtɔkɪŋ əˈbaʊt/'),
            ch('..., which is kind of sad', '..., o que é meio triste', 'He leaves the band, which is kind of sad.', '/wɪtʃ ɪz kaɪnd əv sæd/')
          ],
          exercises: [
            fill('Complete: "This is the game I was talking ___."', 'about', 'SO', 'Talk about: preposição no fim.'),
            mcq('Escolha: "She\'s the singer ___ album broke records."', ['who', 'whose', 'which'], 1, 'SO', 'Posse: whose.'),
            cor('The episode in where they fight is the best.', 'in where', 'where', 'SO', '"Where" já significa "em que": the episode where...', ['in which']),
            lis('The character who dies first is my favorite', 'SO', 'Who para pessoas.')
          ]
        }
      }
    }
  ],
  exam: {
    passScore: 75,
    questions: [
      ord('Passe para a passiva: "Engineers are currently upgrading the database."', 'The database is currently being upgraded by engineers.', 'TA', 'Passiva contínua: is being + particípio.'),
      fill('Complete com "leave": "The lights are off and the door is locked. Everyone ___ already."', 'must have left', 'TA', 'Dedução sobre o passado: must have left.', ["must've left"]),
      cor('She told that the project was delayed.', 'told', 'said', 'SO', '"Tell" exige a pessoa (told me/us). Sem a pessoa: said.', ['told me', 'told us']),
      mcq('Collocation: "We need to ___ more research before we ___ a final decision."', ['make / do', 'do / make', 'do / take'], 1, 'CO', 'Do research; make a decision.'),
      fill('Complete: "We ___ the files before formatting the drive." (should / back up)', 'should have backed up', 'TA', 'Arrependimento: should have + particípio.', ["should've backed up"]),
      fill('Relativa: "That\'s the framework I was telling you ___."', 'about', 'SO', 'Preposição no final: tell you about.'),
      mcq('O que significa "The report is comprehensive"?', ['O relatório é compreensivo.', 'O relatório é abrangente/completo.', 'O relatório é fácil de entender.'], 1, 'FF', '"Comprehensive" = abrangente (não "compreensivo", que é understanding).'),
      fill('Reescreva: "People say that this algorithm is unbeatable." → "This algorithm is said ___ unbeatable."', 'to be', 'SO', 'be said to be.'),
      fill('Collocation: "Don\'t ___ time arguing; let\'s focus on the solution."', 'waste', 'CO', 'Waste time.'),
      wr('Redija um breve relatório de incidente (5 linhas): o que aconteceu, o que deveria ter sido feito e o que está sendo feito agora.', [['was', 'were'], ['should have', "should've"], ['is being', 'are being', 'has been', 'have been']], 40, 'Yesterday at 3 PM the payment service was unavailable for 40 minutes. The problem was caused by an expired certificate. The certificate should have been renewed last week, but no alert was configured. A new certificate has been installed, and automatic alerts are being set up for all services.', 'TA', 'Precisa de: passado (was/were), "should have" e passiva atual (is being / has been...), com pelo menos 40 palavras.')
    ]
  }
};
