// C1: "Leitura & Conversa" (one per module, shared by all areas).
// Formato v2: o texto vira o Contexto Real (com tradução) e todos os
// exercícios saem dele.
import { mcq, fill, ord, cor, lis, wr, ch, line, scene, steps, tr } from '../lib.mjs';

export default [
  {
    title: 'Reading: the comeback nobody predicted',
    context: '<strong>Read the column:</strong> a small football club that almost closed.',
    scene: scene(
      'Read the sports column about a small club from Pará that almost closed.',
      line('Text', 'Rarely has a small club achieved so much in so little time.', 'Raramente um clube pequeno conseguiu tanto em tão pouco tempo.'),
      line('Text', 'Three years ago, the team was about to close. Not only did it survive, but it also won the regional cup last Sunday.', 'Há três anos, o time estava prestes a fechar. Não só sobreviveu, como também ganhou a copa regional no domingo passado.'),
      line('Text', 'What changed everything was a decision to invest in local kids instead of expensive signings.', 'O que mudou tudo foi a decisão de investir em garotos da região em vez de contratações caras.'),
      line('Text', 'It was the coach, a former PE teacher from Belém, who insisted on the idea.', 'Foi o técnico, um ex-professor de educação física de Belém, quem insistiu na ideia.'),
      line('Text', 'Never before had the stadium been so full.', 'Nunca antes o estádio tinha ficado tão cheio.')
    ),
    contrast: '<strong>Cultural note:</strong> sports writing in English loves <strong>inversion</strong> (<em>Rarely has..., Not only did..., Never before had...</em>) and <strong>cleft sentences</strong> (<em>What changed everything was..., It was the coach who...</em>) to build drama. In Portuguese we rely on intonation; in English, structure does the work.',
    chunks: [
      ch('Rarely has... achieved...', 'Raramente... conseguiu...', 'Rarely has a club achieved so much.', '/ˈrɛrli hæz ... əˈtʃivd/'),
      ch('Not only did it..., but it also...', 'Não só..., como também...', 'Not only did it survive, but it also won.', '/nɑt ˈoʊnli dɪd ɪt ... bʌt ɪt ˈɔlsoʊ/'),
      ch('What changed everything was...', 'O que mudou tudo foi...', 'What changed everything was the coach.', '/wʌt tʃeɪndʒd ˈɛvriˌθɪŋ wəz/'),
      ch('It was... who insisted on...', 'Foi... quem insistiu em...', 'It was the coach who insisted on the idea.', '/ɪt wʌz ... hu ɪnˈsɪstɪd ɑn/')
    ],
    exercises: steps({
      recognize: [
        tr(mcq('What made the difference for the club?', ['Expensive signings', 'Investing in local kids', 'A new stadium', 'A rich owner'], 1, 'SO', '"What changed everything was a decision to invest in local kids."'), 'O que fez a diferença para o clube?'),
        tr(mcq('Which sentence from the text is correct?', ['Not only it survived, but it also won.', 'Not only did it survive, but it also won.', 'Not only survived it, but also won.', 'Not only it did survive, but won.'], 1, 'SO', 'After a negative adverbial in front: auxiliary + subject (did it survive).'), 'Qual frase do texto está correta?')
      ],
      build: ord('Build the sentence from the text: "Foi o técnico quem insistiu na ideia."', 'It was the coach who insisted on the idea.', 'SO', 'It-cleft: focus on "the coach".'),
      gap: [
        fill('Complete the text: "Never before ___ the stadium been so full."', 'had', 'SO', 'Inversion with past perfect: had + subject + been.'),
        lis('Rarely has a small club achieved so much in so little time', 'SO', 'Inversion after "Rarely".')
      ],
      fix: cor('Not only it survived, but it also won the regional cup.', 'it survived', 'did it survive', 'SO', 'Not only + auxiliary + subject: did it survive.'),
      produce: wr('Discussion: describe a turnaround (team, company or person) in 2 sentences, using one inversion or cleft.', [['rarely', 'never', 'not only', 'what', 'it was', 'seldom', 'only then', 'little']], 18, 'Not only did our startup survive the crisis, but it also doubled its revenue. What made the difference was listening to our customers.', 'SO', 'Use inversion or a cleft for emphasis.')
    })
  },
  {
    title: 'Reading: if I had stayed in my hometown',
    context: '<strong>Read the interview:</strong> Fernanda left a small town in Goiás at 18.',
    scene: scene(
      'Read the interview with Fernanda, who left a small town in Goiás at 18.',
      line('Interviewer', 'You left a small town in Goiás at 18. Do you ever wonder about the other path?', 'Você saiu de uma cidade pequena de Goiás aos 18. Você pensa às vezes no outro caminho?'),
      line('Fernanda', "All the time. If I had stayed, I would probably be running my father's pharmacy now.", 'O tempo todo. Se eu tivesse ficado, provavelmente estaria cuidando da farmácia do meu pai agora.'),
      line('Fernanda', "And if I weren't so stubborn, I wouldn't have taken that scholarship in Canada.", 'E se eu não fosse tão teimosa, não teria aceitado aquela bolsa no Canadá.'),
      line('Fernanda', "I don't regret it, but if I had known how hard the first winter would be, I would have packed better boots!", 'Não me arrependo, mas se eu soubesse como o primeiro inverno seria difícil, teria levado botas melhores!')
    ),
    contrast: '<strong>Cultural note:</strong> <strong>mixed conditionals</strong> connect a past choice to a present result (<em>If I had stayed, I would be...</em>) or a present trait to a past result (<em>If I weren\'t so stubborn, I wouldn\'t have taken...</em>). They are typical of interviews and life stories. Keep the "if" clause free of <em>would</em>.',
    chunks: [
      ch('If I had stayed, I would be...', 'Se eu tivesse ficado, eu estaria...', 'If I had stayed, I would be running a pharmacy.', '/ɪf aɪ hæd steɪd aɪ wʊd bi/'),
      ch("If I weren't so..., I wouldn't have...", 'Se eu não fosse tão..., eu não teria...', "If I weren't so stubborn, I wouldn't have left.", '/ɪf aɪ wɜrnt soʊ ... aɪ ˈwʊdənt hæv/'),
      ch('wonder about the other path', 'pensar no outro caminho', 'Do you ever wonder about the other path?', '/ˈwʌndər əˈbaʊt ði ˈʌðər pæθ/'),
      ch("I don't regret it.", 'Não me arrependo.', "It was hard, but I don't regret it.", '/aɪ doʊnt rɪˈɡrɛt ɪt/')
    ],
    exercises: steps({
      recognize: [
        tr(mcq('What would Fernanda probably be doing if she had stayed?', ['Studying in Canada', "Running her father's pharmacy", 'Selling boots', 'Working as a journalist'], 1, 'TA', 'Past condition, present result: "I would probably be running my father\'s pharmacy now."'), 'O que a Fernanda provavelmente estaria fazendo se tivesse ficado?'),
        tr(mcq('"If I weren\'t so stubborn, I wouldn\'t have taken that scholarship" links:', ['a past action to a present result', 'a present trait to a past result', 'two future events', 'two past habits'], 1, 'TA', "Present (weren't) + past result (wouldn't have taken)."), 'A frase "Se eu não fosse tão teimosa, não teria aceitado aquela bolsa" liga:')
      ],
      build: ord('Build Fernanda\'s sentence: "Se eu tivesse ficado, provavelmente estaria cuidando da farmácia do meu pai agora."', "If I had stayed, I would probably be running my father's pharmacy now.", 'TA', 'Mixed: if + past perfect, would + base verb (now).'),
      gap: [
        fill('Complete Fernanda\'s line: "If I had known how hard the first winter would be, I would have ___ better boots." (verb pack)', 'packed', 'TA', 'Would have + past participle.'),
        lis('Do you ever wonder about the other path', 'TA', 'Wonder about = pensar em, imaginar.')
      ],
      fix: cor("If I would have stayed, I would probably be running my father's pharmacy now.", 'would have stayed', 'had stayed', 'TA', 'No "would" in the if-clause: if I had stayed.'),
      produce: wr('Discussion: think of one decision from your past. How would your life be different now? (2 sentences, mixed conditional)', [['if'], ['had', "hadn't", "weren't", "wasn't"], ['would', "wouldn't", "'d"]], 18, "If I hadn't studied engineering, I would be a musician now. If I weren't so curious, I wouldn't have moved abroad.", 'TA', 'If + past perfect, would + base verb.')
    })
  },
  {
    title: 'Reading: how to say no to your manager',
    context: '<strong>Read the advice column:</strong> how to refuse extra work without damaging the relationship.',
    scene: scene(
      'Read the advice column: a reader, "Overloaded", writes to Rafa.',
      line('Overloaded', 'Dear Rafa, my manager keeps adding projects to my list. How do I say no?', 'Querido Rafa, meu gestor não para de adicionar projetos à minha lista. Como digo não?'),
      line('Rafa', 'Dear Overloaded, rather than saying "no", try framing it as a question of priorities.', 'Querido Sobrecarregado, em vez de dizer "não", tente apresentar a questão como uma questão de prioridades.'),
      line('Rafa', '"I\'d be happy to help, but I\'m afraid that might affect the deadline for Project A. Would it be possible to move one of them?"', '"Eu ficaria feliz em ajudar, mas receio que isso possa afetar o prazo do Projeto A. Seria possível adiar um deles?"'),
      line('Rafa', 'You might also suggest an alternative: "Perhaps someone from the other team could take the first part?"', 'Você também pode sugerir uma alternativa: "Talvez alguém da outra equipe pudesse assumir a primeira parte?"'),
      line('Rafa', 'It tends to work better than a flat refusal.', 'Costuma funcionar melhor do que uma recusa seca.')
    ),
    contrast: '<strong>Cultural note:</strong> in British and American workplaces, a direct "no" can sound aggressive. <strong>Hedging</strong> (<em>I\'m afraid, might, perhaps, would it be possible, it tends to</em>) lets you refuse while protecting the relationship. Brazilians are often warm in person but too literal in English emails: hedging is the bridge.',
    chunks: [
      ch("I'm afraid that might...", 'Receio que isso possa...', "I'm afraid that might affect the deadline.", '/aɪm əˈfreɪd ðæt maɪt/'),
      ch('Would it be possible to...?', 'Seria possível...?', 'Would it be possible to move the meeting?', '/wʊd ɪt bi ˈpɑsəbəl tu/'),
      ch("I'd be happy to..., but...", 'Eu ficaria feliz em..., mas...', "I'd be happy to help, but I'm fully booked.", '/aɪd bi ˈhæpi tu ... bʌt/'),
      ch('It tends to...', 'Costuma...', 'It tends to work better.', '/ɪt tɛndz tu/')
    ],
    exercises: steps({
      recognize: [
        tr(mcq('What does Rafa recommend instead of saying "no"?', ['Ignoring the manager', 'Framing it as a question of priorities', 'Complaining to HR', 'Accepting everything'], 1, 'CO', '"Try framing it as a question of priorities."'), 'O que o Rafa recomenda em vez de dizer "não"?'),
        tr(mcq('Which sentence from the column is the most diplomatic?', ["I can't do this.", 'This is impossible.', "I'm afraid that might affect the deadline.", 'You are giving me too much work.'], 2, 'PT', "Hedging: I'm afraid + might."), 'Qual frase da coluna é a mais diplomática?')
      ],
      build: ord('Build Rafa\'s sentence: "Costuma funcionar melhor do que uma recusa seca."', 'It tends to work better than a flat refusal.', 'CO', 'It tends to = costuma.'),
      gap: [
        fill('Complete Rafa\'s line: "___ it be possible to move one of them?"', 'Would', 'CO', 'Polite request: Would it be possible to...?'),
        lis('Perhaps someone from the other team could take the first part', 'CO', 'Perhaps + could = soft suggestion.')
      ],
      fix: cor("I'd be happy to help, but that will destroy the deadline for Project A.", 'will destroy', 'might affect', 'CO', "Hedge: I'm afraid that might affect...", ['may affect', 'could affect']),
      produce: wr('Discussion: politely refuse an extra task and suggest an alternative (2 sentences).', [['afraid', 'perhaps', 'might', 'would it be possible', 'could', "i'd be happy", 'unfortunately']], 18, "I'd be happy to help, but I'm afraid I won't have time this week. Perhaps we could move it to Monday?", 'CO', 'Hedge the refusal and offer an option.')
    })
  },
  {
    title: 'Reading: the summary that saved the project',
    context: '<strong>Read the two versions</strong> of the same test report.',
    scene: scene(
      'Read two versions of the same test report. The director had five minutes.',
      line('Version 1', 'We tested the app and we found that it was slow because the images were too big, so we decided that we should compress them, and after that it got faster.', 'Testamos o app e descobrimos que ele estava lento porque as imagens eram grandes demais, então decidimos comprimi-las, e depois disso ficou mais rápido.'),
      line('Version 2', 'Testing revealed slow performance caused by oversized images.', 'Os testes revelaram baixo desempenho causado por imagens grandes demais.'),
      line('Version 2', 'Following compression, load time improved by 40%.', 'Após a compressão, o tempo de carregamento melhorou 40%.'),
      line('Text', 'The director read only Version 2, and approved the budget in five minutes.', 'A diretora leu só a Versão 2 e aprovou o orçamento em cinco minutos.')
    ),
    contrast: '<strong>Cultural note:</strong> executive and academic English values <strong>nominalization</strong>: turning verbs into nouns (<em>test → testing, compress → compression, improve → improvement</em>). It makes texts shorter and more objective. Brazilians tend to write long chains of "and... so... then"; one nominalized sentence often replaces three.',
    chunks: [
      ch('Testing revealed...', 'Os testes revelaram...', 'Testing revealed slow performance.', '/ˈtɛstɪŋ rɪˈvild/'),
      ch('caused by', 'causado por', 'Delays caused by bad weather.', '/kɔzd baɪ/'),
      ch('Following...', 'Após...', 'Following compression, load time improved.', '/ˈfɑloʊɪŋ/'),
      ch('improved by 40%', 'melhorou 40%', 'Sales improved by 40%.', '/ɪmˈpruvd baɪ ˈfɔrti pərˈsɛnt/')
    ],
    exercises: steps({
      recognize: [
        tr(mcq('Why was Version 2 more effective?', ['It was longer.', 'It was concise and objective.', 'It used more verbs.', 'It had more emotion.'], 1, 'CO', 'Nominalization made it short and clear.'), 'Por que a Versão 2 foi mais eficaz?'),
        tr(mcq('Version 1 says "we decided". Which noun corresponds to "decide"?', ['decisive', 'decision', 'decided', 'deciding'], 1, 'CO', 'Decide → decision.'), 'A Versão 1 diz "decidimos". Qual substantivo corresponde a "decide"?')
      ],
      build: ord('Build the sentence from Version 2: "Os testes revelaram baixo desempenho."', 'Testing revealed slow performance.', 'SO', 'Nominalized subject + verb + object.'),
      gap: [
        fill('Complete Version 2: "Following ___, load time improved by 40%." (verb compress)', 'compression', 'CO', 'Compress → compression.'),
        lis('The director read only Version 2 and approved the budget in five minutes', 'CO', 'Concise writing gets results.')
      ],
      fix: cor('Testing revealed slow performance caused from oversized images.', 'caused from', 'caused by', 'CO', 'Caused by = causado por.'),
      produce: wr('Discussion: rewrite in one concise sentence: "We changed the process and because of that we spent less money." Use a noun such as change, reduction or improvement.', [['change', 'reduction', 'improvement', 'savings', 'redesign'], ['led to', 'resulted in', 'reduced', 'cut', 'following', 'after']], 8, 'The process change led to a significant reduction in costs.', 'CO', 'Turn the verbs into nouns.')
    })
  },
  {
    title: 'Reading: when a Brazilian meets British idioms',
    context: '<strong>Read the story:</strong> Thiago\'s first week in Manchester.',
    scene: scene(
      'Read the story of Thiago\'s first week at work in Manchester.',
      line('Text', 'On his first week in Manchester, Thiago heard his boss say the new project was "a piece of cake". He looked around for cake.', 'Na primeira semana em Manchester, Thiago ouviu o chefe dizer que o novo projeto era "a piece of cake". Ele procurou um bolo pela sala.'),
      line('Text', 'Later, a colleague said the client would "pull the plug" if they missed the deadline, and another told him to "keep it under his hat".', 'Mais tarde, um colega disse que o cliente "pull the plug" (cancelaria tudo) se perdessem o prazo, e outro lhe disse para "keep it under his hat" (guardar segredo).'),
      line('Text', 'By Friday, Thiago had learned to break the ice with his own idiom.', 'Na sexta, Thiago já tinha aprendido a quebrar o gelo com uma expressão sua.'),
      line('Thiago', '"In Brazil we say \'to push with your belly\' when someone delays things. What\'s yours?"', '"No Brasil dizemos \'empurrar com a barriga\' quando alguém adia as coisas. Qual é a de vocês?"'),
      line('Text', 'Everybody laughed. The answer was "to drag your feet".', 'Todo mundo riu. A resposta foi "to drag your feet".')
    ),
    contrast: '<strong>Cultural note:</strong> idioms are cultural shortcuts. Translating Brazilian idioms literally (<em>"push with the belly"</em>) can be a great icebreaker, but at work, learn the English equivalents: <em>drag your feet</em> (empurrar com a barriga), <em>a piece of cake</em> (moleza), <em>pull the plug</em> (cancelar), <em>keep it under your hat</em> (guardar segredo).',
    chunks: [
      ch('a piece of cake', 'moleza, muito fácil', 'The exam was a piece of cake.', '/ə pis əv keɪk/'),
      ch('pull the plug', 'cancelar, cortar', 'The client may pull the plug on the project.', '/pʊl ðə plʌɡ/'),
      ch('break the ice', 'quebrar o gelo', 'A joke can break the ice in a meeting.', '/breɪk ði aɪs/'),
      ch('drag your feet', 'enrolar, empurrar com a barriga', 'Stop dragging your feet and send it.', '/dræɡ jʊr fit/')
    ],
    exercises: steps({
      recognize: [
        tr(mcq('What does "pull the plug" mean in the story?', ['Turn off the computer', 'Cancel the project', 'Leave early', 'Fix a problem'], 1, 'FF', 'Pull the plug = cancel / stop funding.'), 'O que "pull the plug" significa na história?'),
        tr(mcq('In the story, the English equivalent of "empurrar com a barriga" is:', ['push the envelope', 'drag your feet', 'cut corners', 'break the ice'], 1, 'FF', 'Drag your feet = delay on purpose.'), 'Na história, o equivalente em inglês de "empurrar com a barriga" é:')
      ],
      build: ord('Build the sentence from the story: "Todo mundo riu."', 'Everybody laughed.', 'FF', 'Short narrative sentence.'),
      gap: [
        fill('Complete the story: "By Friday, Thiago had learned to ___ the ice with his own idiom."', 'break', 'CO', 'Break the ice.'),
        lis('His boss said the new project was a piece of cake', 'FF', 'A piece of cake = very easy.')
      ],
      fix: cor('The answer was "to drag your legs".', 'legs', 'feet', 'FF', 'Fixed idiom: drag your feet.'),
      produce: wr('Discussion: explain one Brazilian idiom to a foreign colleague and give its English equivalent (2 sentences).', [['in brazil', 'we say', 'brazilian'], ['means', 'equivalent', 'in english', 'like']], 18, 'In Brazil we say "chutar o balde" when someone gives up completely. In English, it is similar to "throw in the towel".', 'FF', 'Explain the meaning, then give the English idiom.')
    })
  }
];
