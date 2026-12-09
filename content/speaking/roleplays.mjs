/**
 * Falar > Simulador de conversa (roleplay por cenário).
 * Cada turno: fala do interlocutor, 3 respostas sugeridas (simples, natural,
 * idiomática) e grupos de palavras-chave para avaliar a resposta livre
 * (a resposta precisa ter pelo menos uma palavra de `need` grupos).
 * Conteúdo original.
 */

/** Turno: t([inglês, tradução], [simples], [natural], [idiomática], grupos de palavras-chave, need?) */
const t = (partner, simple, natural, idiomatic, keywords, need = 1) => ({
  partner: { en: partner[0], pt: partner[1] },
  replies: [
    { kind: 'simple', en: simple[0], pt: simple[1] },
    { kind: 'natural', en: natural[0], pt: natural[1] },
    { kind: 'idiomatic', en: idiomatic[0], pt: idiomatic[1] }
  ],
  keywords,
  need
});

export default [
  // ---------- tech ----------
  {
    id: 'tech-standup', area: 'tech', band: 'basic', title: 'Daily com a equipe', partner: 'Team lead',
    setting: 'Reunião rápida de manhã. O líder pergunta sobre o seu trabalho.',
    turns: [
      t(['Good morning! What are you working on today?', 'Bom dia! No que você vai trabalhar hoje?'],
        ['I am working on the login page.', 'Estou trabalhando na página de login.'],
        ["Today I'm finishing the login page.", 'Hoje vou terminar a página de login.'],
        ["I'm wrapping up the login page today.", 'Estou fechando a página de login hoje.'],
        [['working', 'work', 'finishing', 'finish', 'wrapping', 'fixing', 'testing', 'writing', 'building', 'today']]),
      t(['Do you have any blockers?', 'Você tem algum impedimento?'],
        ['No, I am OK.', 'Não, estou bem.'],
        ["Not right now, but I need access to the server.", 'Agora não, mas preciso de acesso ao servidor.'],
        ["Nothing major. I just need someone to grant me server access.", 'Nada grave. Só preciso que alguém me libere o acesso ao servidor.'],
        [['no', 'not', 'nothing', 'need', 'blocker', 'blocked', 'access', 'waiting', 'yes']]),
      t(['Great. When do you think it will be ready?', 'Ótimo. Quando você acha que vai ficar pronto?'],
        ['Tomorrow.', 'Amanhã.'],
        ['It should be ready by tomorrow afternoon.', 'Deve ficar pronto até amanhã à tarde.'],
        ["If all goes well, I'll have it done by end of day tomorrow.", 'Se tudo der certo, termino até o fim do dia amanhã.'],
        [['tomorrow', 'today', 'friday', 'monday', 'week', 'ready', 'done', 'hours', 'days', 'afternoon', 'morning']])
    ]
  },
  {
    id: 'tech-review', area: 'tech', band: 'mid', title: 'Revisão de código', partner: 'Senior dev',
    setting: 'Uma colega revisou seu pull request e quer conversar sobre as mudanças.',
    turns: [
      t(['I left some comments on your PR. Did you see them?', 'Deixei alguns comentários no seu PR. Você viu?'],
        ['Yes, I saw them.', 'Sim, eu vi.'],
        ["Yes, thanks! I've already fixed most of them.", 'Sim, obrigado! Já corrigi a maioria.'],
        ['Yep, thanks for the thorough review. I addressed most of them already.', 'Sim, obrigado pela revisão detalhada. Já resolvi a maioria.'],
        [['yes', 'yeah', 'yep', 'saw', 'seen', 'fixed', 'read', 'thanks', 'addressed', 'not']]),
      t(['Why did you add a new library for dates?', 'Por que você adicionou uma biblioteca nova para datas?'],
        ['Because it is easier.', 'Porque é mais fácil.'],
        ['Because the time zones were causing bugs, and this library handles them well.', 'Porque os fusos horários estavam causando bugs, e essa biblioteca lida bem com eles.'],
        ['Time zones kept tripping us up, and this library takes care of the edge cases.', 'Os fusos horários viviam nos pegando, e essa biblioteca cuida dos casos difíceis.'],
        [['because', 'since', 'time', 'zone', 'zones', 'bugs', 'bug', 'easier', 'handles', 'dates']]),
      t(["OK. Could you add a test for that part?", 'Certo. Você pode adicionar um teste para essa parte?'],
        ['Yes, no problem.', 'Sim, sem problema.'],
        ["Sure, I'll add one before I merge.", 'Claro, vou adicionar um antes do merge.'],
        ["Good call. I'll cover it with a test before merging.", 'Boa ideia. Vou cobrir isso com um teste antes do merge.'],
        [['yes', 'sure', 'ok', 'okay', 'test', 'add', 'will', 'problem', 'course']])
    ]
  },
  {
    id: 'tech-incident', area: 'tech', band: 'adv', title: 'Incidente em produção', partner: 'CTO',
    setting: 'O site caiu e a diretora técnica pede um resumo para você.',
    turns: [
      t(['What happened with the checkout this morning?', 'O que aconteceu com o checkout hoje de manhã?'],
        ['The checkout was down.', 'O checkout ficou fora do ar.'],
        ['A bad deploy broke the payment flow for about forty minutes.', 'Um deploy com problema quebrou o fluxo de pagamento por uns quarenta minutos.'],
        ['A faulty deploy took down the payment flow for roughly forty minutes.', 'Um deploy defeituoso derrubou o fluxo de pagamento por cerca de quarenta minutos.'],
        [['deploy', 'down', 'broke', 'broken', 'payment', 'error', 'bug', 'minutes', 'outage', 'failed']]),
      t(['How many customers were affected?', 'Quantos clientes foram afetados?'],
        ['Many customers.', 'Muitos clientes.'],
        ['We estimate around two thousand customers could not pay.', 'Estimamos que cerca de dois mil clientes não conseguiram pagar.'],
        ['Our best estimate is about two thousand failed checkouts.', 'Nossa melhor estimativa é de uns dois mil checkouts com falha.'],
        [['customers', 'users', 'people', 'about', 'around', 'thousand', 'hundred', 'estimate', 'many', 'few']]),
      t(['How do we make sure this does not happen again?', 'Como garantimos que isso não aconteça de novo?'],
        ['We will test more.', 'Vamos testar mais.'],
        ["We'll add an automated test for payments and roll out changes gradually.", 'Vamos adicionar um teste automático de pagamentos e liberar as mudanças aos poucos.'],
        ["We'll gate payments behind automated checks and move to canary releases.", 'Vamos condicionar os pagamentos a verificações automáticas e passar a usar releases canário.'],
        [['test', 'tests', 'testing', 'monitor', 'monitoring', 'gradually', 'canary', 'review', 'alert', 'alerts', 'rollback', 'checks']])
    ]
  },
  // ---------- business ----------
  {
    id: 'biz-intro', area: 'business', band: 'basic', title: 'Conhecendo um cliente', partner: 'Client',
    setting: 'Você conhece um cliente novo no início de uma reunião.',
    turns: [
      t(['Hi, I am Laura from Green Foods. Nice to meet you.', 'Oi, sou a Laura da Green Foods. Prazer.'],
        ['Nice to meet you too.', 'Prazer também.'],
        ["Nice to meet you, Laura. I'm Carlos, from the sales team.", 'Prazer, Laura. Sou o Carlos, da equipe de vendas.'],
        ["Great to finally meet you in person, Laura. I'm Carlos, I head up sales.", 'Que bom finalmente te conhecer pessoalmente, Laura. Sou o Carlos, lidero vendas.'],
        [['nice', 'meet', 'pleasure', 'hello', 'hi', 'great', 'name', 'i\'m']]),
      t(['How was your trip here?', 'Como foi sua viagem até aqui?'],
        ['It was good, thank you.', 'Foi boa, obrigado.'],
        ['It was fine, just a bit of traffic. Thanks for asking.', 'Foi tranquila, só um pouco de trânsito. Obrigado por perguntar.'],
        ['Pretty smooth, apart from the usual traffic. Thanks for asking!', 'Bem tranquila, tirando o trânsito de sempre. Obrigado por perguntar!'],
        [['good', 'fine', 'great', 'traffic', 'long', 'smooth', 'easy', 'thanks', 'thank', 'okay', 'ok']]),
      t(['Shall we get started?', 'Vamos começar?'],
        ['Yes, let\'s start.', 'Sim, vamos começar.'],
        ["Sure, let's get started. I'll share the agenda.", 'Claro, vamos começar. Vou compartilhar a pauta.'],
        ["Absolutely, let's dive in. I'll walk you through the agenda first.", 'Com certeza, vamos lá. Primeiro vou te apresentar a pauta.'],
        [['yes', 'sure', 'start', 'started', 'let', 'let\'s', 'absolutely', 'agenda', 'ready']])
    ]
  },
  {
    id: 'biz-deadline', area: 'business', band: 'mid', title: 'Negociando um prazo', partner: 'Manager',
    setting: 'Sua gerente pede um relatório para amanhã, mas você precisa de mais tempo.',
    turns: [
      t(['I need the sales report by tomorrow morning.', 'Preciso do relatório de vendas até amanhã de manhã.'],
        ['Tomorrow is difficult for me.', 'Amanhã é difícil para mim.'],
        ["Tomorrow morning is a bit tight. I'm still waiting for the final numbers.", 'Amanhã de manhã está um pouco apertado. Ainda estou esperando os números finais.'],
        ["That's cutting it close. I'm still waiting on the final figures from finance.", 'Está em cima da hora. Ainda estou esperando os números finais do financeiro.'],
        [['tomorrow', 'tight', 'difficult', 'hard', 'time', 'waiting', 'numbers', 'figures', 'need', 'more']]),
      t(['When can you have it ready, then?', 'Então quando você consegue entregar?'],
        ['Thursday.', 'Quinta.'],
        ['I can have it ready by Thursday at noon.', 'Consigo entregar até quinta ao meio-dia.'],
        ['I can get it to you by Thursday noon, at the latest.', 'Te entrego até quinta ao meio-dia, no máximo.'],
        [['thursday', 'wednesday', 'friday', 'monday', 'tuesday', 'tomorrow', 'noon', 'afternoon', 'morning', 'ready', 'latest', 'by']]),
      t(['OK, but please send me a draft before that.', 'Certo, mas me mande um rascunho antes disso.'],
        ['OK, I will send a draft.', 'Certo, vou mandar um rascunho.'],
        ["Sure, I'll send you a draft tomorrow afternoon.", 'Claro, te mando um rascunho amanhã à tarde.'],
        ["Will do. You'll have a rough draft in your inbox by tomorrow afternoon.", 'Pode deixar. Você vai ter um rascunho na sua caixa de entrada até amanhã à tarde.'],
        [['draft', 'send', 'sure', 'ok', 'okay', 'will', 'tomorrow', 'do']])
    ]
  },
  {
    id: 'biz-price', area: 'business', band: 'adv', title: 'Negociando preço', partner: 'Supplier',
    setting: 'Um fornecedor apresenta o preço e você precisa negociar.',
    turns: [
      t(['Our price for the annual plan is fifty thousand dollars.', 'Nosso preço do plano anual é cinquenta mil dólares.'],
        ['That is too expensive for us.', 'Isso é caro demais para nós.'],
        ["That's quite a bit above our budget, to be honest.", 'Para ser sincero, isso está bem acima do nosso orçamento.'],
        ["To be frank, that's well beyond what we've budgeted for.", 'Sendo franco, isso está muito além do que orçamos.'],
        [['expensive', 'budget', 'above', 'high', 'much', 'price', 'beyond', 'afford', 'too']]),
      t(['What number did you have in mind?', 'Que valor você tinha em mente?'],
        ['Forty thousand.', 'Quarenta mil.'],
        ['Something around forty thousand would work for us.', 'Algo em torno de quarenta mil funcionaria para nós.'],
        ["We'd be looking at something in the region of forty thousand.", 'Estaríamos pensando em algo na faixa de quarenta mil.'],
        [['thousand', 'forty', 'thirty', 'forty-five', 'around', 'about', 'percent', 'less', 'discount']]),
      t(['We could do forty-five if you sign for two years.', 'Podemos fazer quarenta e cinco se vocês assinarem por dois anos.'],
        ['OK, two years is fine.', 'Certo, dois anos está bom.'],
        ['That sounds reasonable. Let me check with my team and get back to you.', 'Parece razoável. Deixa eu ver com a minha equipe e te dou um retorno.'],
        ["That's a fair middle ground. Let me run it by my team and circle back tomorrow.", 'É um meio-termo justo. Vou passar para minha equipe e retomo amanhã.'],
        [['ok', 'okay', 'fair', 'reasonable', 'deal', 'check', 'team', 'think', 'years', 'agree', 'sounds', 'back']])
    ]
  },
  // ---------- travel ----------
  {
    id: 'travel-hotel', area: 'travel', band: 'basic', title: 'Check-in no hotel', partner: 'Receptionist',
    setting: 'Você chega ao hotel à noite e fala com a recepção.',
    turns: [
      t(['Good evening! How can I help you?', 'Boa noite! Como posso ajudar?'],
        ['I have a reservation.', 'Eu tenho uma reserva.'],
        ['Hi, I have a reservation under the name Silva.', 'Oi, tenho uma reserva no nome Silva.'],
        ["Good evening! I've got a booking under Silva.", 'Boa noite! Tenho uma reserva em nome de Silva.'],
        [['reservation', 'booking', 'booked', 'room', 'check', 'name', 'silva']]),
      t(['For how many nights?', 'Por quantas noites?'],
        ['Three nights.', 'Três noites.'],
        ['Three nights, until Sunday.', 'Três noites, até domingo.'],
        ["Three nights. We're heading out on Sunday morning.", 'Três noites. Vamos embora no domingo de manhã.'],
        [['one', 'two', 'three', 'four', 'five', 'six', 'seven', 'nights', 'night', 'week', 'sunday', 'until']]),
      t(['Here is your key. Do you need anything else?', 'Aqui está sua chave. Precisa de mais alguma coisa?'],
        ['What time is breakfast?', 'Que horas é o café da manhã?'],
        ['Yes, what time is breakfast served?', 'Sim, a que horas é servido o café da manhã?'],
        ['Just one thing: what time does breakfast start?', 'Só uma coisa: que horas começa o café da manhã?'],
        [['breakfast', 'wifi', 'password', 'thanks', 'thank', 'no', 'nothing', 'time', 'towel', 'parking', 'yes']])
    ]
  },
  {
    id: 'travel-restaurant', area: 'travel', band: 'mid', title: 'No restaurante', partner: 'Waiter',
    setting: 'Você está em um restaurante e quer pedir com uma restrição alimentar.',
    turns: [
      t(['Are you ready to order?', 'Já podem pedir?'],
        ['Yes, I want the fish.', 'Sim, eu quero o peixe.'],
        ["Yes, I'd like the grilled fish, please.", 'Sim, eu gostaria do peixe grelhado, por favor.'],
        ["I think so. I'll go with the grilled fish, please.", 'Acho que sim. Vou de peixe grelhado, por favor.'],
        [['fish', 'chicken', 'steak', 'salad', 'pasta', 'like', 'have', 'want', 'order', 'please', 'go']]),
      t(['Any allergies we should know about?', 'Alguma alergia que devemos saber?'],
        ['Yes, I cannot eat nuts.', 'Sim, não posso comer castanhas.'],
        ["Yes, I'm allergic to nuts. Could you check the sauce?", 'Sim, tenho alergia a castanhas. Você pode verificar o molho?'],
        ["Actually, yes. I've got a nut allergy, so could you double-check the sauce?", 'Na verdade, sim. Tenho alergia a castanhas, então pode conferir o molho?'],
        [['allergic', 'allergy', 'allergies', 'nuts', 'gluten', 'milk', 'dairy', 'no', 'none', 'yes', 'shrimp', 'eggs']]),
      t(['Would you like anything to drink?', 'Gostaria de algo para beber?'],
        ['Water, please.', 'Água, por favor.'],
        ["Just sparkling water for me, thanks.", 'Só água com gás para mim, obrigado.'],
        ["I'll have a glass of the house red, please.", 'Vou querer uma taça do tinto da casa, por favor.'],
        [['water', 'juice', 'wine', 'beer', 'soda', 'coffee', 'tea', 'red', 'please', 'nothing', 'thanks']])
    ]
  },
  {
    id: 'travel-lostbag', area: 'travel', band: 'adv', title: 'Bagagem extraviada', partner: 'Airline agent',
    setting: 'Sua mala não chegou e você está no balcão da companhia aérea.',
    turns: [
      t(['How can I help you?', 'Como posso ajudar?'],
        ['My bag did not arrive.', 'Minha mala não chegou.'],
        ["My suitcase didn't come out on the belt. I was on the flight from Lisbon.", 'Minha mala não saiu na esteira. Eu estava no voo de Lisboa.'],
        ["I'm afraid my luggage never showed up on the carousel. I flew in from Lisbon.", 'Receio que minha bagagem nunca apareceu na esteira. Vim de Lisboa.'],
        [['bag', 'suitcase', 'luggage', 'arrive', 'arrived', 'lost', 'missing', 'come', 'showed', 'flight']]),
      t(['Can you describe the bag?', 'Pode descrever a mala?'],
        ['It is big and black.', 'É grande e preta.'],
        ["It's a large black suitcase with a red tag on the handle.", 'É uma mala preta grande com uma etiqueta vermelha na alça.'],
        ["It's a large black hard-shell case, with a red tag tied to the handle.", 'É uma mala rígida preta grande, com uma etiqueta vermelha amarrada na alça.'],
        [['black', 'blue', 'red', 'green', 'gray', 'grey', 'big', 'large', 'small', 'medium', 'tag', 'wheels', 'handle']]),
      t(['We expect it on tomorrow\'s flight. Where should we deliver it?', 'Esperamos que chegue no voo de amanhã. Onde devemos entregá-la?'],
        ['To my hotel, please.', 'No meu hotel, por favor.'],
        ["Please send it to my hotel downtown. Here's the address.", 'Por favor, mandem para o meu hotel no centro. Aqui está o endereço.'],
        ["Could you have it delivered to my hotel? And is there any allowance for essentials in the meantime?", 'Vocês podem entregar no meu hotel? E há alguma ajuda de custo para itens básicos enquanto isso?'],
        [['hotel', 'address', 'deliver', 'send', 'home', 'apartment', 'street', 'room', 'please']])
    ]
  },
  // ---------- academic ----------
  {
    id: 'acad-office', area: 'academic', band: 'basic', title: 'Falando com o professor', partner: 'Professor',
    setting: 'Você vai à sala do professor depois da aula para tirar uma dúvida.',
    turns: [
      t(['Hi! How can I help you?', 'Oi! Como posso ajudar?'],
        ['I have a question about the homework.', 'Tenho uma pergunta sobre a lição de casa.'],
        ['Hi, professor. I have a quick question about the homework.', 'Oi, professor. Tenho uma dúvida rápida sobre a lição de casa.'],
        ['Hi! Do you have a minute? I wanted to ask about the assignment.', 'Oi! Tem um minuto? Queria perguntar sobre o trabalho.'],
        [['question', 'homework', 'assignment', 'ask', 'doubt', 'help', 'exercise', 'project']]),
      t(['Sure. Which part is confusing?', 'Claro. Qual parte está confusa?'],
        ['Exercise three.', 'O exercício três.'],
        ["I don't understand exercise three.", 'Não entendo o exercício três.'],
        ["I'm a bit lost on exercise three, the part about graphs.", 'Estou meio perdido no exercício três, a parte dos gráficos.'],
        [['exercise', 'part', 'question', 'one', 'two', 'three', 'four', 'five', 'understand', 'lost', 'first', 'last']]),
      t(['I see. Come to my office hours on Thursday and we can go over it.', 'Entendo. Venha no meu horário de atendimento na quinta e revisamos juntos.'],
        ['OK, thank you.', 'Certo, obrigado.'],
        ["Great, I'll be there on Thursday. Thank you!", 'Ótimo, estarei lá na quinta. Obrigado!'],
        ["Perfect, I'll drop by on Thursday. Thanks a lot!", 'Perfeito, passo lá na quinta. Muito obrigado!'],
        [['thanks', 'thank', 'ok', 'okay', 'thursday', 'great', 'perfect', 'there', 'see']])
    ]
  },
  {
    id: 'acad-group', area: 'academic', band: 'mid', title: 'Trabalho em grupo', partner: 'Classmate',
    setting: 'Seu colega quer dividir as tarefas de um trabalho em grupo.',
    turns: [
      t(['So, how should we split the work?', 'Então, como vamos dividir o trabalho?'],
        ['I can do the research.', 'Eu posso fazer a pesquisa.'],
        ["I can handle the research if you do the slides.", 'Eu posso cuidar da pesquisa se você fizer os slides.'],
        ["How about I take care of the research and you take the lead on the slides?", 'Que tal eu cuidar da pesquisa e você liderar os slides?'],
        [['research', 'slides', 'write', 'writing', 'presentation', 'can', 'do', 'part', 'split', 'handle']]),
      t(['Sounds good. When should we meet again?', 'Parece bom. Quando nos encontramos de novo?'],
        ['On Friday.', 'Na sexta.'],
        ["How about Friday after class?", 'Que tal sexta depois da aula?'],
        ["Does Friday after class work for you?", 'Sexta depois da aula funciona para você?'],
        [['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday', 'tomorrow', 'week', 'class', 'after']]),
      t(['Perfect. Should we invite Julia too?', 'Perfeito. Convidamos a Júlia também?'],
        ['Yes, good idea.', 'Sim, boa ideia.'],
        ["Yes, she's great with data. Let's ask her.", 'Sim, ela é ótima com dados. Vamos chamar.'],
        ["Definitely, she'd be a great addition. I'll text her tonight.", 'Com certeza, ela seria um ótimo reforço. Mando mensagem para ela hoje à noite.'],
        [['yes', 'sure', 'good', 'idea', 'definitely', 'no', 'ask', 'invite', 'text', 'message']])
    ]
  },
  {
    id: 'acad-qa', area: 'academic', band: 'adv', title: 'Perguntas da banca', partner: 'Committee member',
    setting: 'Você apresentou sua pesquisa e um membro da banca faz perguntas.',
    turns: [
      t(['Why did you choose a qualitative approach?', 'Por que você escolheu uma abordagem qualitativa?'],
        ['Because I wanted details.', 'Porque eu queria detalhes.'],
        ['Because I wanted to understand the reasons behind the behavior, not just measure it.', 'Porque eu queria entender as razões do comportamento, não só medi-lo.'],
        ['I was more interested in the "why" than the "how much", so interviews made more sense.', 'Eu estava mais interessado no "porquê" do que no "quanto", então entrevistas faziam mais sentido.'],
        [['because', 'understand', 'reasons', 'why', 'depth', 'interviews', 'behavior', 'experiences', 'explore', 'details']]),
      t(['Is your sample large enough to generalize?', 'Sua amostra é grande o bastante para generalizar?'],
        ['No, it is small.', 'Não, é pequena.'],
        ["Not really. The goal wasn't to generalize, but to explore the topic in depth.", 'Na verdade não. O objetivo não era generalizar, e sim explorar o tema a fundo.'],
        ["That's a fair point. Generalization wasn't the aim; it's an exploratory study.", 'É um ponto justo. Generalizar não era o objetivo; é um estudo exploratório.'],
        [['no', 'not', 'small', 'sample', 'generalize', 'exploratory', 'depth', 'limitation', 'fair', 'aim', 'goal']]),
      t(['What would you do differently next time?', 'O que você faria diferente na próxima vez?'],
        ['More interviews.', 'Mais entrevistas.'],
        ["I'd include more participants from different regions.", 'Eu incluiria mais participantes de regiões diferentes.'],
        ["In hindsight, I'd broaden the sample and add a follow-up survey.", 'Olhando para trás, eu ampliaria a amostra e acrescentaria um questionário de acompanhamento.'],
        [['more', 'include', 'participants', 'sample', 'survey', 'regions', 'broaden', 'interviews', 'add', 'different', 'longer']])
    ]
  },
  // ---------- pop ----------
  {
    id: 'pop-weekend', area: 'pop', band: 'basic', title: 'Planos de fim de semana', partner: 'Friend',
    setting: 'Um amigo puxa conversa sobre o fim de semana.',
    turns: [
      t(['Hey! What are you doing this weekend?', 'E aí! O que você vai fazer neste fim de semana?'],
        ['I will stay home.', 'Vou ficar em casa.'],
        ["Not much, probably just relaxing at home. You?", 'Nada demais, provavelmente relaxar em casa. E você?'],
        ["Nothing special, just chilling at home. What about you?", 'Nada de especial, só de boa em casa. E você?'],
        [['home', 'nothing', 'relax', 'relaxing', 'chilling', 'going', 'movie', 'beach', 'party', 'visit', 'work', 'sleep', 'play']]),
      t(['Want to watch a movie on Saturday?', 'Quer ver um filme no sábado?'],
        ['Yes, I want.', 'Sim, eu quero.'],
        ['Sure! What do you want to watch?', 'Claro! O que você quer ver?'],
        ["I'm in! Got anything in mind?", 'Tô dentro! Tem algum em mente?'],
        [['yes', 'sure', 'sounds', 'great', 'in', 'love', 'okay', 'ok', 'what', 'no', 'busy', 'cool']]),
      t(['Maybe the new action movie?', 'Talvez o novo filme de ação?'],
        ['OK, good.', 'Certo, bom.'],
        ["Sounds great. Let's meet at seven.", 'Parece ótimo. Vamos nos encontrar às sete.'],
        ["Sounds like a plan! I'll grab the tickets.", 'Combinado! Eu compro os ingressos.'],
        [['ok', 'okay', 'great', 'good', 'sounds', 'plan', 'tickets', 'meet', 'seven', 'eight', 'perfect', 'cool']])
    ]
  },
  {
    id: 'pop-series', area: 'pop', band: 'mid', title: 'Indicando uma série', partner: 'Coworker',
    setting: 'Um colega pede uma indicação de série no intervalo.',
    turns: [
      t(['Can you recommend a good series?', 'Você pode indicar uma série boa?'],
        ['Yes, watch "The Office".', 'Sim, assista "The Office".'],
        ['Have you seen "Dark"? It\'s a German series, really clever.', 'Você já viu "Dark"? É uma série alemã, muito inteligente.'],
        ["Oh, you've got to watch \"Dark\". It's mind-blowing.", 'Ah, você tem que ver "Dark". É de explodir a cabeça.'],
        [['watch', 'seen', 'series', 'show', 'recommend', 'try', 'love', 'great', 'good']]),
      t(['What is it about?', 'É sobre o quê?'],
        ['It is about time travel.', 'É sobre viagem no tempo.'],
        ["It's about a small town where kids start disappearing, and it involves time travel.", 'É sobre uma cidadezinha onde crianças começam a desaparecer, e envolve viagem no tempo.'],
        ["Without giving too much away, it's a twisty time-travel mystery in a small town.", 'Sem contar demais, é um mistério cheio de reviravoltas sobre viagem no tempo numa cidadezinha.'],
        [['about', 'time', 'travel', 'town', 'family', 'mystery', 'story', 'kids', 'friends', 'love', 'war']]),
      t(['Is it scary? I hate horror.', 'Dá medo? Eu odeio terror.'],
        ['No, not scary.', 'Não, não dá medo.'],
        ["Not really. It's more mysterious than scary.", 'Na verdade, não. É mais misteriosa do que assustadora.'],
        ["Nah, it's more of a slow-burn mystery. You'll be fine.", 'Não, é mais um mistério que vai esquentando aos poucos. Você vai ficar bem.'],
        [['no', 'not', 'nah', 'little', 'bit', 'mystery', 'mysterious', 'fine', 'scary', 'yes']])
    ]
  },
  {
    id: 'pop-opinion', area: 'pop', band: 'adv', title: 'Discutindo um filme', partner: 'Friend',
    setting: 'Saindo do cinema, sua amiga quer saber o que você achou.',
    turns: [
      t(['So, what did you think of the movie?', 'E aí, o que você achou do filme?'],
        ['I liked it.', 'Eu gostei.'],
        ['I really enjoyed it, although the ending felt a bit rushed.', 'Gostei muito, embora o final tenha parecido um pouco corrido.'],
        ['I loved it, but the ending kind of fell flat for me.', 'Amei, mas o final meio que não funcionou para mim.'],
        [['liked', 'loved', 'enjoyed', 'good', 'great', 'bad', 'boring', 'ending', 'amazing', 'hated', 'okay']]),
      t(['Really? I thought the ending was perfect.', 'Sério? Achei o final perfeito.'],
        ['I don\'t agree.', 'Eu não concordo.'],
        ["I see your point, but it left too many questions open.", 'Entendo seu ponto, mas deixou perguntas demais em aberto.'],
        ["I get why you'd say that, but it left way too many loose ends.", 'Entendo por que você diz isso, mas deixou pontas soltas demais.'],
        [['agree', 'disagree', 'point', 'see', 'but', 'questions', 'loose', 'ends', 'open', 'think', 'get']]),
      t(['Fair enough. Would you watch a sequel?', 'Justo. Você veria uma continuação?'],
        ['Yes, maybe.', 'Sim, talvez.'],
        ['Definitely, if the same director comes back.', 'Com certeza, se o mesmo diretor voltar.'],
        ["In a heartbeat, as long as they keep the same director.", 'Na hora, desde que mantenham o mesmo diretor.'],
        [['yes', 'maybe', 'definitely', 'sure', 'probably', 'no', 'director', 'heartbeat', 'depends', 'if']])
    ]
  }
];
