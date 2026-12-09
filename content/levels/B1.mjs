import { mcq, fill, ord, cor, lis, wr, ch, line, scene, steps, tr } from '../lib.mjs';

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
        scene: scene(
          'Numa entrevista de emprego por vídeo, a recrutadora Emma conversa com o Bruno.',
          line('Emma', 'So, Bruno, how long have you worked at your current company?', 'Então, Bruno, há quanto tempo você trabalha na sua empresa atual?'),
          line('Bruno', "I've worked there since 2023.", 'Trabalho lá desde 2023.'),
          line('Bruno', 'And last year I led two major projects.', 'E no ano passado eu liderei dois projetos grandes.'),
          line('Emma', 'Great. Have you ever worked abroad?', 'Ótimo. Você já trabalhou no exterior?'),
          line('Bruno', "No, I haven't had the chance yet. But I've lived in this city for five years with people from everywhere.", 'Não, ainda não tive a chance. Mas moro nesta cidade há cinco anos com gente de todo lugar.'),
          line('Emma', 'And what have you achieved so far this year?', 'E o que você conquistou até agora este ano?'),
          line('Bruno', "We've just deployed a new version, and we've already cut costs by 20%.", 'Acabamos de lançar uma nova versão e já cortamos os custos em 20%.')
        ),
        contrast: 'Este é o maior gargalo de quem fala português: não temos um tempo equivalente. Use <strong>Simple Past</strong> quando o tempo está <strong>morto/fechado</strong> (<em>yesterday, in 2022, last night</em>). Use <strong>Present Perfect (have/has + particípio)</strong> quando: 1) a ação ocorreu em tempo <strong>indefinido</strong> (<em>I have visited Tokyo</em>); 2) começou no passado e <strong>continua agora</strong> (<em>We have used this tool for 3 years</em>, onde o português diz "usamos há 3 anos"); 3) acabou de acontecer com impacto no agora (<em>I\'ve just finished the report</em>). <strong>For</strong> = duração (for five years); <strong>since</strong> = ponto de partida (since 2023).',
        chunks: [
          ch('Have you ever...?', 'Você já... (alguma vez)?', 'Have you ever worked abroad?', '/hæv ju ˈɛvər/'),
          ch("We've just deployed...", 'Acabamos de lançar...', "We've just deployed the new version.", '/wiv dʒʌst dɪˈplɔɪd/'),
          ch("I haven't had the chance to... yet.", 'Ainda não tive a chance de...', "I haven't had the chance to read it yet.", '/aɪ ˈhævənt hæd ðə tʃæns tu ... jɛt/'),
          ch("So far, we've achieved...", 'Até agora, alcançamos...', "So far, we've achieved 80% of the goal.", '/soʊ fɑr wiv əˈtʃivd/'),
          ch('Since last month / For two weeks', 'Desde o mês passado / Há duas semanas', "I've been here since last month.", '/sɪns læst mʌnθ/ /fɔr tu wiks/'),
          ch('Already / Yet', 'Já / Ainda (não)', "Have you finished yet? Yes, I've already finished.", '/ɔlˈrɛdi/ /jɛt/')
        ],
        exercises: steps({
          recognize: [
            mcq('Bruno diz: "I\'ve worked there since 2023." Isso significa que ele:', ['trabalhou lá só em 2023.', 'ainda trabalha lá, desde 2023.', 'vai começar em 2023.'], 1, 'TA', 'Present Perfect + since: começou no passado e continua.'),
            mcq('Por que Bruno usa "led" (passado simples) em "last year I led two major projects"?', ['Porque "last year" é tempo fechado.', 'Porque é um plano.', 'Porque o projeto continua.'], 0, 'TA', 'Tempo fechado (last year): Simple Past.')
          ],
          build: ord('Monte a pergunta de Emma: "Você já trabalhou no exterior?"', 'Have you ever worked abroad?', 'TA', 'Experiência de vida: Have you ever + particípio?'),
          gap: [
            fill('Complete a fala de Bruno: "I\'ve lived in this city ___ five years."', 'for', 'PT', 'Duração (um período): for. Since = ponto de partida.'),
            lis('Have you ever worked abroad', 'TA', 'Experiência de vida: Present Perfect com "ever".')
          ],
          fix: cor('I live in this city since five years.', 'live in this city since', 'have lived in this city for', 'PT', 'Ação que continua: Present Perfect. Duração usa "for": I have lived in this city for five years.', ["'ve lived in this city for"]),
          produce: wr('Desafio final: Emma pergunta: "What have you achieved so far this year?" Responda em inglês com 2 frases no Present Perfect (have/has + particípio).', [["i've", 'i have', "we've", 'we have', 'has'], ['already', 'just', 'so far', 'since', 'for', 'finished', 'learned', 'done', 'started', 'achieved', 'worked']], 10, "I've already finished two courses this year. We've just launched a new product.", 'TA', 'Resultado até agora: have/has + particípio.')
        })
      },
      practice: {
        tech: {
          title: 'Status do sprint no meio da semana',
          context: 'No meio da sprint, o gerente pergunta o que o time já entregou e o que ainda falta.',
          scene: scene(
            'Na daily de quarta-feira, o gerente Mark pergunta ao Rafa e à Priya como está a sprint.',
            line('Mark', 'So, where are we with the login feature?', 'E aí, como estamos com a funcionalidade de login?'),
            line('Rafa', "We've merged the pull request for the login.", 'Já fizemos o merge do PR do login.'),
            line('Rafa', "But I haven't tested it on Android yet.", 'Mas ainda não testei no Android.'),
            line('Priya', 'Bad news: the timeout bug has come back.', 'Má notícia: o bug de timeout voltou.'),
            line('Mark', 'Has anyone seen this error before?', 'Alguém já viu esse erro antes?'),
            line('Priya', 'Yes, we deployed a hotfix last night, but it failed.', 'Sim, fizemos um hotfix ontem à noite, mas falhou.'),
            line('Rafa', "Don't worry. We've used Kubernetes for two years, and Ana has just fixed a similar bug.", 'Fica tranquilo. Usamos Kubernetes há dois anos, e a Ana acabou de corrigir um bug parecido.')
          ),
          chunks: [
            ch("We've merged the pull request.", 'Já fizemos o merge do PR.', "We've merged the pull request for the login.", '/wiv mɜrdʒd ðə pʊl rɪˈkwɛst/'),
            ch("I haven't tested it yet.", 'Ainda não testei.', "I haven't tested it on Android yet.", '/aɪ ˈhævənt ˈtɛstɪd ɪt jɛt/'),
            ch('The bug has come back.', 'O bug voltou.', 'The timeout bug has come back.', '/ðə bʌɡ hæz kʌm bæk/'),
            ch("We've used Kubernetes for two years.", 'Usamos Kubernetes há dois anos.', "We've used Kubernetes for two years.", '/wiv juzd ˌkubərˈnɛtɪs fɔr tu jɪrz/'),
            ch('Has anyone seen this error?', 'Alguém já viu esse erro?', 'Has anyone seen this error before?', '/hæz ˈɛniˌwʌn sin ðɪs ˈɛrər/')
          ],
          exercises: steps({
            recognize: mcq('Rafa diz: "We\'ve used Kubernetes for two years." Como se diz isso em português?', ['Usamos Kubernetes há dois anos (e ainda usamos).', 'Usamos Kubernetes por dois anos e paramos.', 'Vamos usar Kubernetes por dois anos.'], 0, 'PT', 'Continua até hoje: have used... for. Em português, "usamos há".'),
            build: ord('Monte a fala de Rafa: "Ainda não testei no Android."', "I haven't tested it on Android yet.", 'TA', '"Yet" no fim de negativas.'),
            gap: [
              fill('Complete a fala de Rafa: "Ana has just ___ a similar bug." (fix)', 'fixed', 'TA', 'Resultado recente: has just fixed.'),
              lis('Has anyone seen this error before', 'TA', 'Experiência indefinida: Present Perfect.')
            ],
            fix: cor('Yes, we have deployed a hotfix last night, but it failed.', 'have deployed', 'deployed', 'TA', '"Last night" é tempo fechado: Simple Past.'),
            produce: wr('Desafio final: Mark pergunta: "What have you done this sprint, and what haven\'t you finished yet?" Responda em inglês com 2 frases.', [["i've", 'i have', "we've", 'we have'], ["haven't", 'have not', 'yet']], 10, "I've merged two pull requests. I haven't written the tests yet.", 'TA', 'Feito: have + particípio. Pendente: haven\'t... yet.')
          })
        },
        business: {
          title: 'Atualização para os investidores',
          context: 'Você abre a reunião trimestral resumindo o que a empresa conquistou até agora.',
          scene: scene(
            'Na reunião trimestral, a CEO Clara apresenta os números ao investidor Mr. Hayes.',
            line('Clara', "Good morning. We've grown 30% this year so far.", 'Bom dia. Crescemos 30% este ano até agora.'),
            line('Clara', "This quarter we've signed three new clients.", 'Neste trimestre fechamos três novos clientes.'),
            line('Mr. Hayes', 'Impressive. And Europe?', 'Impressionante. E a Europa?'),
            line('Clara', "Sales in Europe haven't picked up yet.", 'As vendas na Europa ainda não reagiram.'),
            line('Mr. Hayes', 'How long have you worked with your main supplier?', 'Há quanto tempo vocês trabalham com o fornecedor principal?'),
            line('Clara', "We've worked with them for ten years. And since we launched the new plan, revenue has doubled.", 'Trabalhamos com eles há dez anos. E desde que lançamos o novo plano, a receita dobrou.'),
            line('Clara', 'Our bottom line has improved since May.', 'Nosso resultado final melhorou desde maio.')
          ),
          chunks: [
            ch("We've grown 30% this year.", 'Crescemos 30% este ano.', "We've grown 30% this year so far.", '/wiv ɡroʊn ˈθɜrti pərˈsɛnt ðɪs jɪr/'),
            ch("We've signed three new clients.", 'Fechamos três novos clientes.', "This quarter we've signed three new clients.", '/wiv saɪnd θri nu ˈklaɪənts/'),
            ch("Sales haven't picked up yet.", 'As vendas ainda não reagiram.', "Sales in Europe haven't picked up yet.", '/seɪlz ˈhævənt pɪkt ʌp jɛt/'),
            ch('Since we launched...', 'Desde que lançamos...', 'Since we launched, revenue has doubled.', '/sɪns wi lɔntʃt/'),
            ch('Our bottom line has improved.', 'Nosso resultado final melhorou.', 'Our bottom line has improved since May.', '/ˈaʊər ˈbɑtəm laɪn hæz ɪmˈpruvd/')
          ],
          exercises: steps({
            recognize: mcq('Clara diz: "Sales in Europe haven\'t picked up yet." O que isso quer dizer?', ['As vendas na Europa ainda não reagiram.', 'As vendas na Europa caíram ontem.', 'As vendas na Europa nunca vão reagir.'], 0, 'TA', 'haven\'t... yet = ainda não (até agora).'),
            build: ord('Monte a fala de Clara: "Neste trimestre fechamos três novos clientes."', "This quarter we've signed three new clients.", 'TA', '"This quarter" ainda não acabou: Present Perfect.'),
            gap: [
              fill('Complete a fala de Clara: "Since we launched the new plan, revenue ___ doubled."', 'has', 'TA', '"Since" + resultado até hoje: has doubled.'),
              lis('Our bottom line has improved since May', 'TA', 'Since + ponto de partida.')
            ],
            fix: cor('We work with them for ten years.', 'work', 'have worked', 'PT', 'Duração até hoje: We have worked with them for ten years.', ["'ve worked", 'have been working']),
            produce: wr('Desafio final: Mr. Hayes pergunta: "What has your team achieved this year?" Responda em inglês com 2 frases no Present Perfect.', [["we've", 'we have', 'has', "i've", 'i have'], ['grown', 'signed', 'improved', 'achieved', 'doubled', 'launched', 'increased', 'reduced', 'hired']], 10, "We've signed five new clients. Our revenue has increased by 15%.", 'TA', 'Resultado até agora: have/has + particípio.')
          })
        },
        travel: {
          title: 'Experiências de viagem',
          context: 'No hostel, outros viajantes perguntam por onde você já passou.',
          scene: scene(
            'No hostel em Lisboa, a Joana conhece a viajante australiana Zoe.',
            line('Zoe', 'Hi! Have you ever been to Japan?', 'Oi! Você já foi ao Japão?'),
            line('Joana', "No, never. But I've been to Peru twice.", 'Não, nunca. Mas já fui ao Peru duas vezes.'),
            line('Zoe', 'How long have you been in Lisbon?', 'Há quanto tempo você está em Lisboa?'),
            line('Joana', "We've been here for a week now. We've just checked in at this hostel.", 'Estamos aqui há uma semana. Acabamos de fazer check-in neste hostel.'),
            line('Zoe', "Let's get dinner. Have you tried Ethiopian food?", 'Vamos jantar. Você já experimentou comida etíope?'),
            line('Joana', "I've never tried Ethiopian food. Oh no... wait. I've lost my wallet!", 'Nunca experimentei comida etíope. Ah, não... espera. Perdi minha carteira!'),
            line('Zoe', "Don't panic! Check your bag again.", 'Calma! Olha na bolsa de novo.')
          ),
          chunks: [
            ch('Have you ever been to...?', 'Você já foi a...?', 'Have you ever been to Japan?', '/hæv ju ˈɛvər bɪn tu/'),
            ch("I've never tried...", 'Nunca experimentei...', "I've never tried Ethiopian food.", '/aɪv ˈnɛvər traɪd/'),
            ch("We've just checked in.", 'Acabamos de fazer check-in.', "We've just checked in, the room is great.", '/wiv dʒʌst tʃɛkt ɪn/'),
            ch("I've lost my wallet.", 'Perdi minha carteira.', "Help! I've lost my wallet.", '/aɪv lɔst maɪ ˈwɑlɪt/'),
            ch("We've been here for a week.", 'Estamos aqui há uma semana.', "We've been here for a week now.", '/wiv bɪn hɪr fɔr ə wik/')
          ],
          exercises: steps({
            recognize: mcq('Joana diz: "We\'ve been here for a week now." Como fica em português?', ['Estamos aqui há uma semana.', 'Ficamos aqui uma semana e fomos embora.', 'Vamos ficar aqui uma semana.'], 0, 'PT', 'Continua até agora: have been... for = "estamos há".'),
            build: ord('Monte a fala de Joana: "Nunca experimentei comida etíope."', "I've never tried Ethiopian food.", 'TA', 'Experiência: Present Perfect com never.'),
            gap: [
              fill('Complete a pergunta de Zoe com "be": "Have you ever ___ to Japan?"', 'been', 'TA', 'Experiência de viagem: have been to.'),
              lis('We have just checked in at this hostel', 'TA', 'Acabou de acontecer: have just + particípio.')
            ],
            fix: cor('No, never. But I have went to Peru twice.', 'went', 'been', 'TA', 'Particípio: have been (ou have gone).', ['gone']),
            produce: wr('Desafio final: Zoe pergunta: "What is the most interesting place you\'ve ever been to?" Responda em inglês com 2 frases no Present Perfect.', [["i've", 'i have'], ['been', 'visited', 'seen', 'tried', 'never', 'ever']], 10, "I've been to Salvador three times. I've never seen a city so musical.", 'TA', 'Experiência: have been / have visited / have never.')
          })
        },
        academic: {
          title: 'Revisão de literatura',
          context: 'No capítulo de revisão, você resume o que a pesquisa já mostrou até hoje.',
          scene: scene(
            'A orientadora Dr. Evans revisa o capítulo de literatura da Lívia.',
            line('Dr. Evans', "Let's look at your literature review. What has the research shown so far?", 'Vamos ver sua revisão de literatura. O que a pesquisa mostrou até agora?'),
            line('Lívia', 'Several studies have shown a strong link between sleep and memory.', 'Vários estudos mostraram uma forte relação entre sono e memória.'),
            line('Lívia', 'Since the 1990s, the field has grown a lot.', 'Desde os anos 1990, a área cresceu muito.'),
            line('Dr. Evans', 'And what is missing?', 'E o que está faltando?'),
            line('Lívia', 'Little research has examined rural areas. To date, no study has tested this effect in children.', 'Poucas pesquisas examinaram áreas rurais. Até o momento, nenhum estudo testou esse efeito em crianças.'),
            line('Dr. Evans', 'Good. And who started this debate?', 'Bom. E quem começou esse debate?'),
            line('Lívia', 'Smith published the first study in 1998. These findings have changed the debate.', 'Smith publicou o primeiro estudo em 1998. Esses achados mudaram o debate.')
          ),
          chunks: [
            ch('Several studies have shown...', 'Vários estudos mostraram...', 'Several studies have shown a strong link.', '/ˈsɛvrəl ˈstʌdiz hæv ʃoʊn/'),
            ch('Little research has examined...', 'Poucas pesquisas examinaram...', 'Little research has examined rural areas.', '/ˈlɪtəl ˈrisɜrtʃ hæz ɪɡˈzæmɪnd/'),
            ch('Since the 1990s', 'Desde os anos 1990', 'Since the 1990s, the field has grown.', '/sɪns ðə ˌnaɪnˈtinˈnaɪntiz/'),
            ch('To date', 'Até o momento', 'To date, no study has tested this.', '/tu deɪt/'),
            ch('Findings', 'Resultados / achados', 'These findings have changed the debate.', '/ˈfaɪndɪŋz/')
          ],
          exercises: steps({
            recognize: mcq('Lívia diz: "To date, no study has tested this effect in children." "To date" significa:', ['Até o momento', 'Na data marcada', 'Antigamente'], 0, 'FF', '"To date" = até hoje, por isso Present Perfect.'),
            build: ord('Monte a fala de Lívia: "Vários estudos mostraram uma forte relação."', 'Several studies have shown a strong link.', 'TA', 'Resultado acumulado: have shown.'),
            gap: [
              fill('Complete a fala de Lívia: "___ the 1990s, the field has grown a lot."', 'Since', 'PT', 'Ponto de partida: since.'),
              lis('These findings have changed the debate', 'TA', 'Resultado que importa agora: have changed.')
            ],
            fix: cor('Smith has published the first study in 1998.', 'has published', 'published', 'TA', 'Data fechada (1998): Simple Past.'),
            produce: wr('Desafio final: Dr. Evans pergunta: "What has research in your field shown so far?" Responda em inglês com 2 frases (have/has + particípio).', [['have', 'has'], ['shown', 'found', 'examined', 'tested', 'studied', 'grown', 'changed', 'suggested']], 10, 'Many studies have shown that exercise helps memory. Little research has examined older adults.', 'TA', 'Revisão de literatura: have shown / has examined.')
          })
        },
        pop: {
          title: 'Você já viu essa série?',
          context: 'Amigos conversam sobre séries, filmes e jogos que já viram (ou não).',
          scene: scene(
            'A Bia e o Max conversam sobre séries e jogos.',
            line('Bia', 'Have you seen the new Dune?', 'Você já viu o novo Duna?'),
            line('Max', "No spoilers, I haven't watched it yet!", 'Sem spoilers, ainda não assisti!'),
            line('Bia', "Okay! I've just finished season 3 of my series. That plot twist was crazy!", 'Tá! Acabei de terminar a terceira temporada da minha série. Aquela reviravolta foi louca!'),
            line('Max', 'Have you ever played Zelda?', 'Você já jogou Zelda?'),
            line('Bia', "Of course! I've been a fan since the first game.", 'Claro! Sou fã desde o primeiro jogo.'),
            line('Max', "I've just finished the new one!", 'Acabei de terminar o novo!'),
            line('Bia', "And I've been a fan of this band for ten years. Let's go to the concert!", 'E sou fã dessa banda há dez anos. Vamos ao show!')
          ),
          chunks: [
            ch('Have you seen...?', 'Você já viu...?', 'Have you seen the new Dune?', '/hæv ju sin/'),
            ch("I haven't watched it yet.", 'Ainda não assisti.', "No spoilers, I haven't watched it yet!", '/aɪ ˈhævənt wɑtʃt ɪt jɛt/'),
            ch("I've just finished...", 'Acabei de terminar...', "I've just finished season 3.", '/aɪv dʒʌst ˈfɪnɪʃt/'),
            ch("I've been a fan since...", 'Sou fã desde...', "I've been a fan since the first album.", '/aɪv bɪn ə fæn sɪns/'),
            ch('Plot twist', 'Reviravolta', 'That plot twist was crazy!', '/plɑt twɪst/')
          ],
          exercises: steps({
            recognize: mcq('Bia diz: "I\'ve been a fan of this band for ten years." Como fica em português?', ['Sou fã dessa banda há dez anos.', 'Fui fã dessa banda por dez anos.', 'Serei fã dessa banda por dez anos.'], 0, 'PT', 'Continua até hoje: have been... for.'),
            build: ord('Monte a fala de Max: "Ainda não assisti."', "I haven't watched it yet.", 'TA', '"Yet" no fim de negativas e perguntas.'),
            gap: [
              fill('Complete a fala de Max: "I\'ve just ___ the new one!" (verbo finish)', 'finished', 'TA', 'Particípio regular: finished.'),
              lis('That plot twist was crazy', 'FF', 'Plot twist = reviravolta.')
            ],
            fix: cor('Did you ever play Zelda?', 'Did you ever play', 'Have you ever played', 'TA', 'Experiência de vida: Have you ever played...?'),
            produce: wr('Desafio final: Max pergunta: "What series or game have you just finished?" Responda em inglês com 2 frases no Present Perfect.', [["i've", 'i have'], ['just', 'already', 'yet', 'never', 'since', 'for', 'finished', 'watched', 'played', 'seen']], 10, "I've just finished a Korean series. I haven't started the new season yet.", 'TA', 'have just / haven\'t... yet.')
          })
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
        scene: scene(
          'Na segunda-feira, a Kate pergunta ao Diego sobre o apagão de sexta no escritório.',
          line('Kate', 'What were you doing when the power went out on Friday?', 'O que você estava fazendo quando a luz acabou na sexta?'),
          line('Diego', 'I was in the middle of a call with a client.', 'Eu estava no meio de uma ligação com um cliente.'),
          line('Diego', 'We were testing the payment gateway when the API crashed.', 'Estávamos testando o gateway de pagamento quando a API caiu.'),
          line('Diego', 'All of a sudden, the lights went out.', 'De repente, as luzes se apagaram.'),
          line('Kate', 'Wow! And the CEO?', 'Nossa! E o CEO?'),
          line('Diego', 'While we were discussing the problem, the CEO came in.', 'Enquanto discutíamos o problema, o CEO entrou.'),
          line('Diego', 'As soon as the power came back, I called the client again.', 'Assim que a luz voltou, liguei para o cliente de novo.')
        ),
        contrast: 'O português usa o imperfeito (<em>"estávamos testando"</em>) e o perfeito (<em>"caiu"</em>). Em inglês: ação longa de fundo = <strong>Past Continuous</strong> (<em>was/were + -ing</em>); ação pontual que interrompe = <strong>Simple Past</strong>. <em>We were testing the payment gateway when the API crashed.</em> Use <strong>while</strong> com a ação longa e <strong>when</strong> com a pontual. Stative verbs continuam sem -ing (<em>I knew</em>, não "I was knowing").',
        chunks: [
          ch('While we were discussing...', 'Enquanto discutíamos...', 'While we were discussing the budget, the CEO came in.', '/waɪl wi wɜr dɪˈskʌsɪŋ/'),
          ch('All of a sudden / Suddenly', 'De repente', 'All of a sudden, the lights went out.', '/ɔl əv ə ˈsʌdən/ /ˈsʌdənli/'),
          ch('As soon as', 'Assim que', 'As soon as I saw the email, I called you.', '/æz sun æz/'),
          ch('By the time', 'Quando / no momento em que', 'By the time we arrived, the show was over.', '/baɪ ðə taɪm/'),
          ch('I was in the middle of...', 'Eu estava no meio de...', 'I was in the middle of a call when it happened.', '/aɪ wʌz ɪn ðə ˈmɪdəl əv/'),
          ch('What were you doing when...?', 'O que você estava fazendo quando...?', 'What were you doing when the alarm rang?', '/wʌt wɜr ju ˈduɪŋ wɛn/')
        ],
        exercises: steps({
          recognize: [
            mcq('Diego diz: "We were testing the payment gateway when the API crashed." Qual foi a ação que interrompeu?', ['were testing', 'crashed'], 1, 'TA', 'Ação pontual que interrompe: Simple Past (crashed).'),
            mcq('Na fala "___ we were discussing the problem, the CEO came in", qual palavra Diego usa?', ['While', 'During', 'Since'], 0, 'SO', '"While" + ação longa (were discussing).')
          ],
          build: ord('Monte a pergunta de Kate: "O que você estava fazendo quando a luz acabou?"', 'What were you doing when the power went out?', 'SO', 'Pergunta: What + were + sujeito + -ing.'),
          gap: [
            fill('Complete a fala de Diego: "I ___ in the middle of a call with a client."', 'was', 'TA', 'Past Continuous/estado no passado: I was.'),
            lis('All of a sudden the lights went out', 'CO', '"All of a sudden" = de repente.')
          ],
          fix: cor('We were test the payment gateway when the API crashed.', 'were test', 'were testing', 'TA', 'Past Continuous: were + verbo-ing.'),
          produce: wr('Desafio final: Kate pergunta: "What were you doing when something unexpected happened to you?" Conte em 2 frases (was/were + -ing e uma interrupção).', [['was', 'were'], ['when', 'while', 'suddenly', 'all of a sudden']], 10, 'I was cooking dinner when the doorbell rang. While I was opening the door, the cake burned.', 'TA', 'Fundo: was/were + -ing. Interrupção: Simple Past.')
        })
      },
      practice: {
        tech: {
          title: 'Post-mortem: a linha do tempo da queda',
          context: 'Você reconstrói a linha do tempo do incidente para o relatório pós-incidente.',
          scene: scene(
            'No post-mortem, a Priya reconstrói com o Ken a linha do tempo da queda.',
            line('Priya', "Let's build the incident timeline.", 'Vamos montar a linha do tempo do incidente.'),
            line('Ken', 'We were running a migration when the disk filled up.', 'Estávamos rodando uma migração quando o disco encheu.'),
            line('Priya', 'At 3 AM the alerts went off.', 'Às 3h os alertas dispararam.'),
            line('Ken', 'Traffic was spiking because of a marketing campaign.', 'O tráfego estava disparando por causa de uma campanha de marketing.'),
            line('Priya', 'Suddenly, the database stopped responding.', 'De repente, o banco parou de responder.'),
            line('Ken', 'While the team was checking the logs, the CTO joined the call.', 'Enquanto o time verificava os logs, o CTO entrou na chamada.')
          ),
          chunks: [
            ch('We were running a migration when...', 'Estávamos rodando uma migração quando...', 'We were running a migration when the disk filled up.', '/wi wɜr ˈrʌnɪŋ ə maɪˈɡreɪʃən wɛn/'),
            ch('The alerts went off.', 'Os alertas dispararam.', 'At 3 AM the alerts went off.', '/ði əˈlɜrts wɛnt ɔf/'),
            ch('Traffic was spiking.', 'O tráfego estava disparando.', 'Traffic was spiking because of a campaign.', '/ˈtræfɪk wʌz ˈspaɪkɪŋ/'),
            ch('The database stopped responding.', 'O banco parou de responder.', 'Suddenly, the database stopped responding.', '/ðə ˈdeɪtəˌbeɪs stɑpt rɪˈspɑndɪŋ/'),
            ch('Timeline', 'Linha do tempo', "Let's build the incident timeline.", '/ˈtaɪmˌlaɪn/')
          ],
          exercises: steps({
            recognize: mcq('Ken diz: "We were running a migration when the disk filled up." O que estava acontecendo ao fundo?', ['A migração', 'O disco encheu'], 0, 'TA', 'Ação de fundo: were running.'),
            build: ord('Monte a fala de Priya: "De repente, o banco parou de responder."', 'Suddenly, the database stopped responding.', 'TA', 'Ação pontual: stopped.'),
            gap: [
              fill('Complete a fala de Ken: "While the team ___ checking the logs, the CTO joined the call."', 'was', 'TA', 'Ação longa com "while": was checking.'),
              lis('Traffic was spiking because of a marketing campaign', 'TA', 'Cenário de fundo: was spiking.')
            ],
            fix: cor('At 3 AM the alerts were going off and the database was stop.', 'was stop', 'stopped', 'TA', 'Ação pontual: Simple Past (stopped).'),
            produce: wr('Desafio final: o Ken pede: "Write one line for the timeline of the last problem you had at work or with a device." Use was/were + -ing e uma interrupção.', [['was', 'were'], ['when', 'while', 'suddenly']], 10, 'I was updating my laptop at home when the battery died.', 'TA', 'Fundo + interrupção.')
          })
        },
        business: {
          title: 'O que aconteceu na negociação',
          context: 'Você conta ao diretor como uma negociação mudou de repente.',
          scene: scene(
            'O Peter conta à diretora Clara como a negociação com um cliente mudou.',
            line('Clara', 'So, what happened with the deal?', 'E então, o que aconteceu com o negócio?'),
            line('Peter', 'We were closing the deal when they asked for a bigger discount.', 'Estávamos fechando o negócio quando eles pediram um desconto maior.'),
            line('Peter', 'While I was presenting the numbers, the CFO left the room.', 'Enquanto eu apresentava os números, o diretor financeiro saiu da sala.'),
            line('Clara', 'Really? And then?', 'Sério? E depois?'),
            line('Peter', 'Out of the blue, they changed their mind.', 'Do nada, eles mudaram de ideia.'),
            line('Peter', 'The price was a deal-breaker for them.', 'O preço foi decisivo para eles desistirem.')
          ),
          chunks: [
            ch('We were closing the deal when...', 'Estávamos fechando o negócio quando...', 'We were closing the deal when they asked for more.', '/wi wɜr ˈkloʊzɪŋ ðə dil wɛn/'),
            ch('They changed their mind.', 'Eles mudaram de ideia.', 'At the last minute, they changed their mind.', '/ðeɪ tʃeɪndʒd ðɛr maɪnd/'),
            ch('While I was presenting...', 'Enquanto eu apresentava...', 'While I was presenting, the CFO left.', '/waɪl aɪ wʌz prɪˈzɛntɪŋ/'),
            ch('Out of the blue', 'Do nada', 'Out of the blue, they cut the budget.', '/aʊt əv ðə blu/'),
            ch('Deal-breaker', 'Fator decisivo para desistir', 'The price was a deal-breaker.', '/dil ˈbreɪkər/')
          ],
          exercises: steps({
            recognize: mcq('Peter diz: "Out of the blue, they changed their mind." "Out of the blue" significa:', ['Do nada', 'Com tristeza', 'Pelo céu'], 0, 'CO', '"Out of the blue" = do nada, sem aviso.'),
            build: ord('Monte a fala de Peter: "Estávamos fechando o negócio quando eles pediram um desconto maior."', 'We were closing the deal when they asked for a bigger discount.', 'TA', 'Fundo: were closing. Interrupção: asked.'),
            gap: [
              fill('Complete a fala de Peter: "While I ___ the numbers, the CFO left the room." (verbo present)', 'was presenting', 'TA', 'Ação de fundo: was presenting.'),
              lis('The price was a deal breaker for them', 'CO', 'Deal-breaker = motivo para desistir.')
            ],
            fix: cor('While I was presenting the numbers, the CFO was leave the room.', 'was leave', 'left', 'TA', 'Interrupção pontual: left.'),
            produce: wr('Desafio final: Clara pede: "Tell me about a meeting that changed suddenly." Conte em 2 frases com was/were + -ing e uma interrupção.', [['was', 'were'], ['when', 'while', 'out of the blue', 'suddenly']], 10, 'We were discussing the budget when the client called. Out of the blue, he cancelled the project.', 'TA', 'Fundo + interrupção.')
          })
        },
        travel: {
          title: 'Relatando um problema na viagem',
          context: 'Você explica para a polícia turística como sua mochila foi roubada.',
          scene: scene(
            'A Paula registra uma ocorrência na polícia turística em Roma.',
            line('Officer', 'Good evening. How can I help you?', 'Boa noite. Como posso ajudar?'),
            line('Paula', 'I need to file a report. Someone took my backpack.', 'Preciso registrar uma ocorrência. Alguém levou minha mochila.'),
            line('Officer', 'What were you doing when it happened?', 'O que você estava fazendo quando aconteceu?'),
            line('Paula', 'I was waiting for the bus when a man took my bag from the bench.', 'Eu estava esperando o ônibus quando um homem pegou minha bolsa do banco.'),
            line('Paula', "It was raining, and I wasn't paying attention to my things.", 'Estava chovendo, e eu não estava prestando atenção nas minhas coisas.'),
            line('Officer', 'What time was it?', 'Que horas eram?'),
            line('Paula', 'It happened around 8 PM near the station.', 'Aconteceu por volta das 20h perto da estação.')
          ),
          chunks: [
            ch('I was waiting for the bus when...', 'Eu estava esperando o ônibus quando...', 'I was waiting for the bus when a man took my bag.', '/aɪ wʌz ˈweɪtɪŋ fɔr ðə bʌs wɛn/'),
            ch('Someone took my backpack.', 'Alguém levou minha mochila.', 'Someone took my backpack from the chair.', '/ˈsʌmˌwʌn tʊk maɪ ˈbækˌpæk/'),
            ch("I wasn't paying attention.", 'Eu não estava prestando atenção.', "I wasn't paying attention to my things.", '/aɪ ˈwʌzənt ˈpeɪɪŋ əˈtɛnʃən/'),
            ch('It happened around 8 PM.', 'Aconteceu por volta das 20h.', 'It happened around 8 PM near the station.', '/ɪt ˈhæpənd əˈraʊnd eɪt ˌpiˈɛm/'),
            ch('File a report', 'Registrar uma ocorrência', 'I need to file a report.', '/faɪl ə rɪˈpɔrt/')
          ],
          exercises: steps({
            recognize: mcq('Paula diz: "I need to file a report." O que ela quer fazer?', ['Registrar uma ocorrência', 'Arquivar um relatório', 'Preencher um formulário de hotel'], 0, 'FF', '"File a report" = registrar uma ocorrência.'),
            build: ord('Monte a fala de Paula: "Eu não estava prestando atenção nas minhas coisas."', "I wasn't paying attention to my things.", 'TA', 'Past Continuous negativo: wasn\'t + -ing.'),
            gap: [
              fill('Complete a fala de Paula: "I was waiting for the bus when a man ___ my bag." (verbo take)', 'took', 'TA', 'Interrupção pontual: took.'),
              lis('It happened around eight PM near the station', 'TA', 'Happened: Simple Past.')
            ],
            fix: cor('It rained, and I wasn\'t paying attention to my things.', 'It rained', 'It was raining', 'TA', 'Cenário de fundo: was raining.'),
            produce: wr('Desafio final: o policial pede: "Describe what you were doing when the problem happened." Responda em inglês com 2 frases.', [['was', 'were'], ['when', 'while'], ['took', 'stole', 'happened', 'lost', 'saw', 'grabbed']], 10, 'I was looking at the map when someone took my phone. It happened near the museum.', 'TA', 'Fundo: was + -ing. Interrupção: Simple Past.')
          })
        },
        academic: {
          title: 'Narrando o trabalho de campo',
          context: 'Você descreve, num relatório, um imprevisto durante a coleta de dados.',
          scene: scene(
            'O Omar conta à orientadora Dr. Evans o que deu errado na coleta de dados.',
            line('Dr. Evans', 'How was the fieldwork?', 'Como foi o trabalho de campo?'),
            line('Omar', 'During the pilot, an unexpected issue arose.', 'Durante o piloto, surgiu um problema inesperado.'),
            line('Omar', 'We were collecting samples when the storm began.', 'Estávamos coletando amostras quando a tempestade começou.'),
            line('Omar', 'Then, we were recording an interview when the battery died.', 'Depois, estávamos gravando uma entrevista quando a bateria acabou.'),
            line('Dr. Evans', 'Did you lose any data?', 'Vocês perderam dados?'),
            line('Omar', 'A little. While the participants were completing the survey, two people left.', 'Um pouco. Enquanto os participantes preenchiam o questionário, duas pessoas saíram.'),
            line('Omar', 'I wrote everything in my field notes.', 'Anotei tudo nas minhas notas de campo.')
          ),
          chunks: [
            ch('We were collecting samples when...', 'Estávamos coletando amostras quando...', 'We were collecting samples when the storm began.', '/wi wɜr kəˈlɛktɪŋ ˈsæmpəlz wɛn/'),
            ch('The participants were completing...', 'Os participantes estavam preenchendo...', 'The participants were completing the survey.', '/ðə pɑrˈtɪsəpənts wɜr kəmˈplitɪŋ/'),
            ch('An unexpected issue arose.', 'Surgiu um problema inesperado.', 'During the pilot, an unexpected issue arose.', '/ən ˌʌnɪkˈspɛktɪd ˈɪʃu əˈroʊz/'),
            ch('During the interviews', 'Durante as entrevistas', 'During the interviews, two people left.', '/ˈdʊrɪŋ ði ˈɪntərˌvjuz/'),
            ch('Field notes', 'Notas de campo', 'I wrote it in my field notes.', '/fild noʊts/')
          ],
          exercises: steps({
            recognize: mcq('Omar diz: "an unexpected issue arose." "Arose" é o passado de:', ['arise (surgir)', 'arrive (chegar)', 'rise (subir de preço)'], 0, 'CO', '"Arise" (arose) = surgir.'),
            build: ord('Monte a fala de Omar: "Estávamos coletando amostras quando a tempestade começou."', 'We were collecting samples when the storm began.', 'TA', 'Fundo + interrupção.'),
            gap: [
              fill('Complete a fala de Omar: "We ___ an interview when the battery died." (verbo record)', 'were recording', 'TA', 'Ação de fundo: were recording.'),
              lis('I wrote everything in my field notes', 'CO', 'Field notes = notas de campo.')
            ],
            fix: cor('During the participants were completing the survey, two people left.', 'During', 'While', 'SO', '"During" + substantivo; "while" + oração (sujeito + verbo).'),
            produce: wr('Desafio final: Dr. Evans pede: "Describe one problem during a study, class or project you did." Use was/were + -ing e uma interrupção.', [['was', 'were'], ['when', 'while', 'during']], 10, 'We were presenting our project when the projector stopped working.', 'TA', 'Fundo + interrupção.')
          })
        },
        pop: {
          title: 'Contando uma história engraçada',
          context: 'No grupo de amigos, você conta uma situação engraçada que aconteceu num show.',
          scene: scene(
            'A Bia conta ao Max o que aconteceu no show de sábado.',
            line('Bia', "You won't believe what happened at the show.", 'Você não vai acreditar no que aconteceu no show.'),
            line('Max', 'Tell me!', 'Conta!'),
            line('Bia', 'We were having a blast and singing along.', 'A gente estava se divertindo muito e cantando junto.'),
            line('Bia', 'So, I was standing there when the singer looked at me.', 'Então, eu estava lá parada quando o cantor olhou pra mim.'),
            line('Bia', "And I was like, 'No way!'", "E eu fiquei tipo: 'Não acredito!'"),
            line('Bia', 'I was taking a selfie when I dropped my phone. Out of nowhere, it started to rain!', 'Eu estava tirando uma selfie quando derrubei o celular. Do nada, começou a chover!')
          ),
          chunks: [
            ch('So, I was standing there when...', 'Então, eu estava lá parado quando...', 'So, I was standing there when the singer looked at me.', '/soʊ aɪ wʌz ˈstændɪŋ ðɛr wɛn/'),
            ch("You won't believe what happened.", 'Você não vai acreditar no que aconteceu.', "You won't believe what happened at the show.", '/ju woʊnt bɪˈliv wʌt ˈhæpənd/'),
            ch('Out of nowhere', 'Do nada', 'Out of nowhere, it started to rain.', '/aʊt əv ˈnoʊˌwɛr/'),
            ch('We were having a blast.', 'Estávamos nos divertindo muito.', 'We were having a blast until the power went out.', '/wi wɜr ˈhævɪŋ ə blæst/'),
            ch('I was like...', 'Eu fiquei tipo...', "And I was like, 'No way!'", '/aɪ wʌz laɪk/')
          ],
          exercises: steps({
            recognize: mcq('Bia diz: "We were having a blast." O que isso significa?', ['Estávamos nos divertindo muito.', 'Estávamos ouvindo uma explosão.', 'Estávamos com pressa.'], 0, 'CO', '"Have a blast" = divertir-se muito.'),
            build: ord('Monte a fala de Bia: "Eu estava lá parada quando o cantor olhou pra mim."', 'I was standing there when the singer looked at me.', 'TA', 'Fundo: was standing. Interrupção: looked.'),
            gap: [
              fill('Complete a fala de Bia: "I was taking a selfie when I ___ my phone." (verbo drop)', 'dropped', 'TA', 'Ação pontual: dropped.'),
              lis('You will not believe what happened at the show', 'CO', 'Abertura típica de história.')
            ],
            fix: cor('We were have a blast and singing along.', 'were have', 'were having', 'TA', '"Have a blast" no contínuo: were having.'),
            produce: wr('Desafio final: Max diz: "Now you! Tell me a funny story." Conte em 2 frases (was/were + -ing e uma interrupção).', [['was', 'were'], ['when', 'while', 'out of nowhere', 'suddenly']], 10, 'I was dancing at a wedding when I fell on the cake. Everyone was laughing!', 'TA', 'Fundo + interrupção.')
          })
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
        scene: scene(
          'A gerente Nina e o Caio discutem o lançamento de um produto.',
          line('Nina', "We won't launch the product unless all tests pass.", 'Não vamos lançar o produto a menos que todos os testes passem.'),
          line('Caio', 'And if we see a bug tomorrow?', 'E se a gente achar um bug amanhã?'),
          line('Nina', 'If we see a bug, we will fix it first. Unless we address this now, it will get worse.', 'Se acharmos um bug, vamos corrigir primeiro. A menos que resolvamos isso agora, vai piorar.'),
          line('Caio', 'If we had a bigger budget, we would hire two more engineers.', 'Se tivéssemos um orçamento maior, contrataríamos mais dois engenheiros.'),
          line('Nina', 'I know. What would happen if we doubled the price?', 'Eu sei. O que aconteceria se dobrássemos o preço?'),
          line('Caio', "If I were in your shoes, I'd keep the price. I'd rather wait until Monday.", 'Se eu estivesse no seu lugar, manteria o preço. Eu preferiria esperar até segunda.'),
          line('Nina', "OK. If you need anything, I'll help you.", 'Ok. Se precisar de qualquer coisa, eu te ajudo.')
        ),
        contrast: 'Em português dizemos "se você <strong>vier</strong> amanhã" (subjuntivo futuro). Em inglês, a oração com <strong>if</strong> fica no presente: <strong>1ª condicional (real/provável)</strong> = <em>If + Present Simple, ... will + verbo</em> (<em>If it rains, we will stay</em>). Nunca use <em>will</em> dentro da oração com if. <strong>2ª condicional (imaginária)</strong> = <em>If + Simple Past, ... would + verbo</em> (<em>If we had more budget, we would hire</em>). Conselho: <strong>If I were you</strong> (were para todas as pessoas no inglês padrão). <strong>Unless</strong> = a menos que (if... not).',
        chunks: [
          ch('If I were in your shoes...', 'Se eu estivesse no seu lugar...', "If I were in your shoes, I'd accept the offer.", '/ɪf aɪ wɜr ɪn jɔr ʃuz/'),
          ch('Unless we address this now...', 'A menos que resolvamos isso agora...', 'Unless we address this now, it will get worse.', '/ənˈlɛs wi əˈdrɛs ðɪs naʊ/'),
          ch('Provided that / As long as', 'Contanto que / Desde que', 'You can use it, as long as you credit us.', '/prəˈvaɪdɪd ðæt/ /æz lɔŋ æz/'),
          ch('What would happen if...?', 'O que aconteceria se...?', 'What would happen if we doubled the price?', '/wʌt wʊd ˈhæpən ɪf/'),
          ch("If so, ... / If not, ...", 'Se sim, ... / Se não, ...', "Is it ready? If so, let's ship it.", '/ɪf soʊ/ /ɪf nɑt/'),
          ch("I'd rather...", 'Eu preferiria...', "I'd rather wait until Monday.", '/aɪd ˈræðər/')
        ],
        exercises: steps({
          recognize: [
            mcq('Nina diz: "We won\'t launch the product ___ all tests pass." Qual palavra ela usa?', ['if', 'unless', 'when'], 1, 'SO', '"Unless" = a menos que (if... not).'),
            mcq('Caio diz: "If we had a bigger budget, we would hire two more engineers." Essa situação é:', ['real e provável', 'imaginária (hipotética)', 'passada'], 1, 'TA', '2ª condicional: if + passado, would + verbo.')
          ],
          build: ord('Monte a pergunta de Nina: "O que aconteceria se dobrássemos o preço?"', 'What would happen if we doubled the price?', 'TA', '2ª condicional: hipótese.'),
          gap: [
            fill('Complete a fala de Nina com "help": "If you need anything, I ___ you." (promessa)', 'will help', 'TA', '1ª condicional: will + verbo.', ["'ll help"]),
            lis('If I were in your shoes I would keep the price', 'TA', 'Conselho: If I were...')
          ],
          fix: cor('If we will see a bug, we will fix it first.', 'will see', 'see', 'SO', 'Na oração com "if", presente: If we see...'),
          produce: wr('Desafio final: Nina pergunta: "What would you do if you had a bigger budget at work or at home?" Responda em inglês com 1 frase da 2ª condicional e 1 da 1ª.', [['if'], ['would', "i'd"], ['will', "i'll", "we'll", 'unless']], 12, "If I had a bigger budget, I would buy a new laptop. If I save money this year, I will travel.", 'TA', '2ª: if + passado, would. 1ª: if + presente, will.')
        })
      },
      practice: {
        tech: {
          title: 'Plano de contingência',
          context: 'O time define o que fazer se algo der errado no lançamento e discute hipóteses de arquitetura.',
          scene: scene(
            'Antes do lançamento, a Priya e o Leo montam o plano de contingência.',
            line('Leo', 'What happens if the server goes down?', 'O que acontece se o servidor cair?'),
            line('Priya', 'If the server goes down, we will switch regions.', 'Se o servidor cair, vamos trocar de região.'),
            line('Priya', 'And if errors pass 5%, we will trigger the rollback.', 'E se os erros passarem de 5%, vamos acionar o rollback.'),
            line('Leo', "OK. We won't merge unless the tests pass.", 'Ok. Não vamos fazer merge a menos que os testes passem.'),
            line('Priya', 'What happens in this edge case, with no internet?', 'O que acontece neste caso extremo, sem internet?'),
            line('Leo', 'Honestly, if we had more servers, we would scale faster. And if we had more time, we would rewrite the legacy code.', 'Sinceramente, se tivéssemos mais servidores, escalaríamos mais rápido. E se tivéssemos mais tempo, reescreveríamos o código legado.')
          ),
          chunks: [
            ch('If the server goes down...', 'Se o servidor cair...', 'If the server goes down, we will switch regions.', '/ɪf ðə ˈsɜrvər ɡoʊz daʊn/'),
            ch('We will trigger the rollback.', 'Vamos acionar o rollback.', 'If errors pass 5%, we will trigger the rollback.', '/wi wɪl ˈtrɪɡər ðə ˈroʊlˌbæk/'),
            ch('If we had more servers...', 'Se tivéssemos mais servidores...', 'If we had more servers, we would scale faster.', '/ɪf wi hæd mɔr ˈsɜrvərz/'),
            ch('Unless the tests pass', 'A menos que os testes passem', "We won't merge unless the tests pass.", '/ənˈlɛs ðə tɛsts pæs/'),
            ch('Edge case', 'Caso extremo', 'What happens in this edge case?', '/ɛdʒ keɪs/')
          ],
          exercises: steps({
            recognize: mcq('Priya diz: "If the server ___ down, we will switch regions." Qual forma ela usa?', ['goes', 'will go', 'went'], 0, 'SO', '1ª condicional: if + presente.'),
            build: ord('Monte a fala de Priya: "Se os erros passarem de 5%, vamos acionar o rollback."', 'If errors pass 5%, we will trigger the rollback.', 'TA', '1ª condicional.'),
            gap: [
              fill('Complete a fala de Leo com "rewrite": "If we had more time, we ___ the legacy code."', 'would rewrite', 'TA', '2ª condicional: would + verbo.', ["'d rewrite"]),
              lis('We will not merge unless the tests pass', 'SO', '"Unless" = a menos que.')
            ],
            fix: cor('If the server will go down, we will switch regions.', 'will go', 'goes', 'SO', 'Nunca "will" depois de "if".'),
            produce: wr('Desafio final: Leo pergunta: "What is our plan B if the app crashes on launch day?" Responda em inglês com uma frase da 1ª condicional.', [['if'], ['will', "we'll", "i'll"]], 8, 'If the app crashes, we will roll back to the old version.', 'SO', 'If + presente, will + verbo.')
          })
        },
        business: {
          title: 'Negociando condições',
          context: 'Você negocia preço e prazo com um fornecedor usando condições.',
          scene: scene(
            'O Tiago negocia com a fornecedora Clara.',
            line('Clara', "If you sign today, we'll give you 10% off.", 'Se você assinar hoje, damos 10% de desconto.'),
            line('Tiago', 'And if we order 500 units?', 'E se pedirmos 500 unidades?'),
            line('Clara', 'If you order 500 units, we will offer free shipping.', 'Se vocês pedirem 500 unidades, ofereceremos frete grátis.'),
            line('Tiago', 'Would you consider a two-year deal?', 'Vocês considerariam um contrato de dois anos?'),
            line('Clara', 'We can extend it, as long as you pay on time.', 'Podemos estender, desde que vocês paguem em dia.'),
            line('Tiago', 'We have more leverage if we buy in volume. If we had a bigger team, we would open an office in Mexico too.', 'Temos mais poder de barganha se comprarmos em volume. Se tivéssemos uma equipe maior, abriríamos um escritório no México também.')
          ),
          chunks: [
            ch('If you sign today, we will...', 'Se você assinar hoje, nós...', "If you sign today, we'll give you 10% off.", '/ɪf ju saɪn təˈdeɪ wi wɪl/'),
            ch('As long as you pay on time', 'Desde que vocês paguem em dia', 'We can extend it, as long as you pay on time.', '/æz lɔŋ æz ju peɪ ɑn taɪm/'),
            ch('If I were you, I would...', 'Se eu fosse você, eu...', "If I were you, I'd ask for a longer contract.", '/ɪf aɪ wɜr ju aɪ wʊd/'),
            ch('Leverage', 'Poder de barganha', 'We have more leverage if we buy in volume.', '/ˈlɛvərɪdʒ/'),
            ch('Would you consider...?', 'Vocês considerariam...?', 'Would you consider a two-year deal?', '/wʊd ju kənˈsɪdər/')
          ],
          exercises: steps({
            recognize: tr(mcq('Tiago diz: "We have more leverage if we buy in volume." "Leverage" significa:', ['poder de barganha', 'alavanca de máquina', 'lucro'], 0, 'FF', 'Em negócios, leverage = poder de barganha.'), 'Temos mais poder de barganha se comprarmos em volume.'),
            build: ord('Monte a pergunta de Tiago: "Vocês considerariam um contrato de dois anos?"', 'Would you consider a two-year deal?', 'SO', 'Pedido educado: Would you consider...?'),
            gap: [
              fill('Complete a fala de Clara com "order": "If you ___ 500 units, we will offer free shipping."', 'order', 'SO', 'If + presente.'),
              lis('We can extend it as long as you pay on time', 'CO', '"As long as" = desde que.')
            ],
            fix: cor('If we would have a bigger team, we would open an office in Mexico.', 'would have', 'had', 'TA', '2ª condicional: if + passado (had).'),
            produce: wr('Desafio final: Clara pergunta: "What conditions do you need to close this deal?" Responda em inglês com if ou as long as.', [['if', 'as long as', 'provided'], ['will', "we'll", 'would', "we'd", 'can']], 8, "We'll sign today if you give us 15% off.", 'SO', 'Condição + resultado.')
          })
        },
        travel: {
          title: 'Planos B na viagem',
          context: 'Você e um amigo planejam o que fazer se o voo atrasar ou se ganharem uma noite extra.',
          scene: scene(
            'No aeroporto do Porto, a Joana e a Paula pensam no plano B.',
            line('Joana', "If the flight is delayed, we'll miss the connection.", 'Se o voo atrasar, vamos perder a conexão.'),
            line('Paula', "And if they cancel it, we'll ask for a refund.", 'E se cancelarem, vamos pedir reembolso.'),
            line('Joana', 'Last time they gave us a meal voucher.', 'Da última vez nos deram um vale-refeição.'),
            line('Paula', 'If we miss the train, we will take a taxi.', 'Se perdermos o trem, pegamos um táxi.'),
            line('Joana', 'Take an umbrella in case it rains.', 'Leva um guarda-chuva caso chova.'),
            line('Paula', 'If we had an extra day, we would go to Sintra.', 'Se tivéssemos um dia a mais, iríamos a Sintra.')
          ),
          chunks: [
            ch('If the flight is delayed...', 'Se o voo atrasar...', "If the flight is delayed, we'll miss the connection.", '/ɪf ðə flaɪt ɪz dɪˈleɪd/'),
            ch('We will ask for a refund.', 'Vamos pedir reembolso.', "If they cancel it, we'll ask for a refund.", '/wi wɪl æsk fɔr ə ˈriˌfʌnd/'),
            ch('If we had an extra day...', 'Se tivéssemos um dia a mais...', 'If we had an extra day, we would go to Sintra.', '/ɪf wi hæd ən ˈɛkstrə deɪ/'),
            ch('In case it rains', 'Caso chova', 'Take an umbrella in case it rains.', '/ɪn keɪs ɪt reɪnz/'),
            ch('Voucher', 'Vale / voucher', 'They gave us a meal voucher.', '/ˈvaʊtʃər/')
          ],
          exercises: steps({
            recognize: mcq('Paula diz: "If we had an extra day, we would go to Sintra." Elas têm o dia extra?', ['Sim, é um plano real.', 'Não, é uma hipótese.'], 1, 'TA', '2ª condicional = situação imaginária.'),
            build: ord('Monte a fala de Joana: "Se o voo atrasar, vamos perder a conexão."', "If the flight is delayed, we'll miss the connection.", 'TA', '1ª condicional.'),
            gap: [
              fill('Complete a fala de Paula com "miss": "If we ___ the train, we will take a taxi."', 'miss', 'SO', '1ª condicional: if + presente.'),
              lis('Take an umbrella in case it rains', 'CO', '"In case" = caso.')
            ],
            fix: cor('If they will cancel it, we will ask for a refund.', 'will cancel', 'cancel', 'SO', 'If + presente: If they cancel it.'),
            produce: wr('Desafio final: Joana pergunta: "What would you do if you had an extra day on this trip?" Responda em inglês com a 2ª condicional.', [['if'], ['had', 'were', 'could'], ['would', "i'd", "we'd"]], 8, "If I had an extra day, I would visit the old town.", 'TA', 'If + passado, would + verbo.')
          })
        },
        academic: {
          title: 'Hipóteses de pesquisa',
          context: 'Você discute hipóteses e cenários do estudo com o orientador.',
          scene: scene(
            'A Lívia discute as hipóteses do estudo com a orientadora Dr. Evans.',
            line('Lívia', 'If the hypothesis is correct, scores will rise after the training.', 'Se a hipótese estiver correta, as notas vão subir depois do treinamento.'),
            line('Dr. Evans', 'And if the results are significant?', 'E se os resultados forem significativos?'),
            line('Lívia', 'If the results are significant, we will submit the paper.', 'Se os resultados forem significativos, vamos submeter o artigo.'),
            line('Dr. Evans', 'Be careful. If the sample is small, there will be bias.', 'Cuidado. Se a amostra for pequena, haverá viés.'),
            line('Lívia', 'I know. If we had a larger sample, the results would be stronger.', 'Eu sei. Se tivéssemos uma amostra maior, os resultados seriam mais fortes.'),
            line('Dr. Evans', 'Provided that the data are reliable, we can publish. Otherwise, we wait.', 'Desde que os dados sejam confiáveis, podemos publicar. Caso contrário, esperamos.')
          ),
          chunks: [
            ch('If the hypothesis is correct...', 'Se a hipótese estiver correta...', 'If the hypothesis is correct, scores will rise.', '/ɪf ðə haɪˈpɑθəsɪs ɪz kəˈrɛkt/'),
            ch('If we had a larger sample...', 'Se tivéssemos uma amostra maior...', 'If we had a larger sample, the results would be stronger.', '/ɪf wi hæd ə ˈlɑrdʒər ˈsæmpəl/'),
            ch('Provided that the data are reliable', 'Desde que os dados sejam confiáveis', 'Provided that the data are reliable, we can publish.', '/prəˈvaɪdɪd ðæt ðə ˈdeɪtə ɑr rɪˈlaɪəbəl/'),
            ch('Bias', 'Viés', 'If the sample is small, there will be bias.', '/ˈbaɪəs/'),
            ch('Otherwise', 'Caso contrário', 'Check the data; otherwise, the model fails.', '/ˈʌðərˌwaɪz/')
          ],
          exercises: steps({
            recognize: tr(mcq('Dr. Evans diz: "Otherwise, we wait." "Otherwise" significa:', ['Caso contrário', 'De outra pessoa', 'Além disso'], 0, 'CO', '"Otherwise" = caso contrário.'), 'Caso contrário, esperamos.'),
            build: ord('Monte a fala de Lívia: "Se a hipótese estiver correta, as notas vão subir."', 'If the hypothesis is correct, scores will rise.', 'SO', '1ª condicional: if + presente.'),
            gap: [
              fill('Complete a fala de Lívia com "be": "If we had a larger sample, the results ___ stronger."', 'would be', 'TA', '2ª condicional.', ["'d be"]),
              lis('If the sample is small there will be bias', 'TA', '1ª condicional.')
            ],
            fix: cor('If the results will be significant, we will submit the paper.', 'will be', 'are', 'SO', 'If + presente: If the results are significant.'),
            produce: wr('Desafio final: Dr. Evans pergunta: "What would you change if you had more time for your study or course?" Responda em inglês com a 2ª condicional.', [['if'], ['had', 'were', 'could'], ['would', "i'd", "we'd"]], 8, 'If I had more time, I would interview more people.', 'TA', 'If + passado, would + verbo.')
          })
        },
        pop: {
          title: 'E se...?',
          context: 'Numa conversa descontraída, vocês brincam de "e se" com superpoderes, prêmios e viagens.',
          scene: scene(
            'Num fim de tarde, a Bia e o Max brincam de "e se".',
            line('Max', 'What would you do if you won the lottery?', 'O que você faria se ganhasse na loteria?'),
            line('Bia', 'I guess I would travel the world.', 'Acho que eu viajaria o mundo.'),
            line('Max', 'If I could fly, I would never take a bus again.', 'Se eu pudesse voar, nunca mais pegaria ônibus.'),
            line('Bia', 'No way! I would choose invisibility.', 'De jeito nenhum! Eu escolheria ficar invisível.'),
            line('Max', "Haha. And tomorrow? If it's sunny, let's go to the beach.", 'Haha. E amanhã? Se fizer sol, vamos à praia.'),
            line('Bia', 'Deal! And if you finish early, we will play online.', 'Fechado! E se você terminar cedo, a gente joga online.')
          ),
          chunks: [
            ch('What would you do if...?', 'O que você faria se...?', 'What would you do if you won the lottery?', '/wʌt wʊd ju du ɪf/'),
            ch('If I could..., I would...', 'Se eu pudesse..., eu...', 'If I could fly, I would never take a bus again.', '/ɪf aɪ kʊd aɪ wʊd/'),
            ch("If it's sunny, let's...", 'Se fizer sol, vamos...', "If it's sunny, let's go to the beach.", '/ɪf ɪts ˈsʌni lɛts/'),
            ch('No way!', 'De jeito nenhum! / Não acredito!', 'You met the cast? No way!', '/noʊ weɪ/'),
            ch('I guess I would...', 'Acho que eu...', 'I guess I would travel the world.', '/aɪ ɡɛs aɪ wʊd/')
          ],
          exercises: steps({
            recognize: mcq('Bia diz: "If you finish early, we ___ play online." Qual forma ela usa?', ['would', 'will', 'are'], 1, 'TA', '1ª condicional (real): will.'),
            build: ord('Monte a pergunta de Max: "O que você faria se ganhasse na loteria?"', 'What would you do if you won the lottery?', 'TA', '2ª condicional.'),
            gap: [
              fill('Complete a fala de Max com "can": "If I ___ fly, I would never take a bus again."', 'could', 'TA', '2ª condicional: if + passado (could).'),
              lis('I guess I would travel the world', 'TA', 'I guess = acho que.')
            ],
            fix: cor('If I would win the lottery, I would travel the world.', 'would win', 'won', 'SO', 'Na oração com if: passado simples (won).'),
            produce: wr('Desafio final: Max pergunta: "What would you do if you had a superpower?" Responda em inglês com a 2ª condicional.', [['if'], ['had', 'could', 'were'], ['would', "i'd"]], 8, 'If I could be invisible, I would watch every concert for free.', 'TA', 'If + passado, would + verbo.')
          })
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
        scene: scene(
          'O gerente Mark e a Júlia reorganizam a semana depois de um problema no sistema.',
          line('Mark', 'The server is slow again. Can you look into it?', 'O servidor está lento de novo. Você pode investigar?'),
          line('Júlia', "Sure. I'll look into it and get back to you.", 'Claro. Vou verificar e te dou um retorno.'),
          line('Mark', "Let's put off the client meeting until Monday.", 'Vamos adiar a reunião com o cliente para segunda.'),
          line('Júlia', 'And the team party? Did they call off the event?', 'E a festa do time? Cancelaram o evento?'),
          line('Mark', 'Yes, they called it off. We also need to cut down on costs this month.', 'Sim, cancelaram. Também precisamos reduzir os custos este mês.'),
          line('Júlia', "I can't figure out this error yet, but I'll make up for the delay.", 'Ainda não consigo entender esse erro, mas vou compensar o atraso.'),
          line('Mark', "Thanks. I'll follow up on the client's request.", 'Obrigado. Vou dar seguimento ao pedido do cliente.')
        ),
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
        exercises: steps({
          recognize: [
            mcq('Mark diz: "Let\'s put off the client meeting until Monday." O que ele quer?', ['Adiar a reunião', 'Cancelar a reunião', 'Começar a reunião'], 0, 'CO', 'Put off = adiar. Call off = cancelar.'),
            mcq('Júlia pergunta se "they called off the event". O que aconteceu com o evento?', ['Foi adiado', 'Foi cancelado', 'Foi anunciado'], 1, 'CO', 'Call off = cancelar.')
          ],
          build: ord('Monte a fala de Júlia: "Vou verificar e te dou um retorno."', "I'll look into it and get back to you.", 'CO', 'Look into = verificar; get back to = dar retorno.'),
          gap: [
            fill('Complete a fala de Júlia: "I can\'t ___ out this error yet."', 'figure', 'CO', 'Figure out = descobrir, entender.'),
            lis('I will make up for the delay', 'CO', 'Make up for = compensar.')
          ],
          fix: cor('We also need to cut down in costs this month.', 'cut down in', 'cut down on', 'CO', 'O phrasal é "cut down on".'),
          produce: wr('Desafio final: Mark pede: "Tell me two things you need to do this week." Use pelo menos 2 phrasal verbs (look into, put off, call off, figure out, cut down on, follow up on).', [['look into', 'put off', 'call off', 'figure out', 'cut down on', 'follow up', 'make up for'], ['look into', 'put off', 'call off', 'figure out', 'cut down on', 'follow up', 'make up for', 'get back']], 10, "I need to look into a problem with my bank. I also want to put off the dentist until Friday.", 'CO', 'Phrasal verbs no lugar de investigate/postpone/cancel.')
        })
      },
      practice: {
        tech: {
          title: 'Phrasal verbs no dia a dia de TI',
          context: 'Em uma conversa de time, os devs usam phrasal verbs o tempo todo.',
          scene: scene(
            'Na planning, o Leo e a Priya organizam o lançamento de uma funcionalidade.',
            line('Leo', "We'll roll out the feature to 10% of users on Monday.", 'Vamos lançar a funcionalidade para 10% dos usuários na segunda.'),
            line('Priya', 'Great. Back up the database before the migration.', 'Ótimo. Faça backup do banco antes da migração.'),
            line('Leo', 'Sure. Can you set up the dev environment for the new intern?', 'Claro. Você pode configurar o ambiente de desenvolvimento para o novo estagiário?'),
            line('Priya', 'Yes. And we shut down the old servers last week.', 'Sim. E desligamos os servidores antigos semana passada.'),
            line('Leo', "This story is too big. Let's break down this task.", 'Essa história está grande demais. Vamos dividir essa tarefa.')
          ),
          chunks: [
            ch('Roll out', 'Lançar gradualmente', "We'll roll out the feature to 10% of users.", '/roʊl aʊt/'),
            ch('Back up', 'Fazer backup', 'Back up the database before the migration.', '/bæk ʌp/'),
            ch('Set up', 'Configurar', 'Can you set up the dev environment?', '/sɛt ʌp/'),
            ch('Shut down', 'Desligar', 'We shut down the old servers.', '/ʃʌt daʊn/'),
            ch('Break down', 'Quebrar / dividir em partes', "Let's break down this task.", '/breɪk daʊn/')
          ],
          exercises: steps({
            recognize: mcq('Leo diz: "Let\'s break down this task." O que ele quer?', ['Dividir a tarefa em partes menores', 'Quebrar o sistema', 'Desistir da tarefa'], 0, 'CO', 'Break down = dividir em partes.'),
            build: ord('Monte a pergunta de Leo: "Você pode configurar o ambiente de desenvolvimento?"', 'Can you set up the dev environment?', 'CO', 'Set up = configurar.'),
            gap: [
              fill('Complete a fala de Priya: "___ up the database before the migration."', 'Back', 'CO', 'Back up = fazer backup.'),
              lis('We shut down the old servers last week', 'CO', 'Shut down = desligar.')
            ],
            fix: cor("We'll roll in the feature to 10% of users on Monday.", 'roll in', 'roll out', 'CO', 'Roll out = lançar.'),
            produce: wr('Desafio final: Priya pergunta: "What do we need to do before the release?" Responda em inglês com 2 phrasal verbs (back up, set up, roll out, shut down, break down).', [['back up', 'set up', 'roll out', 'shut down', 'break down'], ['back up', 'set up', 'roll out', 'shut down', 'break down', 'look into', 'figure out']], 10, "We need to back up the database. Then we can roll out the new version.", 'CO', 'Phrasal verbs de TI.')
          })
        },
        business: {
          title: 'Reunião sem "postpone" e "cancel"',
          context: 'Você reorganiza a agenda da semana com a equipe.',
          scene: scene(
            'Na reunião de segunda, a Clara e o Tiago reorganizam a semana.',
            line('Tiago', 'Can we push back the deadline to Friday?', 'Podemos empurrar o prazo para sexta?'),
            line('Clara', "Maybe. But I want to bring up the budget issue first.", 'Talvez. Mas quero levantar a questão do orçamento primeiro.'),
            line('Tiago', 'I need to push back on that idea. We have no time.', 'Preciso questionar essa ideia. Não temos tempo.'),
            line('Clara', "OK. Maria will take over the account while I'm on vacation.", 'Ok. A Maria vai assumir a conta enquanto eu estiver de férias.'),
            line('Tiago', "Good. We'll sort out the invoices today.", 'Bom. Vamos resolver as notas fiscais hoje.'),
            line('Clara', "Great. Let's carry on with the agenda.", 'Ótimo. Vamos continuar com a pauta.')
          ),
          chunks: [
            ch('Push back', 'Adiar / empurrar (prazo)', 'Can we push back the deadline to Friday?', '/pʊʃ bæk/'),
            ch('Bring up', 'Mencionar / levantar (assunto)', 'I want to bring up the budget issue.', '/brɪŋ ʌp/'),
            ch('Take over', 'Assumir', 'Maria will take over the account.', '/teɪk ˈoʊvər/'),
            ch('Carry on', 'Continuar', "Let's carry on with the agenda.", '/ˈkɛri ɑn/'),
            ch('Sort out', 'Resolver / organizar', "We'll sort out the invoices today.", '/sɔrt aʊt/')
          ],
          exercises: steps({
            recognize: mcq('Tiago diz: "I need to push back on that idea." O que ele quer dizer?', ['Preciso puxar essa ideia de volta.', 'Preciso questionar/resistir a essa ideia.', 'Preciso promover essa ideia.'], 1, 'FF', '"Push back on" = questionar, resistir. Push = empurrar, não "puxar".'),
            build: ord('Monte a fala de Clara: "A Maria vai assumir a conta."', 'Maria will take over the account.', 'CO', 'Take over = assumir.'),
            gap: [
              fill('Complete a fala de Tiago: "We\'ll ___ out the invoices today."', 'sort', 'CO', 'Sort out = resolver.'),
              lis('Let us carry on with the agenda', 'CO', 'Carry on = continuar.')
            ],
            fix: cor('But I want to bring on the budget issue first.', 'bring on', 'bring up', 'CO', 'Bring up = mencionar um assunto.'),
            produce: wr('Desafio final: Clara pede: "Plan the week for me." Escreva 2 frases em inglês com phrasal verbs (push back, bring up, take over, sort out, carry on).', [['push back', 'bring up', 'take over', 'sort out', 'carry on'], ['push back', 'bring up', 'take over', 'sort out', 'carry on', 'follow up', 'put off', 'call off']], 10, "Let's push back the report to Thursday. I'll bring up the hiring plan in the meeting.", 'CO', 'Phrasal verbs de reunião.')
          })
        },
        travel: {
          title: 'Phrasal verbs de viagem',
          context: 'Do aeroporto ao hotel, vários phrasal verbs aparecem nas instruções.',
          scene: scene(
            'A Paula combina com o amigo Rui a chegada dela em Lisboa.',
            line('Rui', 'What time does your plane take off?', 'Que horas seu avião decola?'),
            line('Paula', 'The plane takes off at 9 and lands at noon.', 'O avião decola às 9 e pousa ao meio-dia.'),
            line('Rui', "Great. I'll pick you up at the airport.", 'Ótimo. Eu te busco no aeroporto.'),
            line('Paula', 'Thanks! Can you drop me off at the hotel? I check in at 2.', 'Valeu! Você pode me deixar no hotel? Faço check-in às 2.'),
            line('Rui', 'Sure. And on Sunday, take the metro to my place. Get off at the third stop.', 'Claro. E no domingo, pega o metrô até minha casa. Desce na terceira parada.'),
            line('Paula', 'Perfect. We check out at noon on Monday.', 'Perfeito. Fazemos check-out ao meio-dia na segunda.')
          ),
          chunks: [
            ch('Check in / Check out', 'Fazer check-in / check-out', 'We check out at noon.', '/tʃɛk ɪn/ /tʃɛk aʊt/'),
            ch('Take off', 'Decolar', 'The plane takes off at 9.', '/teɪk ɔf/'),
            ch('Pick up', 'Buscar', "I'll pick you up at the airport.", '/pɪk ʌp/'),
            ch('Drop off', 'Deixar (alguém/algo)', 'Can you drop me off at the hotel?', '/drɑp ɔf/'),
            ch('Get on / Get off', 'Embarcar / Descer', 'Get off at the third stop.', '/ɡɛt ɑn/ /ɡɛt ɔf/')
          ],
          exercises: steps({
            recognize: mcq('Paula diz: "The plane takes off at 9." "Take off" aqui significa:', ['Decolar', 'Tirar a roupa', 'Cancelar'], 0, 'CO', 'Take off (avião) = decolar.'),
            build: ord('Monte a pergunta de Paula: "Você pode me deixar no hotel?"', 'Can you drop me off at the hotel?', 'CO', 'Drop someone off = deixar alguém.'),
            gap: [
              fill('Complete a fala de Rui: "Get ___ at the third stop." (descer)', 'off', 'CO', 'Get off = descer do transporte.'),
              lis('I will pick you up at the airport', 'CO', 'Pick someone up = buscar.')
            ],
            fix: cor("Great. I'll pick you in at the airport.", 'pick you in', 'pick you up', 'CO', 'Pick up = buscar alguém.'),
            produce: wr('Desafio final: Rui pergunta: "What is your plan for the day you arrive?" Responda em inglês com 2 phrasal verbs de viagem.', [['take off', 'pick', 'drop', 'check in', 'check out', 'get on', 'get off'], ['take off', 'pick', 'drop', 'check in', 'check out', 'get on', 'get off']], 10, "My plane takes off at 7. Then I'll check in at the hotel.", 'CO', 'Phrasal verbs de viagem.')
          })
        },
        academic: {
          title: 'Phrasal verbs na pesquisa',
          context: 'Em conversa com colegas, você descreve as etapas da pesquisa com phrasal verbs.',
          scene: scene(
            'O Omar conta à Lívia como foi o parecer do artigo.',
            line('Lívia', 'How was the review of your paper?', 'Como foi a avaliação do seu artigo?'),
            line('Omar', 'The reviewer pointed out a flaw in the method.', 'O avaliador apontou uma falha no método.'),
            line('Omar', 'We carried out 30 interviews in three cities, but the sample was small.', 'Realizamos 30 entrevistas em três cidades, mas a amostra era pequena.'),
            line('Lívia', 'Did you change anything?', 'Vocês mudaram alguma coisa?'),
            line('Omar', 'Yes, we came up with a new model. But we cannot rule out other causes.', 'Sim, criamos um novo modelo. Mas não podemos descartar outras causas.'),
            line('Lívia', 'Do the data back up your main claim?', 'Os dados sustentam sua afirmação principal?'),
            line('Omar', 'Yes, the data back up this claim.', 'Sim, os dados sustentam essa afirmação.')
          ),
          chunks: [
            ch('Carry out', 'Realizar / conduzir', 'We carried out 30 interviews.', '/ˈkɛri aʊt/'),
            ch('Point out', 'Apontar / observar', 'The reviewer pointed out a flaw.', '/pɔɪnt aʊt/'),
            ch('Come up with', 'Criar / ter (uma ideia)', 'We came up with a new model.', '/kʌm ʌp wɪð/'),
            ch('Rule out', 'Descartar', 'We cannot rule out other causes.', '/rul aʊt/'),
            ch('Back up (a claim)', 'Sustentar (uma afirmação)', 'The data back up this claim.', '/bæk ʌp ə kleɪm/')
          ],
          exercises: steps({
            recognize: mcq('Omar diz: "we cannot rule out other causes." "Rule out" significa:', ['Descartar', 'Governar', 'Medir'], 0, 'CO', 'Rule out = descartar.'),
            build: ord('Monte a fala de Omar: "Criamos um novo modelo."', 'We came up with a new model.', 'CO', 'Come up with = criar.'),
            gap: [
              fill('Complete a fala de Omar: "We carried ___ 30 interviews in three cities."', 'out', 'CO', 'Carry out = realizar.'),
              lis('The data back up this claim', 'CO', 'Back up a claim = sustentar uma afirmação.')
            ],
            fix: cor('The reviewer pointed up a flaw in the method.', 'pointed up', 'pointed out', 'CO', 'Point out = apontar.'),
            produce: wr('Desafio final: Lívia pergunta: "How did you do your last project or study?" Responda em inglês com 2 phrasal verbs (carry out, come up with, point out, rule out, back up).', [['carry out', 'carried out', 'come up with', 'came up with', 'point out', 'pointed out', 'rule out', 'back up'], ['carry out', 'carried out', 'come up with', 'came up with', 'point out', 'pointed out', 'rule out', 'back up']], 10, "We carried out a survey with 50 students. Then we came up with three recommendations.", 'CO', 'Phrasal verbs acadêmicos.')
          })
        },
        pop: {
          title: 'Phrasal verbs de conversa casual',
          context: 'No dia a dia com amigos, os phrasal verbs são a regra.',
          scene: scene(
            'A Bia e o Max conversam por mensagem no fim do dia.',
            line('Bia', "Let's hang out this weekend!", 'Vamos sair neste fim de semana!'),
            line('Max', "Sure! Let's catch up over coffee.", 'Claro! Vamos colocar o papo em dia tomando um café.'),
            line('Bia', "Did Leo come to the party? He didn't show up at the party.", 'O Leo foi na festa? Ele não apareceu na festa.'),
            line('Max', "No. He's trying to figure out a new game. He can't figure out this puzzle.", 'Não. Ele está tentando entender um jogo novo. Não consegue resolver esse quebra-cabeça.'),
            line('Bia', "Haha. Tell him: don't give up, you're almost there!", 'Haha. Diz pra ele: não desiste, você está quase lá!')
          ),
          chunks: [
            ch('Hang out', 'Sair / passar tempo junto', "Let's hang out this weekend.", '/hæŋ aʊt/'),
            ch('Figure out', 'Entender / descobrir', "I can't figure out this puzzle.", '/ˈfɪɡjər aʊt/'),
            ch('Give up', 'Desistir', "Don't give up, you're almost there!", '/ɡɪv ʌp/'),
            ch('Catch up', 'Colocar o papo em dia / alcançar', "Let's catch up over coffee.", '/kætʃ ʌp/'),
            ch('Show up', 'Aparecer', "He didn't show up at the party.", '/ʃoʊ ʌp/')
          ],
          exercises: steps({
            recognize: mcq('Bia diz: "He didn\'t show up at the party." O que isso significa?', ['Ele não apareceu na festa.', 'Ele não se exibiu na festa.', 'Ele não desistiu da festa.'], 0, 'CO', 'Show up = aparecer. Show off = se exibir.'),
            build: ord('Monte a fala de Max: "Vamos colocar o papo em dia tomando um café."', "Let's catch up over coffee.", 'CO', 'Catch up = colocar o papo em dia.'),
            gap: [
              fill('Complete a fala de Bia: "Don\'t give ___, you\'re almost there!"', 'up', 'CO', 'Give up = desistir.'),
              lis('Let us hang out this weekend', 'CO', "Let's = let us. Hang out = sair junto.")
            ],
            fix: cor("Sure! Let's catch on over coffee.", 'catch on', 'catch up', 'CO', 'Catch up = colocar o papo em dia.'),
            produce: wr('Desafio final: Max pergunta: "What are your plans for the weekend?" Responda em inglês com 2 phrasal verbs (hang out, catch up, show up, give up, figure out).', [['hang out', 'catch up', 'show up', 'give up', 'figure out'], ['hang out', 'catch up', 'show up', 'give up', 'figure out', 'pick up', 'go out']], 10, "I want to hang out with my cousins. We need to catch up after so long.", 'CO', 'Phrasal verbs casuais.')
          })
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
        scene: scene(
          'Depois de um festival ao ar livre, a organizadora Nina faz o balanço com o Caio.',
          line('Nina', 'Despite the heavy rain, the event started on time.', 'Apesar da chuva forte, o evento começou na hora.'),
          line('Caio', 'Although it was expensive, the new stage was worth it.', 'Embora fosse caro, o palco novo valeu a pena.'),
          line('Nina', 'Costs went up; therefore, we raised ticket prices.', 'Os custos subiram; portanto, aumentamos o preço dos ingressos.'),
          line('Caio', 'Ana prefers email, whereas Leo prefers calls. Who should I contact first?', 'A Ana prefere e-mail, enquanto o Leo prefere ligações. Com quem eu falo primeiro?'),
          line('Nina', 'Call Leo. The plan for next year is good. However, it is risky.', 'Liga pro Leo. O plano para o ano que vem é bom. No entanto, é arriscado.'),
          line('Caio', 'Furthermore, the new tool is free. As a result, we can save money.', 'Além disso, a ferramenta nova é gratuita. Como resultado, podemos economizar.'),
          line('Nina', 'Great. Despite the delay, we finished on time.', 'Ótimo. Apesar do atraso, terminamos no prazo.')
        ),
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
        exercises: steps({
          recognize: [
            mcq('Nina diz: "___ the heavy rain, the event started on time." Qual conectivo ela usa?', ['Although', 'Despite', 'Despite of'], 1, 'PT', 'Despite + substantivo. "Despite of" não existe.'),
            mcq('Caio diz: "Ana prefers email, whereas Leo prefers calls." "Whereas" indica:', ['contraste direto', 'consequência', 'adição'], 0, 'CO', 'Whereas = enquanto que (contraste).')
          ],
          build: ord('Monte a fala de Caio: "Embora fosse caro, o palco novo valeu a pena."', 'Although it was expensive, the new stage was worth it.', 'SO', 'Although + oração completa.'),
          gap: [
            fill('Complete a fala de Nina: "Costs went up; ___, we raised ticket prices." (portanto)', 'therefore', 'CO', 'Consequência: therefore.', ['consequently', 'as a result', 'so']),
            lis('Despite the delay we finished on time', 'SO', 'Despite + substantivo.')
          ],
          fix: cor('Despite of the heavy rain, the event started on time.', 'Despite of', 'Despite', 'PT', '"Despite" não leva "of" (ou use "In spite of").', ['In spite of']),
          produce: wr('Desafio final: Nina pergunta: "How was your last big project or event?" Responda em inglês com 1 conectivo de contraste (although, despite, however) e 1 de consequência (therefore, as a result).', [['although', 'despite', 'however', 'even though', 'whereas', 'in spite of'], ['therefore', 'as a result', 'consequently', 'so']], 12, 'Although we had little time, the project was a success. As a result, the client signed a new contract.', 'CO', 'Contraste + consequência.')
        })
      },
      practice: {
        tech: {
          title: 'Escrevendo a documentação técnica',
          context: 'Você escreve a seção de "decisões de arquitetura" do README e precisa conectar argumentos.',
          scene: scene(
            'A Priya revisa com o Ken a seção de decisões de arquitetura do README.',
            line('Ken', 'Why did we add a cache?', 'Por que adicionamos um cache?'),
            line('Priya', 'The service was slow. Therefore, we added a cache.', 'O serviço estava lento. Portanto, adicionamos um cache.'),
            line('Priya', 'As a result, latency dropped by half.', 'Como resultado, a latência caiu pela metade.'),
            line('Ken', 'Although it adds complexity, caching is worth it.', 'Embora acrescente complexidade, o cache vale a pena.'),
            line('Priya', 'And the new API is async, whereas the old API was not.', 'E a API nova é assíncrona, enquanto a antiga não era.'),
            line('Ken', 'Despite being stable, the old library is outdated. The trade-off is speed versus cost.', 'Apesar de estável, a biblioteca antiga está desatualizada. A troca é velocidade versus custo.')
          ),
          chunks: [
            ch('Although it adds complexity...', 'Embora acrescente complexidade...', 'Although it adds complexity, caching is worth it.', '/ɔlˈðoʊ ɪt ædz kəmˈplɛksəti/'),
            ch('As a result, latency dropped.', 'Como resultado, a latência caiu.', 'We added a cache. As a result, latency dropped.', '/æz ə rɪˈzʌlt ˈleɪtənsi drɑpt/'),
            ch('Whereas the old API...', 'Enquanto a API antiga...', 'The new API is async, whereas the old API was not.', '/wɛrˈæz ði oʊld ˌeɪpiˈaɪ/'),
            ch('Despite being stable...', 'Apesar de estável...', 'Despite being stable, the library is outdated.', '/dɪˈspaɪt ˈbiɪŋ ˈsteɪbəl/'),
            ch('Trade-off', 'Compromisso / troca', 'The trade-off is speed versus cost.', '/ˈtreɪdˌɔf/')
          ],
          exercises: steps({
            recognize: mcq('Ken diz: "___ being stable, the old library is outdated." Qual conectivo cabe antes de "being"?', ['Although', 'Despite', 'However'], 1, 'SO', 'Despite + -ing.'),
            build: ord('Monte a fala de Priya: "Como resultado, a latência caiu pela metade."', 'As a result, latency dropped by half.', 'CO', 'Conectivo de consequência.'),
            gap: [
              fill('Complete a fala de Priya: "The service was slow. ___, we added a cache." (portanto)', 'Therefore', 'CO', 'Consequência: Therefore.', ['Consequently', 'As a result', 'So']),
              lis('The trade off is speed versus cost', 'CO', 'Trade-off = troca, compromisso.')
            ],
            fix: cor('Despite it adds complexity, caching is worth it.', 'Despite', 'Although', 'SO', 'Oração completa (it adds complexity): although.', ['Even though']),
            produce: wr('Desafio final: Ken pede: "Write one line for the README explaining a technical choice." Use um conectivo (although, therefore, whereas, as a result).', [['although', 'therefore', 'whereas', 'as a result', 'despite', 'however', 'consequently']], 8, 'We chose PostgreSQL because it is reliable; therefore, migrations are easier.', 'CO', 'Conectivo + argumento.')
          })
        },
        business: {
          title: 'E-mail executivo bem conectado',
          context: 'Você escreve um e-mail para a diretoria justificando um aumento de orçamento.',
          scene: scene(
            'A Clara lê para o Mr. Hayes o e-mail que vai mandar à diretoria.',
            line('Clara', 'In spite of the crisis, we grew 12% this year.', 'Apesar da crise, crescemos 12% este ano.'),
            line('Clara', 'Even though costs rose, our margins held.', 'Mesmo que os custos tenham subido, nossas margens se mantiveram.'),
            line('Mr. Hayes', 'Good start. And the budget?', 'Bom começo. E o orçamento?'),
            line('Clara', 'Consequently, we need more budget for marketing.', 'Consequentemente, precisamos de mais orçamento para marketing.'),
            line('Clara', 'In addition, we will hire two people.', 'Além disso, vamos contratar duas pessoas.'),
            line('Mr. Hayes', "It's a big investment. On the other hand, the risk is low.", 'É um investimento grande. Por outro lado, o risco é baixo.')
          ),
          chunks: [
            ch('In spite of the crisis...', 'Apesar da crise...', 'In spite of the crisis, we grew 12%.', '/ɪn spaɪt əv ðə ˈkraɪsɪs/'),
            ch('Even though costs rose...', 'Mesmo que os custos tenham subido...', 'Even though costs rose, margins held.', '/ˈivən ðoʊ kɔsts roʊz/'),
            ch('Consequently', 'Consequentemente', 'Consequently, we need more budget.', '/ˈkɑnsəkwəntli/'),
            ch('On the other hand', 'Por outro lado', 'On the other hand, the risk is low.', '/ɑn ði ˈʌðər hænd/'),
            ch('In addition', 'Além disso', 'In addition, we will hire two people.', '/ɪn əˈdɪʃən/')
          ],
          exercises: steps({
            recognize: mcq('Clara escreve: "___ costs rose, our margins held." Qual conectivo cabe antes de uma oração completa?', ['Despite', 'Even though', 'In spite of'], 1, 'SO', 'Oração completa: even though.'),
            build: ord('Monte a fala de Clara: "Consequentemente, precisamos de mais orçamento."', 'Consequently, we need more budget.', 'CO', 'Consequência: consequently.'),
            gap: [
              fill('Complete a fala de Clara: "In spite ___ the crisis, we grew 12% this year."', 'of', 'SO', '"In spite of" leva "of".'),
              lis('On the other hand the risk is low', 'CO', 'Contraste: on the other hand.')
            ],
            fix: cor('Although the crisis, we grew 12% this year.', 'Although', 'Despite', 'PT', 'Antes de substantivo (the crisis): despite.', ['In spite of']),
            produce: wr('Desafio final: Mr. Hayes pede: "Write two lines to justify a request to your boss." Use um conectivo de contraste e um de adição ou consequência.', [['although', 'even though', 'despite', 'in spite of', 'however', 'on the other hand'], ['consequently', 'therefore', 'in addition', 'furthermore', 'as a result', 'moreover']], 12, 'Although the course is expensive, it will improve my sales skills. In addition, the company can deduct the cost.', 'CO', 'Contraste + adição/consequência.')
          })
        },
        travel: {
          title: 'Escrevendo uma avaliação do hotel',
          context: 'Você escreve uma avaliação equilibrada de um hotel num site de reservas.',
          scene: scene(
            'A Joana lê para a Paula a avaliação que escreveu sobre o hotel.',
            line('Joana', 'Although the room was small, it was clean.', 'Embora o quarto fosse pequeno, estava limpo.'),
            line('Joana', 'Despite the noise from the street, we slept well.', 'Apesar do barulho da rua, dormimos bem.'),
            line('Paula', "And the breakfast? It wasn't good.", 'E o café da manhã? Não estava bom.'),
            line('Joana', 'The location is great. However, the breakfast was disappointing.', 'A localização é ótima. Porém, o café da manhã foi decepcionante.'),
            line('Paula', "Don't forget: the water was complimentary.", 'Não esquece: a água era cortesia.'),
            line('Joana', 'Good point. Overall, I recommend this hotel.', 'Bem lembrado. De modo geral, recomendo este hotel.')
          ),
          chunks: [
            ch('Although the room was small...', 'Embora o quarto fosse pequeno...', 'Although the room was small, it was clean.', '/ɔlˈðoʊ ðə rum wʌz smɔl/'),
            ch('Despite the noise...', 'Apesar do barulho...', 'Despite the noise, we slept well.', '/dɪˈspaɪt ðə nɔɪz/'),
            ch('However, the breakfast...', 'Porém, o café da manhã...', 'However, the breakfast was disappointing.', '/haʊˈɛvər ðə ˈbrɛkfəst/'),
            ch('Overall', 'De modo geral', 'Overall, I recommend it.', '/ˌoʊvərˈɔl/'),
            ch('Complimentary', 'Cortesia / grátis', 'The water was complimentary.', '/ˌkɑmpləˈmɛntəri/')
          ],
          exercises: steps({
            recognize: tr(mcq('Paula diz: "the water was complimentary." "Complimentary" significa:', ['Cortesia / grátis', 'Complementar', 'Elogiosa'], 0, 'FF', 'Complimentary = cortesia, não "complementar".'), 'A água era cortesia.'),
            build: ord('Monte a fala de Joana: "Embora o quarto fosse pequeno, estava limpo."', 'Although the room was small, it was clean.', 'SO', 'Although + oração.'),
            gap: [
              fill('Complete a fala de Joana: "The location is great. ___, the breakfast was disappointing." (porém)', 'However', 'CO', 'Contraste no início de frase: However,', ['Nevertheless']),
              lis('Overall I recommend this hotel', 'CO', '"Overall" = de modo geral.')
            ],
            fix: cor('Despite the room was small, it was clean.', 'Despite', 'Although', 'SO', 'Oração completa (the room was small): although.', ['Even though']),
            produce: wr('Desafio final: Paula pede: "Write a short review of a place you stayed or visited." Use 1 conectivo de contraste e "overall".', [['although', 'despite', 'however', 'even though', 'but'], ['overall']], 12, 'Although the hostel was far from the center, the staff was very friendly. Overall, it was a good stay.', 'CO', 'Contraste + conclusão.')
          })
        },
        academic: {
          title: 'Coesão no texto acadêmico',
          context: 'Você revisa a discussão do seu artigo para conectar melhor os parágrafos.',
          scene: scene(
            'A Lívia revisa a discussão do artigo com a Dr. Evans.',
            line('Dr. Evans', 'How do your results compare with the literature?', 'Como seus resultados se comparam com a literatura?'),
            line('Lívia', 'Previous studies used surveys, whereas we used interviews.', 'Estudos anteriores usaram questionários, enquanto nós usamos entrevistas.'),
            line('Lívia', 'The sample was small. Nevertheless, the trend is clear.', 'A amostra era pequena. Ainda assim, a tendência é clara.'),
            line('Dr. Evans', 'And the two groups?', 'E os dois grupos?'),
            line('Lívia', 'Group A did not change. In contrast, group B improved.', 'O grupo A não mudou. Em contraste, o grupo B melhorou.'),
            line('Lívia', 'Moreover, the effect lasted a year. Thus, the hypothesis is supported.', 'Além disso, o efeito durou um ano. Assim, a hipótese é sustentada.'),
            line('Dr. Evans', 'Good. Despite these limitations, the results are robust.', 'Bom. Apesar dessas limitações, os resultados são robustos.')
          ),
          chunks: [
            ch('Nevertheless', 'Ainda assim', 'The sample was small. Nevertheless, the trend is clear.', '/ˌnɛvərðəˈlɛs/'),
            ch('Whereas previous studies...', 'Enquanto estudos anteriores...', 'Whereas previous studies used surveys, we used interviews.', '/wɛrˈæz ˈpriviəs ˈstʌdiz/'),
            ch('Thus', 'Assim / portanto', 'Thus, the hypothesis is supported.', '/ðʌs/'),
            ch('In contrast', 'Em contraste', 'In contrast, group B improved.', '/ɪn ˈkɑnˌtræst/'),
            ch('Moreover', 'Além disso', 'Moreover, the effect lasted a year.', '/mɔrˈoʊvər/')
          ],
          exercises: steps({
            recognize: mcq('Lívia diz: "Previous studies used surveys, ___ we used interviews." Qual conectivo ela usa?', ['whereas', 'despite', 'thus'], 0, 'CO', 'Contraste direto: whereas.'),
            build: ord('Monte a fala de Lívia: "Assim, a hipótese é sustentada."', 'Thus, the hypothesis is supported.', 'CO', 'Thus = assim, portanto.'),
            gap: [
              fill('Complete a fala de Lívia: "The sample was small. ___, the trend is clear." (ainda assim)', 'Nevertheless', 'CO', 'Concessão: Nevertheless / However.', ['However', 'Nonetheless', 'Still']),
              lis('In contrast group B improved', 'CO', 'Conectivo de contraste.')
            ],
            fix: cor('Despite of these limitations, the results are robust.', 'Despite of', 'Despite', 'PT', 'Sem "of" depois de despite.', ['In spite of']),
            produce: wr('Desafio final: Dr. Evans pede: "Write two sentences comparing two ideas, methods or groups." Use whereas ou in contrast e um conectivo de adição (moreover, furthermore).', [['whereas', 'in contrast', 'however', 'while'], ['moreover', 'furthermore', 'in addition', 'thus', 'therefore']], 12, 'Online classes are flexible, whereas in-person classes are more social. Moreover, they are cheaper.', 'CO', 'Contraste + adição.')
          })
        },
        pop: {
          title: 'Opinando sobre o filme',
          context: 'Você escreve um comentário sobre um filme que dividiu opiniões.',
          scene: scene(
            'Na saída do cinema, a Bia e o Max comentam o filme.',
            line('Max', 'So, what did you think?', 'E aí, o que achou?'),
            line('Bia', 'Even though it was long, I loved it.', 'Mesmo sendo longo, eu amei.'),
            line('Max', 'Really? Despite the hype, it was just OK for me.', 'Sério? Apesar do hype, pra mim foi só ok.'),
            line('Bia', 'The plot is weak. However, the actors are great. Plus, the soundtrack is amazing.', 'O enredo é fraco. No entanto, os atores são ótimos. Além disso, a trilha sonora é incrível.'),
            line('Max', 'True. The ending was kind of weird.', 'Verdade. O final foi meio estranho.'),
            line('Bia', 'Anyway, you should watch it again!', 'Enfim, você devia assistir de novo!')
          ),
          chunks: [
            ch('Even though it was long...', 'Mesmo sendo longo...', 'Even though it was long, I loved it.', '/ˈivən ðoʊ ɪt wʌz lɔŋ/'),
            ch('Despite the hype...', 'Apesar do hype...', 'Despite the hype, it was just OK.', '/dɪˈspaɪt ðə haɪp/'),
            ch('Plus', 'Além disso (informal)', 'Plus, the soundtrack is amazing.', '/plʌs/'),
            ch('Anyway', 'Enfim / de qualquer forma', 'Anyway, you should watch it.', '/ˈɛniˌweɪ/'),
            ch('Kind of', 'Meio que / tipo', 'The ending was kind of weird.', '/kaɪnd əv/')
          ],
          exercises: steps({
            recognize: mcq('Bia diz: "___ it was long, I loved it." Qual conectivo cabe antes de uma oração completa?', ['Despite', 'Even though', 'In spite'], 1, 'SO', 'Oração completa: even though.'),
            build: ord('Monte a fala de Max: "O final foi meio estranho."', 'The ending was kind of weird.', 'CO', 'Kind of = meio que.'),
            gap: [
              fill('Complete a fala de Bia: "The plot is weak. ___, the actors are great." (no entanto)', 'However', 'CO', 'Contraste: However.', ['But', 'Still']),
              lis('Despite the hype it was just OK for me', 'SO', 'Despite + substantivo.')
            ],
            fix: cor('Really? Despite of the hype, it was just OK for me.', 'Despite of', 'Despite', 'PT', 'Sem "of".', ['In spite of']),
            produce: wr('Desafio final: Max pergunta: "What did you think of the last movie or series you watched?" Responda em inglês com 1 conectivo de contraste.', [['although', 'even though', 'despite', 'however', 'but', 'whereas']], 10, 'Even though the first episode was slow, the series was great. However, the ending was kind of sad.', 'CO', 'Contraste: although / even though / despite / however.')
          })
        }
      }
    }
  ],
  exam: {
    passScore: 75,
    questions: [
      tr(mcq('Escolha: "She ___ to Europe, but she visited Canada in 2024."', ['has never been', 'never was', 'has never gone'], 0, 'TA', 'Experiência de vida: has never been (to).'), 'Ela nunca foi à Europa, mas visitou o Canadá em 2024.'),
      tr(fill('Complete com "hire": "If we had a bigger budget, we ___ two more engineers."', 'would hire', 'TA', '2ª condicional: would + verbo.', ["'d hire"]), 'Se tivéssemos um orçamento maior, contrataríamos mais dois engenheiros.'),
      tr(mcq('Escolha: "___ the heavy rain, the event started on time."', ['Although', 'Despite', 'Despite of'], 1, 'PT', 'Despite + substantivo; "despite of" não existe.'), 'Apesar da chuva forte, o evento começou na hora.'),
      tr(fill('Substitua por phrasal verb: "They decided to ___ the meeting." (cancelar)', 'call off', 'CO', 'Cancelar = call off.'), 'Eles decidiram cancelar a reunião.'),
      tr(fill('Complete com "drive": "I ___ home when you called me."', 'was driving', 'TA', 'Ação de fundo interrompida: Past Continuous.'), 'Eu estava dirigindo para casa quando você me ligou.'),
      tr(cor('If I will see him tomorrow, I will tell him.', 'will see', 'see', 'SO', 'Nunca "will" depois de "if".'), 'Se eu o vir amanhã, vou contar a ele.'),
      tr(mcq('"I\'ve worked here for five years" vs. "I worked here for five years":', ['As duas dizem que ainda trabalho aqui.', 'A primeira: ainda trabalho aqui. A segunda: não trabalho mais.', 'A primeira: não trabalho mais. A segunda: ainda trabalho.'], 1, 'TA', 'Present Perfect liga ao presente; Simple Past fecha o período.'), 'Trabalho aqui há cinco anos / Trabalhei aqui por cinco anos.'),
      mcq('O que significa "I need to push back on that idea"?', ['Puxar essa ideia de volta', 'Questionar/resistir a essa ideia', 'Apoiar essa ideia'], 1, 'FF', '"Push back on" = questionar ou resistir.'),
      tr(fill('Complete: "We won\'t launch the product ___ all tests pass."', 'unless', 'SO', '"Unless" = a menos que.'), 'Não vamos lançar o produto a menos que todos os testes passem.'),
      wr('Escreva um parágrafo (4 linhas) sobre um desafio que você já enfrentou e como resolveu. Use Present Perfect, Simple Past e um conectivo de contraste.', [['have', "i've", "we've", 'has'], ['although', 'however', 'despite', 'even though', 'but', 'whereas', 'in spite of']], 35, "I have faced many challenges at work, but one was really hard. Last year our main client cancelled a big project. Although we were worried, we contacted other companies and signed two new contracts. Since then, I have learned to plan for risks.", 'TA', 'Precisa de: Present Perfect (have/has + particípio), um conectivo de contraste e pelo menos 35 palavras.')
    ]
  }
};
