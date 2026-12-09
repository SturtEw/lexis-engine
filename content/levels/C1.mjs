import { mcq, fill, ord, cor, lis, wr, ch, line, scene, steps, tr } from '../lib.mjs';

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
        scene: scene(
          'At the annual review, the director Kate presents the results of a new platform to the team, and Diego reacts.',
          line('Kate', 'Rarely have we encountered such a resilient architecture.', 'Raramente encontramos uma arquitetura tão resiliente.'),
          line('Kate', 'Not only did latency decrease, but throughput also doubled.', 'Não só a latência caiu, como a vazão também dobrou.'),
          line('Diego', 'What strikes me most is the speed. Seldom does an opportunity like this arise.', 'O que mais me chama a atenção é a velocidade. Raramente surge uma oportunidade assim.'),
          line('Kate', 'Agreed. But it was lack of clarity that caused the delay last spring.', 'Concordo. Mas foi a falta de clareza que causou o atraso na última primavera.'),
          line('Kate', 'It was only after the audit that we noticed the problem.', 'Foi só depois da auditoria que percebemos o problema.'),
          line('Diego', 'So, what we need is a clear roadmap. By no means is this a trivial task.', 'Então, o que precisamos é de um roteiro claro. De modo algum esta é uma tarefa trivial.'),
          line('Kate', 'And under no circumstances should you share these numbers outside the company.', 'E em hipótese alguma vocês devem compartilhar esses números fora da empresa.')
        ),
        contrast: 'Portuguese adds emphasis with word order or intonation ("<em>Nunca vimos algo assim</em>"). English uses two tools. <strong>Negative inversion</strong>: when a negative or restrictive adverbial opens the sentence (<em>Rarely, Seldom, Never, Not only, Under no circumstances, Only after, By no means, Little</em>), the auxiliary comes <strong>before</strong> the subject, as in a question: <em>Rarely <strong>have we</strong> seen...</em>; <em>Not only <strong>did</strong> it cut costs, but it also...</em>. If there is no auxiliary, add <strong>do/does/did</strong>. <strong>Cleft sentences</strong> split the sentence to spotlight one part: <em><strong>What</strong> we need <strong>is</strong> time</em>; <em><strong>It was</strong> only after the audit <strong>that</strong> we noticed</em>. (PT: "O que precisamos é...", "Foi só depois... que...")',
        chunks: [
          ch('Seldom does an opportunity like this arise.', 'Raramente surge uma oportunidade assim.', 'Seldom does an opportunity like this arise.', '/ˈsɛldəm dʌz ən ˌɑpərˈtunəti laɪk ðɪs əˈraɪz/'),
          ch('Not only did it cut costs, but it also...', 'Não só reduziu custos, como também...', 'Not only did it cut costs, but it also boosted efficiency.', '/nɑt ˈoʊnli dɪd ɪt kʌt kɔsts bʌt ɪt ˈɔlsoʊ/'),
          ch('What strikes me most is...', 'O que mais me chama a atenção é...', 'What strikes me most is the speed.', '/wʌt straɪks mi moʊst ɪz/'),
          ch('By no means is this a trivial task.', 'De modo algum esta é uma tarefa trivial.', 'By no means is this a trivial task.', '/baɪ noʊ minz ɪz ðɪs ə ˈtrɪviəl tæsk/'),
          ch('It was only after... that...', 'Foi só depois de... que...', 'It was only after the audit that we noticed.', '/ɪt wʌz ˈoʊnli ˈæftər ... ðæt/'),
          ch('Under no circumstances should...', 'Em hipótese alguma se deve...', 'Under no circumstances should you share it.', '/ˈʌndər noʊ ˈsɜrkəmˌstænsɪz ʃʊd/')
        ],
        exercises: steps({
          recognize: [
            mcq('Which sentence does Kate say?', ['Not only the latency decreased, but throughput also doubled.', 'Not only did latency decrease, but throughput also doubled.', 'Not only decreased latency, but also throughput doubled.'], 1, 'SO', '"Not only" first requires auxiliary inversion: did latency decrease.'),
            mcq('Diego says: "Seldom does an opportunity like this arise." What does "seldom" mean?', ['Raramente', 'Sempre', 'De repente'], 0, 'SO', 'Seldom = rarely; when it opens the sentence, inversion follows.')
          ],
          build: ord('Build Kate\'s sentence with inversion: "We have rarely encountered such a resilient architecture."', 'Rarely have we encountered such a resilient architecture.', 'SO', 'Rarely first → have + we.'),
          gap: [
            fill('Complete Diego\'s line: "___ we need is a clear roadmap." (O que...)', 'What', 'SO', 'Pseudo-cleft: What + clause + is...'),
            lis('By no means is this a trivial task', 'SO', 'By no means → is + this.')
          ],
          fix: cor('It was lack of clarity what caused the delay last spring.', 'what', 'that', 'SO', 'It-cleft: It was X that...'),
          produce: wr('Final challenge: Kate asks: "What has impressed you most in your work or studies this year?" Answer with one inversion (Rarely/Never/Not only...) and one cleft (What... is / It was... that).', [['rarely', 'seldom', 'never', 'not only', 'only after', 'by no means', 'under no circumstances', 'little', 'nowhere', 'not once'], ['what', 'it was', 'it is', "it's"]], 15, 'Never have I learned so much in one year. What impressed me most was how fast our team adapted.', 'SO', 'Inversion + cleft for emphasis.')
        })
      },
      practice: {
        tech: {
          title: 'Pitching a migration to leadership',
          context: 'You present to the CTO why the team should migrate to a new architecture.',
          scene: scene(
            'Priya pitches a migration to the CTO, Mr. Lee.',
            line('Priya', 'Never before have we scaled this fast. Last month, traffic tripled.', 'Nunca escalamos tão rápido. No mês passado, o tráfego triplicou.'),
            line('Mr. Lee', 'So where is the problem?', 'Então onde está o problema?'),
            line('Priya', 'It is the database that limits our scalability. The real bottleneck is I/O.', 'É o banco de dados que limita nossa escalabilidade. O verdadeiro gargalo é a entrada e saída.'),
            line('Priya', 'Only after the outage did we add alerts.', 'Só depois da queda é que adicionamos alertas.'),
            line('Mr. Lee', 'And what do you propose?', 'E o que você propõe?'),
            line('Priya', 'What we need is better observability. And under no circumstances should secrets be stored in the repository.', 'O que precisamos é de mais observabilidade. E em hipótese alguma segredos devem ficar guardados no repositório.')
          ),
          chunks: [
            ch('Never before have we scaled this fast.', 'Nunca escalamos tão rápido.', 'Never before have we scaled this fast.', '/ˈnɛvər bɪˈfɔr hæv wi skeɪld ðɪs fæst/'),
            ch('What we need is observability.', 'O que precisamos é observabilidade.', 'What we need is better observability.', '/wʌt wi nid ɪz əbˌzɜrvəˈbɪləti/'),
            ch('Only after the outage did we...', 'Só depois da queda nós...', 'Only after the outage did we add alerts.', '/ˈoʊnli ˈæftər ði ˈaʊtˌeɪdʒ dɪd wi/'),
            ch('It is the database that limits us.', 'É o banco de dados que nos limita.', 'It is the database that limits our scalability.', '/ɪt ɪz ðə ˈdeɪtəˌbeɪs ðæt ˈlɪmɪts ʌs/'),
            ch('Bottleneck', 'Gargalo', 'The real bottleneck is I/O.', '/ˈbɑtəlˌnɛk/')
          ],
          exercises: steps({
            recognize: tr(mcq('Which sentence does Priya say about secrets?', ['Under no circumstances secrets should be stored in the repository.', 'Under no circumstances should secrets be stored in the repository.', 'Under no circumstances should be secrets stored in the repository.'], 1, 'SO', 'Inversion: should + subject + be stored.'), 'Qual frase a Priya diz sobre os segredos?'),
            build: ord('Build Priya\'s sentence with inversion: "We added alerts only after the outage."', 'Only after the outage did we add alerts.', 'SO', 'Only after X first → did + we + base verb.'),
            gap: [
              fill('Complete Priya\'s line: "It is the database ___ limits our scalability."', 'that', 'SO', 'It-cleft: It is X that...'),
              lis('What we need is better observability', 'SO', 'Pseudo-cleft for emphasis.')
            ],
            fix: cor('Never before we have scaled this fast.', 'we have', 'have we', 'SO', 'Never before → have we.'),
            produce: wr('Final challenge: Mr. Lee asks: "Why should we invest in this project now?" Answer with one inversion and one cleft sentence.', [['never', 'rarely', 'seldom', 'not only', 'only after', 'under no circumstances', 'by no means'], ['what', 'it is', 'it was', "it's"]], 15, 'Not only would it cut our costs, but it would also improve security. What we need is a decision this month.', 'SO', 'Inversion + cleft.')
          })
        },
        business: {
          title: 'Boardroom persuasion',
          context: 'You argue for an acquisition in a board meeting.',
          scene: scene(
            'In a board meeting, Clara argues for buying a smaller competitor. Mr. Hayes is cautious.',
            line('Clara', 'Rarely do we see margins like these.', 'Raramente vemos margens como estas.'),
            line('Clara', 'Not only would it expand our reach, but it would also cut costs.', 'Não só ampliaria nosso alcance, como também reduziria custos.'),
            line('Mr. Hayes', 'The last company that tried it failed.', 'A última empresa que tentou isso fracassou.'),
            line('Clara', 'Little did they know that the market would crash that year.', 'Mal sabiam eles que o mercado ia quebrar naquele ano.'),
            line('Clara', 'What this deal offers is leverage. It is timing that matters most here.', 'O que este negócio oferece é poder de barganha. É o momento que mais importa aqui.'),
            line('Mr. Hayes', 'Fair point. It will improve the bottom line.', 'Bom argumento. Vai melhorar o resultado final.')
          ),
          chunks: [
            ch('Rarely do we see margins like these.', 'Raramente vemos margens assim.', 'Rarely do we see margins like these.', '/ˈrɛrli du wi si ˈmɑrdʒənz laɪk ðiz/'),
            ch('Not only would it expand our reach...', 'Não só ampliaria nosso alcance...', 'Not only would it expand our reach, it would cut costs.', '/nɑt ˈoʊnli wʊd ɪt ɪkˈspænd ˈaʊər ritʃ/'),
            ch('What this deal offers is leverage.', 'O que este negócio oferece é poder de barganha.', 'What this deal offers is leverage.', '/wʌt ðɪs dil ˈɔfərz ɪz ˈlɛvərɪdʒ/'),
            ch('It is timing that matters most.', 'É o momento que mais importa.', 'It is timing that matters most here.', '/ɪt ɪz ˈtaɪmɪŋ ðæt ˈmætərz moʊst/'),
            ch('Bottom line', 'Resultado final', 'It will improve the bottom line.', '/ˈbɑtəm laɪn/')
          ],
          exercises: steps({
            recognize: tr(mcq('Clara says: "Little did they know that the market would crash." What does it mean?', ['Mal sabiam eles que o mercado ia quebrar.', 'Eles sabiam um pouco sobre o mercado.', 'Eles quase não queriam saber do mercado.'], 0, 'SO', '"Little did they know" = they had no idea.'), 'A Clara diz: "Little did they know that the market would crash." O que significa?'),
            build: ord('Build Clara\'s sentence with inversion: "We rarely see margins like these."', 'Rarely do we see margins like these.', 'SO', 'Rarely → do + we.'),
            gap: [
              fill('Complete Clara\'s line: "Not only ___ it expand our reach, but it would also cut costs."', 'would', 'SO', 'Inversion with the modal: would it expand.'),
              lis('What this deal offers is leverage', 'SO', 'Pseudo-cleft.')
            ],
            fix: cor('Little they knew that the market would crash that year.', 'they knew', 'did they know', 'SO', 'Little first → did they know.'),
            produce: wr('Final challenge: Mr. Hayes asks: "Convince me in two sentences to approve your idea." Use one inversion and one cleft.', [['rarely', 'seldom', 'never', 'not only', 'by no means', 'only'], ['what', 'it is', "it's", 'it was']], 15, 'Rarely do we get a chance like this. What this plan offers is growth with low risk.', 'SO', 'Persuasion: inversion + cleft.')
          })
        },
        travel: {
          title: 'Writing a premium travel review',
          context: 'You write a sophisticated review of a luxury hotel for a travel magazine.',
          scene: scene(
            'Paula reads her magazine review of a hotel in the Douro Valley to her editor, Rui.',
            line('Paula', 'Seldom have I stayed anywhere so peaceful.', 'Raramente me hospedei em um lugar tão tranquilo.'),
            line('Paula', 'Not only is the view stunning, but the staff are superb.', 'Não só a vista é deslumbrante, como a equipe é excelente.'),
            line('Rui', 'Good. What else?', 'Bom. O que mais?'),
            line('Paula', 'What makes it special is the service. We received a complimentary upgrade.', 'O que o torna especial é o atendimento. Recebemos um upgrade de cortesia.'),
            line('Paula', 'Nowhere else will you find such hospitality.', 'Em nenhum outro lugar você vai encontrar tanta hospitalidade.'),
            line('Rui', 'Great ending. Readers will love it.', 'Ótimo final. Os leitores vão adorar.')
          ),
          chunks: [
            ch('Seldom have I stayed anywhere so...', 'Raramente me hospedei num lugar tão...', 'Seldom have I stayed anywhere so peaceful.', '/ˈsɛldəm hæv aɪ steɪd ˈɛniˌwɛr soʊ/'),
            ch('Not only is the view stunning...', 'Não só a vista é deslumbrante...', 'Not only is the view stunning, the staff are superb.', '/nɑt ˈoʊnli ɪz ðə vju ˈstʌnɪŋ/'),
            ch('What makes it special is...', 'O que o torna especial é...', 'What makes it special is the service.', '/wʌt meɪks ɪt ˈspɛʃəl ɪz/'),
            ch('Nowhere else will you find...', 'Em nenhum outro lugar você vai encontrar...', 'Nowhere else will you find such views.', '/ˈnoʊˌwɛr ɛls wɪl ju faɪnd/'),
            ch('Complimentary upgrade', 'Upgrade cortesia', 'We received a complimentary upgrade.', '/ˌkɑmpləˈmɛntəri ˈʌpˌɡreɪd/')
          ],
          exercises: steps({
            recognize: mcq('Which sentence does Paula write?', ['Nowhere else you will find such hospitality.', 'Nowhere else will you find such hospitality.', 'Nowhere else you find will such hospitality.'], 1, 'SO', 'Nowhere first → will you find.'),
            build: ord('Build Paula\'s sentence with inversion: "I have seldom stayed anywhere so peaceful."', 'Seldom have I stayed anywhere so peaceful.', 'SO', 'Seldom → have + I.'),
            gap: [
              fill('Complete Paula\'s line: "What makes it special ___ the service."', 'is', 'SO', 'Pseudo-cleft: What... is...'),
              lis('We received a complimentary upgrade', 'FF', 'Complimentary = cortesia (not "complementar").')
            ],
            fix: cor('Not only the view is stunning, but the staff are superb.', 'the view is', 'is the view', 'SO', 'Not only → is the view.'),
            produce: wr('Final challenge: Rui asks: "Write the opening of a review about a place you loved." Use one inversion (Seldom/Never/Nowhere...) and one cleft (What makes it special is...).', [['seldom', 'never', 'rarely', 'nowhere', 'not only'], ['what', 'it is', "it's", 'it was']], 15, 'Never have I eaten such good seafood. What makes this place special is the family that runs it.', 'SO', 'Review with emphasis.')
          })
        },
        academic: {
          title: 'Thesis defense rhetoric',
          context: 'You defend the originality of your thesis before an examining committee.',
          scene: scene(
            'Lívia defends her thesis; Dr. Evans is on the committee.',
            line('Dr. Evans', 'Why is your topic relevant now?', 'Por que seu tema é relevante agora?'),
            line('Lívia', 'Only recently has research begun to address this question.', 'Só recentemente a pesquisa começou a tratar desta questão.'),
            line('Lívia', 'It is this gap that the thesis addresses.', 'É esta lacuna que a tese aborda.'),
            line('Dr. Evans', 'Were you worried about bias?', 'Você se preocupou com viés?'),
            line('Lívia', 'At no point did the data suggest bias. Part of it was published in a peer-reviewed journal.', 'Em momento algum os dados sugeriram viés. Parte foi publicada numa revista revisada por pares.'),
            line('Lívia', 'What this study contributes is a new framework for teacher training.', 'O que este estudo traz de contribuição é um novo modelo para a formação de professores.')
          ),
          chunks: [
            ch('Only recently has research begun to...', 'Só recentemente a pesquisa começou a...', 'Only recently has research begun to address this.', '/ˈoʊnli ˈrisəntli hæz ˈrisɜrtʃ bɪˈɡʌn tu/'),
            ch('What this study contributes is...', 'O que este estudo traz de contribuição é...', 'What this study contributes is a new framework.', '/wʌt ðɪs ˈstʌdi kənˈtrɪbjuts ɪz/'),
            ch('At no point did the data suggest...', 'Em momento algum os dados sugeriram...', 'At no point did the data suggest bias.', '/æt noʊ pɔɪnt dɪd ðə ˈdeɪtə səɡˈdʒɛst/'),
            ch('It is this gap that...', 'É esta lacuna que...', 'It is this gap that the thesis addresses.', '/ɪt ɪz ðɪs ɡæp ðæt/'),
            ch('Peer-reviewed', 'Revisado por pares', 'It was published in a peer-reviewed journal.', '/pɪr rɪˈvjud/')
          ],
          exercises: steps({
            recognize: mcq('Lívia says: "It is this gap that the thesis addresses." What kind of sentence is it?', ['An it-cleft (emphasis on "this gap")', 'A question', 'A conditional'], 0, 'SO', 'It is + focus + that + rest.'),
            build: ord('Build Lívia\'s sentence with inversion: "Research has only recently begun to address this question."', 'Only recently has research begun to address this question.', 'SO', 'Only recently → has + research.'),
            gap: [
              fill('Complete Lívia\'s line: "At no point ___ the data suggest bias."', 'did', 'SO', 'At no point → did + subject + base verb.'),
              lis('What this study contributes is a new framework', 'SO', 'Pseudo-cleft.')
            ],
            fix: cor('It is this gap what the thesis addresses.', 'what', 'that', 'SO', 'It-cleft: It is X that...'),
            produce: wr('Final challenge: Dr. Evans asks: "What is the main contribution of your work or project?" Answer with a cleft (What... is / It is... that) and one inversion.', [['what', 'it is', "it's"], ['only recently', 'never', 'rarely', 'at no point', 'not only', 'seldom']], 15, 'What this project contributes is a simple tool for small schools. Rarely have teachers had access to such data.', 'SO', 'Academic emphasis.')
          })
        },
        pop: {
          title: 'Writing a sharp film review',
          context: 'You write an opinionated review of a blockbuster for a pop culture blog.',
          scene: scene(
            'Bia records a video review of a blockbuster sequel; Max comments.',
            line('Bia', 'Rarely has a sequel been this good.', 'Raramente uma sequência foi tão boa.'),
            line('Bia', 'Not once did I check my phone during the movie.', 'Nem uma vez olhei o celular durante o filme.'),
            line('Max', 'And the story?', 'E a história?'),
            line('Bia', 'Never have I seen a plot twist like that.', 'Nunca vi uma reviravolta como aquela.'),
            line('Bia', "It's the villain that steals the show. What really sells it is the soundtrack.", 'É o vilão que rouba a cena. O que realmente convence é a trilha sonora.')
          ),
          chunks: [
            ch('Rarely has a sequel been this good.', 'Raramente uma sequência foi tão boa.', 'Rarely has a sequel been this good.', '/ˈrɛrli hæz ə ˈsikwəl bɪn ðɪs ɡʊd/'),
            ch('What really sells it is...', 'O que realmente convence é...', 'What really sells it is the soundtrack.', '/wʌt ˈrɪli sɛlz ɪt ɪz/'),
            ch('Not once did I check my phone.', 'Nem uma vez olhei o celular.', 'Not once did I check my phone.', '/nɑt wʌns dɪd aɪ tʃɛk maɪ foʊn/'),
            ch("It's the villain that steals the show.", 'É o vilão que rouba a cena.', "It's the villain that steals the show.", '/ɪts ðə ˈvɪlən ðæt stilz ðə ʃoʊ/'),
            ch('Plot twist', 'Reviravolta', 'Never have I seen a plot twist like that.', '/plɑt twɪst/')
          ],
          exercises: steps({
            recognize: mcq('Which sentence does Bia say?', ['Not once I checked my phone during the movie.', 'Not once did I check my phone during the movie.', 'Not once I did check my phone during the movie.'], 1, 'SO', 'Not once → did I check.'),
            build: ord('Build Bia\'s sentence with inversion: "I have never seen a plot twist like that."', 'Never have I seen a plot twist like that.', 'SO', 'Never → have + I.'),
            gap: [
              fill('Complete Bia\'s line: "It\'s the villain ___ steals the show."', 'that', 'SO', 'It-cleft: It is X that...'),
              lis('Rarely has a sequel been this good', 'SO', 'Rarely → has + subject.')
            ],
            fix: cor('What really sells it are the soundtrack.', 'are', 'is', 'SO', 'Pseudo-cleft with a singular focus: is.'),
            produce: wr('Final challenge: Max asks: "What did you think of the last film or series you watched?" Answer with one inversion and one cleft.', [['rarely', 'never', 'not once', 'seldom', 'not only'], ['what', 'it is', "it's", 'it was']], 15, 'Not once did I get bored during the film. What really sells it is the brilliant acting.', 'SO', 'Opinionated review.')
          })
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
        scene: scene(
          'Nina and Caio, co-founders of a small company, look back at their decisions over coffee.',
          line('Nina', "If we had invested in automation last year, we wouldn't be struggling today.", 'Se tivéssemos investido em automação no ano passado, não estaríamos sofrendo hoje.'),
          line('Caio', 'True. And if Marta had accepted the offer in 2024, she would be VP now.', 'Verdade. E se a Marta tivesse aceitado a proposta em 2024, ela seria vice-presidente agora.'),
          line('Nina', 'Had I known about the delay, I would be in Lisbon with the client now.', 'Se eu soubesse do atraso, estaria em Lisboa com o cliente agora.'),
          line('Caio', 'And me? If I were more careful, I would have noticed the error yesterday.', 'E eu? Se eu fosse mais cuidadoso, teria percebido o erro ontem.'),
          line('Nina', "If he weren't so stubborn, he would have accepted our advice.", 'Se ele não fosse tão teimoso, teria aceitado nosso conselho.'),
          line('Caio', 'In hindsight, hiring Ana was the right call. But for your help, we would be lost.', 'Em retrospecto, contratar a Ana foi a decisão certa. Não fosse pela sua ajuda, estaríamos perdidos.')
        ),
        contrast: 'Mixed conditionals cross time frames. <strong>Past cause → present result</strong>: <em>If + Past Perfect, ... would + base verb</em>: <em>If we <strong>had invested</strong> in automation last year, we <strong>wouldn\'t be</strong> struggling today.</em> <strong>Present/general state → past result</strong>: <em>If + Past Simple, ... would have + participle</em>: <em>If I <strong>were</strong> more organized, I <strong>would have finished</strong> yesterday.</em> In Portuguese both often collapse into "se tivéssemos... estaríamos". Inverted formal version: <em><strong>Had we invested</strong>..., we would be...</em>',
        chunks: [
          ch('If we had invested..., we would be...', 'Se tivéssemos investido..., estaríamos...', 'If we had invested earlier, we would be leaders now.', '/ɪf wi hæd ɪnˈvɛstɪd ... wi wʊd bi/'),
          ch("We wouldn't be struggling now if...", 'Não estaríamos sofrendo agora se...', "We wouldn't be struggling now if we had planned.", '/wi ˈwʊdənt bi ˈstrʌɡlɪŋ naʊ ɪf/'),
          ch('Had I known..., I would...', 'Se eu soubesse..., eu...', 'Had I known, I would be there now.', '/hæd aɪ noʊn aɪ wʊd/'),
          ch('If I were more careful, I would have...', 'Se eu fosse mais cuidadoso, teria...', 'If I were more careful, I would have noticed.', '/ɪf aɪ wɜr mɔr ˈkɛrfəl aɪ wʊdəv/'),
          ch('In hindsight', 'Em retrospecto', 'In hindsight, it was the right call.', '/ɪn ˈhaɪndˌsaɪt/'),
          ch('But for...', 'Não fosse por...', 'But for your help, we would be lost.', '/bʌt fɔr/')
        ],
        exercises: steps({
          recognize: [
            mcq('Caio says: "If Marta had accepted the offer in 2024, she would be VP now." What is the time logic?', ['Past cause → present result', 'Present cause → future result', 'Past cause → past result'], 0, 'TA', 'had accepted (past) → would be (now).'),
            mcq('Which sentence does Caio say about himself?', ['If I were more careful, I would have noticed the error yesterday.', 'If I was careful, I will notice the error yesterday.', 'If I had been careful, I would notice the error yesterday.'], 0, 'TA', 'Permanent trait (present) → past result: would have noticed.')
          ],
          build: ord('Build Nina\'s sentence with formal inversion: "If I had known about the delay, I would be in Lisbon now."', 'Had I known about the delay, I would be in Lisbon now.', 'SO', 'Had + subject + participle replaces "If I had".'),
          gap: [
            fill('Complete Nina\'s line: "If we ___ in automation last year, we wouldn\'t be struggling today." (verb invest)', 'had invested', 'TA', 'Past cause: Past Perfect.', ["'d invested"]),
            lis('But for your help we would be lost', 'TA', 'But for = não fosse por.')
          ],
          fix: cor('If Marta had accepted the offer in 2024, she would have been VP now.', 'would have been', 'would be', 'TA', '"Now" signals a present result: would be.'),
          produce: wr('Final challenge: Nina asks: "Which past decision changed your life today?" Answer with a mixed conditional (If I had..., I would... now).', [['if', 'had'], ['would', "wouldn't", "'d"]], 12, "If I hadn't studied English at university, I wouldn't have this job now.", 'TA', 'If + Past Perfect, would + base verb (now).')
        })
      },
      practice: {
        tech: {
          title: 'Tech debt retrospective',
          context: 'You explain to leadership how past shortcuts affect the product today.',
          scene: scene(
            'Leo explains to the CTO, Mr. Lee, why the team is always fixing old problems.',
            line('Mr. Lee', 'Why are releases so slow?', 'Por que os lançamentos estão tão lentos?'),
            line('Leo', "Technical debt slows every release. We spend half our time firefighting.", 'A dívida técnica atrasa cada lançamento. Passamos metade do tempo apagando incêndio.'),
            line('Leo', "If we had written tests in 2022, we wouldn't be firefighting now.", 'Se tivéssemos escrito testes em 2022, não estaríamos apagando incêndio agora.'),
            line('Mr. Lee', 'And the database?', 'E o banco de dados?'),
            line('Leo', 'Had we chosen a managed database, we would have fewer outages today.', 'Se tivéssemos escolhido um banco gerenciado, teríamos menos quedas hoje.'),
            line('Leo', 'If we had refactored last year, the legacy code would be easier to maintain now.', 'Se tivéssemos refatorado no ano passado, o código legado seria mais fácil de manter agora.')
          ),
          chunks: [
            ch('If we had written tests, we would not be...', 'Se tivéssemos escrito testes, não estaríamos...', "If we had written tests, we wouldn't be firefighting now.", '/ɪf wi hæd ˈrɪtən tɛsts wi wʊd nɑt bi/'),
            ch('Firefighting', 'Apagar incêndio', 'We spend half our time firefighting.', '/ˈfaɪərˌfaɪtɪŋ/'),
            ch('Had we chosen Postgres...', 'Se tivéssemos escolhido Postgres...', 'Had we chosen Postgres, migration would be easy now.', '/hæd wi ˈtʃoʊzən ˈpoʊstɡrɛs/'),
            ch('Technical debt', 'Dívida técnica', 'Technical debt slows every release.', '/ˈtɛknɪkəl dɛt/'),
            ch('Legacy code', 'Código legado', 'The legacy code would be gone by now.', '/ˈlɛɡəsi koʊd/')
          ],
          exercises: steps({
            recognize: mcq('Leo says: "___ we chosen a managed database, we would have fewer outages today." Which word opens the sentence?', ['If', 'Had', 'Have'], 1, 'SO', 'Inverted conditional: Had we chosen...'),
            build: ord('Build Leo\'s sentence: "Se tivéssemos escrito testes em 2022, não estaríamos apagando incêndio agora."', "If we had written tests in 2022, we wouldn't be firefighting now.", 'TA', 'Past cause → present result.'),
            gap: [
              fill('Complete Leo\'s line: "If we had refactored last year, the legacy code ___ easier to maintain now."', 'would be', 'TA', 'Past cause → present result: would be.', ["'d be"]),
              lis('Technical debt slows every release', 'CO', 'Technical debt = dívida técnica.')
            ],
            fix: cor("If we wrote tests in 2022, we wouldn't be firefighting now.", 'wrote', 'had written', 'TA', 'Past cause needs Past Perfect.'),
            produce: wr('Final challenge: Mr. Lee asks: "What past technical decision is still hurting a project you know?" Answer with a mixed conditional.', [['if', 'had'], ['would', "wouldn't", "'d"]], 12, "If we had documented the API, new developers wouldn't be so lost now.", 'TA', 'Mixed conditional.')
          })
        },
        business: {
          title: 'Strategic review',
          context: 'The executive team reviews how past bets shaped the company\'s current position.',
          scene: scene(
            'In the strategic review, Clara and Mr. Hayes discuss past bets.',
            line('Clara', 'If we had entered Mexico in 2020, we would be market leaders now.', 'Se tivéssemos entrado no México em 2020, seríamos líderes de mercado agora.'),
            line('Mr. Hayes', 'It was a missed opportunity. We would be in a stronger position today.', 'Foi uma oportunidade perdida. Estaríamos numa posição mais forte hoje.'),
            line('Clara', 'And if we had hired a CFO earlier, our finances would be healthier now.', 'E se tivéssemos contratado um diretor financeiro antes, nossas finanças estariam mais saudáveis agora.'),
            line('Mr. Hayes', 'If our margins were higher, we would have expanded last year.', 'Se nossas margens fossem maiores, teríamos expandido no ano passado.'),
            line('Clara', 'And if we had acquired that startup, we would own the market today. The ROI would be much higher now.', 'E se tivéssemos comprado aquela startup, seríamos donos do mercado hoje. O retorno seria muito maior agora.')
          ),
          chunks: [
            ch('If we had entered Mexico in 2020...', 'Se tivéssemos entrado no México em 2020...', 'If we had entered Mexico in 2020, we would be market leaders.', '/ɪf wi hæd ˈɛntərd ˈmɛksɪˌkoʊ ɪn ˌtwɛnti ˈtwɛnti/'),
            ch('We would be in a stronger position.', 'Estaríamos numa posição mais forte.', 'We would be in a stronger position today.', '/wi wʊd bi ɪn ə ˈstrɔŋɡər pəˈzɪʃən/'),
            ch('If our margins were higher, we would have...', 'Se nossas margens fossem maiores, teríamos...', 'If our margins were higher, we would have expanded.', '/ɪf ˈaʊər ˈmɑrdʒənz wɜr ˈhaɪər wi wʊdəv/'),
            ch('Missed opportunity', 'Oportunidade perdida', 'It was a missed opportunity.', '/mɪst ˌɑpərˈtunəti/'),
            ch('ROI', 'Retorno sobre investimento', 'The ROI would be much higher now.', '/ˌɑrˌoʊˈaɪ/')
          ],
          exercises: steps({
            recognize: mcq('Clara says: "If we had hired a CFO earlier, our finances ___ healthier now." Which form does she use?', ['would have been', 'would be', 'will be'], 1, 'TA', 'Present result: would be.'),
            build: ord('Build Mr. Hayes\'s sentence: "Se nossas margens fossem maiores, teríamos expandido."', 'If our margins were higher, we would have expanded.', 'TA', 'Present state → past result.'),
            gap: [
              fill('Complete Clara\'s line: "If we ___ that startup, we would own the market today." (verb acquire)', 'had acquired', 'TA', 'Past cause: Past Perfect.', ["'d acquired"]),
              lis('It was a missed opportunity', 'CO', 'Missed opportunity.')
            ],
            fix: cor('If our margins were higher, we would expand last year.', 'would expand', 'would have expanded', 'TA', 'Past result: would have + participle.'),
            produce: wr('Final challenge: Mr. Hayes asks: "What would your company or team be like today if one past decision had been different?" Answer with a mixed conditional.', [['if', 'had'], ['would', "wouldn't", "'d"]], 12, 'If we had opened an online store in 2020, we would have more customers today.', 'TA', 'Past cause → present result.')
          })
        },
        travel: {
          title: 'Travel regrets',
          context: 'You reflect with friends on travel decisions and their current consequences.',
          scene: scene(
            'Paula and Joana are stuck at Rome airport because of a strike.',
            line('Paula', "We wouldn't be stuck here if we had checked the strike.", 'Não estaríamos presas aqui se tivéssemos checado a greve.'),
            line('Joana', 'If we had taken the earlier train, we would be at the hotel now.', 'Se tivéssemos pegado o trem mais cedo, estaríamos no hotel agora.'),
            line('Paula', 'And if we had avoided the layover, we would be home.', 'E se tivéssemos evitado a escala, estaríamos em casa.'),
            line('Joana', 'Had I bought travel insurance, I would be calm now.', 'Se eu tivesse comprado seguro-viagem, estaria tranquila agora.'),
            line('Paula', 'If I spoke Italian, I would have understood the announcement.', 'Se eu falasse italiano, teria entendido o aviso.')
          ),
          chunks: [
            ch('If I had booked earlier, I would be...', 'Se eu tivesse reservado antes, estaria...', 'If I had booked earlier, I would be in Bali now.', '/ɪf aɪ hæd bʊkt ˈɜrliər aɪ wʊd bi/'),
            ch('If I spoke Italian, I would have...', 'Se eu falasse italiano, teria...', 'If I spoke Italian, I would have understood the guide.', '/ɪf aɪ spoʊk ɪˈtæljən aɪ wʊdəv/'),
            ch("We wouldn't be stuck here if...", 'Não estaríamos presos aqui se...', "We wouldn't be stuck here if we had checked the strike.", '/wi ˈwʊdənt bi stʌk hɪr ɪf/'),
            ch('Layover', 'Escala', 'If we had avoided the layover, we would be home.', '/ˈleɪˌoʊvər/'),
            ch('Travel insurance', 'Seguro-viagem', 'Had I bought travel insurance, I would be calm now.', '/ˈtrævəl ɪnˈʃʊrəns/')
          ],
          exercises: steps({
            recognize: mcq('Paula says: "If I ___ Italian, I would have understood the announcement." Which form?', ['spoke', 'had spoken', 'speak'], 0, 'TA', 'Present state (I don\'t speak) → past result.'),
            build: ord('Build Joana\'s sentence with inversion: "Se eu tivesse comprado seguro-viagem, estaria tranquila agora."', 'Had I bought travel insurance, I would be calm now.', 'SO', 'Had + subject + participle.'),
            gap: [
              fill('Complete Joana\'s line: "If we had taken the earlier train, we ___ at the hotel now."', 'would be', 'TA', 'Present result.', ["'d be"]),
              lis('We would not be stuck here if we had checked the strike', 'TA', 'Mixed conditional.')
            ],
            fix: cor('If I bought travel insurance, I would be calm now.', 'bought', 'had bought', 'TA', 'Past cause: had bought.'),
            produce: wr('Final challenge: Joana asks: "What travel decision do you regret, and how would things be different now?" Answer with a mixed conditional.', [['if', 'had'], ['would', "wouldn't", "'d"]], 12, 'If I had learned Spanish before my trip, I would have more friends in Chile now.', 'TA', 'Mixed conditional.')
          })
        },
        academic: {
          title: 'Discussing a research trajectory',
          context: 'In a seminar, you reflect on how earlier methodological choices affect your current findings.',
          scene: scene(
            'In a seminar, Omar reflects on his methods with Dr. Evans.',
            line('Omar', 'Had we piloted the survey, the data would be cleaner now.', 'Se tivéssemos feito um piloto do questionário, os dados estariam mais limpos agora.'),
            line('Dr. Evans', 'What about age?', 'E a idade?'),
            line('Omar', 'Age may be a confounding variable. If we had controlled for age, the results would be more reliable now.', 'A idade pode ser uma variável de confusão. Se tivéssemos controlado a idade, os resultados seriam mais confiáveis agora.'),
            line('Dr. Evans', 'And the sample size?', 'E o tamanho da amostra?'),
            line('Omar', 'If the sample were larger, we would have detected the effect in 2023.', 'Se a amostra fosse maior, teríamos detectado o efeito em 2023.'),
            line('Dr. Evans', 'Still, the findings would be more robust now with a second wave.', 'Mesmo assim, os resultados seriam mais robustos agora com uma segunda rodada.')
          ),
          chunks: [
            ch('Had we piloted the survey...', 'Se tivéssemos feito piloto do questionário...', 'Had we piloted the survey, the data would be cleaner.', '/hæd wi ˈpaɪlətɪd ðə ˈsɜrveɪ/'),
            ch('The findings would be more robust.', 'Os resultados seriam mais robustos.', 'The findings would be more robust now.', '/ðə ˈfaɪndɪŋz wʊd bi mɔr roʊˈbʌst/'),
            ch('If the field were less fragmented...', 'Se a área fosse menos fragmentada...', 'If the field were less fragmented, it would have advanced faster.', '/ɪf ðə fild wɜr lɛs ˈfræɡˌmɛntɪd/'),
            ch('Confounding variable', 'Variável de confusão', 'Age may be a confounding variable.', '/kənˈfaʊndɪŋ ˈvɛriəbəl/'),
            ch('Robust', 'Robusto, sólido', 'The results are robust.', '/roʊˈbʌst/')
          ],
          exercises: steps({
            recognize: mcq('Omar says: "If we had controlled for age, the results ___ more reliable now." Which form?', ['would be', 'would have', 'will be'], 0, 'TA', 'Present result: would be.'),
            build: ord('Build Omar\'s sentence with inversion: "Se tivéssemos feito um piloto do questionário, os dados estariam mais limpos agora."', 'Had we piloted the survey, the data would be cleaner now.', 'SO', 'Inverted past conditional: Had we piloted.'),
            gap: [
              fill('Complete Omar\'s line: "Age may be a ___ variable." (variável de confusão)', 'confounding', 'CO', 'Confounding variable.'),
              lis('The findings would be more robust now', 'TA', 'Present result.')
            ],
            fix: cor('If the sample were larger, we would detect the effect in 2023.', 'would detect', 'would have detected', 'TA', 'Past result: would have detected.'),
            produce: wr('Final challenge: Dr. Evans asks: "What would you have done differently in a past study or course?" Answer with a mixed conditional.', [['if', 'had', 'were'], ['would', "wouldn't", "'d"]], 12, 'If I had chosen a smaller topic, my thesis would be finished now.', 'TA', 'Mixed conditional.')
          })
        },
        pop: {
          title: 'What if they had...?',
          context: 'Fans debate how a different season finale would have changed the show today.',
          scene: scene(
            'Bia and Max debate why their favourite show was cancelled.',
            line('Bia', 'If they had kept the original cast, the show would still be on air today.', 'Se tivessem mantido o elenco original, a série ainda estaria no ar hoje.'),
            line('Max', "If they hadn't cancelled it, we would be watching season 5 now.", 'Se não tivessem cancelado, estaríamos assistindo à quinta temporada agora.'),
            line('Bia', 'If I were the director, I would have cut that scene.', 'Se eu fosse a diretora, teria cortado aquela cena.'),
            line('Max', 'There is a fan theory about it. If the lead actor had signed with Marvel, he would be famous now.', 'Tem uma teoria de fã sobre isso. Se o ator principal tivesse assinado com a Marvel, seria famoso agora.'),
            line('Bia', 'Fair enough, that makes sense.', 'Justo, faz sentido.')
          ),
          chunks: [
            ch('If they had kept the original cast...', 'Se tivessem mantido o elenco original...', 'If they had kept the original cast, the show would still be on.', '/ɪf ðeɪ hæd kɛpt ði əˈrɪdʒənəl kæst/'),
            ch('It would still be on air.', 'Ainda estaria no ar.', 'It would still be on air today.', '/ɪt wʊd stɪl bi ɑn ɛr/'),
            ch('If I were the director, I would have...', 'Se eu fosse o diretor, teria...', 'If I were the director, I would have cut that scene.', '/ɪf aɪ wɜr ðə dəˈrɛktər aɪ wʊdəv/'),
            ch('Fan theory', 'Teoria de fã', 'There is a fan theory about it.', '/fæn ˈθɪri/'),
            ch('Fair enough', 'Justo / faz sentido', 'Fair enough, that makes sense.', '/fɛr ɪˈnʌf/')
          ],
          exercises: steps({
            recognize: mcq('Bia says: "If I ___ the director, I would have cut that scene." Which form?', ['were', 'had been', 'am'], 0, 'TA', 'General state → past result.'),
            build: ord('Build Bia\'s sentence: "Se tivessem mantido o elenco original, a série ainda estaria no ar hoje."', 'If they had kept the original cast, the show would still be on air today.', 'TA', 'Past cause → present result.'),
            gap: [
              fill('Complete Max\'s line: "If they hadn\'t cancelled it, we ___ watching season 5 now."', 'would be', 'TA', 'Present result: would be + -ing.', ["'d be"]),
              lis('There is a fan theory about it', 'CO', 'Fan theory = teoria de fã.')
            ],
            fix: cor('If the lead actor signed with Marvel, he would be famous now.', 'signed', 'had signed', 'TA', 'Past cause: had signed.'),
            produce: wr('Final challenge: Max asks: "If a famous show or game had ended differently, what would be different today?" Answer with a mixed conditional.', [['if', 'had'], ['would', "wouldn't", "'d"]], 12, 'If the game had sold better, there would be a sequel now.', 'TA', 'Mixed conditional.')
          })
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
        scene: scene(
          'In a budget meeting, Renata disagrees with her director, Mr. Grant, about the launch plan.',
          line('Mr. Grant', 'So we launch in March with the current numbers. Any objections?', 'Então lançamos em março com os números atuais. Alguma objeção?'),
          line('Renata', "I see where you're coming from, though there appears to be a slight discrepancy in these figures.", 'Entendo seu ponto, embora pareça haver uma pequena discrepância nesses números.'),
          line('Mr. Grant', 'A discrepancy? Where?', 'Uma discrepância? Onde?'),
          line('Renata', "The marketing costs seem somewhat low. I'm not entirely convinced that March is realistic.", 'Os custos de marketing parecem um tanto baixos. Não estou totalmente convencida de que março seja realista.'),
          line('Renata', "To play devil's advocate for a moment, what if prices drop? I wonder if we might revisit the timeline.", 'Fazendo o advogado do diabo por um instante, e se os preços caírem? Será que poderíamos rever o cronograma?'),
          line('Mr. Grant', "Fair point. I don't pretend to know every number. Would it be possible to send me a revised plan?", 'Bom argumento. Não finjo saber todos os números. Seria possível me mandar um plano revisado?')
        ),
        contrast: 'Anglo-Saxon professional culture values indirectness when criticizing. "<em>Your proposal won\'t work</em>" sounds hostile, even if a direct translation of Portuguese ("<em>Isso não vai funcionar</em>") feels neutral to us. Hedging tools: <strong>seem/appear</strong> (<em>There appears to be a slight discrepancy</em>), <strong>modals</strong> (<em>might, could, may</em>), <strong>softeners</strong> (<em>slightly, somewhat, a bit</em>), <strong>questions instead of statements</strong> (<em>Have we considered...?</em>), and <strong>acknowledging first</strong> (<em>I see where you\'re coming from, though...</em>). Careful: "<em>Pretend</em>" means "fingir", not "pretender" (use <em>intend</em>).',
        chunks: [
          ch("I see where you're coming from, though...", 'Entendo seu ponto, embora...', "I see where you're coming from, though I wonder if we might consider other options.", '/aɪ si wɛr jʊr ˈkʌmɪŋ frʌm ðoʊ/'),
          ch('There appears to be a slight discrepancy in...', 'Parece haver uma pequena discrepância em...', 'There appears to be a slight discrepancy in these figures.', '/ðɛr əˈpɪrz tu bi ə slaɪt dɪˈskrɛpənsi ɪn/'),
          ch("To play devil's advocate for a moment...", 'Fazendo o advogado do diabo por um instante...', "To play devil's advocate for a moment, what if prices drop?", '/tu pleɪ ˈdɛvəlz ˈædvəkət fɔr ə ˈmoʊmənt/'),
          ch('I wonder if we might...', 'Será que poderíamos...', 'I wonder if we might revisit the timeline.', '/aɪ ˈwʌndər ɪf wi maɪt/'),
          ch("I'm not entirely convinced that...", 'Não estou totalmente convencido de que...', "I'm not entirely convinced that this is the best path.", '/aɪm nɑt ɪnˈtaɪərli kənˈvɪnst ðæt/'),
          ch('Would it be possible to...?', 'Seria possível...?', 'Would it be possible to extend the deadline?', '/wʊd ɪt bi ˈpɑsəbəl tu/')
        ],
        exercises: steps({
          recognize: [
            mcq('Renata wants to say "Your numbers are wrong." What does she actually say?', ['Your numbers are totally wrong.', 'There appears to be a slight discrepancy in these figures.', 'These numbers is not correct.'], 1, 'CO', 'Hedge with "appears" and "slight".'),
            tr(mcq('Mr. Grant says: "I don\'t pretend to know every number." What does he mean?', ['Não pretendo saber todos os números.', 'Não finjo / não afirmo saber todos os números.', 'Não quero saber todos os números.'], 1, 'FF', '"Pretend" = fingir/alegar. "Pretender" = intend.'), 'O Mr. Grant diz: "I don\'t pretend to know every number." O que ele quer dizer?')
          ],
          build: ord('Build Renata\'s sentence: "Será que poderíamos rever o cronograma?"', 'I wonder if we might revisit the timeline.', 'CO', 'Hedging with wonder + might.'),
          gap: [
            fill('Complete Renata\'s line: "To play devil\'s ___ for a moment, what if prices drop?"', 'advocate', 'CO', 'Fixed expression: play devil\'s advocate.'),
            lis('Would it be possible to send me a revised plan', 'CO', 'Would it be possible to...? = polite request.')
          ],
          fix: cor('The marketing costs are wrong and March will not work.', 'will not work', 'might not be realistic', 'CO', 'Hedge with a modal: might not be realistic (or "may not work").', ['may not work', 'might not work', 'may not be realistic']),
          produce: wr('Final challenge: Mr. Grant asks: "What do you think of my plan to cut the training budget?" Disagree diplomatically (acknowledge first, then hedge).', [['see', 'understand', 'get'], ['might', 'could', 'wonder', 'perhaps', 'may']], 14, "I see where you're coming from, though I wonder if we might keep part of the training budget.", 'CO', 'Acknowledge + hedge with a modal.')
        })
      },
      practice: {
        tech: {
          title: 'Diplomatic code review',
          context: 'You review a senior colleague\'s pull request and need to point out serious problems tactfully.',
          scene: scene(
            'Bruno comments on a pull request from his senior colleague, Hannah, during a review call.',
            line('Hannah', "So, what do you think of my pull request?", 'E aí, o que você acha do meu pull request?'),
            line('Bruno', 'Overall it looks good. Have we considered the edge case with empty input?', 'No geral está bom. Já consideramos o caso extremo com entrada vazia?'),
            line('Bruno', 'I could be wrong, but this might introduce a race condition when traffic spikes.', 'Posso estar enganado, mas isso pode introduzir uma condição de corrida quando o tráfego dispara.'),
            line('Hannah', 'Hmm, good catch. Anything else?', 'Hmm, bem observado. Mais alguma coisa?'),
            line('Bruno', 'Nit: maybe rename this variable? And would you be open to splitting this pull request into two?', 'Detalhe: talvez renomear esta variável? E você estaria aberta a dividir este pull request em dois?'),
            line('Hannah', 'Sure, that makes sense. Perhaps the tests were missing too.', 'Claro, faz sentido. Talvez os testes também estivessem faltando.')
          ),
          chunks: [
            ch('Have we considered...?', 'Já consideramos...?', 'Have we considered the edge case with empty input?', '/hæv wi kənˈsɪdərd/'),
            ch('This might cause issues when...', 'Isso pode causar problemas quando...', 'This might cause issues when traffic spikes.', '/ðɪs maɪt kɔz ˈɪʃuz wɛn/'),
            ch('Nit:', 'Detalhe (ajuste menor):', 'Nit: maybe rename this variable?', '/nɪt/'),
            ch('I could be wrong, but...', 'Posso estar enganado, mas...', 'I could be wrong, but this looks like a race condition.', '/aɪ kʊd bi rɔŋ bʌt/'),
            ch('Would you be open to...?', 'Você estaria aberto a...?', 'Would you be open to splitting this PR?', '/wʊd ju bi ˈoʊpən tu/')
          ],
          exercises: steps({
            recognize: mcq('Which comment does Bruno use to point out the race condition?', ['This code is bad.', 'I could be wrong, but this might introduce a race condition.', 'Fix this now.'], 1, 'CO', 'Hedge (could be wrong, might).'),
            build: ord('Build Bruno\'s question: "Já consideramos o caso extremo com entrada vazia?"', 'Have we considered the edge case with empty input?', 'CO', 'A question instead of a direct criticism.'),
            gap: [
              fill('Complete Bruno\'s line: "Would you be open ___ splitting this pull request into two?"', 'to', 'SO', 'Be open to + -ing.'),
              lis('Have we considered the edge case with empty input', 'CO', 'A question instead of a direct criticism.')
            ],
            fix: cor('You forgot the tests, obviously.', 'obviously', 'perhaps', 'CO', 'Drop "obviously" (it sounds condescending); soften instead.', ['maybe', 'possibly', 'it seems']),
            produce: wr('Final challenge: Hannah asks: "Be honest, is my code ready to merge?" Point out a problem tactfully.', [['could', 'might', 'may', 'perhaps', 'maybe'], ['considered', 'wonder', 'open', 'wrong']], 12, 'I could be wrong, but have we considered what happens when the list is empty?', 'CO', 'Hedge + question.')
          })
        },
        business: {
          title: 'Pushing back on a client',
          context: 'A key client demands an unrealistic deadline and you need to push back politely.',
          scene: scene(
            'Mr. Baxter, a key client, demands the full project in two weeks. Laura answers on a video call.',
            line('Mr. Baxter', 'We need everything delivered in two weeks. Is that clear?', 'Precisamos de tudo entregue em duas semanas. Está claro?'),
            line('Laura', "I'm afraid that might be challenging with our current bandwidth.", 'Receio que isso possa ser difícil com a nossa capacidade atual.'),
            line('Mr. Baxter', 'Other agencies say they can do it.', 'Outras agências dizem que conseguem.'),
            line('Laura', 'With all due respect, our data suggest otherwise. Would it be feasible to phase the delivery?', 'Com todo o respeito, nossos dados sugerem o contrário. Seria viável entregar em fases?'),
            line('Laura', 'Perhaps we could explore a middle ground: the core features in two weeks, the rest in May.', 'Talvez pudéssemos explorar um meio-termo: as funções principais em duas semanas, o resto em maio.'),
            line('Mr. Baxter', 'Fine. Send me the proposal and we might consider it.', 'Certo. Mande a proposta e talvez a gente considere.')
          ),
          chunks: [
            ch("I'm afraid that might be challenging.", 'Receio que isso possa ser difícil.', "I'm afraid that might be challenging with our current bandwidth.", '/aɪm əˈfreɪd ðæt maɪt bi ˈtʃælɪndʒɪŋ/'),
            ch('Bandwidth', 'Capacidade / disponibilidade', "We don't have the bandwidth this month.", '/ˈbændˌwɪdθ/'),
            ch('Would it be feasible to...?', 'Seria viável...?', 'Would it be feasible to phase the delivery?', '/wʊd ɪt bi ˈfizəbəl tu/'),
            ch('With all due respect...', 'Com todo o respeito...', 'With all due respect, the data suggest otherwise.', '/wɪð ɔl du rɪˈspɛkt/'),
            ch('Perhaps we could explore...', 'Talvez pudéssemos explorar...', 'Perhaps we could explore a middle ground.', '/pərˈhæps wi kʊd ɪkˈsplɔr/')
          ],
          exercises: steps({
            recognize: mcq('How does Laura first react to the two-week deadline?', ["That's impossible.", "I'm afraid that might be challenging with our current bandwidth.", 'No way.'], 1, 'CO', 'Hedge: "I\'m afraid" + "might".'),
            build: ord('Build Laura\'s question: "Seria viável entregar em fases?"', 'Would it be feasible to phase the delivery?', 'CO', 'Would it be feasible to...?'),
            gap: [
              fill('Complete Laura\'s line: "Perhaps we ___ explore a middle ground." (modal)', 'could', 'CO', 'Soft suggestion: could/might.', ['might']),
              lis('With all due respect our data suggest otherwise', 'CO', 'With all due respect = com todo o respeito.')
            ],
            fix: cor('You must accept a phased delivery.', 'must accept', 'might consider', 'CO', 'Replace the order with a suggestion.', ['could consider', 'may want to consider']),
            produce: wr('Final challenge: Mr. Baxter asks: "Can you cut your price by 40%?" Push back politely and offer an alternative.', [["afraid", 'respect', 'unfortunately'], ['could', 'might', 'perhaps', 'feasible', 'possible']], 12, "I'm afraid that might be difficult, but perhaps we could reduce the scope instead.", 'CO', 'Hedge + alternative.')
          })
        },
        travel: {
          title: 'Complaining with class',
          context: 'Your room is not what you booked and you complain at the front desk firmly but politely.',
          scene: scene(
            'Sofia booked a sea-view room, but got a room facing the car park. She goes to the front desk.',
            line('Sofia', 'Good evening. I was wondering if you could help me with my room.', 'Boa noite. Será que você poderia me ajudar com o meu quarto?'),
            line('Receptionist', 'Of course. What seems to be the problem?', 'Claro. Qual parece ser o problema?'),
            line('Sofia', "There seems to have been a mix-up with my booking. It's not quite what we booked.", 'Parece ter havido uma confusão com a minha reserva. Não é bem o que reservamos.'),
            line('Sofia', "We paid for a sea view, and the window faces the car park. I'd appreciate it if you could move us.", 'Pagamos por vista para o mar, e a janela dá para o estacionamento. Eu agradeceria se vocês pudessem nos mudar.'),
            line('Receptionist', "I'm so sorry. We're fully booked tonight, I'm afraid.", 'Sinto muito. Estamos lotados esta noite, infelizmente.'),
            line('Sofia', 'I understand. In that case, would a partial refund be possible?', 'Entendo. Nesse caso, seria possível um reembolso parcial?')
          ),
          chunks: [
            ch('I was wondering if you could help me.', 'Será que você poderia me ajudar?', 'I was wondering if you could help me with my room.', '/aɪ wʌz ˈwʌndərɪŋ ɪf ju kʊd hɛlp mi/'),
            ch('There seems to have been a mix-up.', 'Parece ter havido uma confusão.', 'There seems to have been a mix-up with my booking.', '/ðɛr simz tu həv bɪn ə ˈmɪksˌʌp/'),
            ch("I'd appreciate it if...", 'Eu agradeceria se...', "I'd appreciate it if you could move us.", '/aɪd əˈpriʃiˌeɪt ɪt ɪf/'),
            ch('It is not quite what we booked.', 'Não é bem o que reservamos.', "It's not quite what we booked.", '/ɪt ɪz nɑt kwaɪt wʌt wi bʊkt/'),
            ch('Refund', 'Reembolso', 'Would a partial refund be possible?', '/ˈriˌfʌnd/')
          ],
          exercises: steps({
            recognize: mcq('How does Sofia describe the problem at the front desk?', ['You gave me the wrong room!', 'There seems to have been a mix-up with my booking.', 'This hotel is terrible.'], 1, 'CO', 'Hedge with "seems to have been".'),
            build: ord('Build Sofia\'s question: "Seria possível um reembolso parcial?"', 'Would a partial refund be possible?', 'CO', 'Polite request with would.'),
            gap: [
              fill('Complete Sofia\'s line: "I\'d appreciate it ___ you could move us."', 'if', 'SO', "I'd appreciate it if..."),
              lis('I was wondering if you could help me with my room', 'CO', 'Past continuous softens the request.')
            ],
            fix: cor('I want a partial refund now.', 'want', 'would like', 'CO', '"Would like" is the polite form.', ["'d like"]),
            produce: wr('Final challenge: the receptionist asks: "Is everything all right with your stay?" Complain politely about a problem in your room.', [['seems', 'appears', 'wondering', 'afraid'], ['could', 'would', "i'd", 'possible']], 12, "There seems to be a problem with the shower. I'd appreciate it if someone could check it.", 'CO', 'Hedge + polite request.')
          })
        },
        academic: {
          title: 'Responding to peer reviewers',
          context: 'You write a response letter to a reviewer who criticized your methodology.',
          scene: scene(
            'Dr. Lima and her co-author, Tom, draft a response letter to a reviewer who criticized their sample.',
            line('Tom', 'Reviewer 2 says our sample is too small. How do we start?', 'O revisor 2 diz que nossa amostra é pequena demais. Como começamos?'),
            line('Dr. Lima', 'We thank the reviewer for this insightful comment. Always start like that.', 'Agradecemos ao revisor pelo comentário perspicaz. Sempre comece assim.'),
            line('Tom', 'But the reviewer is wrong about the sampling!', 'Mas o revisor está errado sobre a amostragem!'),
            line('Dr. Lima', 'Then we write: we respectfully disagree, as the sample was randomly selected.', 'Então escrevemos: discordamos respeitosamente, pois a amostra foi selecionada aleatoriamente.'),
            line('Dr. Lima', 'To some extent, the reviewer is right, though. It could be argued that the effect is small.', 'Até certo ponto, porém, o revisor tem razão. Pode-se argumentar que o efeito é pequeno.'),
            line('Tom', 'And the regional difference? This may partly explain it. Our data suggest it, but they do not prove it.', 'E a diferença regional? Isso pode explicá-la em parte. Nossos dados sugerem isso, mas não provam.')
          ),
          chunks: [
            ch('We thank the reviewer for this insightful comment.', 'Agradecemos ao revisor pelo comentário perspicaz.', 'We thank the reviewer for this insightful comment.', '/wi θæŋk ðə rɪˈvjuər fɔr ðɪs ˈɪnˌsaɪtfəl ˈkɑmɛnt/'),
            ch('We respectfully disagree, as...', 'Discordamos respeitosamente, pois...', 'We respectfully disagree, as the sample is representative.', '/wi rɪˈspɛktfəli ˌdɪsəˈɡri æz/'),
            ch('It could be argued that...', 'Pode-se argumentar que...', 'It could be argued that the effect is small.', '/ɪt kʊd bi ˈɑrɡjud ðæt/'),
            ch('This may partly explain...', 'Isso pode explicar em parte...', 'This may partly explain the difference.', '/ðɪs meɪ ˈpɑrtli ɪkˈspleɪn/'),
            ch('To some extent', 'Até certo ponto', 'To some extent, the reviewer is right.', '/tu sʌm ɪkˈstɛnt/')
          ],
          exercises: steps({
            recognize: mcq('Tom says "The reviewer is wrong." What does Dr. Lima suggest writing instead?', ['The reviewer is wrong.', 'We respectfully disagree, as the sample was randomly selected.', 'We disagree completely.'], 1, 'CO', 'Respectful disagreement with a reason.'),
            build: ord('Build Dr. Lima\'s sentence: "Agradecemos ao revisor pelo comentário perspicaz."', 'We thank the reviewer for this insightful comment.', 'CO', 'Standard opening of a response letter.'),
            gap: [
              fill('Complete Dr. Lima\'s line: "It ___ be argued that the effect is small." (modal)', 'could', 'CO', 'Hedged academic claim: could/might be argued.', ['might', 'may']),
              lis('To some extent the reviewer is right', 'CO', 'Hedging expression.')
            ],
            fix: cor('Our data prove the regional difference.', 'prove', 'suggest', 'CO', 'Academic hedging: suggest/indicate instead of "prove".', ['indicate']),
            produce: wr('Final challenge: the reviewer writes: "The conclusions are not supported by the data." Reply in academic, hedged style.', [['thank', 'respectfully', 'extent'], ['may', 'might', 'could', 'suggest']], 12, 'We thank the reviewer for this comment; however, our results suggest that the effect may be real.', 'CO', 'Thank + hedge.')
          })
        },
        pop: {
          title: 'Disagreeing with friends (nicely)',
          context: 'Your friend loves a movie you hated; you disagree without starting a fight.',
          scene: scene(
            'Leaving the cinema, Duda loved the movie. Rafa did not.',
            line('Duda', 'That was amazing! Best movie of the year, right?', 'Foi incrível! Melhor filme do ano, né?'),
            line('Rafa', "I get what you mean, but the ending was kind of rushed.", 'Entendo o que você quer dizer, mas o final foi meio corrido.'),
            line('Duda', 'Rushed? It was perfect!', 'Corrido? Foi perfeito!'),
            line('Rafa', "To be honest, I expected more. It wasn't really my thing.", 'Para ser sincero, eu esperava mais. Não era muito a minha praia.'),
            line('Duda', 'Fair enough, we have different tastes. I intend to watch it again anyway.', 'Justo, temos gostos diferentes. Pretendo assistir de novo mesmo assim.'),
            line('Rafa', "I guess it just wasn't for me. Enjoy it!", 'Acho que simplesmente não era para mim. Aproveite!')
          ),
          chunks: [
            ch('I get what you mean, but...', 'Entendo o que você quer dizer, mas...', 'I get what you mean, but the ending was kind of rushed.', '/aɪ ɡɛt wʌt ju min bʌt/'),
            ch("It wasn't really my thing.", 'Não era muito a minha praia.', "It wasn't really my thing, to be honest.", '/ɪt ˈwʌzənt ˈrɪli maɪ θɪŋ/'),
            ch('To be honest...', 'Para ser sincero...', 'To be honest, I expected more.', '/tu bi ˈɑnəst/'),
            ch('Fair enough.', 'Justo.', 'Fair enough, we have different tastes.', '/fɛr ɪˈnʌf/'),
            ch('I guess...', 'Acho que...', "I guess it just wasn't for me.", '/aɪ ɡɛs/')
          ],
          exercises: steps({
            recognize: mcq('How does Rafa say he didn\'t like the movie?', ['It was awful.', "It wasn't really my thing.", 'You have bad taste.'], 1, 'CO', 'Soften with "not really my thing".'),
            build: ord('Build Duda\'s sentence: "Justo, temos gostos diferentes."', 'Fair enough, we have different tastes.', 'CO', 'Fair enough = justo.'),
            gap: [
              fill('Complete Rafa\'s line: "I get what you ___, but the ending was kind of rushed."', 'mean', 'CO', 'Fixed expression: I get what you mean.'),
              lis('To be honest I expected more', 'CO', 'Discourse marker.')
            ],
            fix: cor('Fair enough, we have different tastes. I pretend to watch it again anyway.', 'pretend', 'intend', 'FF', '"Pretend" = fingir; "pretender" = intend/plan.', ['plan', 'want']),
            produce: wr('Final challenge: Duda asks: "What did you think of the last series we watched together? I loved it!" Disagree nicely.', [['get', 'honest', 'guess', 'fair'], ['really', 'kind', 'bit', 'thing']], 10, "To be honest, it wasn't really my thing, but I get why you loved it.", 'CO', 'Soften the disagreement.')
          })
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
        scene: scene(
          'Júlia, a project lead, rewrites her post-mortem report with her editor, Mr. Shaw.',
          line('Júlia', "My draft says: because the team didn't communicate well, the launch failed.", 'Meu rascunho diz: como a equipe não se comunicou bem, o lançamento falhou.'),
          line('Mr. Shaw', 'Too wordy. Try: poor cross-team communication ultimately led to the failure of the launch.', 'Prolixo demais. Tente: a comunicação ruim entre equipes acabou levando ao fracasso do lançamento.'),
          line('Júlia', 'Nice. And the problem stems from poor data quality, right?', 'Boa. E o problema decorre da má qualidade dos dados, certo?'),
          line('Mr. Shaw', 'Exactly. Also, the absence of clear goals hurt morale.', 'Exatamente. Além disso, a ausência de metas claras prejudicou o moral.'),
          line('Júlia', 'The implementation of the new policy took six months, and we achieved a significant reduction in costs.', 'A implementação da nova política levou seis meses, e conseguimos uma redução significativa de custos.'),
          line('Mr. Shaw', 'Good. End with the positive side: the change resulted in higher retention.', 'Bom. Termine com o lado positivo: a mudança resultou em maior retenção.')
        ),
        contrast: 'Portuguese formal writing often piles up clauses ("<em>Pelo fato de que a equipe não se comunicou bem, aconteceu que o lançamento falhou</em>"). English executive and academic style prefers <strong>nominalization</strong>: verbs/adjectives become nouns (<em>fail → failure, implement → implementation, analyze → analysis, reduce → reduction, high → height</em>), linked by strong verbs (<em>led to, resulted in, stemmed from, enabled</em>). <em>Colloquial:</em> "Because the team didn\'t communicate well, the launch failed." → <em>C1:</em> "<strong>Poor cross-team communication</strong> ultimately <strong>led to the failure</strong> of the launch." Don\'t overdo it: one or two nominalizations per sentence keep it readable.',
        chunks: [
          ch('...led to the failure of...', '...levou ao fracasso de...', 'Poor planning led to the failure of the project.', '/lɛd tu ðə ˈfeɪljər əv/'),
          ch('The implementation of...', 'A implementação de...', 'The implementation of the policy took a year.', '/ði ˌɪmpləmɛnˈteɪʃən əv/'),
          ch('A significant reduction in...', 'Uma redução significativa de...', 'We saw a significant reduction in costs.', '/ə sɪɡˈnɪfɪkənt rɪˈdʌkʃən ɪn/'),
          ch('...resulted in...', '...resultou em...', 'The change resulted in higher retention.', '/rɪˈzʌltɪd ɪn/'),
          ch('...stems from...', '...decorre de...', 'The problem stems from poor data quality.', '/stɛmz frʌm/'),
          ch('The absence of...', 'A ausência de...', 'The absence of clear goals hurt morale.', '/ði ˈæbsəns əv/')
        ],
        exercises: steps({
          recognize: [
            mcq('How does Mr. Shaw rewrite "Because the team didn\'t communicate well, the launch failed"?', ['The team not communicating well made the launch fail.', 'Poor cross-team communication ultimately led to the failure of the launch.', 'Because of the team, the launch failed badly.'], 1, 'CO', 'Nominalization + strong verb (led to).'),
            mcq('Júlia writes: "We achieved a significant ___ in costs." Which noun comes from "reduce"?', ['reducing', 'reduction', 'reduce'], 1, 'CO', 'reduce → reduction.')
          ],
          build: ord('Build Mr. Shaw\'s sentence: "A ausência de metas claras prejudicou o moral."', 'The absence of clear goals hurt morale.', 'CO', 'The absence of... = a ausência de...'),
          gap: [
            fill('Complete Júlia\'s line: "The ___ of the new policy took six months." (verb implement)', 'implementation', 'CO', 'implement → implementation.'),
            lis('The change resulted in higher retention', 'CO', 'Result in = levar a.')
          ],
          fix: cor('The problem stems of poor data quality.', 'of', 'from', 'CO', 'Stem from = decorrer de.'),
          produce: wr('Final challenge: Mr. Shaw asks: "Rewrite this in report style: Because we trained the staff, customers complained less." Use a nominalization and a strong verb.', [['training', 'reduction', 'decrease', 'decline', 'improvement'], ['led', 'resulted', 'stems', 'caused']], 8, 'Staff training resulted in a significant reduction in customer complaints.', 'CO', 'Nominalization + led to / resulted in.')
        })
      },
      practice: {
        tech: {
          title: 'Executive summary of an incident',
          context: 'You condense a long technical incident report into a two-line executive summary.',
          scene: scene(
            'After an outage, Diego writes the executive summary with his manager, Ms. Clarke.',
            line('Diego', "We configured the load balancer wrong, so the service got really slow for users.", 'Configuramos o balanceador de carga errado, então o serviço ficou muito lento para os usuários.'),
            line('Ms. Clarke', 'For the board, write: misconfiguration of the load balancer resulted in a degradation of service.', 'Para a diretoria, escreva: a configuração incorreta do balanceador de carga resultou em degradação do serviço.'),
            line('Diego', 'Should I mention the root cause analysis?', 'Devo mencionar a análise de causa raiz?'),
            line('Ms. Clarke', 'Yes: the root cause analysis is attached. And add the good news.', 'Sim: a análise de causa raiz está anexa. E acrescente a boa notícia.'),
            line('Diego', 'The adoption of automated tests cut regressions by half.', 'A adoção de testes automatizados cortou as regressões pela metade.'),
            line('Ms. Clarke', 'Perfect. Finish with: scalability remains our main concern.', 'Perfeito. Termine com: a escalabilidade continua sendo nossa principal preocupação.')
          ),
          chunks: [
            ch('Misconfiguration of the load balancer', 'Configuração incorreta do balanceador', 'Misconfiguration of the load balancer caused the outage.', '/ˌmɪskənˌfɪɡjəˈreɪʃən əv ðə loʊd ˈbælənsər/'),
            ch('Degradation of service', 'Degradação do serviço', 'Users experienced a degradation of service.', '/ˌdɛɡrəˈdeɪʃən əv ˈsɜrvɪs/'),
            ch('The adoption of...', 'A adoção de...', 'The adoption of Kubernetes reduced costs.', '/ði əˈdɑpʃən əv/'),
            ch('Scalability', 'Escalabilidade', 'Scalability remains our main concern.', '/ˌskeɪləˈbɪləti/'),
            ch('Root cause analysis', 'Análise de causa raiz', 'The root cause analysis is attached.', '/rut kɔz əˈnæləsɪs/')
          ],
          exercises: steps({
            recognize: mcq('How does Ms. Clarke rewrite "We configured the load balancer wrong, so the service got slow"?', ['We configured the load balancer wrong and it got slow.', 'Misconfiguration of the load balancer resulted in a degradation of service.', 'The load balancer was wrong configured so slowness.'], 1, 'CO', 'Nominalization + "resulted in".'),
            build: ord('Build Ms. Clarke\'s sentence: "A escalabilidade continua sendo nossa principal preocupação."', 'Scalability remains our main concern.', 'CO', 'Nominalized subject.'),
            gap: [
              fill('Complete Diego\'s line: "The ___ of automated tests cut regressions by half." (verb adopt)', 'adoption', 'CO', 'adopt → adoption.'),
              lis('The root cause analysis is attached', 'CO', 'Root cause analysis = análise de causa raiz.')
            ],
            fix: cor('Misconfiguration of the load balancer resulted from a degradation of service.', 'resulted from', 'resulted in', 'CO', 'Effect: result in. Cause: result from.'),
            produce: wr('Final challenge: Ms. Clarke asks: "Summarize this for the board: the database crashed because we didn\'t monitor the disk." Use nominalization.', [['lack', 'absence', 'failure', 'monitoring'], ['led', 'resulted', 'caused', 'stems']], 8, 'The absence of disk monitoring led to the failure of the database.', 'CO', 'Nominalization + strong verb.')
          })
        },
        business: {
          title: 'Board report language',
          context: 'You rewrite a manager\'s chatty update into board-report style.',
          scene: scene(
            'Felipe reads his chatty quarterly update to the CFO, Ms. Moore, who turns it into board language.',
            line('Felipe', 'We kept more customers this year, and we made more money in Q3.', 'Mantivemos mais clientes este ano e ganhamos mais dinheiro no terceiro trimestre.'),
            line('Ms. Moore', 'Board style: customer retention improved significantly, and Q3 saw an increase in revenue of 12%.', 'Estilo diretoria: a retenção de clientes melhorou significativamente, e o terceiro trimestre teve um aumento de receita de 12%.'),
            line('Felipe', 'And we are opening in Chile soon.', 'E vamos abrir no Chile em breve.'),
            line('Ms. Moore', 'Say: the expansion into Chile is on track.', 'Diga: a expansão para o Chile está dentro do previsto.'),
            line('Felipe', 'We also need to spend less.', 'Também precisamos gastar menos.'),
            line('Ms. Moore', 'Cost optimization remains a priority, and alignment across teams is essential.', 'A otimização de custos continua sendo prioridade, e o alinhamento entre as equipes é essencial.')
          ),
          chunks: [
            ch('An increase in revenue', 'Um aumento de receita', 'Q3 saw an increase in revenue of 12%.', '/ən ˈɪnˌkris ɪn ˈrɛvəˌnu/'),
            ch('The expansion into...', 'A expansão para...', 'The expansion into Chile is on track.', '/ði ɪkˈspænʃən ˈɪntu/'),
            ch('Customer retention', 'Retenção de clientes', 'Customer retention improved significantly.', '/ˈkʌstəmər rɪˈtɛnʃən/'),
            ch('Cost optimization', 'Otimização de custos', 'Cost optimization remains a priority.', '/kɔst ˌɑptəməˈzeɪʃən/'),
            ch('Alignment', 'Alinhamento', 'Alignment across teams is essential.', '/əˈlaɪnmənt/')
          ],
          exercises: steps({
            recognize: mcq('How does Ms. Moore rewrite "We kept more customers this year"?', ['We kept more customers this year, yay.', 'Customer retention improved significantly.', 'More customers stayed with us more this year.'], 1, 'CO', 'Nominalization: customer retention.'),
            build: ord('Build Ms. Moore\'s sentence: "A otimização de custos continua sendo prioridade."', 'Cost optimization remains a priority.', 'CO', 'Nominalized subject.'),
            gap: [
              fill('Complete Ms. Moore\'s line: "The ___ into Chile is on track." (verb expand)', 'expansion', 'CO', 'expand → expansion.'),
              lis('Customer retention improved significantly', 'CO', 'Nominalization.')
            ],
            fix: cor('Q3 saw an increase of revenue.', 'of', 'in', 'CO', 'An increase in + what grew (an increase of + amount).'),
            produce: wr('Final challenge: Ms. Moore asks: "Rewrite for the board: we hired more people and sold more abroad." Use nominalizations.', [['expansion', 'increase', 'growth', 'hiring', 'rise'], ['revenue', 'sales', 'headcount', 'team', 'markets']], 8, 'An increase in headcount supported the expansion into international markets.', 'CO', 'Nominalizations in board style.')
          })
        },
        travel: {
          title: 'Formal guest communication',
          context: 'As a hotel manager, you write a formal note to guests about construction works.',
          scene: scene(
            'Hotel manager Ms. Ortiz dictates a formal note to guests to her assistant, Lucas.',
            line('Lucas', 'Should I just say we are fixing the lobby and the pool is closed for a while?', 'Devo só dizer que estamos consertando o saguão e que a piscina está fechada por um tempo?'),
            line('Ms. Ortiz', 'No. Write: the renovation of the lobby will begin on Monday.', 'Não. Escreva: a reforma do saguão começará na segunda-feira.'),
            line('Ms. Ortiz', 'Then: the pool will be temporarily closed due to maintenance. We apologize for the temporary closure.', 'Depois: a piscina ficará temporariamente fechada para manutenção. Pedimos desculpas pelo fechamento temporário.'),
            line('Lucas', 'And if guests want another room?', 'E se os hóspedes quiserem outro quarto?'),
            line('Ms. Ortiz', 'Alternative accommodation is available on request. We apologize for any inconvenience.', 'Há acomodação alternativa disponível mediante pedido. Pedimos desculpas por qualquer transtorno.'),
            line('Ms. Ortiz', 'Close with: we appreciate your understanding.', 'Feche com: agradecemos a sua compreensão.')
          ),
          chunks: [
            ch('The renovation of the lobby', 'A reforma do saguão', 'The renovation of the lobby will begin on Monday.', '/ðə ˌrɛnəˈveɪʃən əv ðə ˈlɑbi/'),
            ch('Temporary closure', 'Fechamento temporário', 'We apologize for the temporary closure of the pool.', '/ˈtɛmpəˌrɛri ˈkloʊʒər/'),
            ch('Your understanding', 'Sua compreensão', 'We appreciate your understanding.', '/jɔr ˌʌndərˈstændɪŋ/'),
            ch('Any inconvenience', 'Qualquer transtorno', 'We apologize for any inconvenience.', '/ˈɛni ˌɪnkənˈvinjəns/'),
            ch('Accommodation', 'Acomodação', 'Alternative accommodation is available.', '/əˌkɑməˈdeɪʃən/')
          ],
          exercises: steps({
            recognize: mcq('How does Ms. Ortiz announce the pool closure?', ['The pool will close because we fix it.', 'The pool will be temporarily closed due to maintenance.', 'We close the pool some time for fixing.'], 1, 'CO', 'Nominalization: due to maintenance.'),
            build: ord('Build Ms. Ortiz\'s sentence: "Agradecemos a sua compreensão."', 'We appreciate your understanding.', 'CO', 'Formal closing.'),
            gap: [
              fill('Complete Ms. Ortiz\'s line: "The ___ of the lobby will begin on Monday." (verb renovate)', 'renovation', 'CO', 'renovate → renovation.'),
              lis('Alternative accommodation is available on request', 'CO', 'Accommodation = acomodação.')
            ],
            fix: cor('We apologize for any inconvenient.', 'inconvenient', 'inconvenience', 'CO', 'Noun needed: inconvenience.'),
            produce: wr('Final challenge: Ms. Ortiz asks: "Write one formal line telling guests that breakfast will move to the garden because the restaurant is being painted."', [['renovation', 'maintenance', 'painting', 'relocation', 'closure'], ['apologize', 'appreciate', 'understanding', 'inconvenience']], 12, 'Due to the painting of the restaurant, breakfast will be served in the garden. We apologize for any inconvenience.', 'CO', 'Nominalization + formal apology.')
          })
        },
        academic: {
          title: 'Writing a dense abstract',
          context: 'You compress a 400-word summary into a 150-word abstract.',
          scene: scene(
            'Ana shows her supervisor, Prof. Reed, the first sentence of her abstract.',
            line('Ana', 'We analyzed 200 essays and found that students who read more write better.', 'Analisamos 200 redações e descobrimos que alunos que leem mais escrevem melhor.'),
            line('Prof. Reed', 'Denser: an analysis of 200 essays revealed a positive correlation between reading frequency and writing quality.', 'Mais denso: uma análise de 200 redações revelou uma correlação positiva entre frequência de leitura e qualidade da escrita.'),
            line('Ana', 'Then I compared two groups, and they were different.', 'Depois comparei dois grupos, e eles eram diferentes.'),
            line('Prof. Reed', 'A comparison between the two groups revealed significant differences. The findings indicate a strong correlation.', 'Uma comparação entre os dois grupos revelou diferenças significativas. Os resultados indicam uma forte correlação.'),
            line('Ana', 'And at the end, I talk about what this means for teachers.', 'E no fim, falo sobre o que isso significa para os professores.'),
            line('Prof. Reed', 'We discuss the implications for teaching. Remember, the abstract must not exceed 200 words.', 'Discutimos as implicações para o ensino. Lembre-se, o resumo não pode passar de 200 palavras.')
          ),
          chunks: [
            ch('An analysis of...', 'Uma análise de...', 'This paper presents an analysis of 200 essays.', '/ən əˈnæləsɪs əv/'),
            ch('The findings indicate...', 'Os resultados indicam...', 'The findings indicate a strong correlation.', '/ðə ˈfaɪndɪŋz ˈɪndɪˌkeɪt/'),
            ch('A comparison between...', 'Uma comparação entre...', 'A comparison between groups revealed differences.', '/ə kəmˈpærəsən bɪˈtwin/'),
            ch('The implications for...', 'As implicações para...', 'We discuss the implications for teaching.', '/ði ˌɪmpləˈkeɪʃənz fɔr/'),
            ch('Abstract', 'Resumo (de artigo)', 'The abstract must not exceed 200 words.', '/ˈæbˌstrækt/')
          ],
          exercises: steps({
            recognize: mcq('How does Prof. Reed rewrite "We analyzed 200 essays and found that students who read more write better"?', ['We analyzed 200 essays and found students who read write better.', 'An analysis of 200 essays revealed a positive correlation between reading frequency and writing quality.', 'We saw that reading is good for writing in 200 essays.'], 1, 'CO', 'Nominalization: an analysis, reading frequency, writing quality.'),
            build: ord('Build Prof. Reed\'s sentence: "Os resultados indicam uma forte correlação."', 'The findings indicate a strong correlation.', 'CO', 'Academic nominal style.'),
            gap: [
              fill('Complete Prof. Reed\'s line: "A ___ between the two groups revealed significant differences." (verb compare)', 'comparison', 'CO', 'compare → comparison.'),
              lis('The abstract must not exceed 200 words', 'CO', 'Abstract = resumo de artigo.')
            ],
            fix: cor('We discuss the implicates for teaching.', 'implicates', 'implications', 'CO', 'Noun: implications.'),
            produce: wr('Final challenge: Prof. Reed asks: "Write one abstract sentence: you interviewed 30 nurses and they said they were tired." Use nominalization.', [['analysis', 'interviews', 'findings', 'study'], ['revealed', 'indicate', 'showed', 'suggest']], 10, 'An analysis of interviews with 30 nurses revealed high levels of fatigue.', 'CO', 'Nominal academic style.')
          })
        },
        pop: {
          title: 'Writing a sharp opinion column',
          context: 'You write a concise opinion column about streaming culture for a magazine.',
          scene: scene(
            'Gabi drafts a magazine column about streaming. Her editor, Ian, sharpens it.',
            line('Gabi', 'Now people watch streaming and fewer people watch cable.', 'Agora as pessoas assistem streaming e menos gente assiste TV a cabo.'),
            line('Ian', 'Sharper: the rise of streaming has accelerated the decline of cable.', 'Mais afiado: a ascensão do streaming acelerou o declínio da TV a cabo.'),
            line('Gabi', 'And people watch whole seasons in one weekend.', 'E as pessoas assistem a temporadas inteiras num fim de semana.'),
            line('Ian', 'Binge-watching has reshaped storytelling. The fragmentation of audiences worries studios.', 'Maratonar remodelou a forma de contar histórias. A fragmentação do público preocupa os estúdios.'),
            line('Gabi', 'I miss talking about the same show with everyone at work.', 'Sinto falta de conversar sobre a mesma série com todo mundo no trabalho.'),
            line('Ian', 'Then end with: we lost the shared experience of TV. The rise of streaming changed TV forever.', 'Então termine com: perdemos a experiência compartilhada da TV. A ascensão do streaming mudou a TV para sempre.')
          ),
          chunks: [
            ch('The rise of streaming', 'A ascensão do streaming', 'The rise of streaming changed TV forever.', '/ðə raɪz əv ˈstrimɪŋ/'),
            ch('The decline of cable', 'O declínio da TV a cabo', 'The decline of cable was fast.', '/ðə dɪˈklaɪn əv ˈkeɪbəl/'),
            ch('Binge-watching', 'Maratonar', 'Binge-watching has reshaped storytelling.', '/ˈbɪndʒ ˌwɑtʃɪŋ/'),
            ch('The fragmentation of audiences', 'A fragmentação do público', 'The fragmentation of audiences worries studios.', '/ðə ˌfræɡmənˈteɪʃən əv ˈɔdiənsɪz/'),
            ch('Shared experience', 'Experiência compartilhada', 'We lost the shared experience of TV.', '/ʃɛrd ɪkˈspɪriəns/')
          ],
          exercises: steps({
            recognize: mcq('How does Ian rewrite "Now people watch streaming and fewer watch cable"?', ['People watch more streaming now and cable less.', 'The rise of streaming has accelerated the decline of cable.', 'Streaming rises and cable is declining by people.'], 1, 'CO', 'Nominalization: the rise of / the decline of.'),
            build: ord('Build Ian\'s sentence: "Perdemos a experiência compartilhada da TV."', 'We lost the shared experience of TV.', 'CO', 'Shared experience = experiência compartilhada.'),
            gap: [
              fill('Complete Ian\'s line: "The ___ of audiences worries studios." (verb fragment)', 'fragmentation', 'CO', 'fragment → fragmentation.'),
              lis('The rise of streaming changed TV forever', 'CO', 'Nominal subject.')
            ],
            fix: cor('The arise of streaming changed TV forever.', 'arise', 'rise', 'CO', 'Noun: the rise of.'),
            produce: wr('Final challenge: Ian asks: "Give me one sharp column line about how people listen to music today." Use a nominalization.', [['rise', 'decline', 'growth', 'popularity', 'fragmentation'], ['changed', 'reshaped', 'led', 'killed', 'accelerated']], 8, 'The rise of playlists has reshaped the way we listen to albums.', 'CO', 'Nominalization in a column.')
          })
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
        scene: scene(
          'In a Monday meeting, product manager Karen and designer Vitor discuss a failed prototype.',
          line('Karen', "The client hated the prototype. It's back to the drawing board.", 'O cliente detestou o protótipo. Voltamos à estaca zero.'),
          line('Vitor', "Let's address the elephant in the room: the budget was cut in half.", 'Vamos falar do elefante na sala: o orçamento foi cortado pela metade.'),
          line('Karen', "True, but we can't cut corners on security. Let's start with the low-hanging fruit.", 'Verdade, mas não podemos economizar na segurança. Vamos começar pelos ganhos fáceis.'),
          line('Vitor', "A new logo won't move the needle, though. Users want speed.", 'Mas um logotipo novo não vai gerar impacto real. Os usuários querem velocidade.'),
          line('Karen', 'Agreed. As a rule of thumb, test before you ship.', 'Concordo. Como regra prática, teste antes de lançar.'),
          line('Vitor', 'Great. So are we all on the same page?', 'Ótimo. Então estamos todos alinhados?')
        ),
        contrast: 'Idioms are fixed: you can\'t translate word by word nor swap words (<em>"cut corners"</em>, never "cut edges"). Many Portuguese idioms have English equivalents with different images: "<em>voltar à estaca zero</em>" = <strong>back to the drawing board / back to square one</strong>; "<em>regra de ouro / regra prática</em>" = <strong>rule of thumb</strong>; "<em>o elefante na sala</em>" exists in both. Use idioms sparingly in formal writing; they shine in meetings and presentations.',
        chunks: [
          ch('Cut corners', 'Fazer de qualquer jeito / economizar na qualidade', "We can't cut corners on security.", '/kʌt ˈkɔrnərz/'),
          ch('Back to the drawing board', 'Voltar à estaca zero (replanejar)', 'The client said no. Back to the drawing board.', '/bæk tu ðə ˈdrɔɪŋ bɔrd/'),
          ch('The elephant in the room', 'O problema óbvio que ninguém menciona', "Let's address the elephant in the room: the budget.", '/ði ˈɛləfənt ɪn ðə rum/'),
          ch('Move the needle', 'Gerar impacto real', "This campaign won't move the needle.", '/muv ðə ˈnidəl/'),
          ch('Rule of thumb', 'Regra prática', 'As a rule of thumb, test before you ship.', '/rul əv θʌm/'),
          ch('Low-hanging fruit', 'Ganhos fáceis', "Let's start with the low-hanging fruit.", '/loʊ ˈhæŋɪŋ frut/'),
          ch('On the same page', 'Alinhados', 'Are we all on the same page?', '/ɑn ðə seɪm peɪdʒ/')
        ],
        exercises: steps({
          recognize: [
            mcq('Karen says: "We can\'t cut corners on security." What does she mean?', ["We can't reduce security spending at all.", "We can't save effort or quality where security is concerned.", "We can't change the security team."], 1, 'CO', 'Cut corners = do something cheaply/carelessly.'),
            mcq('Vitor says a new logo "won\'t move the needle". Which meaning fits?', ["It won't have a real, measurable impact.", "It won't be finished on time.", "It won't be approved by the client."], 0, 'CO', 'Move the needle = gerar impacto real.')
          ],
          build: ord('Build Vitor\'s question: "Então estamos todos alinhados?"', 'So are we all on the same page?', 'CO', 'On the same page = alinhados.'),
          gap: [
            fill('Complete Karen\'s line: "The client hated the prototype. It\'s back to the drawing ___."', 'board', 'CO', 'Back to the drawing board = start planning again.'),
            lis('Let us address the elephant in the room', 'CO', 'Elephant in the room = o problema que ninguém menciona.')
          ],
          fix: cor('Agreed. As a rule of finger, test before you ship.', 'finger', 'thumb', 'CO', 'Fixed idiom: rule of thumb.'),
          produce: wr('Final challenge: Karen asks: "What should our team focus on this month?" Answer using at least one idiom from the lesson.', [['corners', 'drawing board', 'elephant', 'needle', 'rule of thumb', 'low-hanging', 'same page']], 12, "Let's start with the low-hanging fruit, but we can't cut corners on testing.", 'CO', 'Use the idioms in context.')
        })
      },
      practice: {
        tech: {
          title: 'Tech jargon idioms',
          context: 'In a planning meeting, engineers use idioms you need to understand and reuse.',
          scene: scene(
            'In a sprint planning meeting, Priya and Gustavo discuss a login bug.',
            line('Gustavo', "I'll write our own date library. It's quick.", 'Vou escrever nossa própria biblioteca de datas. É rápido.'),
            line('Priya', "Let's not reinvent the wheel; use a library. It works out of the box.", 'Não vamos reinventar a roda; use uma biblioteca. Ela já funciona de fábrica.'),
            line('Gustavo', 'Fine. And the login bug? I added a hotfix yesterday.', 'Tudo bem. E o bug do login? Coloquei uma correção rápida ontem.'),
            line('Priya', "That hotfix is just a band-aid solution. Under the hood, it's still a slow SQL query.", 'Essa correção é só uma solução paliativa. Por baixo dos panos, ainda é uma consulta SQL lenta.'),
            line('Gustavo', "OK, I'll fix the query today and run the tests.", 'Ok, corrijo a consulta hoje e rodo os testes.'),
            line('Priya', 'Tests pass? Ship it!', 'Os testes passaram? Pode lançar!')
          ),
          chunks: [
            ch('Reinvent the wheel', 'Reinventar a roda', "Let's not reinvent the wheel; use a library.", '/ˌriɪnˈvɛnt ðə wil/'),
            ch('A band-aid solution', 'Solução paliativa', 'This hotfix is just a band-aid solution.', '/ə ˈbænd ˌeɪd səˈluʃən/'),
            ch('Under the hood', 'Por baixo dos panos', "Under the hood, it's just a SQL query.", '/ˈʌndər ðə hʊd/'),
            ch('Out of the box', 'Já pronto, de fábrica', 'It works out of the box.', '/aʊt əv ðə bɑks/'),
            ch('Ship it', 'Pode lançar', 'Tests pass. Ship it!', '/ʃɪp ɪt/')
          ],
          exercises: steps({
            recognize: mcq('Priya says the hotfix "is just a band-aid solution". What does she mean?', ['It is a permanent fix.', 'It is a temporary fix that hides the real problem.', 'It is a medical feature.'], 1, 'CO', 'Band-aid = paliativo.'),
            build: ord('Build Priya\'s sentence: "Não vamos reinventar a roda; use uma biblioteca."', "Let's not reinvent the wheel; use a library.", 'CO', 'Reinvent the wheel.'),
            gap: [
              fill('Complete Priya\'s line: "Under the ___, it\'s still a slow SQL query."', 'hood', 'CO', 'Under the hood = por baixo dos panos.'),
              lis('It works out of the box', 'CO', 'Out of the box = pronto para usar.')
            ],
            fix: cor('Tests pass? Send it!', 'Send', 'Ship', 'CO', 'Fixed expression: ship it.'),
            produce: wr('Final challenge: Gustavo asks: "Should we build our own chat system or use an existing tool?" Answer using at least one idiom.', [['wheel', 'out of the box', 'band-aid', 'under the hood', 'ship it']], 10, "Let's not reinvent the wheel; an existing tool works out of the box.", 'CO', 'Tech idioms in context.')
          })
        },
        business: {
          title: 'Boardroom idioms',
          context: 'In a strategy meeting, executives use idioms you need to decode and reuse.',
          scene: scene(
            'In a strategy meeting, CEO Mr. Ford and sales director Bianca plan a partnership.',
            line('Mr. Ford', 'Sales are flat. We need to think outside the box.', 'As vendas estão estagnadas. Precisamos pensar fora da caixa.'),
            line('Bianca', 'What about a partnership with a delivery app? It would be a win-win situation.', 'Que tal uma parceria com um app de entregas? Seria uma situação em que todos ganham.'),
            line('Mr. Ford', 'Interesting. How much would it cost? Can you give me a ballpark figure?', 'Interessante. Quanto custaria? Pode me dar um número aproximado?'),
            line('Bianca', 'Around fifty thousand dollars for the first year.', 'Cerca de cinquenta mil dólares no primeiro ano.'),
            line('Mr. Ford', "Good. Let's get the ball rolling.", 'Ótimo. Vamos dar o pontapé inicial.'),
            line('Bianca', "I'll call them today, and let's touch base on Monday to review progress.", 'Ligo para eles hoje, e vamos nos falar rapidamente na segunda para revisar o andamento.')
          ),
          chunks: [
            ch('Think outside the box', 'Pensar fora da caixa', 'We need to think outside the box.', '/θɪŋk aʊtˈsaɪd ðə bɑks/'),
            ch('Ballpark figure', 'Número aproximado', 'Can you give me a ballpark figure?', '/ˈbɔlˌpɑrk ˈfɪɡjər/'),
            ch('Get the ball rolling', 'Dar o pontapé inicial', "Let's get the ball rolling.", '/ɡɛt ðə bɔl ˈroʊlɪŋ/'),
            ch('A win-win situation', 'Situação em que todos ganham', "It's a win-win situation.", '/ə ˈwɪnˌwɪn ˌsɪtʃuˈeɪʃən/'),
            ch('Touch base', 'Fazer contato rápido', "Let's touch base next week.", '/tʌtʃ beɪs/')
          ],
          exercises: steps({
            recognize: mcq('Mr. Ford asks Bianca for "a ballpark figure". What does he want?', ['An exact number', 'A rough estimate', 'A sports statistic'], 1, 'CO', 'Ballpark = aproximado.'),
            build: ord('Build Mr. Ford\'s sentence: "Precisamos pensar fora da caixa."', 'We need to think outside the box.', 'CO', 'Think outside the box.'),
            gap: [
              fill('Complete Bianca\'s line: "Let\'s touch ___ on Monday to review progress."', 'base', 'CO', 'Touch base.'),
              lis('It would be a win win situation', 'CO', 'Win-win.')
            ],
            fix: cor("Good. Let's get the ball running.", 'running', 'rolling', 'CO', 'Fixed idiom: get the ball rolling.'),
            produce: wr('Final challenge: Mr. Ford asks: "How should we start the new project?" Answer using at least one boardroom idiom.', [['ball rolling', 'touch base', 'outside the box', 'ballpark', 'win-win']], 10, "Let's get the ball rolling this week and touch base on Friday.", 'CO', 'Boardroom idioms.')
          })
        },
        travel: {
          title: 'Travel and hospitality idioms',
          context: 'Hospitality staff and travelers use idioms you need to understand.',
          scene: scene(
            'Backpackers Elisa and Ken plan their day in Portugal at a guesthouse breakfast.',
            line('Ken', 'Should we eat at that famous restaurant by the square?', 'Vamos comer naquele restaurante famoso da praça?'),
            line('Elisa', "No, that restaurant is a tourist trap. We love places off the beaten track.", 'Não, aquele restaurante é uma armadilha para turista. A gente adora lugares fora do roteiro.'),
            line('Ken', 'True. And the owner here was amazing. She drove us to the station last night.', 'Verdade. E a dona daqui foi incrível. Ela nos levou de carro à estação ontem à noite.'),
            line('Elisa', 'The staff went the extra mile for us. I want to leave a great review.', 'A equipe fez além do esperado por nós. Quero deixar uma ótima avaliação.'),
            line('Ken', 'Good idea. Is your bag ready?', 'Boa ideia. Sua mala está pronta?'),
            line('Elisa', "Just a backpack. I always travel light. Let's hit the road early.", 'Só uma mochila. Sempre viajo com pouca bagagem. Vamos pôr o pé na estrada cedo.')
          ),
          chunks: [
            ch('Off the beaten track', 'Fora do roteiro turístico', 'We love places off the beaten track.', '/ɔf ðə ˈbitən træk/'),
            ch('Go the extra mile', 'Fazer além do esperado', 'The staff went the extra mile for us.', '/ɡoʊ ði ˈɛkstrə maɪl/'),
            ch('Travel light', 'Viajar com pouca bagagem', 'I always travel light.', '/ˈtrævəl laɪt/'),
            ch('Hit the road', 'Pôr o pé na estrada', "Let's hit the road early.", '/hɪt ðə roʊd/'),
            ch('A tourist trap', 'Armadilha para turista', 'That restaurant is a tourist trap.', '/ə ˈtʊrɪst træp/')
          ],
          exercises: steps({
            recognize: mcq('Elisa says: "The staff went the extra mile for us." What does she mean?', ['They walked a long way.', 'They did more than expected.', 'They charged extra.'], 1, 'CO', 'Go the extra mile.'),
            build: ord('Build Elisa\'s sentence: "Sempre viajo com pouca bagagem."', 'I always travel light.', 'CO', 'Travel light.'),
            gap: [
              fill('Complete Elisa\'s line: "We love places off the beaten ___."', 'track', 'CO', 'Off the beaten track (BrE) / path (AmE).', ['path']),
              lis('Let us hit the road early', 'CO', 'Hit the road.')
            ],
            fix: cor('No, that restaurant is a tourist trick.', 'trick', 'trap', 'CO', 'Tourist trap.'),
            produce: wr('Final challenge: Ken asks: "What kind of traveller are you?" Answer using at least one travel idiom.', [['beaten track', 'travel light', 'hit the road', 'tourist trap', 'extra mile']], 10, 'I always travel light and I prefer places off the beaten track.', 'CO', 'Travel idioms.')
          })
        },
        academic: {
          title: 'Idioms in academic talk',
          context: 'At a conference coffee break, researchers use idioms you need to follow.',
          scene: scene(
            'At a conference coffee break, Dr. Patel and PhD student Lívia talk about her presentation.',
            line('Dr. Patel', 'Your talk gave me food for thought.', 'Sua palestra me deu o que pensar.'),
            line('Lívia', "Thank you! But honestly, this study only scratches the surface.", 'Obrigada! Mas, sinceramente, este estudo só arranha a superfície.'),
            line('Dr. Patel', "That's fine. We all stand on the shoulders of giants.", 'Tudo bem. Todos nós nos apoiamos em quem veio antes.'),
            line('Lívia', 'And the consent forms for children? The ethics here is a grey area.', 'E os termos de consentimento para crianças? A ética aqui é uma zona cinzenta.'),
            line('Dr. Patel', 'Talk to the committee early. Academia is publish or perish, but ethics comes first.', 'Fale com o comitê cedo. A academia é publicar ou perecer, mas a ética vem primeiro.'),
            line('Lívia', "Great advice. I'll send them an email today.", 'Ótimo conselho. Vou mandar um e-mail para eles hoje.')
          ),
          chunks: [
            ch('Publish or perish', 'Publicar ou perecer', 'Academia is publish or perish.', '/ˈpʌblɪʃ ɔr ˈpɛrɪʃ/'),
            ch('Scratch the surface', 'Arranhar a superfície', 'This study only scratches the surface.', '/skrætʃ ðə ˈsɜrfəs/'),
            ch('A grey area', 'Uma zona cinzenta', 'Ethics here is a grey area.', '/ə ɡreɪ ˈɛriə/'),
            ch('Food for thought', 'Algo para refletir', 'Your talk gave me food for thought.', '/fud fɔr θɔt/'),
            ch('Stand on the shoulders of giants', 'Apoiar-se em quem veio antes', 'We stand on the shoulders of giants.', '/stænd ɑn ðə ˈʃoʊldərz əv ˈdʒaɪənts/')
          ],
          exercises: steps({
            recognize: mcq('Lívia says: "This study only scratches the surface." What does she mean?', ['It explores only a small part of the topic.', 'It damages the field.', 'It is the final word on the topic.'], 0, 'CO', 'Scratch the surface.'),
            build: ord('Build Dr. Patel\'s sentence: "Todos nós nos apoiamos em quem veio antes."', 'We all stand on the shoulders of giants.', 'CO', 'Stand on the shoulders of giants.'),
            gap: [
              fill('Complete Dr. Patel\'s line: "Your talk gave me food for ___."', 'thought', 'CO', 'Food for thought.'),
              lis('Academia is publish or perish', 'CO', 'Publish or perish.')
            ],
            fix: cor('The ethics here is a grey zone.', 'zone', 'area', 'CO', 'Fixed idiom: a grey/gray area.'),
            produce: wr('Final challenge: Dr. Patel asks: "What did you think of the keynote speech?" Answer using at least one academic idiom.', [['food for thought', 'scratch', 'grey area', 'gray area', 'shoulders of giants', 'publish or perish']], 10, 'It gave me food for thought, but it only scratched the surface of the problem.', 'CO', 'Academic idioms.')
          })
        },
        pop: {
          title: 'Everyday idioms',
          context: 'In TV shows and casual talk, native speakers use idioms constantly.',
          scene: scene(
            'Roommates Malu and Jake chat on the sofa before Jake\'s first stand-up comedy show.',
            line('Malu', 'You look pale. Are you OK?', 'Você está pálido. Tudo bem?'),
            line('Jake', "I'm a bit under the weather today, but the show is tonight.", 'Estou meio indisposto hoje, mas o show é hoje à noite.'),
            line('Malu', 'Big show tonight? Break a leg! By the way, did you hear about Tom and Ella? Come on, spill the tea!', 'Show grande hoje? Boa sorte! Aliás, soube do Tom e da Ella? Vai, conta a fofoca!'),
            line('Jake', 'They broke up because she says their favourite show jumped the shark in season 4.', 'Eles terminaram porque ela diz que a série favorita deles perdeu a qualidade na quarta temporada.'),
            line('Malu', 'Seriously? Well, the show was getting ridiculous.', 'Sério? Bom, a série estava ficando ridícula.'),
            line('Jake', 'You hit the nail on the head. Now help me with my jokes!', 'Você acertou em cheio. Agora me ajude com minhas piadas!')
          ),
          chunks: [
            ch('Spill the tea', 'Contar a fofoca', 'Come on, spill the tea!', '/spɪl ðə ti/'),
            ch('Jump the shark', 'Perder a qualidade (série)', 'The show jumped the shark in season 4.', '/dʒʌmp ðə ʃɑrk/'),
            ch('Under the weather', 'Indisposto', "I'm a bit under the weather today.", '/ˈʌndər ðə ˈwɛðər/'),
            ch('Break a leg!', 'Boa sorte! (palco)', 'Big show tonight? Break a leg!', '/breɪk ə lɛɡ/'),
            ch('Hit the nail on the head', 'Acertar em cheio', 'You hit the nail on the head.', '/hɪt ðə neɪl ɑn ðə hɛd/')
          ],
          exercises: steps({
            recognize: mcq('Jake says the show "jumped the shark in season 4". What does that mean?', ['It got much better.', 'It declined in quality, often with absurd plots.', 'It added an ocean scene.'], 1, 'CO', 'Jump the shark.'),
            build: ord('Build Malu\'s sentence: "Vai, conta a fofoca!"', 'Come on, spill the tea!', 'CO', 'Spill the tea.'),
            gap: [
              fill('Complete Jake\'s line: "I\'m a bit under the ___ today, but the show is tonight."', 'weather', 'CO', 'Under the weather.'),
              lis('You hit the nail on the head', 'CO', 'Hit the nail on the head.')
            ],
            fix: cor('Big show tonight? Break an arm!', 'an arm', 'a leg', 'CO', 'Fixed idiom: break a leg.'),
            produce: wr('Final challenge: Malu asks: "How was your weekend?" Answer using at least one everyday idiom.', [['under the weather', 'spill the tea', 'jumped the shark', 'break a leg', 'nail on the head']], 10, 'I was a bit under the weather, so I stayed home and watched a show.', 'CO', 'Everyday idioms.')
          })
        }
      }
    }
  ],
  exam: {
    passScore: 75,
    questions: [
      tr(ord('Rewrite with inversion: "We have rarely encountered such a resilient architecture."', 'Rarely have we encountered such a resilient architecture.', 'SO', 'Rarely first → have + we.'), 'Raramente encontramos uma arquitetura tão resiliente.'),
      tr(mcq('Mixed conditional: "If she ___ the offer in 2024, she ___ VP now."', ['accepted / would be', 'had accepted / would be', 'had accepted / would have been'], 1, 'TA', 'Past cause → present result.'), 'Se ela tivesse aceitado a proposta em 2024, seria vice-presidente agora.'),
      tr(mcq('Politely rewrite (hedging) "Your numbers are wrong":', ['Your numbers are not right.', 'There seems to be a slight discrepancy in these figures.', 'These numbers are wrong, I think so.'], 1, 'CO', 'Seems + slight.'), 'Reescreva com educação: "Seus números estão errados".'),
      tr(mcq('"We shouldn\'t cut corners on security" means:', ['Não devemos comprometer a qualidade/segurança para economizar esforço.', 'Não devemos cortar o orçamento de segurança.', 'Não devemos mudar a equipe de segurança.'], 0, 'CO', 'Cut corners = economizar na qualidade.'), 'O que significa "We shouldn\'t cut corners on security"?'),
      tr(ord('Complete with inversion: "Under no circumstances..." (should / leave / the API key / exposed)', 'Under no circumstances should the API key be left exposed.', 'SO', 'Under no circumstances → should + subject + be left.'), 'Em hipótese alguma a chave da API deve ficar exposta.'),
      tr(ord('Cleft: emphasize "lack of clarity" in "Lack of clarity caused the delay."', 'It was lack of clarity that caused the delay.', 'SO', 'It was X that...'), 'Foi a falta de clareza que causou o atraso.'),
      tr(mcq('"Economical" vs. "economic":', ['Economical = relativo à economia; economic = que poupa.', 'Economical = que poupa/econômico; economic = relativo à economia.', 'São sinônimos perfeitos.'], 1, 'FF', 'An economical car; an economic crisis.'), 'Qual é a diferença entre "economical" e "economic"?'),
      tr(fill('Subjunctive: "It is imperative that every member ___ the briefing." (attend)', 'attend', 'SO', 'Mandative subjunctive: base form, no -s.'), 'É imprescindível que todos os membros participem da reunião de briefing.'),
      tr(mcq('Most precise synonym for "mitigar/atenuar":', ['exacerbate', 'alleviate', 'scrutinize'], 1, 'CO', 'Alleviate = atenuar. Exacerbate = agravar.'), 'Qual é o sinônimo mais preciso de "mitigar/atenuar"?'),
      tr(wr('Write an executive statement (6–8 lines) diplomatically disagreeing with a budget cut. Use at least one emphatic inversion and one mixed conditional.', [['rarely', 'seldom', 'never', 'not only', 'under no circumstances', 'only', 'little', 'by no means', 'nowhere', 'at no point', 'hardly'], ['if', 'had'], ['would'], ['might', 'perhaps', 'wonder', 'appears', 'seems', 'could', 'i see', 'not entirely', 'respectfully']], 50, "I see where the board is coming from, though I wonder if we might reconsider the proposed cut. Rarely have we seen such strong demand for our product. If we had reduced the marketing budget last year, we would not be leading the market today. Not only would a cut slow our growth, but it could also hurt customer retention. Perhaps we could explore savings in other areas first.", 'SO', 'Needs: an inversion opener (Rarely/Not only...), a conditional with if/had + would, hedging (might, perhaps, seems...) and at least 50 words.'), 'Escreva um comunicado executivo (6 a 8 linhas) discordando com diplomacia de um corte de orçamento. Use pelo menos uma inversão enfática e uma condicional mista.')
    ]
  }
};
