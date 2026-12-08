/**
 * Falar > Guia fonético contrastivo (PT-BR -> inglês).
 * Cada ponto: o que trava o brasileiro, como posicionar a boca, pares de
 * contraste (palavra, IPA General American, dica de leitura aproximada) e
 * 3 frases de treino com as palavras-foco (as que têm o som do ponto).
 * Conteúdo original.
 */
export default [
  {
    id: 'vowels', icon: '🅰️', title: 'Vogais curtas vs. longas',
    sound: 'ship /ɪ/ × sheep /i/ · full /ʊ/ × fool /u/',
    problem: 'O português tem um só "i" e um só "u". Em inglês, a diferença entre o som curto e o longo muda a palavra: "ship" (navio) e "sheep" (ovelha), "live" (morar) e "leave" (sair).',
    how: 'Curto /ɪ/: boca relaxada, quase um "ê" fechado e rápido. Longo /i/: sorria e estique o som, como "iii". O mesmo vale para /ʊ/ (curto, lábios soltos) e /u/ (longo, biquinho).',
    pairs: [
      ['ship', 'ʃɪp', 'quase "chêp", rápido'], ['sheep', 'ʃip', '"chiiip", esticado'],
      ['live', 'lɪv', 'quase "lêv"'], ['leave', 'liv', '"liiiv"'],
      ['full', 'fʊl', '"fól" curto'], ['fool', 'ful', '"fuuul"']
    ],
    phrases: [
      { en: 'I live near the beach, but I leave at six.', pt: 'Eu moro perto da praia, mas saio às seis.', focus: ['live', 'leave', 'beach', 'six'] },
      { en: 'Please sit in this seat.', pt: 'Por favor, sente-se neste assento.', focus: ['sit', 'seat', 'this', 'please'] },
      { en: 'The pool is full of kids.', pt: 'A piscina está cheia de crianças.', focus: ['pool', 'full', 'kids'] }
    ]
  },
  {
    id: 'final-consonants', icon: '🔚', title: 'Consoantes no fim da palavra',
    sound: 'big /bɪɡ/ (não "bigui") · work /wɜrk/ (não "uórqui")',
    problem: 'O brasileiro costuma colocar um "i" depois da consoante final: "bigui", "Facebooki", "uórqui". Isso cria uma sílaba que não existe e pode mudar a palavra.',
    how: 'Feche a consoante e pare. Não solte o ar no final. Pense em "segurar" o som: em "big", a língua toca o fundo da boca e fica ali.',
    pairs: [
      ['big', 'bɪɡ', '"big" seco'], ['book', 'bʊk', '"buk" seco'],
      ['good', 'ɡʊd', '"gud" seco'], ['stop', 'stɑp', '"stóp", sem "i" antes nem depois'],
      ['laptop', 'ˈlæpˌtɑp', '"lép-tóp"'], ['job', 'dʒɑb', '"djób"']
    ],
    phrases: [
      { en: 'I need a big desk for my laptop.', pt: 'Preciso de uma mesa grande para o meu notebook.', focus: ['need', 'big', 'desk', 'laptop'] },
      { en: 'This book is really good.', pt: 'Este livro é muito bom.', focus: ['book', 'good'] },
      { en: 'Stop the bus at the next stop.', pt: 'Pare o ônibus no próximo ponto.', focus: ['stop', 'bus', 'next'] }
    ]
  },
  {
    id: 'th-voiceless', icon: '👅', title: 'TH sem voz /θ/',
    sound: 'think /θɪŋk/ · three /θri/ · thanks /θæŋks/',
    problem: 'Não existe em português. A tendência é trocar por "f" ("fink"), "s" ("sink") ou "t" ("tink"), e "think" vira "sink" (pia).',
    how: 'Coloque a ponta da língua entre os dentes, de leve, e sopre o ar sem vibrar a garganta. É um sopro, não um "t".',
    pairs: [
      ['think', 'θɪŋk', 'língua entre os dentes + "ink"'], ['sink', 'sɪŋk', 'com "s"'],
      ['three', 'θri', 'língua entre os dentes + "ri"'], ['tree', 'tri', 'com "t"'],
      ['thanks', 'θæŋks', 'sopro + "énks"'], ['month', 'mʌnθ', 'termina com o sopro']
    ],
    phrases: [
      { en: 'I think three of them are thirsty.', pt: 'Acho que três deles estão com sede.', focus: ['think', 'three', 'thirsty'] },
      { en: 'Thanks for everything this month.', pt: 'Obrigado por tudo este mês.', focus: ['thanks', 'everything', 'month'] },
      { en: 'The math test is on Thursday.', pt: 'A prova de matemática é na quinta.', focus: ['math', 'thursday'] }
    ]
  },
  {
    id: 'th-voiced', icon: '🐝', title: 'TH com voz /ð/',
    sound: 'this /ðɪs/ · the /ðə/ · mother /ˈmʌðər/',
    problem: 'Aparece nas palavras mais comuns (the, this, that, they). O brasileiro costuma trocar por "d": "dis", "dey". Entende-se, mas soa estrangeiro.',
    how: 'Mesma posição do /θ/ (língua entre os dentes), mas agora a garganta vibra, como um zumbido. Encoste a mão no pescoço e sinta vibrar.',
    pairs: [
      ['this', 'ðɪs', 'língua entre os dentes + vibração'], ['dis', 'dɪs', 'com "d"'],
      ['they', 'ðeɪ', 'vibração + "ei"'], ['day', 'deɪ', 'com "d"'],
      ['mother', 'ˈmʌðər', '"má-dhâr"'], ['weather', 'ˈwɛðər', '"uê-dhâr"']
    ],
    phrases: [
      { en: 'This is the other one.', pt: 'Este é o outro.', focus: ['this', 'the', 'other'] },
      { en: 'They said the weather is nice there.', pt: 'Eles disseram que o tempo está bom lá.', focus: ['they', 'the', 'weather', 'there'] },
      { en: 'My mother and father live together.', pt: 'Minha mãe e meu pai moram juntos.', focus: ['mother', 'father', 'together'] }
    ]
  },
  {
    id: 'r-sound', icon: '🌀', title: 'R no começo e no fim',
    sound: 'red /rɛd/ (não "héd") · car /kɑr/',
    problem: 'Em português, "r" no começo da palavra soa como "h" (rato = "hato"). Em inglês, "red" dito como "héd" vira "head" (cabeça). No fim, o "r" americano é suave, com a língua curvada.',
    how: 'Curve a ponta da língua para trás, sem encostar no céu da boca, e arredonde um pouco os lábios. O som sai pela garganta, sem raspar. É parecido com o "r" caipira de "porta".',
    pairs: [
      ['red', 'rɛd', 'língua curvada, nada de "h"'], ['head', 'hɛd', 'com "h"'],
      ['right', 'raɪt', '"rait" com r curvado'], ['car', 'kɑr', '"car" caipira'],
      ['rain', 'reɪn', '"rêin"'], ['work', 'wɜrk', '"uârk"']
    ],
    phrases: [
      { en: 'The red car is right there.', pt: 'O carro vermelho está bem ali.', focus: ['red', 'car', 'right', 'there'] },
      { en: 'It rarely rains in the north.', pt: 'Raramente chove no norte.', focus: ['rarely', 'rains', 'north'] },
      { en: 'Our report is ready for review.', pt: 'Nosso relatório está pronto para revisão.', focus: ['our', 'report', 'ready', 'review'] }
    ]
  },
  {
    id: 'h-sound', icon: '💨', title: 'H aspirado',
    sound: 'house /haʊs/ · hotel /hoʊˈtɛl/ · happy /ˈhæpi/',
    problem: 'No português o "h" é mudo (hotel = "otel"). Em inglês ele é um sopro, e sem ele "hair" (cabelo) vira "air" (ar), "eat" e "heat" se confundem.',
    how: 'Solte um sopro leve, como quem embaça um espelho, antes da vogal. Não raspe a garganta: é só ar.',
    pairs: [
      ['hair', 'hɛr', 'sopro + "ér"'], ['air', 'ɛr', 'sem sopro'],
      ['heat', 'hit', 'sopro + "iit"'], ['eat', 'it', 'sem sopro'],
      ['hotel', 'hoʊˈtɛl', '"hou-tél" com sopro'], ['happy', 'ˈhæpi', '"hé-pi" com sopro']
    ],
    phrases: [
      { en: 'He is happy at home.', pt: 'Ele está feliz em casa.', focus: ['he', 'happy', 'home'] },
      { en: 'How far is the hotel from here?', pt: 'Qual a distância do hotel até aqui?', focus: ['how', 'hotel', 'here'] },
      { en: 'I hope you have a great holiday.', pt: 'Espero que você tenha ótimas férias.', focus: ['hope', 'have', 'holiday'] }
    ]
  },
  {
    id: 'ed-endings', icon: '⏪', title: 'Final -ed do passado',
    sound: 'worked /wɜrkt/ · played /pleɪd/ · wanted /ˈwɑntɪd/',
    problem: 'O brasileiro tende a pronunciar todo -ed como "êd": "uórkêd", "pleiêd". Na maioria das palavras o -ed é só um "t" ou "d" grudado, sem sílaba nova.',
    how: 'Depois de som sem voz (k, p, s, ch, sh, f): soa "t" (worked = "uârkt"). Depois de som com voz: soa "d" (played = "pleid"). Só depois de t ou d vira sílaba "id" (wanted, needed).',
    pairs: [
      ['worked', 'wɜrkt', '"uârkt", 1 sílaba'], ['helped', 'hɛlpt', '"hélpt"'],
      ['played', 'pleɪd', '"pleid"'], ['called', 'kɔld', '"cóld"'],
      ['wanted', 'ˈwɑntɪd', '"uón-tid", 2 sílabas'], ['needed', 'ˈnidɪd', '"nii-did"']
    ],
    phrases: [
      { en: 'I worked late and watched a movie.', pt: 'Trabalhei até tarde e vi um filme.', focus: ['worked', 'watched'] },
      { en: 'She called and asked for help.', pt: 'Ela ligou e pediu ajuda.', focus: ['called', 'asked'] },
      { en: 'We wanted to start, but we needed more time.', pt: 'Queríamos começar, mas precisávamos de mais tempo.', focus: ['wanted', 'needed'] }
    ]
  },
  {
    id: 'linking', icon: '🔗', title: 'Ligação entre palavras (linking)',
    sound: 'turn it off → "tur-ni-toff" · what do you → "whaddaya"',
    problem: 'Falando palavra por palavra, a frase fica robótica e fica difícil entender nativos. Em inglês, a consoante final "pula" para a vogal da palavra seguinte.',
    how: 'Quando uma palavra termina em consoante e a próxima começa com vogal, junte as duas: "pick it up" vira "pi-ki-tup". Não faça pausa entre elas. Palavras pequenas (to, for, and, of) ficam fracas e rápidas.',
    pairs: [
      ['turn it off', 'tɜrn ɪt ɔf', '"tur-ni-tóf"'], ['pick it up', 'pɪk ɪt ʌp', '"pi-ki-tâp"'],
      ['an apple', 'ən ˈæpəl', '"a-né-pol"'], ['check it out', 'tʃɛk ɪt aʊt', '"tché-ki-táut"'],
      ['cup of tea', 'kʌp əv ti', '"câ-pâ-tii"'], ['for a while', 'fər ə waɪl', '"fâ-râ-uáil"']
    ],
    phrases: [
      { en: 'Can you turn it off?', pt: 'Você pode desligar?', focus: ['turn', 'it', 'off'] },
      { en: 'Pick it up at the end of the day.', pt: 'Pegue no fim do dia.', focus: ['pick', 'it', 'up', 'end', 'of'] },
      { en: 'Let me check it out for a while.', pt: 'Deixa eu dar uma olhada por um tempo.', focus: ['check', 'it', 'out', 'for', 'a'] }
    ]
  }
];
