import { mcq, fill, ord, cor, lis, wr, ch, line, scene, steps, tr } from '../lib.mjs';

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
        scene: scene(
          'A gerente Kate revisa com o Diego o comunicado sobre a falha de ontem.',
          line('Kate', 'How should we start the statement about yesterday?', 'Como devemos começar o comunicado sobre ontem?'),
          line('Diego', 'Good news first: the issue has been resolved. The error was fixed yesterday.', 'Primeiro a boa notícia: o problema foi resolvido. O erro foi corrigido ontem.'),
          line('Kate', 'And the database?', 'E o banco de dados?'),
          line('Diego', 'The database is currently being upgraded by engineers. Measures are being taken to prevent it.', 'O banco está sendo atualizado pelos engenheiros neste momento. Medidas estão sendo tomadas para evitar isso.'),
          line('Kate', 'It should be noted that the data are partial. And the launch?', 'Deve-se notar que os dados são parciais. E o lançamento?'),
          line('Diego', 'It was decided that the launch would wait. The new version will be released next week.', 'Decidiu-se que o lançamento vai esperar. A nova versão será lançada na semana que vem.'),
          line('Kate', 'Great. The new model is said to be faster, too.', 'Ótimo. Dizem que o novo modelo também é mais rápido.')
        ),
        contrast: 'Em português usamos muito o "se" apassivador (<em>"Decidiu-se que..."</em>, <em>"Corrigiu-se o erro"</em>). Em inglês essa impessoalidade vem com <strong>It is/was + particípio + that</strong> (<em>It was decided that...</em>) ou trazendo o objeto para o início: <em>The bug <strong>was fixed</strong></em>. O verbo <strong>be</strong> carrega o tempo: <em>is being upgraded</em> (agora), <em>has been patched</em> (resultado), <em>will be released</em> (futuro). Estrutura de reportagem: <em>This algorithm <strong>is said to be</strong> unbeatable</em>.',
        chunks: [
          ch('It is widely believed that...', 'Acredita-se amplamente que...', 'It is widely believed that prices will fall.', '/ɪt ɪz ˈwaɪdli bɪˈlivd ðæt/'),
          ch('Measures are being taken to...', 'Medidas estão sendo tomadas para...', 'Measures are being taken to prevent it.', '/ˈmɛʒərz ɑr ˈbiɪŋ ˈteɪkən tu/'),
          ch('The issue has been resolved.', 'O problema foi resolvido.', 'Good news: the issue has been resolved.', '/ði ˈɪʃu hæz bɪn rɪˈzɑlvd/'),
          ch('It should be noted that...', 'Deve-se notar que...', 'It should be noted that the data are partial.', '/ɪt ʃʊd bi ˈnoʊtɪd ðæt/'),
          ch('It was decided that...', 'Decidiu-se que...', 'It was decided that the launch would wait.', '/ɪt wʌz dɪˈsaɪdɪd ðæt/'),
          ch('...is said to be...', '...dizem que é...', 'The new model is said to be faster.', '/ɪz sɛd tu bi/')
        ],
        exercises: steps({
          recognize: [
            mcq('Diego diz: "The error was fixed yesterday." Qual é o equivalente em português?', ['Corrigiu-se o erro ontem.', 'O erro corrigiu ontem.', 'Ele corrigiu o erro ontem.'], 0, 'PT', 'O "se" apassivador vira passiva com be + particípio.'),
            mcq('Kate diz: "The new model is said to be faster." Isso significa:', ['Dizem que o novo modelo é mais rápido.', 'O novo modelo disse que é mais rápido.', 'O novo modelo será mais rápido.'], 0, 'SO', 'be said to be = dizem que é.')
          ],
          build: ord('Monte a fala de Diego: "O banco está sendo atualizado pelos engenheiros neste momento."', 'The database is currently being upgraded by engineers.', 'TA', 'Passiva contínua: is being + particípio.'),
          gap: [
            fill('Complete a fala de Diego: "The new version will ___ next week." (verbo release, passiva)', 'be released', 'TA', 'Passiva no futuro: will be + particípio.'),
            lis('Measures are being taken to prevent it', 'TA', 'Passiva contínua: are being taken.')
          ],
          fix: cor('It was decide that the launch would wait.', 'decide', 'decided', 'TA', 'It was + particípio: decided.'),
          produce: wr('Desafio final: Kate pede: "Write two lines for a statement about a problem, without blaming anyone." Use a voz passiva (was/has been/is being + particípio).', [['was', 'were', 'has been', 'have been', 'is being', 'are being', 'will be'], ['fixed', 'resolved', 'identified', 'taken', 'restored', 'updated', 'upgraded', 'solved', 'released', 'informed']], 12, 'The issue was identified this morning. A fix has been deployed and all users will be informed.', 'TA', 'Passiva: be + particípio.')
        })
      },
      practice: {
        tech: {
          title: 'Relatório de incidente (post-mortem)',
          context: 'Você redige o post-mortem do incidente de ontem, sem culpar pessoas.',
          scene: scene(
            'A Priya dita ao Ken o post-mortem do incidente de ontem.',
            line('Priya', 'First line: the root cause was identified at 4 AM.', 'Primeira linha: a causa raiz foi identificada às 4h.'),
            line('Ken', 'And the fix?', 'E a correção?'),
            line('Priya', 'A patch has been deployed to all regions. The vulnerability has already been patched by the security team.', 'Um patch foi implantado em todas as regiões. A vulnerabilidade já foi corrigida pela equipe de segurança.'),
            line('Ken', 'Service was restored at 5:10 AM. Most users were not affected.', 'O serviço foi restabelecido às 5h10. A maioria dos usuários não foi afetada.'),
            line('Priya', 'Right now, all logs are being reviewed.', 'Neste momento, todos os logs estão sendo revisados.'),
            line('Ken', 'The post-mortem will be shared on Friday.', 'O post-mortem será compartilhado na sexta.')
          ),
          chunks: [
            ch('The root cause was identified.', 'A causa raiz foi identificada.', 'The root cause was identified at 4 AM.', '/ðə rut kɔz wʌz aɪˈdɛntəˌfaɪd/'),
            ch('A patch has been deployed.', 'Um patch foi implantado.', 'A patch has been deployed to all regions.', '/ə pætʃ hæz bɪn dɪˈplɔɪd/'),
            ch('Users were not affected.', 'Os usuários não foram afetados.', 'Most users were not affected.', '/ˈjuzərz wɜr nɑt əˈfɛktɪd/'),
            ch('Logs are being reviewed.', 'Os logs estão sendo revisados.', 'All logs are being reviewed.', '/lɔɡz ɑr ˈbiɪŋ rɪˈvjud/'),
            ch('Post-mortem', 'Análise pós-incidente', 'The post-mortem will be shared on Friday.', '/ˌpoʊst ˈmɔrtəm/')
          ],
          exercises: steps({
            recognize: mcq('Priya diz: "The vulnerability ___ by the security team." Qual forma ela usa?', ['has already been patched', 'was already patch', 'already has been patching'], 0, 'TA', 'Passiva no Present Perfect: has been + particípio.'),
            build: ord('Monte a fala de Priya: "A causa raiz foi identificada às 4h."', 'The root cause was identified at 4 AM.', 'TA', 'Passiva no passado.'),
            gap: [
              fill('Complete a fala de Ken: "Service was ___ at 5:10 AM." (verbo restore)', 'restored', 'TA', 'Passiva: was + particípio.'),
              lis('A patch has been deployed to all regions', 'TA', 'Passiva no Present Perfect.')
            ],
            fix: cor('Right now, all logs are being review.', 'review', 'reviewed', 'TA', 'Passiva contínua: being + particípio.'),
            produce: wr('Desafio final: Ken pede: "Write the summary of the incident in two lines." Use a passiva e não cite nomes de pessoas.', [['was', 'were', 'has been', 'have been', 'is being', 'are being', 'will be'], ['identified', 'deployed', 'restored', 'affected', 'reviewed', 'fixed', 'patched', 'shared']], 12, 'The outage was caused by a full disk. Service was restored in one hour and the logs are being reviewed.', 'TA', 'Post-mortem impessoal: passiva.')
          })
        },
        business: {
          title: 'Comunicado oficial aos acionistas',
          context: 'Você escreve um comunicado formal sobre uma reestruturação.',
          scene: scene(
            'A Clara revisa com o Mr. Hayes o comunicado sobre a reestruturação.',
            line('Clara', 'It has been decided that the plant will close.', 'Ficou decidido que a fábrica vai fechar.'),
            line('Mr. Hayes', 'And the employees?', 'E os funcionários?'),
            line('Clara', 'All employees will be notified today. All clients were informed by email yesterday.', 'Todos os funcionários serão notificados hoje. Todos os clientes foram informados por e-mail ontem.'),
            line('Mr. Hayes', 'What about the merger?', 'E a fusão?'),
            line('Clara', 'The deal is expected to close in Q3. Costs have been reduced by 15%.', 'Espera-se que o negócio feche no terceiro trimestre. Os custos foram reduzidos em 15%.'),
            line('Mr. Hayes', 'Good. Stakeholders will be informed on Monday.', 'Bom. As partes interessadas serão informadas na segunda.')
          ),
          chunks: [
            ch('It has been decided that...', 'Ficou decidido que...', 'It has been decided that the plant will close.', '/ɪt hæz bɪn dɪˈsaɪdɪd ðæt/'),
            ch('The deal is expected to close...', 'Espera-se que o negócio feche...', 'The deal is expected to close in May.', '/ðə dil ɪz ɪkˈspɛktɪd tu kloʊz/'),
            ch('Employees will be notified.', 'Os funcionários serão notificados.', 'All employees will be notified today.', '/ɪmˈplɔɪiz wɪl bi ˈnoʊtəˌfaɪd/'),
            ch('Costs have been reduced.', 'Os custos foram reduzidos.', 'Costs have been reduced by 15%.', '/kɔsts hæv bɪn rɪˈdust/'),
            ch('Stakeholders', 'Partes interessadas', 'Stakeholders will be informed.', '/ˈsteɪkˌhoʊldərz/')
          ],
          exercises: steps({
            recognize: mcq('Clara diz: "All clients ___ by email yesterday." Qual forma ela usa?', ['were informed', 'have informed', 'informed'], 0, 'TA', 'Passiva no passado: were + particípio.'),
            build: ord('Monte a fala de Clara: "Ficou decidido que a fábrica vai fechar."', 'It has been decided that the plant will close.', 'TA', 'Impessoal: It has been decided that...'),
            gap: [
              fill('Complete a fala de Clara: "The deal is expected ___ close in Q3."', 'to', 'SO', 'be expected to + verbo.'),
              lis('All employees will be notified today', 'TA', 'Passiva no futuro.')
            ],
            fix: cor('Costs have been reduce by 15%.', 'reduce', 'reduced', 'TA', 'Passiva: have been + particípio (reduced).'),
            produce: wr('Desafio final: Mr. Hayes pede: "Write two formal lines announcing a change in your company or team." Use a passiva ou "It has been decided that".', [['has been', 'have been', 'will be', 'was', 'were', 'is expected', 'it has been decided'], ['decided', 'informed', 'notified', 'reduced', 'expected', 'moved', 'changed', 'approved']], 12, 'It has been decided that the office will move in June. All employees will be informed this week.', 'TA', 'Comunicado formal: passiva.')
          })
        },
        travel: {
          title: 'Avisos e regulamentos',
          context: 'Você lê e escreve avisos de aeroporto e hotel, todos na voz passiva.',
          scene: scene(
            'No aeroporto e depois no hotel, a Paula ouve vários avisos.',
            line('Announcer', 'Passengers are requested to remain seated.', 'Solicita-se aos passageiros que permaneçam sentados.'),
            line('Agent', 'We regret that your flight has been cancelled. Refunds will be issued within 7 days.', 'Lamentamos, mas seu voo foi cancelado. Os reembolsos serão emitidos em até 7 dias.'),
            line('Paula', 'OK. I need a hotel for tonight, then.', 'Ok. Então preciso de um hotel para hoje.'),
            line('Receptionist', 'Welcome. Breakfast is served from 7 to 10.', 'Bem-vinda. O café da manhã é servido das 7 às 10.'),
            line('Receptionist', 'Smoking is not permitted in the rooms, and pets are not allowed in the hotel.', 'Não é permitido fumar nos quartos, e animais não são permitidos no hotel.')
          ),
          chunks: [
            ch('Passengers are requested to...', 'Solicita-se aos passageiros que...', 'Passengers are requested to remain seated.', '/ˈpæsəndʒərz ɑr rɪˈkwɛstɪd tu/'),
            ch('Smoking is not permitted.', 'Não é permitido fumar.', 'Smoking is not permitted in the rooms.', '/ˈsmoʊkɪŋ ɪz nɑt pərˈmɪtɪd/'),
            ch('Breakfast is served from...', 'O café é servido a partir das...', 'Breakfast is served from 6:30.', '/ˈbrɛkfəst ɪz sɜrvd frʌm/'),
            ch('Your flight has been cancelled.', 'Seu voo foi cancelado.', 'We regret that your flight has been cancelled.', '/jɔr flaɪt hæz bɪn ˈkænsəld/'),
            ch('Refunds will be issued.', 'Os reembolsos serão emitidos.', 'Refunds will be issued within 7 days.', '/ˈriˌfʌndz wɪl bi ˈɪʃud/')
          ],
          exercises: steps({
            recognize: mcq('A recepcionista diz: "Breakfast ___ from 7 to 10." Qual forma ela usa?', ['serves', 'is served', 'is serving'], 1, 'TA', 'Passiva no presente: is served.'),
            build: ord('Monte o aviso: "Solicita-se aos passageiros que permaneçam sentados."', 'Passengers are requested to remain seated.', 'TA', 'Aviso formal na passiva.'),
            gap: [
              fill('Complete a fala do agente: "Your flight has been ___." (verbo cancel)', 'cancelled', 'TA', 'Particípio: cancelled (canceled no inglês americano).', ['canceled']),
              lis('Refunds will be issued within seven days', 'TA', 'Passiva no futuro.')
            ],
            fix: cor('Pets are not allow in the hotel.', 'allow', 'allowed', 'TA', 'Passiva: are not allowed.'),
            produce: wr('Desafio final: a recepcionista pede: "Write two rules for a guest house sign." Use a passiva (is served, is not permitted, are not allowed...).', [['is', 'are', 'will be'], ['served', 'permitted', 'allowed', 'required', 'requested', 'included', 'provided', 'forbidden']], 10, 'Breakfast is served from 8 to 10. Loud music is not permitted after 10 PM.', 'TA', 'Avisos na passiva.')
          })
        },
        academic: {
          title: 'Seção de métodos',
          context: 'Você escreve a seção de métodos de um artigo, em linguagem impessoal.',
          scene: scene(
            'A Lívia mostra à Dr. Evans o rascunho da seção de métodos.',
            line('Dr. Evans', 'Read me the first lines of your methodology.', 'Leia para mim as primeiras linhas da sua metodologia.'),
            line('Lívia', 'Data were collected between 2023 and 2024.', 'Os dados foram coletados entre 2023 e 2024.'),
            line('Lívia', 'Participants were recruited online and were divided into two groups.', 'Os participantes foram recrutados online e divididos em dois grupos.'),
            line('Lívia', 'The survey was answered by 300 students. All interviews were transcribed verbatim.', 'O questionário foi respondido por 300 estudantes. Todas as entrevistas foram transcritas na íntegra.'),
            line('Dr. Evans', 'And the analysis?', 'E a análise?'),
            line('Lívia', 'The data were analyzed with R. It is argued that the effect is small.', 'Os dados foram analisados com R. Argumenta-se que o efeito é pequeno.')
          ),
          chunks: [
            ch('Data were collected...', 'Os dados foram coletados...', 'Data were collected between 2023 and 2024.', '/ˈdeɪtə wɜr kəˈlɛktɪd/'),
            ch('Participants were recruited...', 'Os participantes foram recrutados...', 'Participants were recruited online.', '/pɑrˈtɪsəpənts wɜr rɪˈkrutɪd/'),
            ch('It is argued that...', 'Argumenta-se que...', 'It is argued that the effect is small.', '/ɪt ɪz ˈɑrɡjud ðæt/'),
            ch('The interviews were transcribed.', 'As entrevistas foram transcritas.', 'All interviews were transcribed verbatim.', '/ði ˈɪntərˌvjuz wɜr trænˈskraɪbd/'),
            ch('Methodology', 'Metodologia', 'The methodology is described below.', '/ˌmɛθəˈdɑlədʒi/')
          ],
          exercises: steps({
            recognize: mcq('Como Lívia escreve "Os participantes foram divididos em dois grupos"?', ['Participants divided in two groups.', 'Participants were divided into two groups.', 'It divided participants in two groups.'], 1, 'PT', 'Passiva: were divided (into).'),
            build: ord('Monte a frase de Lívia: "Os dados foram coletados entre 2023 e 2024."', 'Data were collected between 2023 and 2024.', 'TA', 'Passiva no passado.'),
            gap: [
              fill('Complete a frase de Lívia: "The data were ___ with R." (verbo analyze)', 'analyzed', 'TA', 'Particípio: analyzed (analysed no britânico).', ['analysed']),
              lis('All interviews were transcribed verbatim', 'TA', 'Passiva no passado.')
            ],
            fix: cor('The survey was answer by 300 students.', 'answer', 'answered', 'TA', 'Passiva: was answered.'),
            produce: wr('Desafio final: Dr. Evans pede: "Describe in two lines how data were collected in a study or project you know." Use a passiva.', [['was', 'were'], ['collected', 'recruited', 'analyzed', 'analysed', 'interviewed', 'transcribed', 'divided', 'selected', 'asked', 'surveyed']], 12, 'Fifty employees were interviewed in May. The answers were analyzed with a spreadsheet.', 'TA', 'Métodos: passiva no passado.')
          })
        },
        pop: {
          title: 'Notícias do mundo pop',
          context: 'Você comenta notícias de cultura pop que usam muito a voz passiva.',
          scene: scene(
            'A Bia lê notícias de cultura pop para o Max.',
            line('Bia', 'Big news: the show was renewed for a third season!', 'Notícia boa: a série foi renovada para uma terceira temporada!'),
            line('Max', 'Nice! Where was it filmed?', 'Legal! Onde foi filmada?'),
            line('Bia', 'It was filmed in Iceland. And the movie was directed by a Brazilian.', 'Foi filmada na Islândia. E o filme foi dirigido por um brasileiro.'),
            line('Max', 'And my favourite game?', 'E o meu jogo favorito?'),
            line('Bia', 'Sorry. The game has been delayed again. But the trailer was leaked online.', 'Foi mal. O jogo foi adiado de novo. Mas o trailer vazou na internet.'),
            line('Max', 'It is rumored that the band will return. The band is said to be working on a new album.', 'Há rumores de que a banda vai voltar. Dizem que a banda está trabalhando num álbum novo.')
          ),
          chunks: [
            ch('The show was renewed.', 'A série foi renovada.', 'The show was renewed for a third season.', '/ðə ʃoʊ wʌz rɪˈnud/'),
            ch('It is rumored that...', 'Há rumores de que...', 'It is rumored that the band will return.', '/ɪt ɪz ˈrumərd ðæt/'),
            ch('The game has been delayed.', 'O jogo foi adiado.', 'The game has been delayed again.', '/ðə ɡeɪm hæz bɪn dɪˈleɪd/'),
            ch('It was filmed in...', 'Foi filmado em...', 'It was filmed in Iceland.', '/ɪt wʌz fɪlmd ɪn/'),
            ch('The trailer was leaked.', 'O trailer vazou.', 'The trailer was leaked online.', '/ðə ˈtreɪlər wʌz likt/')
          ],
          exercises: steps({
            recognize: mcq('Bia diz: "The trailer was leaked online." O que aconteceu?', ['O trailer vazou na internet.', 'O trailer foi lançado oficialmente.', 'O trailer foi apagado.'], 0, 'CO', 'Leak = vazar.'),
            build: ord('Monte a fala de Bia: "A série foi renovada para uma terceira temporada."', 'The show was renewed for a third season.', 'TA', 'Passiva no passado.'),
            gap: [
              fill('Complete a fala de Max: "The band is said ___ be working on a new album."', 'to', 'SO', 'be said to + verbo.'),
              lis('The game has been delayed again', 'TA', 'Passiva no Present Perfect.')
            ],
            fix: cor('And the movie was direct by a Brazilian.', 'direct', 'directed', 'TA', 'Passiva: was directed.'),
            produce: wr('Desafio final: Max pede: "Tell me one piece of news about a series, game or artist you like." Use a passiva.', [['was', 'were', 'has been', 'have been', 'is said', 'is rumored', 'will be'], ['renewed', 'filmed', 'delayed', 'leaked', 'released', 'directed', 'cancelled', 'canceled', 'announced', 'produced']], 10, 'The new album was released last Friday. It was produced in Los Angeles.', 'TA', 'Notícia na passiva.')
          })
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
        scene: scene(
          'Depois de perder um arquivo importante, a Nina conversa com o Caio no escritório.',
          line('Nina', 'The report is gone. We should have backed up the files before formatting the drive.', 'O relatório sumiu. Deveríamos ter feito backup dos arquivos antes de formatar o disco.'),
          line('Caio', 'I know. In hindsight, we should have waited.', 'Eu sei. Olhando para trás, deveríamos ter esperado.'),
          line('Nina', 'And I called Ana, but the call ended. The connection must have dropped.', 'E liguei para a Ana, mas a ligação caiu. A conexão deve ter caído.'),
          line('Caio', "She can't have seen the message. She was without her phone.", 'Ela não pode ter visto a mensagem. Estava sem celular.'),
          line('Nina', 'The lights are off and the door is locked. Everyone must have left already.', 'As luzes estão apagadas e a porta trancada. Todo mundo já deve ter ido embora.'),
          line('Caio', "Sorry, I shouldn't have said it was your fault. That could have been a disaster for both of us.", 'Desculpa, eu não deveria ter dito que foi culpa sua. Isso poderia ter sido um desastre para nós dois.')
        ),
        contrast: 'Em português, "deveria ter feito" e "deve ter acontecido" usam infinitivo composto. Em inglês: <strong>modal + have + particípio</strong>. <strong>Should have done</strong> = deveria ter feito (crítica/arrependimento). <strong>Must have happened</strong> = deve ter acontecido (dedução quase certa). <strong>Could have been</strong> = poderia ter sido (possibilidade que não se realizou). <strong>Can\'t have</strong> = não pode ter (dedução negativa). Na fala, <em>should have</em> soa "should\'ve" (/ʃʊdəv/), nunca "should of".',
        chunks: [
          ch('We should have tested this earlier.', 'Deveríamos ter testado isso antes.', 'We should have tested this earlier.', '/wi ʃʊdəv ˈtɛstɪd ðɪs ˈɜrliər/'),
          ch('The connection must have dropped.', 'A conexão deve ter caído.', 'The call ended. The connection must have dropped.', '/ðə kəˈnɛkʃən mʌstəv drɑpt/'),
          ch('That could have been a disaster.', 'Isso poderia ter sido um desastre.', 'That could have been a disaster.', '/ðæt kʊdəv bɪn ə dɪˈzæstər/'),
          ch("She can't have known.", 'Ela não pode ter sabido.', "She can't have known about it.", '/ʃi kænt həv noʊn/'),
          ch('I shouldn\'t have said that.', 'Eu não deveria ter dito aquilo.', "Sorry, I shouldn't have said that.", '/aɪ ˈʃʊdənt həv sɛd ðæt/'),
          ch('In hindsight', 'Olhando para trás', 'In hindsight, we should have waited.', '/ɪn ˈhaɪndˌsaɪt/')
        ],
        exercises: steps({
          recognize: [
            mcq('Nina diz: "The connection must have dropped." Isso é:', ['uma dedução sobre o passado', 'uma obrigação', 'um arrependimento'], 0, 'TA', 'must have + particípio = dedução quase certa.'),
            mcq('Caio diz: "That could have been a disaster." Como fica em português?', ['Isso poderia ter sido um desastre.', 'Isso pode ser um desastre.', 'Isso deve ter sido um desastre.'], 0, 'TA', 'Possibilidade não realizada: could have been.')
          ],
          build: ord('Monte a fala de Caio: "Olhando para trás, deveríamos ter esperado."', 'In hindsight, we should have waited.', 'TA', 'Arrependimento: should have + particípio.'),
          gap: [
            fill('Complete a fala de Nina: "Everyone ___ already." (dedução, verbo leave)', 'must have left', 'TA', 'Dedução sobre o passado: must have + particípio.', ["must've left"]),
            lis('She can not have seen the message', 'TA', 'Dedução negativa: can\'t have + particípio.')
          ],
          fix: cor('We should of backed up the files before formatting the drive.', 'should of', 'should have', 'TA', '"Should of" é erro de escrita (vem do som). O certo: should have.'),
          produce: wr('Desafio final: Caio pergunta: "What is something you should have done differently last year?" Responda em inglês com should have e could have.', [['should have', "should've", "shouldn't have"], ['could have', "could've", 'must have', 'might have']], 12, 'I should have studied more for the exam. I could have asked my friends for help.', 'TA', 'Arrependimento e alternativa: should/could have + particípio.')
        })
      },
      practice: {
        tech: {
          title: 'Retrospectiva da sprint',
          context: 'Na retrospectiva, o time analisa o que deu errado e deduz as causas.',
          scene: scene(
            'Na retrospectiva da sprint, a Priya e o Leo analisam o que deu errado.',
            line('Priya', 'The tests failed in production. We should have added more tests.', 'Os testes falharam em produção. Deveríamos ter adicionado mais testes.'),
            line('Leo', 'And someone should have reviewed the PR before merging.', 'E alguém deveria ter revisado o PR antes do merge.'),
            line('Priya', "The logs are empty, so the cron job can't have run.", 'Os logs estão vazios, então o cron job não pode ter rodado.'),
            line('Leo', 'And the login failed this morning. The cache must have expired overnight.', 'E o login falhou hoje de manhã. O cache deve ter expirado durante a noite.'),
            line('Priya', 'We lost an hour, but it could have been worse.', 'Perdemos uma hora, mas poderia ter sido pior.'),
            line('Leo', "OK. Here are the lessons learned.", 'Ok. Aqui estão as lições aprendidas.')
          ),
          chunks: [
            ch('We should have added more tests.', 'Deveríamos ter adicionado mais testes.', 'We should have added more tests.', '/wi ʃʊdəv ˈædɪd mɔr tɛsts/'),
            ch('The cache must have expired.', 'O cache deve ter expirado.', 'The cache must have expired overnight.', '/ðə kæʃ mʌstəv ɪkˈspaɪərd/'),
            ch('It could have been worse.', 'Poderia ter sido pior.', 'We lost an hour, but it could have been worse.', '/ɪt kʊdəv bɪn wɜrs/'),
            ch("The script can't have run.", 'O script não pode ter rodado.', "The logs are empty, so the script can't have run.", '/ðə skrɪpt kænt həv rʌn/'),
            ch('Lessons learned', 'Lições aprendidas', 'Here are the lessons learned.', '/ˈlɛsənz lɜrnd/')
          ],
          exercises: steps({
            recognize: mcq('Priya diz: "The logs are empty, so the cron job ___." Qual forma ela usa?', ["can't have run", "should have run", "must run"], 0, 'TA', 'Dedução negativa: can\'t have run.'),
            build: ord('Monte a fala de Priya: "Deveríamos ter adicionado mais testes."', 'We should have added more tests.', 'TA', 'should have + particípio.'),
            gap: [
              fill('Complete a fala de Leo: "Someone ___ the PR before merging." (deveria ter, verbo review)', 'should have reviewed', 'TA', 'should have + particípio.', ["should've reviewed"]),
              lis('The cache must have expired overnight', 'TA', 'Dedução: must have.')
            ],
            fix: cor('The cache must has expired overnight.', 'has', 'have', 'TA', 'Modal + have (nunca "has").'),
            produce: wr('Desafio final: Leo pede: "Write one lesson learned from a problem you had with technology." Use should have ou must have.', [['should have', "should've", 'must have', "must've", 'could have', "can't have"]], 10, 'I should have saved my work before the update. The battery must have died.', 'TA', 'Modal + have + particípio.')
          })
        },
        business: {
          title: 'Por que perdemos o cliente?',
          context: 'A diretoria analisa a perda de um grande cliente.',
          scene: scene(
            'A Clara e o Peter analisam por que perderam um grande cliente.',
            line('Clara', 'They signed with the competitor. They must have found a cheaper option.', 'Eles assinaram com o concorrente. Devem ter encontrado uma opção mais barata.'),
            line('Peter', 'It might have been the price.', 'Pode ter sido o preço.'),
            line('Clara', 'We could have offered a discount.', 'Poderíamos ter oferecido um desconto.'),
            line('Peter', 'And we should have listened to their complaints.', 'E deveríamos ter ouvido as reclamações deles.'),
            line('Clara', 'True. We should have called them as soon as the problem started.', 'Verdade. Deveríamos ter ligado para eles assim que o problema começou.'),
            line('Peter', 'Our churn rate went up this quarter.', 'Nossa taxa de perda de clientes subiu neste trimestre.')
          ),
          chunks: [
            ch('We should have listened to them.', 'Deveríamos tê-los ouvido.', 'We should have listened to their complaints.', '/wi ʃʊdəv ˈlɪsənd tu ðɛm/'),
            ch('They must have found a cheaper option.', 'Devem ter encontrado opção mais barata.', 'They must have found a cheaper option.', '/ðeɪ mʌstəv faʊnd ə ˈtʃipər ˈɑpʃən/'),
            ch('We could have offered a discount.', 'Poderíamos ter oferecido desconto.', 'We could have offered a discount.', '/wi kʊdəv ˈɔfərd ə ˈdɪskaʊnt/'),
            ch('It might have been the price.', 'Pode ter sido o preço.', 'It might have been the price.', '/ɪt maɪtəv bɪn ðə praɪs/'),
            ch('Churn', 'Perda de clientes', 'Our churn rate went up.', '/tʃɜrn/')
          ],
          exercises: steps({
            recognize: mcq('Clara diz: "They must have found a cheaper option." Como fica em português?', ['Eles devem ter encontrado uma opção mais barata.', 'Eles devem encontrar uma opção mais barata.', 'Eles deveriam ter encontrado uma opção mais barata.'], 0, 'TA', 'Dedução: must have found.'),
            build: ord('Monte a fala de Peter: "Deveríamos ter ouvido as reclamações deles."', 'We should have listened to their complaints.', 'TA', 'Arrependimento: should have.'),
            gap: [
              fill('Complete a fala de Clara: "We ___ them as soon as the problem started." (deveríamos ter, verbo call)', 'should have called', 'TA', 'should have + particípio.', ["should've called"]),
              lis('It might have been the price', 'TA', 'Possibilidade: might have been.')
            ],
            fix: cor('We could have offer a discount.', 'offer', 'offered', 'TA', 'could have + particípio.'),
            produce: wr('Desafio final: Peter pergunta: "What could we have done to keep the client?" Responda em inglês com could have e should have.', [['could have', "could've"], ['should have', "should've"]], 12, 'We could have offered a better price. We should have visited them more often.', 'TA', 'Alternativas: could have / should have.')
          })
        },
        travel: {
          title: 'O que deu errado na viagem',
          context: 'Você e um amigo analisam por que perderam o voo de conexão.',
          scene: scene(
            'Em Madri, a Joana e a Paula perderam o voo de conexão.',
            line('Joana', 'We had a missed connection. We should have left the hotel earlier.', 'Perdemos a conexão. Deveríamos ter saído do hotel mais cedo.'),
            line('Paula', 'We could have taken the train instead.', 'Poderíamos ter pegado o trem em vez disso.'),
            line('Joana', 'And we should have booked a direct flight.', 'E deveríamos ter reservado um voo direto.'),
            line('Paula', 'Oh no, my phone! I must have left it in the taxi.', 'Ah, não, meu celular! Devo ter deixado no táxi.'),
            line('Joana', "Let's call the taxi office. It's 5 PM. They can't have closed already.", 'Vamos ligar para a central de táxi. São 17h. Não podem ter fechado já.')
          ),
          chunks: [
            ch('We should have left earlier.', 'Deveríamos ter saído mais cedo.', 'We should have left the hotel earlier.', '/wi ʃʊdəv lɛft ˈɜrliər/'),
            ch('I must have left it in the taxi.', 'Devo ter deixado no táxi.', 'My phone! I must have left it in the taxi.', '/aɪ mʌstəv lɛft ɪt ɪn ðə ˈtæksi/'),
            ch('We could have taken the train.', 'Poderíamos ter pegado o trem.', 'We could have taken the train instead.', '/wi kʊdəv ˈteɪkən ðə treɪn/'),
            ch("They can't have closed already.", 'Não podem ter fechado já.', "It's 5 PM. They can't have closed already.", '/ðeɪ kænt həv kloʊzd ɔlˈrɛdi/'),
            ch('Missed connection', 'Conexão perdida', 'We had a missed connection in Madrid.', '/mɪst kəˈnɛkʃən/')
          ],
          exercises: steps({
            recognize: mcq('Paula não acha o celular. Ela diz: "I ___ it in the taxi." Qual forma?', ['must have left', 'should leave', 'must leave'], 0, 'TA', 'Dedução: must have left.'),
            build: ord('Monte a fala de Joana: "Deveríamos ter saído do hotel mais cedo."', 'We should have left the hotel earlier.', 'TA', 'should have + particípio.'),
            gap: [
              fill('Complete a fala de Joana: "We ___ a direct flight." (deveríamos ter, verbo book)', 'should have booked', 'TA', 'should have + particípio.', ["should've booked"]),
              lis('They can not have closed already', 'TA', 'Dedução negativa.')
            ],
            fix: cor('We could have took the train instead.', 'took', 'taken', 'TA', 'Particípio de take: taken.'),
            produce: wr('Desafio final: Paula pergunta: "Have you ever had a problem on a trip? What should you have done?" Responda em inglês com should have.', [['should have', "should've", 'could have', "could've"]], 10, 'I missed a bus in Chile. I should have checked the schedule.', 'TA', 'should have + particípio.')
          })
        },
        academic: {
          title: 'Limitações do estudo',
          context: 'Na seção de limitações, você reconhece o que poderia ter sido feito diferente.',
          scene: scene(
            'O Omar discute as limitações do estudo com a Dr. Evans.',
            line('Dr. Evans', 'What is the main limitation of the study?', 'Qual é a principal limitação do estudo?'),
            line('Omar', 'A larger sample would have increased power.', 'Uma amostra maior teria aumentado o poder estatístico.'),
            line('Omar', 'And the results may have been affected by fatigue. The tests were very long.', 'E os resultados podem ter sido afetados pelo cansaço. Os testes eram muito longos.'),
            line('Dr. Evans', 'Item 4 had strange answers.', 'O item 4 teve respostas estranhas.'),
            line('Omar', 'Some participants must have misunderstood item 4.', 'Alguns participantes devem ter entendido mal o item 4.'),
            line('Dr. Evans', 'We could have controlled for age, and we should have included a control group.', 'Poderíamos ter controlado a idade, e deveríamos ter incluído um grupo de controle.')
          ),
          chunks: [
            ch('A larger sample would have...', 'Uma amostra maior teria...', 'A larger sample would have increased power.', '/ə ˈlɑrdʒər ˈsæmpəl wʊdəv/'),
            ch('The results may have been affected by...', 'Os resultados podem ter sido afetados por...', 'The results may have been affected by fatigue.', '/ðə rɪˈzʌlts meɪ həv bɪn əˈfɛktɪd baɪ/'),
            ch('Participants must have misunderstood...', 'Os participantes devem ter entendido mal...', 'Some participants must have misunderstood item 4.', '/pɑrˈtɪsəpənts mʌstəv ˌmɪsʌndərˈstʊd/'),
            ch('We could have controlled for...', 'Poderíamos ter controlado...', 'We could have controlled for age.', '/wi kʊdəv kənˈtroʊld fɔr/'),
            ch('Limitation', 'Limitação', 'This is the main limitation of the study.', '/ˌlɪməˈteɪʃən/')
          ],
          exercises: steps({
            recognize: mcq('Omar diz: "the results may have been affected by fatigue." Como fica em português?', ['Os resultados podem ter sido afetados pelo cansaço.', 'Os resultados vão ser afetados pelo cansaço.', 'Os resultados afetaram o cansaço.'], 0, 'TA', 'Possibilidade no passado (passiva): may have been + particípio.'),
            build: ord('Monte a fala de Dr. Evans: "Poderíamos ter controlado a idade."', 'We could have controlled for age.', 'TA', 'could have + particípio.'),
            gap: [
              fill('Complete a fala de Dr. Evans: "We ___ a control group." (deveríamos ter, verbo include)', 'should have included', 'TA', 'should have + particípio.', ["should've included"]),
              lis('A larger sample would have increased power', 'TA', 'would have + particípio.')
            ],
            fix: cor('Some participants can have misunderstood item 4.', 'can', 'must', 'TA', 'Dedução no passado: must/may/might have (não "can have").', ['may', 'might', 'could']),
            produce: wr('Desafio final: Dr. Evans pede: "Write one limitation of a project or study you did." Use could have, should have ou may have been.', [['could have', 'should have', 'may have', 'might have', 'would have']], 10, 'We should have interviewed more people. The results may have been affected by the short time.', 'TA', 'Limitações: modal + have + particípio.')
          })
        },
        pop: {
          title: 'Fofoca e arrependimento',
          context: 'Você e amigos comentam a final de um reality e decisões ruins dos participantes.',
          scene: scene(
            'A Bia e o Max comentam a final do reality da noite passada.',
            line('Bia', 'Come on, he should have won!', 'Fala sério, ele deveria ter ganhado!'),
            line('Max', 'I know! You should have voted for him!', 'Eu sei! Você deveria ter votado nele!'),
            line('Bia', 'She cried a lot. She must have been so nervous.', 'Ela chorou muito. Deve ter ficado muito nervosa.'),
            line('Max', 'No way he did that on live TV! It could have ended differently.', 'Não acredito que ele fez isso ao vivo! Poderia ter terminado diferente.'),
            line('Bia', "I shouldn't have watched the spoilers! And I shouldn't have eaten so much popcorn.", 'Eu não deveria ter visto os spoilers! E não deveria ter comido tanta pipoca.')
          ),
          chunks: [
            ch('He should have won!', 'Ele deveria ter ganhado!', 'Come on, he should have won!', '/hi ʃʊdəv wʌn/'),
            ch('She must have been nervous.', 'Ela deve ter ficado nervosa.', 'She must have been so nervous.', '/ʃi mʌstəv bɪn ˈnɜrvəs/'),
            ch('I shouldn\'t have watched the spoilers.', 'Não devia ter visto os spoilers.', "I shouldn't have watched the spoilers!", '/aɪ ˈʃʊdənt həv wɑtʃt ðə ˈspɔɪlərz/'),
            ch('It could have ended differently.', 'Poderia ter terminado diferente.', 'It could have ended differently.', '/ɪt kʊdəv ˈɛndɪd ˈdɪfərəntli/'),
            ch('No way he did that!', 'Não acredito que ele fez isso!', 'No way he did that on live TV!', '/noʊ weɪ hi dɪd ðæt/')
          ],
          exercises: steps({
            recognize: mcq('Bia diz que a participante chorou muito: "She ___ so nervous." Qual forma ela usa?', ['must have been', 'should have been', 'must be'], 0, 'TA', 'Dedução sobre o passado: must have been.'),
            build: ord('Monte a fala de Max: "Poderia ter terminado diferente."', 'It could have ended differently.', 'TA', 'could have + particípio.'),
            gap: [
              fill('Complete a fala de Max: "You ___ for him!" (deveria ter, verbo vote)', 'should have voted', 'TA', 'should have + particípio.', ["should've voted"]),
              lis('He should have won', 'TA', 'should have + particípio.')
            ],
            fix: cor("And I shouldn't have eat so much popcorn.", 'eat', 'eaten', 'TA', 'Particípio de eat: eaten.'),
            produce: wr('Desafio final: Max pergunta: "What is something you shouldn\'t have done this week?" Responda em inglês com shouldn\'t have ou should have.', [["shouldn't have", 'should not have', 'should have', "should've"]], 8, "I shouldn't have stayed up so late. I should have gone to bed early.", 'TA', 'Arrependimento: should/shouldn\'t have + particípio.')
          })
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
        scene: scene(
          'Depois da ligação com um fornecedor, o Mark repassa tudo para a Júlia.',
          line('Júlia', 'So, what did the supplier say?', 'E então, o que o fornecedor disse?'),
          line('Mark', 'He said that he was busy this week, but he told me that the report was ready.', 'Ele disse que estava ocupado esta semana, mas me disse que o relatório estava pronto.'),
          line('Mark', 'They told us they would deliver it on Friday.', 'Eles nos disseram que entregariam na sexta.'),
          line('Júlia', 'Did they ask anything?', 'Eles perguntaram alguma coisa?'),
          line('Mark', 'Yes. They asked whether we could start earlier. And she asked me where I worked before.', 'Sim. Perguntaram se poderíamos começar mais cedo. E ela me perguntou onde eu trabalhava antes.'),
          line('Mark', 'He mentioned that prices would rise. According to the client, it was urgent.', 'Ele mencionou que os preços subiriam. Segundo o cliente, era urgente.'),
          line('Júlia', 'OK. Anything else?', 'Ok. Mais alguma coisa?'),
          line('Mark', 'She asked me to send the file today.', 'Ela me pediu para enviar o arquivo hoje.')
        ),
        contrast: 'Quando o verbo introdutório está no passado (<em>said, told, mentioned</em>), os tempos <strong>recuam um passo</strong> (backshift): <em>"I am ready"</em> → <em>He said he <strong>was</strong> ready</em>; <em>"We will deliver it"</em> → <em>They told us they <strong>would</strong> deliver it</em>; <em>"I finished"</em> → <em>She said she <strong>had finished</strong></em>. Atenção: <strong>say</strong> não leva a pessoa direto (<em>He said <s>me</s> that...</em> é erro; use <em>said to me</em>), enquanto <strong>tell exige a pessoa</strong> (<em>He told me that...</em>, nunca "He told that"). Perguntas indiretas não invertem: <em>She asked where I <strong>worked</strong></em>.',
        chunks: [
          ch('He said (that)...', 'Ele disse que...', 'He said that he was busy.', '/hi sɛd ðæt/'),
          ch('She told me (that)...', 'Ela me disse que...', 'She told me that the report was ready.', '/ʃi toʊld mi ðæt/'),
          ch('They asked whether...', 'Eles perguntaram se...', 'They asked whether we could start earlier.', '/ðeɪ æskt ˈwɛðər/'),
          ch('He mentioned that...', 'Ele mencionou que...', 'He mentioned that prices would rise.', '/hi ˈmɛnʃənd ðæt/'),
          ch('She asked me to...', 'Ela me pediu para...', 'She asked me to send the file.', '/ʃi æskt mi tu/'),
          ch('According to...', 'Segundo...', 'According to the client, it was urgent.', '/əˈkɔrdɪŋ tu/')
        ],
        exercises: steps({
          recognize: [
            mcq('O fornecedor disse: "We will deliver it on Friday." Como o Mark repassa?', ['They told us they will deliver it.', 'They told us they would deliver it.', 'They said us they would deliver it.'], 1, 'TA', 'Backshift: will → would. Tell + pessoa.'),
            mcq('A cliente perguntou: "Where did you work before?" Como o Mark repassa?', ['She asked me where I worked before.', 'She asked me where did I work before.', 'She asked me where do I work before.'], 0, 'SO', 'Pergunta indireta não inverte e recua o tempo.')
          ],
          build: ord('Monte a fala de Mark: "Ela me pediu para enviar o arquivo hoje."', 'She asked me to send the file today.', 'SO', 'Pedido indireto: asked + pessoa + to.'),
          gap: [
            fill('O fornecedor disse "I am busy". Complete a fala de Mark: "He said that he ___ busy this week."', 'was', 'TA', 'Backshift: am → was.'),
            lis('They asked whether we could start earlier', 'SO', 'Pergunta indireta: whether/if.')
          ],
          fix: cor('He said me that he was busy this week.', 'said me', 'told me', 'SO', 'Say + pessoa não existe; use told me (ou said to me).', ['said to me', 'said']),
          produce: wr('Desafio final: Júlia pergunta: "What did your boss, teacher or a friend tell you recently?" Repasse 2 coisas em inglês com said/told.', [['said', 'told', 'asked', 'mentioned'], ['was', 'were', 'would', 'had', 'could', 'to']], 12, 'My boss told me that the project was late. She asked me to work on Saturday.', 'TA', 'Reported speech: said/told + backshift.')
        })
      },
      practice: {
        tech: {
          title: 'Repassando o feedback do cliente',
          context: 'Depois da call com o cliente, você repassa os pedidos dele ao time no Slack.',
          scene: scene(
            'Depois da call com o cliente, o Rafa repassa tudo para a Priya.',
            line('Priya', 'How was the call with the client?', 'Como foi a call com o cliente?'),
            line('Rafa', 'The client said the app was slow on Android.', 'O cliente disse que o app estava lento no Android.'),
            line('Rafa', 'He asked us to prioritize the search bug. He sent three feature requests.', 'Ele pediu para priorizarmos o bug da busca. Mandou três pedidos de funcionalidade.'),
            line('Priya', 'Did he ask about the deadline?', 'Ele perguntou sobre o prazo?'),
            line('Rafa', 'Yes, he asked if we could fix it that day. And his team told us they would test it tomorrow.', 'Sim, perguntou se poderíamos corrigir naquele dia. E a equipe dele nos disse que testariam amanhã.'),
            line('Rafa', 'Their tech lead wanted to know if the API was stable. She said the build was broken on their side.', 'A líder técnica deles queria saber se a API estava estável. Ela disse que o build estava quebrado do lado deles.')
          ),
          chunks: [
            ch('The client said the app was slow.', 'O cliente disse que o app estava lento.', 'The client said the app was slow on Android.', '/ðə ˈklaɪənt sɛd ði æp wʌz sloʊ/'),
            ch('He asked us to prioritize...', 'Ele pediu para priorizarmos...', 'He asked us to prioritize the search bug.', '/hi æskt ʌs tu praɪˈɔrəˌtaɪz/'),
            ch('They told us they would test it.', 'Disseram que testariam.', 'They told us they would test it tomorrow.', '/ðeɪ toʊld ʌs ðeɪ wʊd tɛst ɪt/'),
            ch('She wanted to know if...', 'Ela queria saber se...', 'She wanted to know if the API was stable.', '/ʃi ˈwɑntɪd tu noʊ ɪf/'),
            ch('Feature request', 'Pedido de funcionalidade', 'He sent three feature requests.', '/ˈfitʃər rɪˈkwɛst/')
          ],
          exercises: steps({
            recognize: mcq('O cliente perguntou: "Can you fix it today?" Como Rafa repassa?', ['He asked if we could fix it that day.', 'He asked can we fix it today.', 'He asked if could we fix it today.'], 0, 'SO', 'Pergunta indireta: if + sujeito + verbo; can → could; today → that day.'),
            build: ord('Monte a fala de Rafa: "Ele pediu para priorizarmos o bug da busca."', 'He asked us to prioritize the search bug.', 'SO', 'asked + pessoa + to.'),
            gap: [
              fill('A líder disse: "The build is broken." Complete a fala de Rafa: "She said the build ___ broken on their side."', 'was', 'TA', 'Backshift: is → was.'),
              lis('They told us they would test it tomorrow', 'TA', 'will → would.')
            ],
            fix: cor('The client told that the app was slow on Android.', 'told', 'said', 'SO', 'Sem a pessoa, use said (ou told us).', ['told us', 'told me']),
            produce: wr('Desafio final: Priya pede: "Post a summary on Slack of what a client or user asked you." Use asked us to / said that.', [['said', 'asked', 'told', 'wanted to know'], ['was', 'were', 'would', 'could', 'to']], 10, 'The user said the login was slow. She asked us to add a dark mode.', 'SO', 'Reported speech no Slack.')
          })
        },
        business: {
          title: 'Resumo da reunião com o diretor',
          context: 'Você envia à equipe um resumo do que o diretor disse na reunião.',
          scene: scene(
            'O Tiago conta ao Peter o que a diretora disse na reunião.',
            line('Peter', 'I missed the meeting. What did the director say?', 'Perdi a reunião. O que a diretora disse?'),
            line('Tiago', 'The director said that the budget was approved.', 'A diretora disse que o orçamento foi aprovado.'),
            line('Tiago', 'But she made it clear that we had to cut costs.', 'Mas ela deixou claro que tínhamos que cortar custos.'),
            line('Peter', 'And the new hires?', 'E as novas contratações?'),
            line('Tiago', 'The CEO promised he would hire two people. He told us that sales were down.', 'O CEO prometeu que contrataria duas pessoas. Ele nos disse que as vendas tinham caído.'),
            line('Tiago', 'The investors wanted to know when we would launch. Here are the action items.', 'Os investidores queriam saber quando lançaríamos. Aqui estão os itens de ação.')
          ),
          chunks: [
            ch('The director said that...', 'O diretor disse que...', 'The director said that the budget was approved.', '/ðə dəˈrɛktər sɛd ðæt/'),
            ch('She made it clear that...', 'Ela deixou claro que...', 'She made it clear that we had to cut costs.', '/ʃi meɪd ɪt klɪr ðæt/'),
            ch('He promised he would...', 'Ele prometeu que...', 'He promised he would hire two people.', '/hi ˈprɑmɪst hi wʊd/'),
            ch('They wanted to know when...', 'Queriam saber quando...', 'They wanted to know when we would launch.', '/ðeɪ ˈwɑntɪd tu noʊ wɛn/'),
            ch('Action items', 'Itens de ação', 'Here are the action items from the meeting.', '/ˈækʃən ˈaɪtəmz/')
          ],
          exercises: steps({
            recognize: mcq('Os investidores perguntaram: "When will you launch?" Como Tiago repassa?', ['They wanted to know when will we launch.', 'They wanted to know when we would launch.', 'They wanted to know when would we launch.'], 1, 'SO', 'Sem inversão; will → would.'),
            build: ord('Monte a fala de Tiago: "Ela deixou claro que tínhamos que cortar custos."', 'She made it clear that we had to cut costs.', 'TA', 'Reported speech com backshift.'),
            gap: [
              fill('O CEO disse: "I will hire two people." Complete: "The CEO promised he ___ hire two people."', 'would', 'TA', 'Backshift: will → would.'),
              lis('The director said that the budget was approved', 'TA', 'said that + passado.')
            ],
            fix: cor('He told to us that sales were down.', 'told to us', 'told us', 'SO', 'Tell + pessoa direto, sem "to".', ['said to us', 'said']),
            produce: wr('Desafio final: Peter pede: "Send me the main points of the last meeting you had." Escreva 2 frases com said/told/promised.', [['said', 'told', 'promised', 'made it clear', 'mentioned', 'asked'], ['was', 'were', 'would', 'had', 'could']], 12, 'The manager said that the deadline was in May. She promised she would hire an intern.', 'TA', 'Resumo em reported speech.')
          })
        },
        travel: {
          title: 'O que a companhia aérea disse',
          context: 'Você conta à família o que o atendente disse sobre o voo cancelado.',
          scene: scene(
            'A Paula liga para a mãe e conta o que a atendente disse sobre o voo.',
            line('Mom', 'What happened at the airport?', 'O que aconteceu no aeroporto?'),
            line('Paula', 'The agent said that the flight was full. Then she said the next flight left at 6.', 'A atendente disse que o voo estava lotado. Depois disse que o próximo voo saía às 6.'),
            line('Paula', 'She told us to wait at gate 9.', 'Ela nos disse para esperar no portão 9.'),
            line('Mom', 'Did they help you?', 'Eles ajudaram vocês?'),
            line('Paula', 'Yes. Another agent asked if we had any bags. They promised they would rebook us.', 'Sim. Outro atendente perguntou se tínhamos malas. Prometeram nos remarcar.'),
            line('Paula', 'He asked if I had a reservation for a hotel, too.', 'Ele perguntou se eu tinha reserva de hotel também.')
          ),
          chunks: [
            ch('The agent said that...', 'O atendente disse que...', 'The agent said that the flight was full.', '/ði ˈeɪdʒənt sɛd ðæt/'),
            ch('She told us to wait.', 'Ela nos disse para esperar.', 'She told us to wait at gate 9.', '/ʃi toʊld ʌs tu weɪt/'),
            ch('He asked if we had...', 'Ele perguntou se tínhamos...', 'He asked if we had any bags.', '/hi æskt ɪf wi hæd/'),
            ch('They promised they would rebook us.', 'Prometeram nos remarcar.', 'They promised they would rebook us.', '/ðeɪ ˈprɑmɪst ðeɪ wʊd riˈbʊk ʌs/'),
            ch('Rebook', 'Remarcar', 'Can you rebook me on the next flight?', '/riˈbʊk/')
          ],
          exercises: steps({
            recognize: mcq('O atendente perguntou: "Do you have a reservation?" Como Paula repassa?', ['He asked if I had a reservation.', 'He asked do I have a reservation.', 'He asked if did I have a reservation.'], 0, 'SO', 'Pergunta sim/não indireta: if + sujeito + verbo no passado.'),
            build: ord('Monte a fala de Paula: "Prometeram nos remarcar."', 'They promised they would rebook us.', 'TA', 'will → would.'),
            gap: [
              fill('A atendente disse: "The next flight leaves at 6." Complete: "She said the next flight ___ at 6."', 'left', 'TA', 'Backshift: leaves → left.'),
              lis('She told us to wait at gate nine', 'SO', 'told + pessoa + to.')
            ],
            fix: cor('The agent said us to wait at gate 9.', 'said us', 'told us', 'SO', 'Ordem a alguém: told us to...'),
            produce: wr('Desafio final: a mãe pergunta: "What did the hotel or airline tell you on your last trip?" Responda em inglês com said/told.', [['said', 'told', 'asked', 'promised'], ['was', 'were', 'would', 'had', 'to']], 10, 'The receptionist told me that breakfast was free. She said the room would be ready at 2.', 'TA', 'Reported speech.')
          })
        },
        academic: {
          title: 'Citando outros autores',
          context: 'Você relata, no seu texto, o que outros pesquisadores afirmaram.',
          scene: scene(
            'A Lívia explica ao Omar como vai citar outros autores na revisão.',
            line('Omar', 'What do the main authors say?', 'O que os principais autores dizem?'),
            line('Lívia', 'Smith (2020) argued that the effect was small.', 'Smith (2020) argumentou que o efeito era pequeno.'),
            line('Lívia', 'The authors of the second study claimed that the model was robust.', 'Os autores do segundo estudo afirmaram que o modelo era robusto.'),
            line('Omar', 'And Lee?', 'E o Lee?'),
            line('Lívia', 'Lee stated that the method was flawed. Other researchers reported that scores had improved.', 'Lee afirmou que o método era falho. Outros pesquisadores relataram que as notas tinham melhorado.'),
            line('Lívia', 'And Park suggested that further research was needed.', 'E Park sugeriu que mais pesquisas eram necessárias.')
          ),
          chunks: [
            ch('Smith (2020) argued that...', 'Smith (2020) argumentou que...', 'Smith (2020) argued that the effect was small.', '/smɪθ ˈɑrɡjud ðæt/'),
            ch('The authors claimed that...', 'Os autores afirmaram que...', 'The authors claimed that the model was robust.', '/ði ˈɔθərz kleɪmd ðæt/'),
            ch('She suggested that...', 'Ela sugeriu que...', 'She suggested that further research was needed.', '/ʃi səɡˈdʒɛstɪd ðæt/'),
            ch('They reported that...', 'Eles relataram que...', 'They reported that scores had improved.', '/ðeɪ rɪˈpɔrtɪd ðæt/'),
            ch('Further research', 'Pesquisas futuras', 'Further research is needed.', '/ˈfɜrðər ˈrisɜrtʃ/')
          ],
          exercises: steps({
            recognize: mcq('Lívia diz: "Smith (2020) argued that the effect was small." "Argued" aqui significa:', ['defendeu (com argumentos)', 'brigou', 'perguntou'], 0, 'FF', '"Argue" = defender um argumento (não "brigar" neste contexto).'),
            build: ord('Monte a fala de Lívia: "Os autores afirmaram que o modelo era robusto."', 'The authors claimed that the model was robust.', 'TA', 'Reported speech acadêmico.'),
            gap: [
              fill('Os pesquisadores escreveram: "Scores have improved." Complete: "They reported that scores ___ improved."', 'had', 'TA', 'Backshift: have → had.'),
              lis('Park suggested that further research was needed', 'TA', 'suggested that + passado.')
            ],
            fix: cor('Lee told that the method was flawed.', 'told', 'stated', 'SO', '"Tell" exige pessoa. Em texto acadêmico: stated / argued / said.', ['said', 'argued', 'claimed']),
            produce: wr('Desafio final: Omar pede: "Report what an expert, article or teacher said about a topic you like." Use argued/claimed/said that.', [['argued', 'claimed', 'said', 'stated', 'suggested', 'reported'], ['was', 'were', 'would', 'had', 'could']], 10, 'A recent article claimed that remote work was good for productivity.', 'TA', 'Verbos de citação + backshift.')
          })
        },
        pop: {
          title: 'Ele disse o quê?',
          context: 'Você conta para um amigo o que outra pessoa falou numa entrevista ou numa conversa.',
          scene: scene(
            'A Bia conta ao Max o que a cantora falou numa entrevista.',
            line('Bia', 'Did you see the interview? She said she was tired of touring.', 'Você viu a entrevista? Ela disse que estava cansada de fazer turnê.'),
            line('Max', 'Really? Will she stop?', 'Sério? Ela vai parar?'),
            line('Bia', 'No! She said she would release a new album. Apparently, her guitarist said he would quit.', 'Não! Ela disse que lançaria um álbum novo. Pelo jeito, o guitarrista disse que ia sair.'),
            line('Max', "And Leo? He loves her.", 'E o Leo? Ele ama ela.'),
            line('Bia', 'He told me not to watch the trailer. He told me not to tell anyone the secret, too.', 'Ele me disse para não ver o trailer. Também me disse para não contar o segredo a ninguém.'),
            line('Bia', 'Then he asked me what I thought of the show. And he was like, "No way!"', 'Depois me perguntou o que eu achava do show. E ele foi tipo: "Não acredito!"')
          ),
          chunks: [
            ch('She said she was tired of...', 'Ela disse que estava cansada de...', 'She said she was tired of touring.', '/ʃi sɛd ʃi wʌz ˈtaɪərd əv/'),
            ch('He told me not to...', 'Ele me disse para não...', 'He told me not to watch the trailer.', '/hi toʊld mi nɑt tu/'),
            ch('She asked me what...', 'Ela me perguntou o que...', 'She asked me what I thought of the show.', '/ʃi æskt mi wʌt/'),
            ch('Apparently...', 'Pelo jeito... / Parece que...', 'Apparently, he said he would quit.', '/əˈpɛrəntli/'),
            ch('He was like, "..."', 'Ele foi tipo, "..."', 'And he was like, "No way!"', '/hi wʌz laɪk/')
          ],
          exercises: steps({
            recognize: mcq('Leo disse: "Don\'t tell anyone!" Como Bia repassa?', ['He told me not tell anyone.', 'He told me not to tell anyone.', "He told me don't tell anyone."], 1, 'SO', 'Ordem negativa indireta: told me not to...'),
            build: ord('Monte a fala de Bia: "Ele me disse para não ver o trailer."', 'He told me not to watch the trailer.', 'SO', 'told + pessoa + not to.'),
            gap: [
              fill('A cantora disse: "I will release a new album." Complete: "She said she ___ release a new album."', 'would', 'TA', 'will → would.'),
              lis('She said she was tired of touring', 'TA', 'am → was.')
            ],
            fix: cor('Then he asked me what did I think of the show.', 'did I think', 'I thought', 'SO', 'Pergunta indireta não inverte: what I thought.'),
            produce: wr('Desafio final: Max pergunta: "What did your favourite artist or a friend say recently?" Conte em inglês com said/told.', [['said', 'told', 'asked'], ['was', 'were', 'would', 'had', 'not to', 'to']], 10, 'My friend told me that she was moving to Lisbon. She said she would visit me in July.', 'TA', 'Reported speech informal.')
          })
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
        scene: scene(
          'Numa reunião sobre a compra de um sistema novo, a Nina e o Caio decidem os próximos passos.',
          line('Nina', 'We need to do more research before we make a final decision.', 'Precisamos pesquisar mais antes de tomarmos uma decisão final.'),
          line('Caio', 'Can I ask a question? Are we making progress?', 'Posso fazer uma pergunta? Estamos fazendo progresso?'),
          line('Nina', "Yes, we're making good progress. But it's too early to draw a conclusion.", 'Sim, estamos avançando bem. Mas é cedo demais para tirar uma conclusão.'),
          line('Caio', 'Sorry, I made a mistake in the report yesterday.', 'Desculpa, cometi um erro no relatório ontem.'),
          line('Nina', "No problem. Let's not waste time arguing; let's focus on the solution.", 'Sem problema. Não vamos perder tempo discutindo; vamos focar na solução.'),
          line('Caio', 'And the vendor offers a discount until Friday. We shouldn\'t miss this opportunity.', 'E o fornecedor oferece desconto até sexta. Não devíamos perder essa oportunidade.')
        ),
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
        exercises: steps({
          recognize: [
            tr(mcq('Nina diz: "We need to ___ more research before we ___ a final decision." Quais verbos?', ['make / do', 'do / make', 'do / do'], 1, 'CO', 'Do research; make a decision.'), 'Precisamos pesquisar mais antes de tomarmos uma decisão final.'),
            mcq('Caio diz: "We shouldn\'t miss this opportunity." "Miss" aqui significa:', ['perder (deixar passar)', 'sentir falta', 'errar o alvo'], 0, 'CO', 'Perder algo que passa (chance, voo): miss.')
          ],
          build: ord('Monte a fala de Nina: "É cedo demais para tirar uma conclusão."', "It's too early to draw a conclusion.", 'CO', 'Draw a conclusion.'),
          gap: [
            fill('Complete a fala de Nina: "Let\'s not ___ time arguing."', 'waste', 'CO', 'Desperdiçar tempo: waste time.'),
            lis('Can I ask a question', 'PT', '"Fazer uma pergunta" = ask a question.')
          ],
          fix: cor('Sorry, I did a mistake in the report yesterday.', 'did', 'made', 'CO', 'Make a mistake.'),
          produce: wr('Desafio final: Caio pergunta: "What decisions or progress have you made this month?" Responda em inglês com 2 collocations (make a decision, make progress, do research, waste time, miss an opportunity).', [['make', 'made', 'making'], ['decision', 'progress', 'research', 'mistake', 'time', 'opportunity', 'effort']], 10, "I made a decision to change jobs. I did a lot of research and I'm making good progress.", 'CO', 'Collocations com make/do.')
        })
      },
      practice: {
        tech: {
          title: 'Collocations do mundo dev',
          context: 'Code reviews e reuniões técnicas têm suas próprias combinações fixas.',
          scene: scene(
            'No code review, a Priya e o Rafa conversam sobre o prazo.',
            line('Priya', 'Did you run the tests? Please run the tests locally before you push.', 'Você rodou os testes? Por favor, rode os testes localmente antes de dar push.'),
            line('Rafa', 'Yes. I also raised an issue on GitHub about the login.', 'Sim. Também abri uma issue no GitHub sobre o login.'),
            line('Priya', "Honestly, we can't meet the deadline this week.", 'Sinceramente, não vamos conseguir cumprir o prazo esta semana.'),
            line('Rafa', 'We made a trade-off between speed and cost.', 'Fizemos uma escolha entre velocidade e custo.'),
            line('Priya', "Next sprint, let's pay off some technical debt.", 'Na próxima sprint, vamos quitar um pouco da dívida técnica.')
          ),
          chunks: [
            ch('Run a test', 'Rodar um teste', 'Run the tests before you push.', '/rʌn ə tɛst/'),
            ch('Raise an issue', 'Levantar um problema', 'I raised an issue on GitHub.', '/reɪz ən ˈɪʃu/'),
            ch('Meet a deadline', 'Cumprir um prazo', "We can't meet the deadline.", '/mit ə ˈdɛdˌlaɪn/'),
            ch('Pay off technical debt', 'Quitar dívida técnica', "Let's pay off some technical debt.", '/peɪ ɔf ˈtɛknɪkəl dɛt/'),
            ch('Make a trade-off', 'Fazer uma escolha de compromisso', 'We made a trade-off between speed and cost.', '/meɪk ə ˈtreɪdˌɔf/')
          ],
          exercises: steps({
            recognize: mcq('Priya diz: "we can\'t meet the deadline." "Meet the deadline" significa:', ['cumprir o prazo', 'conhecer o prazo', 'marcar o prazo'], 0, 'CO', 'Meet a deadline = cumprir um prazo.'),
            build: ord('Monte a fala de Rafa: "Fizemos uma escolha entre velocidade e custo."', 'We made a trade-off between speed and cost.', 'CO', 'Make a trade-off.'),
            gap: [
              fill('Complete a fala de Priya: "Please ___ the tests locally before you push."', 'run', 'CO', 'Run a test.'),
              lis('Let us pay off some technical debt', 'CO', 'Pay off technical debt.')
            ],
            fix: cor('Yes. I also opened a question on GitHub about the login.', 'opened a question', 'raised an issue', 'CO', 'No GitHub se abre/levanta uma "issue": raise (ou open) an issue.', ['opened an issue']),
            produce: wr('Desafio final: Rafa pergunta: "How is your current project going?" Responda em inglês com 2 collocations (meet a deadline, run tests, raise an issue, make a trade-off).', [['meet', 'run', 'raise', 'raised', 'made', 'make', 'pay off'], ['deadline', 'test', 'tests', 'issue', 'trade-off', 'debt', 'progress']], 10, "We are making good progress, but we can't meet the deadline. I raised an issue about the budget.", 'CO', 'Collocations de tecnologia.')
          })
        },
        business: {
          title: 'Collocations de negócios',
          context: 'Em reuniões e e-mails, você usa as combinações que soam profissionais.',
          scene: scene(
            'A Clara conta ao Mr. Hayes como foi o trimestre.',
            line('Mr. Hayes', 'How was the quarter?', 'Como foi o trimestre?'),
            line('Clara', 'Great. We closed the deal with the Japanese client yesterday.', 'Ótimo. Fechamos o negócio com o cliente japonês ontem.'),
            line('Clara', 'After two weeks, we reached an agreement on price.', 'Depois de duas semanas, chegamos a um acordo sobre o preço.'),
            line('Mr. Hayes', 'Did the company make a profit this year?', 'A empresa teve lucro este ano?'),
            line('Clara', 'Yes, we made a profit. Now we do business with ten countries.', 'Sim, tivemos lucro. Agora fazemos negócios com dez países.'),
            line('Mr. Hayes', "Good. Let's set a realistic goal for next year.", 'Bom. Vamos definir uma meta realista para o ano que vem.')
          ),
          chunks: [
            ch('Do business with', 'Fazer negócios com', 'We do business with ten countries.', '/du ˈbɪznəs wɪð/'),
            ch('Close a deal', 'Fechar um negócio', 'We closed the deal yesterday.', '/kloʊz ə dil/'),
            ch('Set a goal', 'Definir uma meta', "Let's set a realistic goal.", '/sɛt ə ɡoʊl/'),
            ch('Reach an agreement', 'Chegar a um acordo', 'We reached an agreement.', '/ritʃ ən əˈɡrimənt/'),
            ch('Make a profit', 'Ter lucro', 'We made a profit this year.', '/meɪk ə ˈprɑfɪt/')
          ],
          exercises: steps({
            recognize: mcq('Como Clara diz "chegamos a um acordo"?', ['We arrived at an agreement.', 'We reached an agreement.', 'We made an agreement arrive.'], 1, 'CO', 'Reach an agreement.'),
            build: ord('Monte a fala de Mr. Hayes: "Vamos definir uma meta realista."', "Let's set a realistic goal.", 'CO', 'Set a goal.'),
            gap: [
              fill('Complete a pergunta de Mr. Hayes: "Did the company ___ a profit this year?"', 'make', 'CO', 'Make a profit.'),
              lis('We closed the deal with the Japanese client yesterday', 'CO', 'Close a deal.')
            ],
            fix: cor('Now we make business with ten countries.', 'make', 'do', 'CO', 'Do business.'),
            produce: wr('Desafio final: Mr. Hayes pergunta: "What are your goals for next year?" Responda em inglês com 2 collocations (set a goal, make a profit, close a deal, do business, reach an agreement).', [['set', 'make', 'close', 'do', 'reach'], ['goal', 'profit', 'deal', 'business', 'agreement']], 10, 'I want to set a clear goal for my team. We need to close three big deals.', 'CO', 'Collocations de negócios.')
          })
        },
        travel: {
          title: 'Collocations de viagem',
          context: 'Reservas, voos e passeios: as combinações que todo viajante usa.',
          scene: scene(
            'Em Paris, a Paula e a Joana planejam o dia.',
            line('Paula', 'I made a reservation for 8 PM at a nice restaurant.', 'Fiz uma reserva para as 20h num restaurante legal.'),
            line('Joana', "Great. Let's take a tour of the old town this morning.", 'Ótimo. Vamos fazer um passeio guiado pela cidade velha de manhã.'),
            line('Paula', 'Yesterday we went sightseeing all day. My feet hurt!', 'Ontem passeamos o dia todo. Meus pés doem!'),
            line('Joana', 'And remember: tomorrow we have to catch a flight at 6 AM.', 'E lembra: amanhã temos que pegar um voo às 6h.'),
            line('Paula', 'Yes. Last time we missed the connection in Paris and we missed the bus too.', 'Sim. Da última vez perdemos a conexão em Paris e perdemos o ônibus também.')
          ),
          chunks: [
            ch('Make a reservation', 'Fazer uma reserva', 'I made a reservation for 8 PM.', '/meɪk ə ˌrɛzərˈveɪʃən/'),
            ch('Catch a flight', 'Pegar um voo', 'I have to catch a flight at 6.', '/kætʃ ə flaɪt/'),
            ch('Take a tour', 'Fazer um passeio guiado', "Let's take a tour of the old town.", '/teɪk ə tʊr/'),
            ch('Go sightseeing', 'Passear / fazer turismo', 'We went sightseeing all day.', '/ɡoʊ ˈsaɪtˌsiɪŋ/'),
            ch('Miss the connection', 'Perder a conexão', 'We missed the connection in Paris.', '/mɪs ðə kəˈnɛkʃən/')
          ],
          exercises: steps({
            recognize: mcq('Como Paula diz "fiz uma reserva"?', ['I did a reservation.', 'I made a reservation.', 'I took a reservation.'], 1, 'CO', 'Make a reservation.'),
            build: ord('Monte a fala de Joana: "Vamos fazer um passeio guiado pela cidade velha."', "Let's take a tour of the old town.", 'CO', 'Take a tour.'),
            gap: [
              fill('Complete a fala de Joana: "Tomorrow we have to ___ a flight at 6 AM." (pegar)', 'catch', 'CO', 'Catch a flight/bus/train.', ['take']),
              lis('Yesterday we went sightseeing all day', 'CO', 'Go sightseeing.')
            ],
            fix: cor('Last time we lost the connection in Paris.', 'lost', 'missed', 'CO', 'Perder um transporte: miss.'),
            produce: wr('Desafio final: Joana pergunta: "What did you do on your last trip?" Responda em inglês com 2 collocations (make a reservation, catch a flight, take a tour, go sightseeing, miss).', [['made', 'make', 'caught', 'catch', 'took', 'take', 'went', 'go', 'missed', 'miss'], ['reservation', 'flight', 'tour', 'sightseeing', 'bus', 'train', 'connection']], 10, 'We went sightseeing in Rio. I made a reservation at a famous restaurant.', 'CO', 'Collocations de viagem.')
          })
        },
        academic: {
          title: 'Collocations acadêmicas',
          context: 'Você revisa seu artigo para usar as combinações típicas da escrita acadêmica.',
          scene: scene(
            'O Omar apresenta o resumo do artigo à Dr. Evans.',
            line('Omar', 'We conducted a study in 2024 with 200 teachers.', 'Realizamos um estudo em 2024 com 200 professores.'),
            line('Dr. Evans', 'What did you find?', 'O que vocês descobriram?'),
            line('Omar', 'Context plays a key role. Motivation also plays a key role in learning.', 'O contexto desempenha um papel-chave. A motivação também desempenha um papel-chave na aprendizagem.'),
            line('Omar', 'We drew two conclusions from the data.', 'Tiramos duas conclusões dos dados.'),
            line('Dr. Evans', 'Good. These results raise a question about older students.', 'Bom. Esses resultados levantam uma questão sobre alunos mais velhos.'),
            line('Omar', 'Yes. This study sheds light on the issue, but more work is needed.', 'Sim. Este estudo lança luz sobre a questão, mas é preciso mais trabalho.')
          ),
          chunks: [
            ch('Conduct a study', 'Realizar um estudo', 'We conducted a study in 2024.', '/kənˈdʌkt ə ˈstʌdi/'),
            ch('Draw conclusions', 'Tirar conclusões', 'We can draw two conclusions.', '/drɔ kənˈkluʒənz/'),
            ch('Raise a question', 'Levantar uma questão', 'These results raise a question.', '/reɪz ə ˈkwɛstʃən/'),
            ch('Play a role', 'Desempenhar um papel', 'Context plays a key role.', '/pleɪ ə roʊl/'),
            ch('Shed light on', 'Esclarecer / lançar luz sobre', 'This study sheds light on the issue.', '/ʃɛd laɪt ɑn/')
          ],
          exercises: steps({
            recognize: mcq('Omar diz: "We conducted a study." Por que não "realized a study"?', ['"Realize" significa perceber, não realizar.', '"Realize" é informal demais.', 'As duas formas estão certas.'], 0, 'FF', '"Realize" = perceber. Use conduct/carry out.'),
            build: ord('Monte a fala de Omar: "Tiramos duas conclusões dos dados."', 'We drew two conclusions from the data.', 'CO', 'Draw conclusions.'),
            gap: [
              fill('Complete a fala de Omar: "Motivation also ___ a key role in learning." (desempenha)', 'plays', 'CO', 'Play a role.'),
              lis('This study sheds light on the issue', 'CO', 'Shed light on.')
            ],
            fix: cor('We did two conclusions from the data.', 'did', 'drew', 'CO', 'Draw conclusions (passado: drew).'),
            produce: wr('Desafio final: Dr. Evans pede: "Summarize a study, report or class project in two lines." Use 2 collocations (conduct a study, draw conclusions, play a role, raise a question, shed light on).', [['conducted', 'conduct', 'drew', 'draw', 'plays', 'play', 'raise', 'raises', 'shed', 'sheds'], ['study', 'conclusion', 'conclusions', 'role', 'question', 'light']], 10, 'We conducted a survey with our clients. The results shed light on why they leave.', 'CO', 'Collocations acadêmicas.')
          })
        },
        pop: {
          title: 'Collocations do dia a dia',
          context: 'Em conversas casuais, algumas combinações denunciam o "inglês traduzido".',
          scene: scene(
            'A Bia e o Max se encontram antes de um show.',
            line('Bia', 'Hey! Can you do me a favor?', 'Ei! Você pode me fazer um favor?'),
            line('Max', 'Sure. What is it?', 'Claro. O que é?'),
            line('Bia', 'Can you take a photo of us in front of the stage?', 'Pode tirar uma foto da gente na frente do palco?'),
            line('Max', 'Of course! Did you come with friends from the gym?', 'Claro! Você veio com amigos da academia?'),
            line('Bia', 'Yes, I made friends at the gym last year.', 'Sim, fiz amigos na academia no ano passado.'),
            line('Max', "That makes sense. Have fun at the concert!", 'Faz sentido. Divirta-se no show!')
          ),
          chunks: [
            ch('Make friends', 'Fazer amigos', 'I made friends at the gym.', '/meɪk frɛndz/'),
            ch('Take a photo', 'Tirar uma foto', 'Can you take a photo of us?', '/teɪk ə ˈfoʊtoʊ/'),
            ch('Have fun', 'Divertir-se', 'Have fun at the concert!', '/hæv fʌn/'),
            ch('Do me a favor', 'Faça-me um favor', 'Can you do me a favor?', '/du mi ə ˈfeɪvər/'),
            ch('Make sense', 'Fazer sentido', 'That makes sense.', '/meɪk sɛns/')
          ],
          exercises: steps({
            recognize: mcq('Como Bia pede "tirar uma foto"?', ['take a photo', 'remove a photo', 'make a picture out'], 0, 'PT', 'Take a photo (não "remove").'),
            build: ord('Monte a fala de Bia: "Fiz amigos na academia."', 'I made friends at the gym.', 'CO', 'Make friends.'),
            gap: [
              fill('Complete a fala de Bia: "Can you ___ me a favor?"', 'do', 'CO', 'Do someone a favor.'),
              lis('Have fun at the concert', 'CO', 'Have fun.')
            ],
            fix: cor("That does sense. Have fun at the concert!", 'does', 'makes', 'CO', 'Make sense.'),
            produce: wr('Desafio final: Max pergunta: "What did you do last weekend?" Responda em inglês com 2 collocations (have fun, take photos, make friends, do a favor, make sense).', [['had', 'have', 'took', 'take', 'made', 'make', 'did', 'do'], ['fun', 'photo', 'photos', 'friends', 'favor', 'sense']], 10, 'I went to a party and had a lot of fun. I took photos with my cousins.', 'CO', 'Collocations casuais.')
          })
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
        scene: scene(
          'No primeiro dia do Diego, a Kate apresenta a empresa e as ferramentas.',
          line('Kate', 'Welcome, Diego! Here is everything you need for your first week.', 'Bem-vindo, Diego! Aqui está tudo de que você precisa na primeira semana.'),
          line('Kate', "This is the tool we rely on for every project. That's the framework I was telling you about.", 'Esta é a ferramenta da qual dependemos em todo projeto. Esse é o framework de que eu estava te falando.'),
          line('Diego', 'And who is the woman in the meeting room?', 'E quem é a mulher na sala de reunião?'),
          line('Kate', "That's Ana. Ana, who leads the QA team, will join us later. She's the person I spoke to about your access.", 'É a Ana. A Ana, que lidera a equipe de QA, vai se juntar a nós depois. Ela é a pessoa com quem falei sobre o seu acesso.'),
          line('Diego', 'Great. And our biggest client?', 'Ótimo. E o nosso maior cliente?'),
          line('Kate', "It's a startup whose founders are Brazilian, a company whose revenue grew 40% last year.", 'É uma startup cujos fundadores são brasileiros, uma empresa cuja receita cresceu 40% no ano passado.'),
          line('Kate', "The server is down today, which means that we wait. That's the reason why I called you late.", 'O servidor está fora do ar hoje, o que significa que vamos esperar. Esse é o motivo pelo qual te liguei tarde.')
        ),
        contrast: 'Em português a preposição vem antes do pronome (<em>"a ferramenta <strong>da qual</strong> dependemos"</em>). No inglês natural ela costuma ir para o <strong>final</strong>: <em>The tool <strong>that</strong> we rely <strong>on</strong></em>; <em>The client I spoke <strong>to</strong></em> (bem mais natural na fala que "the tool on which we rely"). <strong>Defining</strong> (sem vírgula) identifica: <em>The engineer who fixed it</em>. <strong>Non-defining</strong> (com vírgulas) acrescenta: <em>Ana, who leads QA, ...</em>; aqui não se usa <em>that</em>. <strong>Whose</strong> = cujo(a), para pessoas e coisas: <em>a company whose revenue grew 40%</em>.',
        chunks: [
          ch('The tool (that) we rely on', 'A ferramenta da qual dependemos', 'This is the tool we rely on.', '/ðə tul ðæt wi rɪˈlaɪ ɑn/'),
          ch('The person I spoke to', 'A pessoa com quem falei', "She's the person I spoke to.", '/ðə ˈpɜrsən aɪ spoʊk tu/'),
          ch('A company whose...', 'Uma empresa cujo...', 'A company whose revenue grew 40%.', '/ə ˈkʌmpəni huz/'),
          ch('..., which means that...', '..., o que significa que...', 'The server is down, which means that we wait.', '/wɪtʃ minz ðæt/'),
          ch('The reason why...', 'O motivo pelo qual...', "That's the reason why I called.", '/ðə ˈrizən waɪ/'),
          ch('Everything (that) you need', 'Tudo de que você precisa', 'Here is everything you need.', '/ˈɛvriˌθɪŋ ju nid/')
        ],
        exercises: steps({
          recognize: [
            mcq('Kate diz: "Ana, ___ leads the QA team, will join us later." Qual pronome?', ['that', 'who', 'which'], 1, 'SO', 'Non-defining (entre vírgulas) sobre pessoa: who. Nunca "that".'),
            mcq('Kate diz: "a startup ___ founders are Brazilian." Qual pronome?', ['who', 'whose', "who's"], 1, 'SO', 'Posse: whose (cujos).')
          ],
          build: ord('Monte a fala de Kate: "Esta é a ferramenta da qual dependemos."', 'This is the tool we rely on.', 'PT', 'Preposição no final, pronome omitido.'),
          gap: [
            fill('Complete a fala de Kate: "That\'s the framework I was telling you ___."', 'about', 'SO', 'Tell someone about something: a preposição vai para o fim.'),
            lis('Here is everything you need for your first week', 'SO', 'Pronome relativo omitido (that).')
          ],
          fix: cor('The server is down today, what means that we wait.', 'what', 'which', 'PT', '"O que" retomando a frase inteira: which (não "what").'),
          produce: wr('Desafio final: Diego pede: "Describe a person you work or study with and a tool you rely on." Use who/whose/which e uma preposição no final.', [['who', 'whose', 'which', 'that'], ['on', 'with', 'about', 'to', 'for', 'at']], 12, 'Marta is the colleague who helps me every day. Excel is the tool we rely on for reports.', 'SO', 'Relativas + preposição no fim.')
        })
      },
      practice: {
        tech: {
          title: 'Explicando a arquitetura',
          context: 'Você explica a arquitetura do sistema para um novo dev, definindo cada parte.',
          scene: scene(
            'A Priya explica a arquitetura do sistema para o novo dev, o Leo.',
            line('Priya', 'This is the service that handles payments.', 'Este é o serviço que cuida dos pagamentos.'),
            line('Priya', 'The gateway, which is written in Go, is fast. It was rewritten last year.', 'O gateway, que é escrito em Go, é rápido. Foi reescrito no ano passado.'),
            line('Leo', 'And this one?', 'E este aqui?'),
            line('Priya', 'This is the API the mobile app talks to. The library we depend on is outdated.', 'Esta é a API com a qual o app conversa. A biblioteca da qual dependemos está desatualizada.'),
            line('Priya', 'Avoid modules whose tests fail. This is legacy code nobody wants to touch.', 'Evite módulos cujos testes falham. Isto é código legado que ninguém quer mexer.'),
            line('Leo', 'And that ticket?', 'E aquele ticket?'),
            line('Priya', "That's the bug that broke production last week.", 'Esse é o bug que derrubou a produção semana passada.')
          ),
          chunks: [
            ch('The service that handles payments', 'O serviço que cuida dos pagamentos', 'This is the service that handles payments.', '/ðə ˈsɜrvɪs ðæt ˈhændəlz ˈpeɪmənts/'),
            ch('The library we depend on', 'A biblioteca da qual dependemos', 'The library we depend on is outdated.', '/ðə ˈlaɪˌbrɛri wi dɪˈpɛnd ɑn/'),
            ch('..., which is written in Go', '..., que é escrito em Go', 'The gateway, which is written in Go, is fast.', '/wɪtʃ ɪz ˈrɪtən ɪn ɡoʊ/'),
            ch('A module whose tests fail', 'Um módulo cujos testes falham', 'Avoid modules whose tests fail.', '/ə ˈmɑdʒul huz tɛsts feɪl/'),
            ch('Legacy code', 'Código legado', 'This is legacy code nobody wants to touch.', '/ˈlɛɡəsi koʊd/')
          ],
          exercises: steps({
            recognize: mcq('Priya diz: "The gateway, ___ is written in Go, is fast." Qual pronome?', ['that', 'which', 'who'], 1, 'SO', 'Non-defining sobre coisa: which.'),
            build: ord('Monte a fala de Priya: "A biblioteca da qual dependemos está desatualizada."', 'The library we depend on is outdated.', 'SO', 'Preposição no fim.'),
            gap: [
              fill('Complete a fala de Priya: "This is the API the mobile app talks ___."', 'to', 'SO', 'Talk to: preposição no fim.'),
              lis('Avoid modules whose tests fail', 'SO', 'Whose = cujos.')
            ],
            fix: cor("That's the bug who broke production last week.", 'who', 'that', 'SO', 'Coisa: that/which (who é para pessoas).', ['which']),
            produce: wr('Desafio final: Leo pede: "Explain one part of a system, app or tool you use." Use which/that/whose.', [['which', 'that', 'whose', 'who']], 10, 'Trello is the app that our team uses for tasks. The board, which has five columns, is easy to read.', 'SO', 'Orações relativas para definir.')
          })
        },
        business: {
          title: 'Apresentando parceiros e clientes',
          context: 'Você apresenta à diretoria os parceiros e clientes de um novo mercado.',
          scene: scene(
            'O Peter apresenta à Clara os parceiros do novo mercado.',
            line('Peter', 'The market we are looking at is Mexico.', 'O mercado que estamos avaliando é o México.'),
            line('Peter', 'The partner we work with in Chile is reliable, and they want to help us.', 'O parceiro com quem trabalhamos no Chile é confiável, e eles querem nos ajudar.'),
            line('Clara', 'And our sales team?', 'E nossa equipe de vendas?'),
            line('Peter', 'Paula, who joined us in 2022, leads sales.', 'A Paula, que entrou em 2022, lidera as vendas.'),
            line('Clara', 'We need a supplier whose prices are stable. We have a client whose contract expires in May.', 'Precisamos de um fornecedor cujos preços sejam estáveis. Temos um cliente cujo contrato vence em maio.'),
            line('Peter', 'Also, the deliverable we agreed on is late.', 'Além disso, o entregável que combinamos está atrasado.')
          ),
          chunks: [
            ch('The partner we work with', 'O parceiro com quem trabalhamos', 'The partner we work with in Chile is reliable.', '/ðə ˈpɑrtnər wi wɜrk wɪð/'),
            ch('A client whose contract expires...', 'Um cliente cujo contrato vence...', 'A client whose contract expires in May.', '/ə ˈklaɪənt huz ˈkɑntrækt ɪkˈspaɪərz/'),
            ch('..., who joined us in 2022,', '..., que entrou em 2022,', 'Paula, who joined us in 2022, leads sales.', '/hu dʒɔɪnd ʌs ɪn ˌtwɛnti ˌtwɛnti ˈtu/'),
            ch('The market we are looking at', 'O mercado que estamos avaliando', 'The market we are looking at is Mexico.', '/ðə ˈmɑrkɪt wi ɑr ˈlʊkɪŋ æt/'),
            ch('Deliverable', 'Entregável', 'The deliverable we agreed on is late.', '/dɪˈlɪvərəbəl/')
          ],
          exercises: steps({
            recognize: mcq('Clara diz: "We need a supplier ___ prices are stable." Qual pronome?', ['who', 'whose', 'which'], 1, 'SO', 'Posse: whose.'),
            build: ord('Monte a fala de Peter: "O mercado que estamos avaliando é o México."', 'The market we are looking at is Mexico.', 'SO', 'Look at: preposição no fim.'),
            gap: [
              fill('Complete a fala de Peter: "The deliverable we agreed ___ is late."', 'on', 'SO', 'Agree on: preposição no fim.'),
              lis('The partner we work with in Chile is reliable', 'SO', 'Preposição no fim.')
            ],
            fix: cor('Paula, that joined us in 2022, leads sales.', 'that', 'who', 'SO', 'Non-defining (entre vírgulas): who, nunca that.'),
            produce: wr('Desafio final: Clara pede: "Introduce a colleague or partner you work with." Use who (entre vírgulas) ou uma preposição no final.', [['who', 'whose', 'that'], ['with', 'for', 'to', 'on', 'joined', 'leads', 'works']], 10, 'João, who joined us last year, leads our design team. He is the person I work with every day.', 'SO', 'Relativas para apresentar pessoas.')
          })
        },
        travel: {
          title: 'Recomendando lugares',
          context: 'Você recomenda a um amigo lugares da sua última viagem.',
          scene: scene(
            'A Joana recomenda à Paula lugares da última viagem a Minas.',
            line('Joana', 'This is the place I told you about! The hotel we stayed at was lovely.', 'Este é o lugar de que te falei! O hotel em que ficamos era lindo.'),
            line('Paula', 'Where is it?', 'Onde fica?'),
            line('Joana', 'In Ouro Preto, which is a historic town. It is a town whose streets are full of art.', 'Em Ouro Preto, que é uma cidade histórica. É uma cidade cujas ruas são cheias de arte.'),
            line('Joana', 'The guide who showed us around was funny.', 'O guia que nos mostrou a cidade era engraçado.'),
            line('Paula', 'And the hostel in Tiradentes?', 'E o hostel em Tiradentes?'),
            line('Joana', 'The hostel we stayed at was cheap and clean. We saw the sunrise, which was amazing.', 'O hostel em que ficamos era barato e limpo. Vimos o nascer do sol, o que foi incrível.')
          ),
          chunks: [
            ch('The hotel we stayed at', 'O hotel em que ficamos', 'The hotel we stayed at was lovely.', '/ðə hoʊˈtɛl wi steɪd æt/'),
            ch('The guide who showed us around', 'O guia que nos mostrou a cidade', 'The guide who showed us around was funny.', '/ðə ɡaɪd hu ʃoʊd ʌs əˈraʊnd/'),
            ch('A town whose streets...', 'Uma cidade cujas ruas...', 'A town whose streets are full of art.', '/ə taʊn huz strits/'),
            ch('..., which was amazing', '..., o que foi incrível', 'We saw the sunrise, which was amazing.', '/wɪtʃ wʌz əˈmeɪzɪŋ/'),
            ch('The place I told you about', 'O lugar de que te falei', 'This is the place I told you about.', '/ðə pleɪs aɪ toʊld ju əˈbaʊt/')
          ],
          exercises: steps({
            recognize: mcq('Joana diz: "Ouro Preto, ___ is a historic town." Qual pronome?', ['that', 'which', 'who'], 1, 'SO', 'Non-defining: which.'),
            build: ord('Monte a fala de Joana: "Este é o lugar de que te falei."', 'This is the place I told you about.', 'SO', 'Tell you about: preposição no fim.'),
            gap: [
              fill('Complete a fala de Joana: "The hostel we stayed ___ was cheap and clean."', 'at', 'SO', 'Stay at: preposição no fim.', ['in']),
              lis('We saw the sunrise which was amazing', 'SO', 'Which retomando a frase.')
            ],
            fix: cor('The guide which showed us around was funny.', 'which', 'who', 'SO', 'Pessoa: who (ou that).', ['that']),
            produce: wr('Desafio final: Paula pergunta: "Can you recommend a place you visited?" Responda em inglês com uma relativa (which/where/whose) e uma preposição no final.', [['which', 'where', 'whose', 'who', 'that'], ['at', 'in', 'about', 'to', 'with']], 10, 'Paraty is a town which has beautiful beaches. The pousada we stayed at was cheap.', 'SO', 'Relativas para recomendar.')
          })
        },
        academic: {
          title: 'Definições precisas no artigo',
          context: 'Você define conceitos e apresenta estudos anteriores com orações relativas.',
          scene: scene(
            'A Lívia explica à Dr. Evans os critérios da revisão.',
            line('Lívia', 'I chose a framework which explains motivation.', 'Escolhi um modelo teórico que explica a motivação.'),
            line('Dr. Evans', 'Which one?', 'Qual?'),
            line('Lívia', "The theory on which this study is based is Vygotsky's.", 'A teoria na qual este estudo se baseia é a de Vygotsky.'),
            line('Lívia', 'Studies whose samples were small were excluded. We also excluded studies whose data were incomplete.', 'Estudos cujas amostras eram pequenas foram excluídos. Também excluímos estudos cujos dados estavam incompletos.'),
            line('Lívia', 'Only participants who completed both tests were included.', 'Só foram incluídos participantes que concluíram os dois testes.'),
            line('Lívia', 'Scores rose, which suggests that the method worked.', 'As notas subiram, o que sugere que o método funcionou.')
          ),
          chunks: [
            ch('A framework which explains...', 'Um modelo teórico que explica...', 'A framework which explains motivation.', '/ə ˈfreɪmˌwɜrk wɪtʃ ɪkˈspleɪnz/'),
            ch('Studies whose samples were small', 'Estudos cujas amostras eram pequenas', 'Studies whose samples were small were excluded.', '/ˈstʌdiz huz ˈsæmpəlz wɜr smɔl/'),
            ch('The theory on which this study is based', 'A teoria na qual este estudo se baseia', 'The theory on which this study is based is old.', '/ðə ˈθɪri ɑn wɪtʃ ðɪs ˈstʌdi ɪz beɪst/'),
            ch('Participants who completed...', 'Participantes que concluíram...', 'Only participants who completed both tests were included.', '/pɑrˈtɪsəpənts hu kəmˈplitɪd/'),
            ch('..., which suggests that...', '..., o que sugere que...', 'Scores rose, which suggests that it worked.', '/wɪtʃ səɡˈdʒɛsts ðæt/')
          ],
          exercises: steps({
            recognize: mcq('Lívia diz (registro formal): "The theory ___ this study is based is Vygotsky\'s." Qual forma?', ['on which', 'which on', 'that on'], 0, 'SO', 'No formal, a preposição pode vir antes de which: on which.'),
            build: ord('Monte a fala de Lívia: "Só foram incluídos participantes que concluíram os dois testes."', 'Only participants who completed both tests were included.', 'SO', 'Defining relative clause.'),
            gap: [
              fill('Complete a fala de Lívia: "We also excluded studies ___ data were incomplete." (cujos)', 'whose', 'SO', 'Posse: whose.'),
              lis('I chose a framework which explains motivation', 'SO', 'Which para coisas.')
            ],
            fix: cor('Scores rose, what suggests that the method worked.', 'what', 'which', 'PT', '"O que" retomando a frase inteira: which (não "what").'),
            produce: wr('Desafio final: Dr. Evans pede: "Define one key concept of your area in one or two sentences." Use which/that/whose/who.', [['which', 'that', 'whose', 'who']], 10, 'Burnout is a condition which affects people who work too much without rest.', 'SO', 'Definição com relativa.')
          })
        },
        pop: {
          title: 'Falando de personagens',
          context: 'Você descreve personagens e episódios para alguém que ainda não viu a série.',
          scene: scene(
            'A Bia apresenta a série favorita para o Max, que nunca viu.',
            line('Bia', 'The character who dies first is my favorite.', 'O personagem que morre primeiro é o meu favorito.'),
            line('Max', 'No spoilers!', 'Sem spoilers!'),
            line('Bia', 'Sorry! The episode where they meet is great. The actor whose voice you love is in it.', 'Foi mal! O episódio em que eles se conhecem é ótimo. O ator cuja voz você ama está nele.'),
            line('Bia', "She's the singer whose album broke records. Listen, this is the song I was talking about.", 'Ela é a cantora cujo álbum bateu recordes. Escuta, esta é a música de que eu estava falando.'),
            line('Max', 'Nice. And the end?', 'Legal. E o final?'),
            line('Bia', 'He leaves the band, which is kind of sad. This is the game I was talking about, too.', 'Ele sai da banda, o que é meio triste. Este é o jogo de que eu estava falando, também.')
          ),
          chunks: [
            ch('The character who...', 'O personagem que...', 'The character who dies first is my favorite.', '/ðə ˈkɛrɪktər hu/'),
            ch('The episode where...', 'O episódio em que...', 'The episode where they meet is great.', '/ði ˈɛpəˌsoʊd wɛr/'),
            ch('The actor whose voice...', 'O ator cuja voz...', 'The actor whose voice you love is in it.', '/ði ˈæktər huz vɔɪs/'),
            ch('The song I was talking about', 'A música de que eu estava falando', 'This is the song I was talking about.', '/ðə sɔŋ aɪ wʌz ˈtɔkɪŋ əˈbaʊt/'),
            ch('..., which is kind of sad', '..., o que é meio triste', 'He leaves the band, which is kind of sad.', '/wɪtʃ ɪz kaɪnd əv sæd/')
          ],
          exercises: steps({
            recognize: mcq('Bia diz: "She\'s the singer ___ album broke records." Qual pronome?', ['who', 'whose', 'which'], 1, 'SO', 'Posse: whose.'),
            build: ord('Monte a fala de Bia: "Esta é a música de que eu estava falando."', 'This is the song I was talking about.', 'SO', 'Talk about: preposição no fim.'),
            gap: [
              fill('Complete a fala de Bia: "This is the game I was talking ___, too."', 'about', 'SO', 'Talk about: preposição no fim.'),
              lis('The character who dies first is my favorite', 'SO', 'Who para pessoas.')
            ],
            fix: cor('The episode in where they meet is great.', 'in where', 'where', 'SO', '"Where" já significa "em que": the episode where...', ['in which']),
            produce: wr('Desafio final: Max pergunta: "Who is your favourite character or artist, and why?" Responda em inglês com who/whose/which.', [['who', 'whose', 'which', 'that', 'where']], 10, 'My favorite character is Arya, who never gives up. The episode where she returns home is amazing.', 'SO', 'Relativas para descrever.')
          })
        }
      }
    }
  ],
  exam: {
    passScore: 75,
    questions: [
      ord('Passe para a passiva: "Engineers are currently upgrading the database."', 'The database is currently being upgraded by engineers.', 'TA', 'Passiva contínua: is being + particípio.'),
      tr(fill('Complete com "leave": "The lights are off and the door is locked. Everyone ___ already."', 'must have left', 'TA', 'Dedução sobre o passado: must have left.', ["must've left"]), 'As luzes estão apagadas e a porta está trancada. Todo mundo já deve ter ido embora.'),
      tr(cor('She told that the project was delayed.', 'told', 'said', 'SO', '"Tell" exige a pessoa (told me/us). Sem a pessoa: said.', ['told me', 'told us']), 'Ela disse que o projeto estava atrasado.'),
      tr(mcq('Collocation: "We need to ___ more research before we ___ a final decision."', ['make / do', 'do / make', 'do / take'], 1, 'CO', 'Do research; make a decision.'), 'Precisamos pesquisar mais antes de tomar uma decisão final.'),
      tr(fill('Complete: "We ___ the files before formatting the drive." (should / back up)', 'should have backed up', 'TA', 'Arrependimento: should have + particípio.', ["should've backed up"]), 'Deveríamos ter feito backup dos arquivos antes de formatar o disco.'),
      tr(fill('Relativa: "That\'s the framework I was telling you ___."', 'about', 'SO', 'Preposição no final: tell you about.'), 'Esse é o framework de que eu estava te falando.'),
      tr(mcq('O que significa "The report is comprehensive"?', ['O relatório é compreensivo.', 'O relatório é abrangente/completo.', 'O relatório é fácil de entender.'], 1, 'FF', '"Comprehensive" = abrangente (não "compreensivo", que é understanding).'), 'O relatório é abrangente.'),
      tr(fill('Reescreva: "People say that this algorithm is unbeatable." → "This algorithm is said ___ unbeatable."', 'to be', 'SO', 'be said to be.'), 'Dizem que este algoritmo é imbatível.'),
      tr(fill('Collocation: "Don\'t ___ time arguing; let\'s focus on the solution."', 'waste', 'CO', 'Waste time.'), 'Não perca tempo discutindo; vamos focar na solução.'),
      wr('Redija um breve relatório de incidente (5 linhas): o que aconteceu, o que deveria ter sido feito e o que está sendo feito agora.', [['was', 'were'], ['should have', "should've"], ['is being', 'are being', 'has been', 'have been']], 40, 'Yesterday at 3 PM the payment service was unavailable for 40 minutes. The problem was caused by an expired certificate. The certificate should have been renewed last week, but no alert was configured. A new certificate has been installed, and automatic alerts are being set up for all services.', 'TA', 'Precisa de: passado (was/were), "should have" e passiva atual (is being / has been...), com pelo menos 40 palavras.')
    ]
  }
};
