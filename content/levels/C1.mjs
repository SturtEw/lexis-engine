import { mcq, fill, ord, cor, lis, wr, ch } from '../lib.mjs';

// From C1 on, explanations are mostly in English; Portuguese is kept for fine
// translation and style nuances (spec note).
export default {
  level: 'C1',
  title: 'Avançado: sofisticação sintática e nuance pragmática',
  modules: [
    // ───────────────────────── C1.1 ─────────────────────────
    {
      code: 'C1.1',
      title: 'Emphatic inversion & cleft sentences',
      recap: 'Negative adverbial first → <strong>auxiliary + subject</strong>: <em>Rarely <strong>have we</strong> seen...</em>, <em>Not only <strong>did it</strong>...</em>. Clefts: <em><strong>What</strong> we need <strong>is</strong>...</em>, <em><strong>It was</strong> X <strong>that</strong>...</em>',
      core: {
        title: 'Emphasis the native way',
        context: 'Executive presentations, thesis defenses, persuasive writing and high-stakes negotiations.',
        contrast: 'Portuguese adds emphasis with word order or intonation ("<em>Nunca vimos algo assim</em>"). English uses two tools. <strong>Negative inversion</strong>: when a negative or restrictive adverbial opens the sentence (<em>Rarely, Seldom, Never, Not only, Under no circumstances, Only after, By no means, Little</em>), the auxiliary comes <strong>before</strong> the subject, as in a question: <em>Rarely <strong>have we</strong> seen...</em>; <em>Not only <strong>did</strong> it cut costs, but it also...</em>. If there is no auxiliary, add <strong>do/does/did</strong>. <strong>Cleft sentences</strong> split the sentence to spotlight one part: <em><strong>What</strong> we need <strong>is</strong> time</em>; <em><strong>It was</strong> only after the audit <strong>that</strong> we noticed</em>. (PT: "O que precisamos é...", "Foi só depois... que...")',
        chunks: [
          ch('Seldom does an opportunity like this arise.', 'Raramente surge uma oportunidade assim.', 'Seldom does an opportunity like this arise.', '/ˈsɛldəm dʌz ən ˌɑpərˈtunəti laɪk ðɪs əˈraɪz/'),
          ch('Not only did it cut costs, but it also...', 'Não só reduziu custos, como também...', 'Not only did it cut costs, but it also boosted efficiency.', '/nɑt ˈoʊnli dɪd ɪt kʌt kɔsts bʌt ɪt ˈɔlsoʊ/'),
          ch('What strikes me most is...', 'O que mais me chama a atenção é...', 'What strikes me most is the speed.', '/wʌt straɪks mi moʊst ɪz/'),
          ch('By no means is this a trivial task.', 'De modo algum esta é uma tarefa trivial.', 'By no means is this a trivial task.', '/baɪ noʊ minz ɪz ðɪs ə ˈtrɪviəl tæsk/'),
          ch('It was only after... that...', 'Foi só depois de... que...', 'It was only after the audit that we noticed.', '/ɪt wʌz ˈoʊnli ˈæftər ... ðæt/'),
          ch('Under no circumstances should...', 'Em hipótese alguma se deve...', 'Under no circumstances should you share it.', '/ˈʌndər noʊ ˈsɜrkəmˌstænsɪz ʃʊd/')
        ],
        exercises: [
          ord('Rewrite with inversion: "We have rarely encountered such a resilient architecture."', 'Rarely have we encountered such a resilient architecture.', 'SO', 'Rarely first → have + we.'),
          mcq('Choose the flawless sentence:', ['Not only the latency decreased, but throughput also doubled.', 'Not only did latency decrease, but throughput also doubled.', 'Not only decreased latency, but also throughput doubled.'], 1, 'SO', '"Not only" first requires auxiliary inversion: did latency decrease.'),
          ord('Cleft: emphasize "lack of clarity" in "Lack of clarity caused the delay."', 'It was lack of clarity that caused the delay.', 'SO', 'It was + focus + that + rest.'),
          cor('Seldom we see such commitment.', 'we see', 'do we see', 'SO', 'Seldom first → auxiliary inversion: do we see.'),
          fill('Complete: "___ we need is a clear roadmap." (O que...)', 'What', 'SO', 'Pseudo-cleft: What + clause + is...'),
          lis('By no means is this a trivial task', 'SO', 'By no means → is + this.')
        ]
      },
      practice: {
        tech: {
          title: 'Pitching a migration to leadership',
          context: 'You present to the CTO why the team should migrate to a new architecture.',
          chunks: [
            ch('Never before have we scaled this fast.', 'Nunca escalamos tão rápido.', 'Never before have we scaled this fast.', '/ˈnɛvər bɪˈfɔr hæv wi skeɪld ðɪs fæst/'),
            ch('What we need is observability.', 'O que precisamos é observabilidade.', 'What we need is better observability.', '/wʌt wi nid ɪz əbˌzɜrvəˈbɪləti/'),
            ch('Only after the outage did we...', 'Só depois da queda nós...', 'Only after the outage did we add alerts.', '/ˈoʊnli ˈæftər ði ˈaʊtˌeɪdʒ dɪd wi/'),
            ch('It is the database that limits us.', 'É o banco de dados que nos limita.', 'It is the database that limits our scalability.', '/ɪt ɪz ðə ˈdeɪtəˌbeɪs ðæt ˈlɪmɪts ʌs/'),
            ch('Bottleneck', 'Gargalo', 'The real bottleneck is I/O.', '/ˈbɑtəlˌnɛk/')
          ],
          exercises: [
            ord('Rewrite with inversion: "We added alerts only after the outage."', 'Only after the outage did we add alerts.', 'SO', 'Only after X first → did + we + base verb.'),
            mcq('Choose: "Under no circumstances ___ in the repository."', ['secrets should be stored', 'should secrets be stored', 'should be secrets stored'], 1, 'SO', 'Inversion: should + subject + be stored.'),
            cor('Never before we have seen such traffic.', 'we have', 'have we', 'SO', 'Never before → have we.'),
            lis('What we need is better observability', 'SO', 'Pseudo-cleft for emphasis.')
          ]
        },
        business: {
          title: 'Boardroom persuasion',
          context: 'You argue for an acquisition in a board meeting.',
          chunks: [
            ch('Rarely do we see margins like these.', 'Raramente vemos margens assim.', 'Rarely do we see margins like these.', '/ˈrɛrli du wi si ˈmɑrdʒənz laɪk ðiz/'),
            ch('Not only would it expand our reach...', 'Não só ampliaria nosso alcance...', 'Not only would it expand our reach, it would cut costs.', '/nɑt ˈoʊnli wʊd ɪt ɪkˈspænd ˈaʊər ritʃ/'),
            ch('What this deal offers is leverage.', 'O que este negócio oferece é poder de barganha.', 'What this deal offers is leverage.', '/wʌt ðɪs dil ˈɔfərz ɪz ˈlɛvərɪdʒ/'),
            ch('It is timing that matters most.', 'É o momento que mais importa.', 'It is timing that matters most here.', '/ɪt ɪz ˈtaɪmɪŋ ðæt ˈmætərz moʊst/'),
            ch('Bottom line', 'Resultado final', 'It will improve the bottom line.', '/ˈbɑtəm laɪn/')
          ],
          exercises: [
            ord('Rewrite with inversion: "We rarely see margins like these."', 'Rarely do we see margins like these.', 'SO', 'Rarely → do + we.'),
            fill('Complete: "Not only ___ it expand our reach, but it would also cut costs."', 'would', 'SO', 'Inversion with the modal: would it expand.'),
            cor('Little they knew that the market would crash.', 'they knew', 'did they know', 'SO', 'Little first → did they know.'),
            lis('What this deal offers is leverage', 'SO', 'Pseudo-cleft.')
          ]
        },
        travel: {
          title: 'Writing a premium travel review',
          context: 'You write a sophisticated review of a luxury hotel for a travel magazine.',
          chunks: [
            ch('Seldom have I stayed anywhere so...', 'Raramente me hospedei num lugar tão...', 'Seldom have I stayed anywhere so peaceful.', '/ˈsɛldəm hæv aɪ steɪd ˈɛniˌwɛr soʊ/'),
            ch('Not only is the view stunning...', 'Não só a vista é deslumbrante...', 'Not only is the view stunning, the staff are superb.', '/nɑt ˈoʊnli ɪz ðə vju ˈstʌnɪŋ/'),
            ch('What makes it special is...', 'O que o torna especial é...', 'What makes it special is the service.', '/wʌt meɪks ɪt ˈspɛʃəl ɪz/'),
            ch('Nowhere else will you find...', 'Em nenhum outro lugar você vai encontrar...', 'Nowhere else will you find such views.', '/ˈnoʊˌwɛr ɛls wɪl ju faɪnd/'),
            ch('Complimentary upgrade', 'Upgrade cortesia', 'We received a complimentary upgrade.', '/ˌkɑmpləˈmɛntəri ˈʌpˌɡreɪd/')
          ],
          exercises: [
            ord('Rewrite with inversion: "I have seldom stayed anywhere so peaceful."', 'Seldom have I stayed anywhere so peaceful.', 'SO', 'Seldom → have + I.'),
            mcq('Choose: "Nowhere else ___ such hospitality."', ['you will find', 'will you find', 'you find will'], 1, 'SO', 'Nowhere first → will you find.'),
            cor('Not only the view is stunning, but the food is superb.', 'the view is', 'is the view', 'SO', 'Not only → is the view.'),
            lis('What makes it special is the service', 'SO', 'Pseudo-cleft.')
          ]
        },
        academic: {
          title: 'Thesis defense rhetoric',
          context: 'You defend the originality of your thesis before an examining committee.',
          chunks: [
            ch('Only recently has research begun to...', 'Só recentemente a pesquisa começou a...', 'Only recently has research begun to address this.', '/ˈoʊnli ˈrisəntli hæz ˈrisɜrtʃ bɪˈɡʌn tu/'),
            ch('What this study contributes is...', 'O que este estudo traz de contribuição é...', 'What this study contributes is a new framework.', '/wʌt ðɪs ˈstʌdi kənˈtrɪbjuts ɪz/'),
            ch('At no point did the data suggest...', 'Em momento algum os dados sugeriram...', 'At no point did the data suggest bias.', '/æt noʊ pɔɪnt dɪd ðə ˈdeɪtə səɡˈdʒɛst/'),
            ch('It is this gap that...', 'É esta lacuna que...', 'It is this gap that the thesis addresses.', '/ɪt ɪz ðɪs ɡæp ðæt/'),
            ch('Peer-reviewed', 'Revisado por pares', 'It was published in a peer-reviewed journal.', '/pɪr rɪˈvjud/')
          ],
          exercises: [
            ord('Rewrite with inversion: "Research has only recently begun to address this."', 'Only recently has research begun to address this.', 'SO', 'Only recently → has + research.'),
            fill('Complete: "At no point ___ the data suggest bias."', 'did', 'SO', 'At no point → did + subject + base verb.'),
            cor('It is this gap what the thesis addresses.', 'what', 'that', 'SO', 'It-cleft: It is X that...'),
            lis('What this study contributes is a new framework', 'SO', 'Pseudo-cleft.')
          ]
        },
        pop: {
          title: 'Writing a sharp film review',
          context: 'You write an opinionated review of a blockbuster for a pop culture blog.',
          chunks: [
            ch('Rarely has a sequel been this good.', 'Raramente uma sequência foi tão boa.', 'Rarely has a sequel been this good.', '/ˈrɛrli hæz ə ˈsikwəl bɪn ðɪs ɡʊd/'),
            ch('What really sells it is...', 'O que realmente convence é...', 'What really sells it is the soundtrack.', '/wʌt ˈrɪli sɛlz ɪt ɪz/'),
            ch('Not once did I check my phone.', 'Nem uma vez olhei o celular.', 'Not once did I check my phone.', '/nɑt wʌns dɪd aɪ tʃɛk maɪ foʊn/'),
            ch("It's the villain that steals the show.", 'É o vilão que rouba a cena.', "It's the villain that steals the show.", '/ɪts ðə ˈvɪlən ðæt stilz ðə ʃoʊ/'),
            ch('Plot twist', 'Reviravolta', 'Never have I seen a plot twist like that.', '/plɑt twɪst/')
          ],
          exercises: [
            ord('Rewrite with inversion: "I have never seen a plot twist like that."', 'Never have I seen a plot twist like that.', 'SO', 'Never → have + I.'),
            mcq('Choose: "Not once ___ my phone during the movie."', ['I checked', 'did I check', 'I did check'], 1, 'SO', 'Not once → did I check.'),
            cor('What sells it are the soundtrack.', 'are', 'is', 'SO', 'Pseudo-cleft with a singular focus: is.'),
            lis('It is the villain that steals the show', 'SO', 'It-cleft.')
          ]
        }
      }
    },
    // ───────────────────────── C1.2 ─────────────────────────
    {
      code: 'C1.2',
      title: 'Mixed conditionals: past cause, present result',
      recap: 'Past cause → present result: <strong>If + Past Perfect, ... would + base verb</strong>. Present state → past result: <strong>If + Past Simple, ... would have + participle</strong>.',
      core: {
        title: 'How past decisions shape today',
        context: 'You analyze how past decisions shaped the current situation.',
        contrast: 'Mixed conditionals cross time frames. <strong>Past cause → present result</strong>: <em>If + Past Perfect, ... would + base verb</em>: <em>If we <strong>had invested</strong> in automation last year, we <strong>wouldn\'t be</strong> struggling today.</em> <strong>Present/general state → past result</strong>: <em>If + Past Simple, ... would have + participle</em>: <em>If I <strong>were</strong> more organized, I <strong>would have finished</strong> yesterday.</em> In Portuguese both often collapse into "se tivéssemos... estaríamos". Inverted formal version: <em><strong>Had we invested</strong>..., we would be...</em>',
        chunks: [
          ch('If we had invested..., we would be...', 'Se tivéssemos investido..., estaríamos...', 'If we had invested earlier, we would be leaders now.', '/ɪf wi hæd ɪnˈvɛstɪd ... wi wʊd bi/'),
          ch("We wouldn't be struggling now if...", 'Não estaríamos sofrendo agora se...', "We wouldn't be struggling now if we had planned.", '/wi ˈwʊdənt bi ˈstrʌɡlɪŋ naʊ ɪf/'),
          ch('Had I known..., I would...', 'Se eu soubesse..., eu...', 'Had I known, I would be there now.', '/hæd aɪ noʊn aɪ wʊd/'),
          ch('If I were more careful, I would have...', 'Se eu fosse mais cuidadoso, teria...', 'If I were more careful, I would have noticed.', '/ɪf aɪ wɜr mɔr ˈkɛrfəl aɪ wʊdəv/'),
          ch('In hindsight', 'Em retrospecto', 'In hindsight, it was the right call.', '/ɪn ˈhaɪndˌsaɪt/'),
          ch('But for...', 'Não fosse por...', 'But for your help, we would be lost.', '/bʌt fɔr/')
        ],
        exercises: [
          mcq('Choose: "If she ___ the offer in 2024, she ___ VP now."', ['accepted / would be', 'had accepted / would be', 'had accepted / would have been'], 1, 'TA', 'Past cause (had accepted) → present result (would be now).'),
          fill('Complete with "invest": "If we ___ in automation last year, we wouldn\'t be struggling today."', 'had invested', 'TA', 'Past cause: Past Perfect.', ["'d invested"]),
          cor('If I had studied medicine, I would have been a doctor now.', 'would have been', 'would be', 'TA', '"Now" signals a present result: would be.'),
          ord('Formal inversion: "If I had known about the delay, I would be..." → start with "Had"', 'Had I known about the delay, I would be there now.', 'SO', 'Had + subject + participle replaces "If I had".'),
          mcq('Choose: "If he ___ so stubborn, he would have accepted our advice."', ["wasn't / weren't", "hadn't been", "isn't"], 0, 'TA', 'Permanent trait (present) → past result: If he weren\'t/wasn\'t..., would have.'),
          lis('If we had planned better we would not be late now', 'TA', 'Mixed conditional.')
        ]
      },
      practice: {
        tech: {
          title: 'Tech debt retrospective',
          context: 'You explain to leadership how past shortcuts affect the product today.',
          chunks: [
            ch('If we had written tests, we would not be...', 'Se tivéssemos escrito testes, não estaríamos...', "If we had written tests, we wouldn't be firefighting now.", '/ɪf wi hæd ˈrɪtən tɛsts wi wʊd nɑt bi/'),
            ch('Firefighting', 'Apagar incêndio', 'We spend half our time firefighting.', '/ˈfaɪərˌfaɪtɪŋ/'),
            ch('Had we chosen Postgres...', 'Se tivéssemos escolhido Postgres...', 'Had we chosen Postgres, migration would be easy now.', '/hæd wi ˈtʃoʊzən ˈpoʊstɡrɛs/'),
            ch('Technical debt', 'Dívida técnica', 'Technical debt slows every release.', '/ˈtɛknɪkəl dɛt/'),
            ch('Legacy code', 'Código legado', 'The legacy code would be gone by now.', '/ˈlɛɡəsi koʊd/')
          ],
          exercises: [
            fill('Complete with "be": "If we had refactored last year, the code ___ easier to maintain now."', 'would be', 'TA', 'Past cause → present result: would be.', ["'d be"]),
            mcq('Choose: "___ we chosen a managed database, we would have fewer outages today."', ['If', 'Had', 'Have'], 1, 'SO', 'Inverted conditional: Had we chosen...'),
            cor('If we wrote tests in 2022, we would not be fixing bugs now.', 'wrote', 'had written', 'TA', 'Past cause needs Past Perfect.'),
            lis('Technical debt slows every release', 'CO', 'Technical debt = dívida técnica.')
          ]
        },
        business: {
          title: 'Strategic review',
          context: 'The executive team reviews how past bets shaped the company\'s current position.',
          chunks: [
            ch('If we had entered Mexico in 2020...', 'Se tivéssemos entrado no México em 2020...', 'If we had entered Mexico in 2020, we would be market leaders.', '/ɪf wi hæd ˈɛntərd ˈmɛksɪˌkoʊ ɪn ˌtwɛnti ˈtwɛnti/'),
            ch('We would be in a stronger position.', 'Estaríamos numa posição mais forte.', 'We would be in a stronger position today.', '/wi wʊd bi ɪn ə ˈstrɔŋɡər pəˈzɪʃən/'),
            ch('If our margins were higher, we would have...', 'Se nossas margens fossem maiores, teríamos...', 'If our margins were higher, we would have expanded.', '/ɪf ˈaʊər ˈmɑrdʒənz wɜr ˈhaɪər wi wʊdəv/'),
            ch('Missed opportunity', 'Oportunidade perdida', 'It was a missed opportunity.', '/mɪst ˌɑpərˈtunəti/'),
            ch('ROI', 'Retorno sobre investimento', 'The ROI would be much higher now.', '/ˌɑrˌoʊˈaɪ/')
          ],
          exercises: [
            mcq('Choose: "If we had hired a CFO earlier, our finances ___ healthier now."', ['would have been', 'would be', 'will be'], 1, 'TA', 'Present result: would be.'),
            fill('Complete with "acquire": "If we ___ that startup, we would own the market today."', 'had acquired', 'TA', 'Past cause: Past Perfect.', ["'d acquired"]),
            cor('If our team was bigger, we would sign the deal last month.', 'would sign', 'would have signed', 'TA', 'Past result: would have + participle.'),
            lis('It was a missed opportunity', 'CO', 'Missed opportunity.')
          ]
        },
        travel: {
          title: 'Travel regrets',
          context: 'You reflect with friends on travel decisions and their current consequences.',
          chunks: [
            ch('If I had booked earlier, I would be...', 'Se eu tivesse reservado antes, estaria...', 'If I had booked earlier, I would be in Bali now.', '/ɪf aɪ hæd bʊkt ˈɜrliər aɪ wʊd bi/'),
            ch('If I spoke Italian, I would have...', 'Se eu falasse italiano, teria...', 'If I spoke Italian, I would have understood the guide.', '/ɪf aɪ spoʊk ɪˈtæljən aɪ wʊdəv/'),
            ch("We wouldn't be stuck here if...", 'Não estaríamos presos aqui se...', "We wouldn't be stuck here if we had checked the strike.", '/wi ˈwʊdənt bi stʌk hɪr ɪf/'),
            ch('Layover', 'Escala', 'If we had avoided the layover, we would be home.', '/ˈleɪˌoʊvər/'),
            ch('Travel insurance', 'Seguro-viagem', 'Had I bought travel insurance, I would be calm now.', '/ˈtrævəl ɪnˈʃʊrəns/')
          ],
          exercises: [
            fill('Complete with "be": "If we had taken the earlier train, we ___ at the hotel now."', 'would be', 'TA', 'Present result.', ["'d be"]),
            mcq('Choose: "If I ___ Japanese, I would have asked for directions."', ['spoke', 'had spoken', 'speak'], 0, 'TA', 'Present state (I don\'t speak) → past result.'),
            cor('If I bought insurance, I would not be worried now.', 'bought', 'had bought', 'TA', 'Past cause: had bought.'),
            lis('We would not be stuck here if we had checked', 'TA', 'Mixed conditional.')
          ]
        },
        academic: {
          title: 'Discussing a research trajectory',
          context: 'In a seminar, you reflect on how earlier methodological choices affect your current findings.',
          chunks: [
            ch('Had we piloted the survey...', 'Se tivéssemos feito piloto do questionário...', 'Had we piloted the survey, the data would be cleaner.', '/hæd wi ˈpaɪlətɪd ðə ˈsɜrveɪ/'),
            ch('The findings would be more robust.', 'Os resultados seriam mais robustos.', 'The findings would be more robust now.', '/ðə ˈfaɪndɪŋz wʊd bi mɔr roʊˈbʌst/'),
            ch('If the field were less fragmented...', 'Se a área fosse menos fragmentada...', 'If the field were less fragmented, it would have advanced faster.', '/ɪf ðə fild wɜr lɛs ˈfræɡˌmɛntɪd/'),
            ch('Confounding variable', 'Variável de confusão', 'Age may be a confounding variable.', '/kənˈfaʊndɪŋ ˈvɛriəbəl/'),
            ch('Robust', 'Robusto, sólido', 'The results are robust.', '/roʊˈbʌst/')
          ],
          exercises: [
            mcq('Choose: "If we had controlled for age, the results ___ more reliable now."', ['would be', 'would have', 'will be'], 0, 'TA', 'Present result: would be.'),
            fill('Complete: "___ we piloted the instrument, we would have fewer missing data today." (inversion)', 'Had', 'SO', 'Inverted past conditional: Had we piloted.'),
            cor('If the sample were larger, we would detect the effect in 2023.', 'would detect', 'would have detected', 'TA', 'Past result: would have detected.'),
            lis('The findings would be more robust now', 'TA', 'Present result.')
          ]
        },
        pop: {
          title: 'What if they had...?',
          context: 'Fans debate how a different season finale would have changed the show today.',
          chunks: [
            ch('If they had kept the original cast...', 'Se tivessem mantido o elenco original...', 'If they had kept the original cast, the show would still be on.', '/ɪf ðeɪ hæd kɛpt ði əˈrɪdʒənəl kæst/'),
            ch('It would still be on air.', 'Ainda estaria no ar.', 'It would still be on air today.', '/ɪt wʊd stɪl bi ɑn ɛr/'),
            ch('If I were the director, I would have...', 'Se eu fosse o diretor, teria...', 'If I were the director, I would have cut that scene.', '/ɪf aɪ wɜr ðə dəˈrɛktər aɪ wʊdəv/'),
            ch('Fan theory', 'Teoria de fã', 'There is a fan theory about it.', '/fæn ˈθɪri/'),
            ch('Fair enough', 'Justo / faz sentido', 'Fair enough, that makes sense.', '/fɛr ɪˈnʌf/')
          ],
          exercises: [
            fill('Complete with "be": "If they hadn\'t cancelled it, we ___ watching season 5 now."', 'would be', 'TA', 'Present result: would be + -ing.', ["'d be"]),
            mcq('Choose: "If I ___ a better gamer, I would have beaten that boss."', ['were', 'had been', 'am'], 0, 'TA', 'General state → past result.'),
            cor('If he signed with Marvel, he would be famous now.', 'signed', 'had signed', 'TA', 'Past cause: had signed.'),
            lis('It would still be on air today', 'TA', 'Present result.')
          ]
        }
      }
    },
    // ───────────────────────── C1.3 ─────────────────────────
    {
      code: 'C1.3',
      title: 'Mitigation, diplomacy and hedging language',
      recap: 'Soften criticism: <strong>There seems to be...</strong>, <strong>I wonder if we might...</strong>, <strong>I see where you\'re coming from, though...</strong>, <strong>To play devil\'s advocate...</strong>',
      core: {
        title: 'Disagree without sounding rude',
        context: 'You disagree with managers, clients or reviewers without sounding rude or aggressive.',
        contrast: 'Anglo-Saxon professional culture values indirectness when criticizing. "<em>Your proposal won\'t work</em>" sounds hostile, even if a direct translation of Portuguese ("<em>Isso não vai funcionar</em>") feels neutral to us. Hedging tools: <strong>seem/appear</strong> (<em>There appears to be a slight discrepancy</em>), <strong>modals</strong> (<em>might, could, may</em>), <strong>softeners</strong> (<em>slightly, somewhat, a bit</em>), <strong>questions instead of statements</strong> (<em>Have we considered...?</em>), and <strong>acknowledging first</strong> (<em>I see where you\'re coming from, though...</em>). Careful: "<em>Pretend</em>" means "fingir", not "pretender" (use <em>intend</em>).',
        chunks: [
          ch("I see where you're coming from, though...", 'Entendo seu ponto, embora...', "I see where you're coming from, though I wonder if we might consider other options.", '/aɪ si wɛr jʊr ˈkʌmɪŋ frʌm ðoʊ/'),
          ch('There appears to be a slight discrepancy in...', 'Parece haver uma pequena discrepância em...', 'There appears to be a slight discrepancy in these figures.', '/ðɛr əˈpɪrz tu bi ə slaɪt dɪˈskrɛpənsi ɪn/'),
          ch("To play devil's advocate for a moment...", 'Fazendo o advogado do diabo por um instante...', "To play devil's advocate for a moment, what if prices drop?", '/tu pleɪ ˈdɛvəlz ˈædvəkət fɔr ə ˈmoʊmənt/'),
          ch('I wonder if we might...', 'Será que poderíamos...', 'I wonder if we might revisit the timeline.', '/aɪ ˈwʌndər ɪf wi maɪt/'),
          ch("I'm not entirely convinced that...", 'Não estou totalmente convencido de que...', "I'm not entirely convinced that this is the best path.", '/aɪm nɑt ɪnˈtaɪərli kənˈvɪnst ðæt/'),
          ch('Would it be possible to...?', 'Seria possível...?', 'Would it be possible to extend the deadline?', '/wʊd ɪt bi ˈpɑsəbəl tu/')
        ],
        exercises: [
          mcq('Politely rewrite "Your numbers are wrong":', ['Your numbers are totally wrong.', 'There seems to be a slight discrepancy in these figures.', 'These numbers is not correct.'], 1, 'CO', 'Hedge with "seems/appears" and "slight".'),
          mcq('The most diplomatic way to disagree with a senior manager:', ["That's a bad idea.", "I see where you're coming from, though I wonder if we might consider another approach.", "No, I don't agree with you."], 1, 'CO', 'Acknowledge first, then suggest with modals.'),
          fill('Complete: "To play devil\'s ___ for a moment, what if the client says no?"', 'advocate', 'CO', 'Fixed expression: play devil\'s advocate.'),
          mcq('"I don\'t pretend to be an expert" means:', ['Não pretendo ser especialista.', 'Não finjo ser especialista / não afirmo ser especialista.', 'Não quero ser especialista.'], 1, 'FF', '"Pretend" = fingir/alegar. "Pretender" = intend.'),
          cor('Your proposal will not work.', 'will not work', 'might not work', 'CO', 'Hedge with a modal: might not work (or "may not be ideal").', ['may not work', 'may not be ideal']),
          lis('I wonder if we might revisit the timeline', 'CO', 'Hedging with wonder + might.')
        ]
      },
      practice: {
        tech: {
          title: 'Diplomatic code review',
          context: 'You review a senior colleague\'s pull request and need to point out serious problems tactfully.',
          chunks: [
            ch('Have we considered...?', 'Já consideramos...?', 'Have we considered the edge case with empty input?', '/hæv wi kənˈsɪdərd/'),
            ch('This might cause issues when...', 'Isso pode causar problemas quando...', 'This might cause issues when traffic spikes.', '/ðɪs maɪt kɔz ˈɪʃuz wɛn/'),
            ch('Nit:', 'Detalhe (ajuste menor):', 'Nit: maybe rename this variable?', '/nɪt/'),
            ch('I could be wrong, but...', 'Posso estar enganado, mas...', 'I could be wrong, but this looks like a race condition.', '/aɪ kʊd bi rɔŋ bʌt/'),
            ch('Would you be open to...?', 'Você estaria aberto a...?', 'Would you be open to splitting this PR?', '/wʊd ju bi ˈoʊpən tu/')
          ],
          exercises: [
            mcq('Most diplomatic PR comment:', ['This code is bad.', 'I could be wrong, but this might introduce a race condition.', 'Fix this now.'], 1, 'CO', 'Hedge (could be wrong, might).'),
            fill('Complete: "Would you be open ___ splitting this PR into two?"', 'to', 'SO', 'Be open to + -ing.'),
            cor('You forgot the tests, obviously.', 'obviously', 'perhaps', 'CO', 'Drop "obviously" (it sounds condescending); soften instead.', ['maybe', 'possibly', 'it seems']),
            lis('Have we considered the edge case with empty input', 'CO', 'A question instead of a direct criticism.')
          ]
        },
        business: {
          title: 'Pushing back on a client',
          context: 'A key client demands an unrealistic deadline and you need to push back politely.',
          chunks: [
            ch("I'm afraid that might be challenging.", 'Receio que isso possa ser difícil.', "I'm afraid that might be challenging with our current bandwidth.", '/aɪm əˈfreɪd ðæt maɪt bi ˈtʃælɪndʒɪŋ/'),
            ch('Bandwidth', 'Capacidade / disponibilidade', "We don't have the bandwidth this month.", '/ˈbændˌwɪdθ/'),
            ch('Would it be feasible to...?', 'Seria viável...?', 'Would it be feasible to phase the delivery?', '/wʊd ɪt bi ˈfizəbəl tu/'),
            ch('With all due respect...', 'Com todo o respeito...', 'With all due respect, the data suggest otherwise.', '/wɪð ɔl du rɪˈspɛkt/'),
            ch('Perhaps we could explore...', 'Talvez pudéssemos explorar...', 'Perhaps we could explore a middle ground.', '/pərˈhæps wi kʊd ɪkˈsplɔr/')
          ],
          exercises: [
            mcq('Polite way to refuse an unrealistic deadline:', ["That's impossible.", "I'm afraid that might be challenging; would it be feasible to phase the delivery?", 'No way.'], 1, 'CO', 'Hedge + alternative.'),
            fill('Complete: "Perhaps we ___ explore a middle ground." (modal)', 'could', 'CO', 'Soft suggestion: could/might.', ['might']),
            cor('You must accept our new price.', 'must accept', 'might consider', 'CO', 'Replace the order with a suggestion.', ['could consider', 'may want to consider']),
            lis('Perhaps we could explore a middle ground', 'CO', 'Diplomatic suggestion.')
          ]
        },
        travel: {
          title: 'Complaining with class',
          context: 'Your room is not what you booked and you complain at the front desk firmly but politely.',
          chunks: [
            ch('I was wondering if you could help me.', 'Será que você poderia me ajudar?', 'I was wondering if you could help me with my room.', '/aɪ wʌz ˈwʌndərɪŋ ɪf ju kʊd hɛlp mi/'),
            ch("There seems to have been a mix-up.", 'Parece ter havido uma confusão.', 'There seems to have been a mix-up with my booking.', '/ðɛr simz tu həv bɪn ə ˈmɪksˌʌp/'),
            ch("I'd appreciate it if...", 'Eu agradeceria se...', "I'd appreciate it if you could move us.", '/aɪd əˈpriʃiˌeɪt ɪt ɪf/'),
            ch('It is not quite what we booked.', 'Não é bem o que reservamos.', "It's not quite what we booked.", '/ɪt ɪz nɑt kwaɪt wʌt wi bʊkt/'),
            ch('Refund', 'Reembolso', 'Would a partial refund be possible?', '/ˈriˌfʌnd/')
          ],
          exercises: [
            mcq('Polite complaint at the front desk:', ['You gave me the wrong room!', 'There seems to have been a mix-up with my booking.', 'This hotel is terrible.'], 1, 'CO', 'Hedge with "seems to have been".'),
            fill('Complete: "I\'d appreciate it ___ you could move us to another room."', 'if', 'SO', "I'd appreciate it if..."),
            cor('I want a refund now.', 'want', 'would like', 'CO', '"Would like" is the polite form.', ["'d like"]),
            lis('I was wondering if you could help me', 'CO', 'Past continuous softens the request.')
          ]
        },
        academic: {
          title: 'Responding to peer reviewers',
          context: 'You write a response letter to a reviewer who criticized your methodology.',
          chunks: [
            ch('We thank the reviewer for this insightful comment.', 'Agradecemos ao revisor pelo comentário perspicaz.', 'We thank the reviewer for this insightful comment.', '/wi θæŋk ðə rɪˈvjuər fɔr ðɪs ˈɪnˌsaɪtfəl ˈkɑmɛnt/'),
            ch('We respectfully disagree, as...', 'Discordamos respeitosamente, pois...', 'We respectfully disagree, as the sample is representative.', '/wi rɪˈspɛktfəli ˌdɪsəˈɡri æz/'),
            ch('It could be argued that...', 'Pode-se argumentar que...', 'It could be argued that the effect is small.', '/ɪt kʊd bi ˈɑrɡjud ðæt/'),
            ch('This may partly explain...', 'Isso pode explicar em parte...', 'This may partly explain the difference.', '/ðɪs meɪ ˈpɑrtli ɪkˈspleɪn/'),
            ch('To some extent', 'Até certo ponto', 'To some extent, the reviewer is right.', '/tu sʌm ɪkˈstɛnt/')
          ],
          exercises: [
            mcq('Academic way to disagree with a reviewer:', ['The reviewer is wrong.', 'We respectfully disagree, as the sample was randomly selected.', 'We disagree completely.'], 1, 'CO', 'Respectful disagreement with a reason.'),
            fill('Complete: "It ___ be argued that the sample is too small." (modal)', 'could', 'CO', 'Hedged academic claim: could/might be argued.', ['might', 'may']),
            cor('This proves that the method works.', 'proves', 'suggests', 'CO', 'Academic hedging: suggests/indicates instead of "proves".', ['indicates']),
            lis('To some extent the reviewer is right', 'CO', 'Hedging expression.')
          ]
        },
        pop: {
          title: 'Disagreeing with friends (nicely)',
          context: 'Your friend loves a movie you hated; you disagree without starting a fight.',
          chunks: [
            ch("I get what you mean, but...", 'Entendo o que você quer dizer, mas...', "I get what you mean, but the ending was kind of rushed.", '/aɪ ɡɛt wʌt ju min bʌt/'),
            ch("It wasn't really my thing.", 'Não era muito a minha praia.', "It wasn't really my thing, to be honest.", '/ɪt ˈwʌzənt ˈrɪli maɪ θɪŋ/'),
            ch('To be honest...', 'Para ser sincero...', 'To be honest, I expected more.', '/tu bi ˈɑnəst/'),
            ch('Fair enough.', 'Justo.', 'Fair enough, we have different tastes.', '/fɛr ɪˈnʌf/'),
            ch('I guess...', 'Acho que...', 'I guess it just wasn\'t for me.', '/aɪ ɡɛs/')
          ],
          exercises: [
            mcq('Softest way to say you didn\'t like a friend\'s favorite movie:', ['It was awful.', "It wasn't really my thing, to be honest.", 'You have bad taste.'], 1, 'CO', 'Soften with "not really my thing".'),
            fill('Complete: "I get what you ___, but the plot was slow."', 'mean', 'CO', 'Fixed expression: I get what you mean.'),
            cor('Actually, I pretend to watch it again.', 'pretend', 'intend', 'FF', '"Pretend" = fingir; "pretender" = intend/plan.', ['plan', 'want']),
            lis('To be honest I expected more', 'CO', 'Discourse marker.')
          ]
        }
      }
    },
    // ───────────────────────── C1.4 ─────────────────────────
    {
      code: 'C1.4',
      title: 'Nominalization and concise executive/academic style',
      recap: 'Turn verbs and clauses into nouns to pack meaning: <em>"Because the team didn\'t communicate well, the launch failed"</em> → <em>"<strong>Poor cross-team communication</strong> led to <strong>the failure</strong> of the launch."</em>',
      core: {
        title: 'Dense, clear, elegant prose',
        context: 'You turn long, colloquial sentences into dense, clear and elegant prose.',
        contrast: 'Portuguese formal writing often piles up clauses ("<em>Pelo fato de que a equipe não se comunicou bem, aconteceu que o lançamento falhou</em>"). English executive and academic style prefers <strong>nominalization</strong>: verbs/adjectives become nouns (<em>fail → failure, implement → implementation, analyze → analysis, reduce → reduction, high → height</em>), linked by strong verbs (<em>led to, resulted in, stemmed from, enabled</em>). <em>Colloquial:</em> "Because the team didn\'t communicate well, the launch failed." → <em>C1:</em> "<strong>Poor cross-team communication</strong> ultimately <strong>led to the failure</strong> of the launch." Don\'t overdo it: one or two nominalizations per sentence keep it readable.',
        chunks: [
          ch('...led to the failure of...', '...levou ao fracasso de...', 'Poor planning led to the failure of the project.', '/lɛd tu ðə ˈfeɪljər əv/'),
          ch('The implementation of...', 'A implementação de...', 'The implementation of the policy took a year.', '/ði ˌɪmpləmɛnˈteɪʃən əv/'),
          ch('A significant reduction in...', 'Uma redução significativa de...', 'We saw a significant reduction in costs.', '/ə sɪɡˈnɪfɪkənt rɪˈdʌkʃən ɪn/'),
          ch('...resulted in...', '...resultou em...', 'The change resulted in higher retention.', '/rɪˈzʌltɪd ɪn/'),
          ch('...stems from...', '...decorre de...', 'The problem stems from poor data quality.', '/stɛmz frʌm/'),
          ch('The absence of...', 'A ausência de...', 'The absence of clear goals hurt morale.', '/ði ˈæbsəns əv/')
        ],
        exercises: [
          mcq('Best C1 version of "Because the team didn\'t communicate well, the launch failed."', ['The team not communicating well made the launch fail.', 'Poor cross-team communication ultimately led to the failure of the launch.', 'Because of the team, the launch failed badly.'], 1, 'CO', 'Nominalization + strong verb (led to).'),
          fill('Nominalize "implement": "The ___ of the new policy took six months."', 'implementation', 'CO', 'implement → implementation.'),
          fill('Nominalize "reduce": "We achieved a 20% ___ in costs."', 'reduction', 'CO', 'reduce → reduction.'),
          cor('The problem stems of poor data quality.', 'of', 'from', 'CO', 'Stem from = decorrer de.'),
          mcq('Choose: "The decline in sales ___ the new competitor."', ['resulted from', 'resulted on', 'resulted at'], 0, 'CO', 'Result from (cause) / result in (effect).'),
          lis('The change resulted in higher retention', 'CO', 'Result in = levar a.')
        ]
      },
      practice: {
        tech: {
          title: 'Executive summary of an incident',
          context: 'You condense a long technical incident report into a two-line executive summary.',
          chunks: [
            ch('Misconfiguration of the load balancer', 'Configuração incorreta do balanceador', 'Misconfiguration of the load balancer caused the outage.', '/ˌmɪskənˌfɪɡjəˈreɪʃən əv ðə loʊd ˈbælənsər/'),
            ch('Degradation of service', 'Degradação do serviço', 'Users experienced a degradation of service.', '/ˌdɛɡrəˈdeɪʃən əv ˈsɜrvɪs/'),
            ch('The adoption of...', 'A adoção de...', 'The adoption of Kubernetes reduced costs.', '/ði əˈdɑpʃən əv/'),
            ch('Scalability', 'Escalabilidade', 'Scalability remains our main concern.', '/ˌskeɪləˈbɪləti/'),
            ch('Root cause analysis', 'Análise de causa raiz', 'The root cause analysis is attached.', '/rut kɔz əˈnæləsɪs/')
          ],
          exercises: [
            mcq('Best executive summary of "We configured the load balancer wrong, so the service got slow."', ['We configured the load balancer wrong and it got slow.', 'Misconfiguration of the load balancer resulted in service degradation.', 'The load balancer was wrong configured so slowness.'], 1, 'CO', 'Nominalization + "resulted in".'),
            fill('Nominalize "adopt": "The ___ of automated tests cut regressions by half."', 'adoption', 'CO', 'adopt → adoption.'),
            cor('The outage resulted from a degradation in the service for users.', 'from', 'in', 'CO', 'Effect: resulted in a degradation of service.'),
            lis('Scalability remains our main concern', 'CO', 'Nominalized subject.')
          ]
        },
        business: {
          title: 'Board report language',
          context: 'You rewrite a manager\'s chatty update into board-report style.',
          chunks: [
            ch('An increase in revenue', 'Um aumento de receita', 'Q3 saw an increase in revenue of 12%.', '/ən ˈɪnˌkris ɪn ˈrɛvəˌnu/'),
            ch('The expansion into...', 'A expansão para...', 'The expansion into Chile is on track.', '/ði ɪkˈspænʃən ˈɪntu/'),
            ch('Customer retention', 'Retenção de clientes', 'Customer retention improved significantly.', '/ˈkʌstəmər rɪˈtɛnʃən/'),
            ch('Cost optimization', 'Otimização de custos', 'Cost optimization remains a priority.', '/kɔst ˌɑptəməˈzeɪʃən/'),
            ch('Alignment', 'Alinhamento', 'Alignment across teams is essential.', '/əˈlaɪnmənt/')
          ],
          exercises: [
            mcq('Board-style version of "We kept more customers this year":', ['We kept more customers this year, yay.', 'Customer retention improved this year.', 'More customers stayed with us more this year.'], 1, 'CO', 'Nominalization: customer retention.'),
            fill('Nominalize "expand": "The ___ into new markets is on schedule."', 'expansion', 'CO', 'expand → expansion.'),
            cor('There was an increase of revenue in Q3.', 'of', 'in', 'CO', 'An increase in + what grew (an increase of + amount).'),
            lis('Customer retention improved significantly', 'CO', 'Nominalization.')
          ]
        },
        travel: {
          title: 'Formal guest communication',
          context: 'As a hotel manager, you write a formal note to guests about construction works.',
          chunks: [
            ch('The renovation of the lobby', 'A reforma do saguão', 'The renovation of the lobby will begin on Monday.', '/ðə ˌrɛnəˈveɪʃən əv ðə ˈlɑbi/'),
            ch('Temporary closure', 'Fechamento temporário', 'We apologize for the temporary closure of the pool.', '/ˈtɛmpəˌrɛri ˈkloʊʒər/'),
            ch('Your understanding', 'Sua compreensão', 'We appreciate your understanding.', '/jɔr ˌʌndərˈstændɪŋ/'),
            ch('Any inconvenience', 'Qualquer transtorno', 'We apologize for any inconvenience.', '/ˈɛni ˌɪnkənˈvinjəns/'),
            ch('Accommodation', 'Acomodação', 'Alternative accommodation is available.', '/əˌkɑməˈdeɪʃən/')
          ],
          exercises: [
            mcq('Formal version of "The pool will close for a while because we are fixing it":', ['The pool will close because we fix it.', 'The pool will be temporarily closed due to maintenance.', 'We close the pool some time for fixing.'], 1, 'CO', 'Nominalization: due to maintenance.'),
            fill('Nominalize "renovate": "The ___ of the rooms will finish in May."', 'renovation', 'CO', 'renovate → renovation.'),
            cor('We apologize for any inconvenient.', 'inconvenient', 'inconvenience', 'CO', 'Noun needed: inconvenience.'),
            lis('We appreciate your understanding', 'CO', 'Formal closing.')
          ]
        },
        academic: {
          title: 'Writing a dense abstract',
          context: 'You compress a 400-word summary into a 150-word abstract.',
          chunks: [
            ch('An analysis of...', 'Uma análise de...', 'This paper presents an analysis of 200 essays.', '/ən əˈnæləsɪs əv/'),
            ch('The findings indicate...', 'Os resultados indicam...', 'The findings indicate a strong correlation.', '/ðə ˈfaɪndɪŋz ˈɪndɪˌkeɪt/'),
            ch('A comparison between...', 'Uma comparação entre...', 'A comparison between groups revealed differences.', '/ə kəmˈpærəsən bɪˈtwin/'),
            ch('The implications for...', 'As implicações para...', 'We discuss the implications for teaching.', '/ði ˌɪmpləˈkeɪʃənz fɔr/'),
            ch('Abstract', 'Resumo (de artigo)', 'The abstract must not exceed 200 words.', '/ˈæbˌstrækt/')
          ],
          exercises: [
            mcq('Best abstract sentence for "We analyzed 200 essays and found that students who read more write better."', ['We analyzed 200 essays and found students who read write better.', 'An analysis of 200 essays revealed a positive correlation between reading frequency and writing quality.', 'We saw that reading is good for writing in 200 essays.'], 1, 'CO', 'Nominalization: an analysis, reading frequency, writing quality.'),
            fill('Nominalize "compare": "A ___ between the two groups revealed no difference."', 'comparison', 'CO', 'compare → comparison.'),
            cor('We discuss the implicates for policy.', 'implicates', 'implications', 'CO', 'Noun: implications.'),
            lis('The findings indicate a strong correlation', 'CO', 'Academic nominal style.')
          ]
        },
        pop: {
          title: 'Writing a sharp opinion column',
          context: 'You write a concise opinion column about streaming culture for a magazine.',
          chunks: [
            ch('The rise of streaming', 'A ascensão do streaming', 'The rise of streaming changed TV forever.', '/ðə raɪz əv ˈstrimɪŋ/'),
            ch('The decline of cable', 'O declínio da TV a cabo', 'The decline of cable was fast.', '/ðə dɪˈklaɪn əv ˈkeɪbəl/'),
            ch('Binge-watching', 'Maratonar', 'Binge-watching has reshaped storytelling.', '/ˈbɪndʒ ˌwɑtʃɪŋ/'),
            ch('The fragmentation of audiences', 'A fragmentação do público', 'The fragmentation of audiences worries studios.', '/ðə ˌfræɡmənˈteɪʃən əv ˈɔdiənsɪz/'),
            ch('Shared experience', 'Experiência compartilhada', 'We lost the shared experience of TV.', '/ʃɛrd ɪkˈspɪriəns/')
          ],
          exercises: [
            mcq('Column-style version of "Now people watch streaming and fewer watch cable":', ['People watch more streaming now and cable less.', 'The rise of streaming has accelerated the decline of cable.', 'Streaming rises and cable is declining by people.'], 1, 'CO', 'Nominalization: the rise of / the decline of.'),
            fill('Nominalize "fragment": "The ___ of audiences is a challenge for studios."', 'fragmentation', 'CO', 'fragment → fragmentation.'),
            cor('The arise of streaming changed TV.', 'arise', 'rise', 'CO', 'Noun: the rise of.'),
            lis('The rise of streaming changed TV forever', 'CO', 'Nominal subject.')
          ]
        }
      }
    },
    // ───────────────────────── C1.5 ─────────────────────────
    {
      code: 'C1.5',
      title: 'Idioms for business, tech and culture',
      recap: '<strong>Cut corners</strong> (economizar na qualidade), <strong>back to the drawing board</strong> (recomeçar o planejamento), <strong>elephant in the room</strong> (problema que ninguém menciona), <strong>move the needle</strong> (gerar impacto real), <strong>rule of thumb</strong> (regra prática).',
      core: {
        title: 'High-proficiency idioms',
        context: 'You understand and use the idioms that native professionals drop into meetings and articles.',
        contrast: 'Idioms are fixed: you can\'t translate word by word nor swap words (<em>"cut corners"</em>, never "cut edges"). Many Portuguese idioms have English equivalents with different images: "<em>voltar à estaca zero</em>" = <strong>back to the drawing board / back to square one</strong>; "<em>regra de ouro / regra prática</em>" = <strong>rule of thumb</strong>; "<em>o elefante na sala</em>" exists in both. Use idioms sparingly in formal writing; they shine in meetings and presentations.',
        chunks: [
          ch('Cut corners', 'Fazer de qualquer jeito / economizar na qualidade', "We can't cut corners on security.", '/kʌt ˈkɔrnərz/'),
          ch('Back to the drawing board', 'Voltar à estaca zero (replanejar)', "The client said no. Back to the drawing board.", '/bæk tu ðə ˈdrɔɪŋ bɔrd/'),
          ch('The elephant in the room', 'O problema óbvio que ninguém menciona', "Let's address the elephant in the room: the budget.", '/ði ˈɛləfənt ɪn ðə rum/'),
          ch('Move the needle', 'Gerar impacto real', "This campaign won't move the needle.", '/muv ðə ˈnidəl/'),
          ch('Rule of thumb', 'Regra prática', 'As a rule of thumb, test before you ship.', '/rul əv θʌm/'),
          ch('Low-hanging fruit', 'Ganhos fáceis', "Let's start with the low-hanging fruit.", '/loʊ ˈhæŋɪŋ frut/'),
          ch('On the same page', 'Alinhados', 'Are we all on the same page?', '/ɑn ðə seɪm peɪdʒ/')
        ],
        exercises: [
          mcq('"We shouldn\'t cut corners on security" means:', ['We shouldn\'t reduce security spending at all.', 'We shouldn\'t save effort or quality where security is concerned.', 'We shouldn\'t change the security team.'], 1, 'CO', 'Cut corners = do something cheaply/carelessly.'),
          fill('Complete: "The prototype failed, so it\'s back to the drawing ___."', 'board', 'CO', 'Back to the drawing board = start planning again.'),
          mcq('Which idiom means "a real, measurable impact"?', ['move the needle', 'cut corners', 'rule of thumb'], 0, 'CO', 'Move the needle.'),
          cor('As a rule of finger, ship small changes.', 'finger', 'thumb', 'CO', 'Fixed idiom: rule of thumb.'),
          fill('Complete: "Nobody mentions the budget cut; it\'s the elephant in the ___."', 'room', 'CO', 'Elephant in the room.'),
          lis('Let us start with the low hanging fruit', 'CO', 'Low-hanging fruit = ganhos fáceis.')
        ]
      },
      practice: {
        tech: {
          title: 'Tech jargon idioms',
          context: 'In a planning meeting, engineers use idioms you need to understand and reuse.',
          chunks: [
            ch('Reinvent the wheel', 'Reinventar a roda', "Let's not reinvent the wheel; use a library.", '/ˌriɪnˈvɛnt ðə wil/'),
            ch('A band-aid solution', 'Solução paliativa', 'This hotfix is just a band-aid solution.', '/ə ˈbænd ˌeɪd səˈluʃən/'),
            ch('Under the hood', 'Por baixo dos panos', "Under the hood, it's just a SQL query.", '/ˈʌndər ðə hʊd/'),
            ch('Out of the box', 'Já pronto, de fábrica', 'It works out of the box.', '/aʊt əv ðə bɑks/'),
            ch('Ship it', 'Pode lançar', "Tests pass. Ship it!", '/ʃɪp ɪt/')
          ],
          exercises: [
            mcq('"This patch is a band-aid solution" means:', ['It is a permanent fix.', 'It is a temporary fix that hides the real problem.', 'It is a medical feature.'], 1, 'CO', 'Band-aid = paliativo.'),
            fill('Complete: "Don\'t reinvent the ___; there\'s a library for that."', 'wheel', 'CO', 'Reinvent the wheel.'),
            cor('Under the hat, it uses Redis.', 'hat', 'hood', 'CO', 'Fixed idiom: under the hood.'),
            lis('It works out of the box', 'CO', 'Out of the box = pronto para usar.')
          ]
        },
        business: {
          title: 'Boardroom idioms',
          context: 'In a strategy meeting, executives use idioms you need to decode and reuse.',
          chunks: [
            ch('Think outside the box', 'Pensar fora da caixa', 'We need to think outside the box.', '/θɪŋk aʊtˈsaɪd ðə bɑks/'),
            ch('Ballpark figure', 'Número aproximado', 'Can you give me a ballpark figure?', '/ˈbɔlˌpɑrk ˈfɪɡjər/'),
            ch('Get the ball rolling', 'Dar o pontapé inicial', "Let's get the ball rolling.", '/ɡɛt ðə bɔl ˈroʊlɪŋ/'),
            ch('A win-win situation', 'Situação em que todos ganham', "It's a win-win situation.", '/ə ˈwɪnˌwɪn ˌsɪtʃuˈeɪʃən/'),
            ch('Touch base', 'Fazer contato rápido', "Let's touch base next week.", '/tʌtʃ beɪs/')
          ],
          exercises: [
            mcq('"Give me a ballpark figure" means:', ['An exact number', 'A rough estimate', 'A sports statistic'], 1, 'CO', 'Ballpark = aproximado.'),
            fill('Complete: "Let\'s touch ___ on Monday to review progress."', 'base', 'CO', 'Touch base.'),
            cor("Let's get the ball running on this project.", 'running', 'rolling', 'CO', 'Fixed idiom: get the ball rolling.'),
            lis('It is a win win situation', 'CO', 'Win-win.')
          ]
        },
        travel: {
          title: 'Travel and hospitality idioms',
          context: 'Hospitality staff and travelers use idioms you need to understand.',
          chunks: [
            ch('Off the beaten track', 'Fora do roteiro turístico', 'We love places off the beaten track.', '/ɔf ðə ˈbitən træk/'),
            ch('Go the extra mile', 'Fazer além do esperado', 'The staff went the extra mile for us.', '/ɡoʊ ði ˈɛkstrə maɪl/'),
            ch('Travel light', 'Viajar com pouca bagagem', 'I always travel light.', '/ˈtrævəl laɪt/'),
            ch('Hit the road', 'Pôr o pé na estrada', "Let's hit the road early.", '/hɪt ðə roʊd/'),
            ch('A tourist trap', 'Armadilha para turista', 'That restaurant is a tourist trap.', '/ə ˈtʊrɪst træp/')
          ],
          exercises: [
            mcq('"The staff went the extra mile" means:', ['They walked a long way.', 'They did more than expected.', 'They charged extra.'], 1, 'CO', 'Go the extra mile.'),
            fill('Complete: "We prefer villages off the beaten ___."', 'track', 'CO', 'Off the beaten track (BrE) / path (AmE).', ['path']),
            cor('That bar is a tourist trick.', 'trick', 'trap', 'CO', 'Tourist trap.'),
            lis('Let us hit the road early', 'CO', 'Hit the road.')
          ]
        },
        academic: {
          title: 'Idioms in academic talk',
          context: 'At a conference coffee break, researchers use idioms you need to follow.',
          chunks: [
            ch('Publish or perish', 'Publicar ou perecer', 'Academia is publish or perish.', '/ˈpʌblɪʃ ɔr ˈpɛrɪʃ/'),
            ch('Scratch the surface', 'Arranhar a superfície', 'This study only scratches the surface.', '/skrætʃ ðə ˈsɜrfəs/'),
            ch('A grey area', 'Uma zona cinzenta', 'Ethics here is a grey area.', '/ə ɡreɪ ˈɛriə/'),
            ch('Food for thought', 'Algo para refletir', 'Your talk gave me food for thought.', '/fud fɔr θɔt/'),
            ch('Stand on the shoulders of giants', 'Apoiar-se em quem veio antes', 'We stand on the shoulders of giants.', '/stænd ɑn ðə ˈʃoʊldərz əv ˈdʒaɪənts/')
          ],
          exercises: [
            mcq('"This study only scratches the surface" means:', ['It is superficial and explores only a small part.', 'It damages the field.', 'It is the final word on the topic.'], 0, 'CO', 'Scratch the surface.'),
            fill('Complete: "Your presentation gave me food for ___."', 'thought', 'CO', 'Food for thought.'),
            cor('The ethics of this is a gray zone.', 'zone', 'area', 'CO', 'Fixed idiom: a grey/gray area.'),
            lis('This study only scratches the surface', 'CO', 'Scratch the surface.')
          ]
        },
        pop: {
          title: 'Everyday idioms',
          context: 'In TV shows and casual talk, native speakers use idioms constantly.',
          chunks: [
            ch('Spill the tea', 'Contar a fofoca', 'Come on, spill the tea!', '/spɪl ðə ti/'),
            ch('Jump the shark', 'Perder a qualidade (série)', 'The show jumped the shark in season 4.', '/dʒʌmp ðə ʃɑrk/'),
            ch('Under the weather', 'Indisposto', "I'm a bit under the weather today.", '/ˈʌndər ðə ˈwɛðər/'),
            ch('Break a leg!', 'Boa sorte! (palco)', 'Big show tonight? Break a leg!', '/breɪk ə lɛɡ/'),
            ch('Hit the nail on the head', 'Acertar em cheio', 'You hit the nail on the head.', '/hɪt ðə neɪl ɑn ðə hɛd/')
          ],
          exercises: [
            mcq('"The series jumped the shark" means:', ['It got much better.', 'It declined in quality, often with absurd plots.', 'It added an ocean scene.'], 1, 'CO', 'Jump the shark.'),
            fill('Complete: "I\'m feeling under the ___ today, so I\'ll stay home."', 'weather', 'CO', 'Under the weather.'),
            cor('You hit the nail in the head.', 'in', 'on', 'CO', 'Fixed idiom: on the head.'),
            lis('You hit the nail on the head', 'CO', 'Hit the nail on the head.')
          ]
        }
      }
    }
  ],
  exam: {
    passScore: 75,
    questions: [
      ord('Rewrite with inversion: "We have rarely encountered such a resilient architecture."', 'Rarely have we encountered such a resilient architecture.', 'SO', 'Rarely first → have + we.'),
      mcq('Mixed conditional: "If she ___ the offer in 2024, she ___ VP now."', ['accepted / would be', 'had accepted / would be', 'had accepted / would have been'], 1, 'TA', 'Past cause → present result.'),
      mcq('Politely rewrite (hedging) "Your numbers are wrong":', ['Your numbers are not right.', 'There seems to be a slight discrepancy in these figures.', 'These numbers are wrong, I think so.'], 1, 'CO', 'Seems + slight.'),
      mcq('"We shouldn\'t cut corners on security" means:', ['Não devemos comprometer a qualidade/segurança para economizar esforço.', 'Não devemos cortar o orçamento de segurança.', 'Não devemos mudar a equipe de segurança.'], 0, 'CO', 'Cut corners = economizar na qualidade.'),
      ord('Complete with inversion: "Under no circumstances..." (should / leave / the API key / exposed)', 'Under no circumstances should the API key be left exposed.', 'SO', 'Under no circumstances → should + subject + be left.'),
      ord('Cleft: emphasize "lack of clarity" in "Lack of clarity caused the delay."', 'It was lack of clarity that caused the delay.', 'SO', 'It was X that...'),
      mcq('"Economical" vs. "economic":', ['Economical = relativo à economia; economic = que poupa.', 'Economical = que poupa/econômico; economic = relativo à economia.', 'São sinônimos perfeitos.'], 1, 'FF', 'An economical car; an economic crisis.'),
      fill('Subjunctive: "It is imperative that every member ___ the briefing." (attend)', 'attend', 'SO', 'Mandative subjunctive: base form, no -s.'),
      mcq('Most precise synonym for "mitigar/atenuar":', ['exacerbate', 'alleviate', 'scrutinize'], 1, 'CO', 'Alleviate = atenuar. Exacerbate = agravar.'),
      wr('Write an executive statement (6–8 lines) diplomatically disagreeing with a budget cut. Use at least one emphatic inversion and one mixed conditional.', [['rarely', 'seldom', 'never', 'not only', 'under no circumstances', 'only', 'little', 'by no means', 'nowhere', 'at no point', 'hardly'], ['if', 'had'], ['would'], ['might', 'perhaps', 'wonder', 'appears', 'seems', 'could', 'i see', 'not entirely', 'respectfully']], 50, "I see where the board is coming from, though I wonder if we might reconsider the proposed cut. Rarely have we seen such strong demand for our product. If we had reduced the marketing budget last year, we would not be leading the market today. Not only would a cut slow our growth, but it could also hurt customer retention. Perhaps we could explore savings in other areas first.", 'SO', 'Needs: an inversion opener (Rarely/Not only...), a conditional with if/had + would, hedging (might, perhaps, seems...) and at least 50 words.')
    ]
  }
};
