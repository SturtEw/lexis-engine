/**
 * Falar > Escuta e Leitura em voz alta.
 * dialogue: micro-diálogo para ouvir e repetir (falas [quem, inglês, tradução]).
 * read: trecho curto para ler em voz alta (ritmo e continuidade).
 * Faixas: basic = A1-A2, mid = B1-B2, adv = C1-C2. Conteúdo original.
 */
export default {
  tech: {
    basic: {
      title: 'O app não abre',
      dialogue: [
        ['Ana', 'Hi Tom, the app is not opening.', 'Oi Tom, o app não está abrindo.'],
        ['Tom', 'Did you update it?', 'Você atualizou?'],
        ['Ana', 'Yes, this morning.', 'Sim, hoje de manhã.'],
        ['Tom', 'OK, I will check the new version.', 'Certo, vou verificar a versão nova.']
      ],
      read: ['I am a developer.', 'I work on a small team.', 'Every day we fix bugs and test new features.', 'I like my job because I learn something new every week.']
    },
    mid: {
      title: 'Daily rápida',
      dialogue: [
        ['Lead', "So, what did you work on yesterday?", 'Então, no que você trabalhou ontem?'],
        ['Dev', 'I finished the login page and started on the tests.', 'Terminei a página de login e comecei os testes.'],
        ['Lead', 'Any blockers?', 'Algum impedimento?'],
        ['Dev', "I'm waiting for access to the staging server.", 'Estou esperando acesso ao servidor de homologação.']
      ],
      read: ['Last week our checkout page went down for almost an hour.', 'We rolled back the deploy and the errors stopped right away.', 'After that, we added a test for the payment flow, so the same bug should never reach production again.']
    },
    adv: {
      title: 'Pós-incidente',
      dialogue: [
        ['SRE', "Let's start with the timeline, then dig into the root cause.", 'Vamos começar pela linha do tempo e depois investigar a causa raiz.'],
        ['Dev', 'The alert fired at two, but nobody was paged until two forty.', 'O alerta disparou às duas, mas ninguém foi acionado até as duas e quarenta.'],
        ['SRE', 'So the gap was in our on-call routing, not in the monitoring.', 'Então a falha foi no roteamento do plantão, não no monitoramento.'],
        ['Dev', "Exactly. I'll own the fix and share a write-up by Friday.", 'Exatamente. Eu cuido da correção e compartilho um relatório até sexta.']
      ],
      read: ['A blameless postmortem is not about finding who made the mistake.', "It's about understanding why the system allowed the mistake to happen in the first place.", 'When people feel safe to speak up, the real causes come to light much faster.']
    }
  },
  business: {
    basic: {
      title: 'Marcando reunião',
      dialogue: [
        ['Paula', 'Can we meet on Monday?', 'Podemos nos reunir na segunda?'],
        ['Mark', 'Monday is busy for me. What about Tuesday?', 'Segunda estou ocupado. Que tal terça?'],
        ['Paula', 'Tuesday at ten is fine.', 'Terça às dez está ótimo.'],
        ['Mark', 'Great, see you then.', 'Ótimo, até lá.']
      ],
      read: ['My name is Paula.', 'I work in a big company in São Paulo.', 'I answer emails in the morning and I have meetings in the afternoon.', 'On Fridays, I work from home.']
    },
    mid: {
      title: 'Prazo apertado',
      dialogue: [
        ['Client', 'Can we have the report by Wednesday?', 'Podemos ter o relatório até quarta?'],
        ['Manager', "Wednesday is tight. Would Thursday morning work?", 'Quarta está apertado. Quinta de manhã serve?'],
        ['Client', "OK, but not later than that.", 'Tudo bem, mas não depois disso.'],
        ['Manager', "Understood. I'll keep you posted.", 'Entendido. Vou te mantendo informado.']
      ],
      read: ['Our sales grew by twelve percent this quarter, mostly thanks to new customers in the south.', 'However, costs also went up, so our profit stayed about the same.', 'Next quarter we want to keep growing while spending more carefully.']
    },
    adv: {
      title: 'Negociação de preço',
      dialogue: [
        ['Buyer', "Your proposal is solid, but the price is well above our budget.", 'Sua proposta é sólida, mas o preço está bem acima do nosso orçamento.'],
        ['Seller', 'I hear you. What figure did you have in mind?', 'Entendo. Que valor você tinha em mente?'],
        ['Buyer', 'Something closer to ten percent less, with a two-year term.', 'Algo perto de dez por cento a menos, com prazo de dois anos.'],
        ['Seller', 'If you commit to two years, I think we can make that work.', 'Se vocês se comprometerem por dois anos, acho que conseguimos.']
      ],
      read: ['A good negotiation is rarely about winning every point.', 'It is about understanding what the other side truly needs, and finding a deal that both parties can live with.', 'Sometimes the smartest move is to give up something small to secure something that really matters.']
    }
  },
  travel: {
    basic: {
      title: 'No hotel',
      dialogue: [
        ['Guest', 'Hello, I have a reservation.', 'Olá, tenho uma reserva.'],
        ['Clerk', 'What is your name, please?', 'Qual é o seu nome, por favor?'],
        ['Guest', 'Carlos Silva.', 'Carlos Silva.'],
        ['Clerk', 'Here is your key. Your room is on the third floor.', 'Aqui está sua chave. Seu quarto fica no terceiro andar.']
      ],
      read: ['I am on vacation in London.', 'My hotel is near a big park.', 'In the morning I visit museums, and at night I eat in small restaurants.', 'The weather is cold, but the city is beautiful.']
    },
    mid: {
      title: 'Voo cancelado',
      dialogue: [
        ['Passenger', 'My flight to Miami was just canceled.', 'Meu voo para Miami acabou de ser cancelado.'],
        ['Agent', "I'm sorry about that. I can put you on the next one at six.", 'Sinto muito. Posso colocar você no próximo, às seis.'],
        ['Passenger', 'Is there anything earlier?', 'Tem algo mais cedo?'],
        ['Agent', "Let me check... there's a seat at four, but it has a stop.", 'Deixa eu ver... tem um lugar às quatro, mas com escala.']
      ],
      read: ['When you travel abroad, always keep a copy of your passport in your email.', 'If you lose your bag, go straight to the airline desk before leaving the airport.', 'And try to learn a few local phrases: people really appreciate the effort.']
    },
    adv: {
      title: 'Reclamação no check-in',
      dialogue: [
        ['Guest', 'I booked a quiet room, but this one faces a construction site.', 'Reservei um quarto silencioso, mas este dá para uma obra.'],
        ['Manager', 'I do apologize. Let me see what we can offer you.', 'Peço desculpas. Deixe-me ver o que podemos lhe oferecer.'],
        ['Guest', "I'd appreciate it. We're here to rest, after all.", 'Eu agradeceria. Afinal, viemos descansar.'],
        ['Manager', 'We can upgrade you to a suite on the top floor, at no extra cost.', 'Podemos passar vocês para uma suíte no último andar, sem custo extra.']
      ],
      read: ['Slow travel is about staying longer in fewer places.', 'Instead of rushing from one landmark to the next, you get to know a neighborhood, its markets and its people.', 'You may see less, but you will understand far more.']
    }
  },
  academic: {
    basic: {
      title: 'Na secretaria',
      dialogue: [
        ['Student', 'Hi, I am a new student.', 'Oi, sou aluno novo.'],
        ['Staff', 'Welcome! What is your course?', 'Bem-vindo! Qual é o seu curso?'],
        ['Student', 'Engineering.', 'Engenharia.'],
        ['Staff', 'Your first class is in room twelve.', 'Sua primeira aula é na sala doze.']
      ],
      read: ['I am a student at a public university.', 'I have classes in the morning.', 'In the afternoon I study in the library with my friends.', 'My favorite subject is chemistry.']
    },
    mid: {
      title: 'Orientação',
      dialogue: [
        ['Advisor', 'How is your literature review going?', 'Como está indo sua revisão de literatura?'],
        ['Student', "I've read about thirty papers, but I'm struggling to organize them.", 'Li uns trinta artigos, mas estou com dificuldade para organizá-los.'],
        ['Advisor', 'Try grouping them by method, not by author.', 'Tente agrupá-los por método, não por autor.'],
        ['Student', "That makes sense. I'll try that this week.", 'Faz sentido. Vou tentar isso esta semana.']
      ],
      read: ['In our study, we asked two hundred students about their sleep habits.', 'We found that students who slept less than six hours had lower grades on average.', 'However, more research is needed to understand the reasons.']
    },
    adv: {
      title: 'Perguntas após a apresentação',
      dialogue: [
        ['Chair', "We have time for one more question.", 'Temos tempo para mais uma pergunta.'],
        ['Guest', 'How did you control for income in your sample?', 'Como vocês controlaram a renda na amostra?'],
        ['Speaker', "That's a great question. We used household income as a covariate.", 'Ótima pergunta. Usamos a renda familiar como covariável.'],
        ['Guest', 'Thank you, that addresses my concern.', 'Obrigado, isso responde à minha preocupação.']
      ],
      read: ['While our results point to a strong association between screen time and anxiety, they do not establish causation.', 'It is plausible that anxious adolescents simply turn to their phones more often.', 'A longitudinal design would allow us to disentangle these effects.']
    }
  },
  pop: {
    basic: {
      title: 'Planos para sábado',
      dialogue: [
        ['Jess', 'Do you want to go to the cinema on Saturday?', 'Quer ir ao cinema no sábado?'],
        ['Leo', 'Sure! What movie?', 'Claro! Que filme?'],
        ['Jess', 'The new superhero movie.', 'O novo filme de super-herói.'],
        ['Leo', 'Cool, I love superhero movies.', 'Legal, eu amo filme de super-herói.']
      ],
      read: ['On weekends I like to play video games with my brother.', 'We also watch series and eat pizza.', 'On Sundays we visit our grandmother.', 'She makes the best cake in the world.']
    },
    mid: {
      title: 'Série nova',
      dialogue: [
        ['Mia', 'Have you started that new series everyone is talking about?', 'Você já começou aquela série nova que todo mundo está comentando?'],
        ['Sam', "Yeah, I watched three episodes last night. I couldn't stop!", 'Sim, vi três episódios ontem à noite. Não consegui parar!'],
        ['Mia', "No spoilers, I'm only on episode one.", 'Sem spoilers, ainda estou no episódio um.'],
        ['Sam', "My lips are sealed. But trust me, it gets better.", 'Boca fechada. Mas acredite, fica melhor.']
      ],
      read: ['I used to think podcasts were boring, but now I listen to them every day.', 'I put one on when I go running or when I cook dinner.', "It's a great way to learn new things without even noticing."]
    },
    adv: {
      title: 'Debate sobre o final',
      dialogue: [
        ['Kai', "I still can't believe they ended the show like that.", 'Ainda não acredito que terminaram a série daquele jeito.'],
        ['Ruth', "Really? I thought it was bold. They didn't play it safe.", 'Sério? Achei ousado. Eles não foram pelo caminho seguro.'],
        ['Kai', 'Bold, sure, but half the plot lines were left hanging.', 'Ousado, sim, mas metade das tramas ficou solta.'],
        ['Ruth', 'Fair enough. Maybe they are setting up a spin-off.', 'É justo. Talvez estejam preparando um spin-off.']
      ],
      read: ['Streaming has completely changed the way we watch television.', 'Instead of waiting a week for the next episode, we can binge an entire season in one weekend.', 'Some critics argue that this has made stories more complex, while others feel we have lost the joy of anticipation.']
    }
  }
};
