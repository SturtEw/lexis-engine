/**
 * Falar > Repetir (shadowing): frases e chunks por área e faixa de nível.
 * Faixas: basic = A1-A2, mid = B1-B2, adv = C1-C2. Conteúdo original.
 * Cada item: [inglês, tradução]. Frases curtas o bastante para repetir de uma vez.
 */
export default {
  tech: {
    basic: [
      ['Can you share your screen, please?', 'Você pode compartilhar sua tela, por favor?'],
      ['The app is not working on my phone.', 'O app não está funcionando no meu celular.'],
      ['I fixed the bug this morning.', 'Eu corrigi o bug hoje de manhã.'],
      ['Let me check the logs first.', 'Deixa eu ver os logs primeiro.'],
      ['What is the password for the test server?', 'Qual é a senha do servidor de teste?'],
      ['I will push the code after lunch.', 'Vou subir o código depois do almoço.']
    ],
    mid: [
      ['I think the issue is on the back end.', 'Acho que o problema está no back-end.'],
      ['Could you walk me through your changes?', 'Você pode me explicar suas mudanças passo a passo?'],
      ['We need to roll back the last deploy.', 'Precisamos reverter o último deploy.'],
      ['It works on my machine, but not in production.', 'Funciona na minha máquina, mas não em produção.'],
      ["Let's break this task into smaller tickets.", 'Vamos dividir essa tarefa em tickets menores.'],
      ["I've left a few comments on your pull request.", 'Deixei alguns comentários no seu pull request.']
    ],
    adv: [
      ['The root cause turned out to be a race condition.', 'A causa raiz acabou sendo uma condição de corrida.'],
      ["We're trading a bit of latency for consistency here.", 'Aqui estamos trocando um pouco de latência por consistência.'],
      ["I'd push back on that estimate; it feels optimistic.", 'Eu questionaria essa estimativa; parece otimista.'],
      ['Before we scale out, we should profile the hot paths.', 'Antes de escalar, devemos perfilar os trechos mais usados.'],
      ['That workaround is fine for now, but it will bite us later.', 'Essa gambiarra serve por agora, mas vai nos prejudicar depois.'],
      ["Let's keep the blast radius small and ship it behind a flag.", 'Vamos limitar o impacto e lançar isso atrás de uma flag.']
    ]
  },
  business: {
    basic: [
      ['Nice to meet you. I work in sales.', 'Prazer em conhecê-lo. Eu trabalho com vendas.'],
      ['Can we start the meeting now?', 'Podemos começar a reunião agora?'],
      ['I will send you an email today.', 'Vou te mandar um e-mail hoje.'],
      ['What time is the call tomorrow?', 'Que horas é a ligação amanhã?'],
      ['Sorry, I am a little late.', 'Desculpe, estou um pouco atrasado.'],
      ['Thank you for your time.', 'Obrigado pelo seu tempo.']
    ],
    mid: [
      ["Let's circle back to this next week.", 'Vamos retomar isso na semana que vem.'],
      ['Could you send me the numbers by Friday?', 'Você pode me mandar os números até sexta?'],
      ["I'm afraid we can't meet that deadline.", 'Receio que não conseguimos cumprir esse prazo.'],
      ['What would work best for your team?', 'O que funcionaria melhor para a sua equipe?'],
      ["Just to clarify, are we talking about the new contract?", 'Só para esclarecer, estamos falando do contrato novo?'],
      ["I'll follow up with the client this afternoon.", 'Vou dar um retorno ao cliente hoje à tarde.']
    ],
    adv: [
      ["We're open to a longer contract if the price is right.", 'Estamos abertos a um contrato mais longo se o preço for bom.'],
      ["Let's not lose sight of the bigger picture here.", 'Não vamos perder de vista o panorama geral.'],
      ["I see where you're coming from, but the numbers don't add up.", 'Entendo seu ponto, mas os números não fecham.'],
      ['Could we table this until we have more data?', 'Podemos deixar isso para depois, até termos mais dados?'],
      ["That's a fair point, and I think we can meet you halfway.", 'É um argumento justo, e acho que podemos chegar a um meio-termo.'],
      ['Our main priority this quarter is customer retention.', 'Nossa prioridade principal neste trimestre é reter clientes.']
    ]
  },
  travel: {
    basic: [
      ['Where is the bathroom, please?', 'Onde fica o banheiro, por favor?'],
      ['I have a reservation under the name Silva.', 'Tenho uma reserva no nome Silva.'],
      ['How much is a ticket to the airport?', 'Quanto custa uma passagem para o aeroporto?'],
      ['Can I have the check, please?', 'Pode me trazer a conta, por favor?'],
      ['Is breakfast included?', 'O café da manhã está incluído?'],
      ['I would like a table for two.', 'Eu gostaria de uma mesa para dois.']
    ],
    mid: [
      ['My flight was canceled. What are my options?', 'Meu voo foi cancelado. Quais são minhas opções?'],
      ['Could you recommend a good place to eat around here?', 'Você pode recomendar um bom lugar para comer por aqui?'],
      ["I think there's a mistake on my bill.", 'Acho que tem um erro na minha conta.'],
      ['Is it within walking distance?', 'Dá para ir a pé?'],
      ["I'd like to check out a bit later, if possible.", 'Eu gostaria de fazer o check-out um pouco mais tarde, se possível.'],
      ['Do I need to change trains to get downtown?', 'Preciso trocar de trem para chegar ao centro?']
    ],
    adv: [
      ["I was told the room would have a sea view, but it doesn't.", 'Me disseram que o quarto teria vista para o mar, mas não tem.'],
      ["We'd rather avoid the tourist traps, to be honest.", 'Para ser sincero, preferimos evitar as armadilhas para turista.'],
      ['Would you mind keeping our luggage until the evening?', 'Você se importaria de guardar nossa bagagem até a noite?'],
      ["If the connection is that tight, I'd rather rebook.", 'Se a conexão é tão apertada, prefiro remarcar.'],
      ["It's worth going off the beaten path in this town.", 'Vale a pena sair do roteiro tradicional nesta cidade.'],
      ["I'm not entitled to a refund, but could you waive the fee?", 'Não tenho direito a reembolso, mas você poderia isentar a taxa?']
    ]
  },
  academic: {
    basic: [
      ['I study biology at the university.', 'Eu estudo biologia na universidade.'],
      ['Can you repeat the question, please?', 'Você pode repetir a pergunta, por favor?'],
      ['The class starts at nine.', 'A aula começa às nove.'],
      ['I have a question about the homework.', 'Tenho uma pergunta sobre a lição de casa.'],
      ['Where is the library?', 'Onde fica a biblioteca?'],
      ['I need more time for this project.', 'Preciso de mais tempo para este projeto.']
    ],
    mid: [
      ['My research focuses on water quality.', 'Minha pesquisa foca na qualidade da água.'],
      ['Could you speak a little louder, please?', 'Você poderia falar um pouco mais alto, por favor?'],
      ['The results were better than we expected.', 'Os resultados foram melhores do que esperávamos.'],
      ["I'd like to add something to that point.", 'Eu gostaria de acrescentar algo a esse ponto.'],
      ['According to the author, the data is incomplete.', 'Segundo o autor, os dados estão incompletos.'],
      ['Let me move on to the next slide.', 'Deixe-me passar para o próximo slide.']
    ],
    adv: [
      ['These findings are consistent with previous studies.', 'Estes resultados são consistentes com estudos anteriores.'],
      ['One limitation of this study is the small sample size.', 'Uma limitação deste estudo é o tamanho pequeno da amostra.'],
      ["I'd argue that the correlation doesn't imply causation.", 'Eu argumentaria que a correlação não implica causalidade.'],
      ['That raises an interesting question about the method.', 'Isso levanta uma questão interessante sobre o método.'],
      ['Further research is needed to confirm these results.', 'São necessárias mais pesquisas para confirmar estes resultados.'],
      ['Thank you, that is a really thought-provoking question.', 'Obrigado, é uma pergunta que faz pensar.']
    ]
  },
  pop: {
    basic: [
      ['What are you doing this weekend?', 'O que você vai fazer neste fim de semana?'],
      ['I love this song!', 'Eu amo essa música!'],
      ['Do you want to watch a movie tonight?', 'Você quer assistir a um filme hoje à noite?'],
      ['That game is really fun.', 'Esse jogo é muito divertido.'],
      ['See you later!', 'Até mais!'],
      ['I am so tired today.', 'Estou tão cansado hoje.']
    ],
    mid: [
      ["I'm binge-watching a new series.", 'Estou maratonando uma série nova.'],
      ["No way! That's hilarious.", 'Não acredito! Isso é muito engraçado.'],
      ["I'm not really into horror movies.", 'Eu não curto muito filme de terror.'],
      ['Have you seen the new episode yet?', 'Você já viu o episódio novo?'],
      ["Let's grab a coffee sometime.", 'Vamos tomar um café qualquer dia.'],
      ["Don't spoil the ending for me!", 'Não me conta o final!']
    ],
    adv: [
      ['Honestly, the sequel was a bit of a letdown.', 'Sinceramente, a continuação foi meio decepcionante.'],
      ["I can't get that song out of my head.", 'Não consigo tirar essa música da cabeça.'],
      ["It's not my cup of tea, but I get the hype.", 'Não é a minha praia, mas entendo o hype.'],
      ['That plot twist came out of nowhere.', 'Aquela reviravolta veio do nada.'],
      ["I've been meaning to call you for ages.", 'Faz séculos que eu queria te ligar.'],
      ["Let's play it by ear and see how we feel.", 'Vamos ver na hora como a gente se sente.']
    ]
  }
};
