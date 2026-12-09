import { mcq, fill, ord, cor, lis, wr, ch, line, scene, steps, tr } from '../lib.mjs';

// C2: explanations in English; Portuguese only for fine nuance.
export default {
  level: 'C2',
  title: 'Proficiente: domínio nativo, retórica e subtexto',
  modules: [
    // ───────────────────────── C2.1 ─────────────────────────
    {
      code: 'C2.1',
      title: 'Semantic nuance, connotation and surgical lexical precision',
      recap: '<strong>childish</strong> (pejorative) vs. <strong>childlike</strong> (innocent); <strong>historic</strong> (important) vs. <strong>historical</strong> (of the past); <strong>disinterested</strong> (impartial) vs. <strong>uninterested</strong> (bored); <strong>complacent</strong> (smugly unaware) vs. <strong>compliant</strong> (conforming).',
      core: {
        title: 'Near-synonyms that are not synonyms',
        context: 'You choose between near-synonyms whose connotation changes the message in a report, review or negotiation.',
        scene: scene(
          'Editor Helen reviews a press release with Marcos, a communications manager, before it goes public.',
          line('Marcos', 'I wrote that the treaty is a historical agreement.', 'Escrevi que o tratado é um acordo "historical".'),
          line('Helen', 'You mean a historic agreement: momentous. Historical records are about the past.', 'Você quer dizer "historic": marcante. "Historical records" são registros do passado.'),
          line('Marcos', 'Right. And we need an uninterested party to mediate the dispute.', 'Certo. E precisamos de uma parte "uninterested" para mediar a disputa.'),
          line('Helen', 'No, a disinterested party: impartial. Uninterested means bored.', 'Não, "disinterested": imparcial. "Uninterested" significa entediado.'),
          line('Marcos', 'Got it. And the founder has a childlike curiosity about science, right?', 'Entendi. E a fundadora tem uma curiosidade "childlike" pela ciência, certo?'),
          line('Helen', 'Perfect. Careful with the next line, though: the company is fully compliant with GDPR. We grew complacent about security once; never again. Her analysis was meticulous.', 'Perfeito. Cuidado com a próxima linha: a empresa está totalmente em conformidade com a LGPD europeia. Já fomos acomodados com a segurança uma vez; nunca mais. A análise dela foi meticulosa.')
        ),
        contrast: 'At C2, the challenge is no longer grammar but <strong>connotation</strong>. <strong>Childish</strong> criticizes (immature) while <strong>childlike</strong> praises (innocent wonder). <strong>Historic</strong> = momentous (<em>a historic agreement</em>); <strong>historical</strong> = related to history (<em>historical records</em>). <strong>Disinterested</strong> = impartial, with no personal stake (<em>a disinterested judge</em>); <strong>uninterested</strong> = not interested. <strong>Complacent</strong> is a false friend: it means <em>smugly self-satisfied, unaware of danger</em>, not "complacente/indulgente" (that is <em>lenient</em>); <strong>compliant</strong> = in conformity with rules. <strong>Astute</strong> and <strong>perspicacious</strong> both mean sharp, but <em>perspicacious</em> is rarer and more formal.',
        chunks: [
          ch('A historic agreement', 'Um acordo histórico (marcante)', 'The treaty was a historic agreement.', '/ə hɪˈstɔrɪk əˈɡrimənt/'),
          ch('Historical records', 'Registros históricos (do passado)', 'Historical records confirm the date.', '/hɪˈstɔrɪkəl ˈrɛkərdz/'),
          ch('A disinterested party', 'Uma parte imparcial', 'We need a disinterested party to mediate.', '/ə dɪsˈɪntrəstɪd ˈpɑrti/'),
          ch('Childlike curiosity', 'Curiosidade infantil (inocente)', 'She has a childlike curiosity about science.', '/ˈtʃaɪldˌlaɪk ˌkjʊriˈɑsəti/'),
          ch('Complacent about...', 'Acomodado em relação a...', 'We grew complacent about security.', '/kəmˈpleɪsənt əˈbaʊt/'),
          ch('Fully compliant with...', 'Totalmente em conformidade com...', 'The system is fully compliant with GDPR.', '/ˈfʊli kəmˈplaɪənt wɪð/'),
          ch('An astute observation', 'Uma observação perspicaz', "That's an astute observation.", '/ən əˈstut ˌɑbzərˈveɪʃən/')
        ],
        exercises: steps({
          recognize: [
            tr(mcq('Helen corrects Marcos: "We need a ___ party to mediate the dispute." Which word means impartial?', ['uninterested', 'disinterested', 'disinteresting'], 1, 'FF', 'Disinterested = impartial. Uninterested = bored.'), 'A Helen corrige o Marcos: "Precisamos de uma parte ___ para mediar a disputa." Qual palavra significa imparcial?'),
            tr(mcq('Which word does Helen choose for the treaty?', ['a historic agreement', 'a historical agreement'], 0, 'CO', 'Historic = momentous, important.'), 'Qual palavra a Helen escolhe para o tratado?')
          ],
          build: ord('Build Helen\'s sentence: "Já fomos acomodados com a segurança uma vez."', 'We grew complacent about security once.', 'FF', 'Complacent = acomodado, autoconfiante demais.'),
          gap: [
            fill('Complete Helen\'s line: "Her analysis was ___." (muito cuidadosa e detalhada)', 'meticulous', 'CO', 'Meticulous / scrupulous / painstaking.', ['scrupulous', 'painstaking', 'thorough']),
            lis('The company is fully compliant with GDPR', 'FF', 'Compliant = em conformidade.')
          ],
          fix: cor('The founder has a childish curiosity about science.', 'childish', 'childlike', 'CO', 'Positive innocence: childlike. Childish = immature (pejorative).'),
          produce: wr('Final challenge: Helen asks: "Describe a leader you admire in two precise sentences." Use at least one word from the lesson (childlike, disinterested, astute, meticulous, historic...).', [['childlike', 'disinterested', 'astute', 'meticulous', 'historic', 'compliant', 'perspicacious']], 15, 'My first manager was astute and meticulous. She had a childlike curiosity about every new idea.', 'CO', 'Choose the word with the right connotation.')
        })
      },
      practice: {
        tech: {
          title: 'Precise wording in a security audit',
          context: 'You write the conclusions of a security audit where every word may have legal weight.',
          scene: scene(
            'Security auditor Irene reviews the audit conclusions with engineer Paulo.',
            line('Paulo', 'Can I write that we eliminated the risk?', 'Posso escrever que eliminamos o risco?'),
            line('Irene', 'No. We mitigated the risk; we did not eliminate it. It still exists.', 'Não. Nós mitigamos o risco; não o eliminamos. Ele ainda existe.'),
            line('Irene', 'Also, two services are non-compliant with the policy.', 'Além disso, dois serviços estão fora de conformidade com a política.'),
            line('Paulo', 'And the old endpoint? This API version is deprecated; clients should migrate to v3.', 'E o endpoint antigo? Esta versão da API está descontinuada; os clientes devem migrar para a v3.'),
            line('Irene', 'Good. Write that the system is robust, but not yet resilient.', 'Bom. Escreva que o sistema é robusto, mas ainda não resiliente.'),
            line('Irene', 'After years without incidents, the team became complacent about patches. Complacency is the biggest risk.', 'Depois de anos sem incidentes, a equipe ficou acomodada com as atualizações. A acomodação é o maior risco.')
          ),
          chunks: [
            ch('Non-compliant', 'Fora de conformidade', 'Two services are non-compliant with the policy.', '/ˌnɑnkəmˈplaɪənt/'),
            ch('Robust vs. resilient', 'Robusto vs. resiliente', 'The system is robust, but not yet resilient.', '/roʊˈbʌst/ /rɪˈzɪljənt/'),
            ch('Deprecated', 'Obsoleto (descontinuado)', 'This endpoint is deprecated.', '/ˈdɛprəˌkeɪtɪd/'),
            ch('Mitigate vs. eliminate', 'Mitigar vs. eliminar', 'We mitigated the risk; we did not eliminate it.', '/ˈmɪtəˌɡeɪt/ /ɪˈlɪməˌneɪt/'),
            ch('Complacency', 'Acomodação', 'Complacency is the biggest risk.', '/kəmˈpleɪsənsi/')
          ],
          exercises: steps({
            recognize: tr(mcq('Irene says the risk "still exists". Which verb does she use?', ['eliminated', 'mitigated', 'exacerbated'], 1, 'CO', 'Mitigate = reduce the impact, not remove.'), 'A Irene diz que o risco "ainda existe". Que verbo ela usa?'),
            build: ord('Build Irene\'s sentence: "O sistema é robusto, mas ainda não resiliente."', 'The system is robust, but not yet resilient.', 'CO', 'Robust = withstands load; resilient = recovers from failure.'),
            gap: [
              fill('Complete Paulo\'s line: "This API version is ___; clients should migrate to v3." (descontinuada)', 'deprecated', 'CO', 'Deprecated = still works but should not be used.'),
              lis('Two services are non compliant with the policy', 'CO', 'Compliance vocabulary.')
            ],
            fix: cor('After years without incidents, the team became compliant about patches.', 'compliant', 'complacent', 'FF', 'Smugly unaware of risk: complacent.'),
            produce: wr('Final challenge: Paulo asks: "How should we describe our backup system in the audit?" Answer with precise words (mitigate, robust, resilient, compliant, deprecated...).', [['mitigate', 'mitigated', 'robust', 'resilient', 'compliant', 'deprecated', 'complacent']], 12, 'Our backup system is robust and compliant, but we have only mitigated the risk of data loss.', 'CO', 'Precise technical wording.')
          })
        },
        business: {
          title: 'Choosing the exact word in a negotiation',
          context: 'You review a contract draft where the wrong word could change obligations.',
          scene: scene(
            'Lawyer Ms. Stone and buyer Rodrigo review a supplier contract before signing.',
            line('Rodrigo', 'Is this clause just a suggestion?', 'Esta cláusula é só uma sugestão?'),
            line('Ms. Stone', 'No, this clause is legally binding. And payment is contingent on successful delivery.', 'Não, esta cláusula é juridicamente vinculante. E o pagamento está condicionado à entrega bem-sucedida.'),
            line('Rodrigo', 'The project has three discrete phases, right?', 'O projeto tem três fases distintas, certo?'),
            line('Ms. Stone', 'Yes, three separate phases. And please be discreet: the price is confidential.', 'Sim, três fases separadas. E, por favor, seja discreto: o preço é confidencial.'),
            line('Rodrigo', 'The supplier hesitated for weeks. Eventually, they signed.', 'O fornecedor hesitou por semanas. Por fim, eles assinaram.'),
            line('Ms. Stone', 'Good. Every stakeholder must approve the final version.', 'Ótimo. Toda parte interessada precisa aprovar a versão final.')
          ),
          chunks: [
            ch('Binding', 'Vinculante', 'This clause is legally binding.', '/ˈbaɪndɪŋ/'),
            ch('Contingent on', 'Condicionado a', 'Payment is contingent on delivery.', '/kənˈtɪndʒənt ɑn/'),
            ch('Discreet vs. discrete', 'Discreto vs. distinto/separado', 'Be discreet; these are discrete phases.', '/dɪˈskrit/ /dɪˈskrit/'),
            ch('Eventually', 'Por fim (não "eventualmente")', 'Eventually, they signed.', '/ɪˈvɛntʃuəli/'),
            ch('Stakeholder', 'Parte interessada', 'Every stakeholder must approve.', '/ˈsteɪkˌhoʊldər/')
          ],
          exercises: steps({
            recognize: tr(mcq('Rodrigo says: "Eventually, they signed." What does it mean?', ['Eventualmente (às vezes) eles assinaram.', 'Por fim, eles assinaram.', 'Talvez eles assinem.'], 1, 'FF', 'Eventually = finalmente/por fim. "Eventualmente" = occasionally.'), 'O Rodrigo diz: "Eventually, they signed." O que significa?'),
            build: ord('Build Ms. Stone\'s sentence: "Esta cláusula é juridicamente vinculante."', 'This clause is legally binding.', 'CO', 'Binding = vinculante.'),
            gap: [
              fill('Complete Ms. Stone\'s line: "Payment is ___ on successful delivery." (condicionado)', 'contingent', 'CO', 'Contingent on = condicionado a.'),
              lis('Every stakeholder must approve the final version', 'CO', 'Stakeholder = parte interessada.')
            ],
            fix: cor('The project has three discreet phases.', 'discreet', 'discrete', 'CO', 'Discrete = separate; discreet = reserved.'),
            produce: wr('Final challenge: Ms. Stone asks: "Summarize the payment terms in one or two precise sentences."', [['contingent', 'binding', 'stakeholder', 'discrete', 'eventually']], 12, 'The agreement is binding, and payment is contingent on the approval of every stakeholder.', 'CO', 'Precise contract language.')
          })
        },
        travel: {
          title: 'Writing a nuanced destination guide',
          context: 'You write a premium travel guide where connotation shapes how readers see a place.',
          scene: scene(
            'Travel writer Carla edits a guide to the Portuguese coast with her editor, Simon.',
            line('Carla', 'I wrote: an isolated beach near a fishing village.', 'Escrevi: uma praia isolada perto de uma vila de pescadores.'),
            line('Simon', 'Isolated sounds lonely. Try: a secluded beach, not an isolated one. And a quaint fishing village.', '"Isolated" soa solitário. Tente: uma praia reservada, não isolada. E uma vila de pescadores pitoresca.'),
            line('Carla', 'And the old town? It is a bit touristy.', 'E a cidade velha? É um pouco turística demais.'),
            line('Simon', 'Be honest, but suggest an inn off the beaten path. Or tell readers to stay in the historic quarter.', 'Seja honesta, mas sugira uma pousada fora do roteiro comum. Ou diga aos leitores para ficarem no bairro histórico.'),
            line('Carla', 'The museum holds historical documents from the colonial period.', 'O museu guarda documentos históricos do período colonial.'),
            line('Simon', 'Good. But cut this: "the guide was disinterested and kept checking his phone". You mean uninterested.', 'Bom. Mas corte isto: "o guia era imparcial e ficava olhando o celular". Você quer dizer "uninterested".')
          ),
          chunks: [
            ch('Quaint', 'Pitoresco (charmoso, antigo)', 'A quaint fishing village.', '/kweɪnt/'),
            ch('Touristy', 'Turístico demais (pejorativo)', 'The old town is a bit touristy.', '/ˈtʊrɪsti/'),
            ch('Secluded vs. isolated', 'Reservado (positivo) vs. isolado (neutro/negativo)', 'A secluded beach, not an isolated one.', '/sɪˈkludɪd/ /ˈaɪsəˌleɪtɪd/'),
            ch('Historic quarter', 'Bairro histórico', 'Stay in the historic quarter.', '/hɪˈstɔrɪk ˈkwɔrtər/'),
            ch('Off the beaten path', 'Fora do roteiro comum', 'An inn off the beaten path.', '/ɔf ðə ˈbitən pæθ/')
          ],
          exercises: steps({
            recognize: tr(mcq('Which word does Simon use to sell the beach POSITIVELY?', ['isolated', 'secluded', 'deserted'], 1, 'CO', 'Secluded = pleasantly private.'), 'Que palavra o Simon usa para vender a praia de forma POSITIVA?'),
            build: ord('Build Simon\'s phrase: "uma vila de pescadores pitoresca"', 'a quaint fishing village', 'CO', 'Quaint = pitoresco.'),
            gap: [
              fill('Complete Carla\'s line: "The museum holds ___ documents from the colonial period." (do passado)', 'historical', 'CO', 'Historical = from the past.'),
              lis('Stay in the historic quarter', 'CO', 'Historic quarter = bairro histórico.')
            ],
            fix: cor('The guide was disinterested and kept checking his phone.', 'disinterested', 'uninterested', 'FF', 'Bored: uninterested. Disinterested = impartial.'),
            produce: wr('Final challenge: Simon asks: "Describe a place you love for our guide, in two sentences, with the right connotation."', [['quaint', 'secluded', 'historic', 'off the beaten path', 'touristy', 'charming']], 15, 'Paraty is a quaint town with a historic quarter. Some beaches are secluded and off the beaten path.', 'CO', 'Connotation sells the place.')
          })
        },
        academic: {
          title: 'Precise verbs of evidence',
          context: 'You revise a paper where reviewers flagged imprecise reporting verbs.',
          scene: scene(
            'Postdoc Rafael revises a paper with his co-author, Prof. Ward, after the reviews.',
            line('Rafael', 'The reviewer says we used "prove" too much.', 'O revisor diz que usamos "prove" demais.'),
            line('Prof. Ward', 'Fair. These data corroborate earlier findings; they do not prove them.', 'Justo. Estes dados corroboram resultados anteriores; não os provam.'),
            line('Rafael', 'And the Smith paper? The authors argued against the claim, but did not prove it false.', 'E o artigo do Smith? Os autores argumentaram contra a afirmação, mas não provaram que era falsa.'),
            line('Prof. Ward', 'So they rebutted the claim but did not refute it.', 'Então eles contestaram a afirmação, mas não a refutaram.'),
            line('Rafael', 'Also, I wrote that the results infer that the policy failed.', 'Além disso, escrevi que os resultados "infer" que a política falhou.'),
            line('Prof. Ward', 'Data imply; we infer. From these results, we infer that motivation matters. The salient point is the cost, and these conclusions are tentative.', 'Os dados implicam; nós inferimos. A partir destes resultados, inferimos que a motivação importa. O ponto mais relevante é o custo, e estas conclusões são provisórias.')
          ),
          chunks: [
            ch('Corroborate', 'Corroborar', 'These data corroborate earlier findings.', '/kəˈrɑbəˌreɪt/'),
            ch('Refute vs. rebut', 'Refutar (provar falso) vs. contestar', 'They rebutted the claim but did not refute it.', '/rɪˈfjut/ /rɪˈbʌt/'),
            ch('Imply vs. infer', 'Implicar/sugerir vs. inferir', 'The data imply X; we infer Y.', '/ɪmˈplaɪ/ /ɪnˈfɜr/'),
            ch('Salient', 'Saliente, mais relevante', 'The salient point is the cost.', '/ˈseɪliənt/'),
            ch('Tentative', 'Provisório, hesitante', 'These conclusions are tentative.', '/ˈtɛntətɪv/')
          ],
          exercises: steps({
            recognize: tr(mcq('"The authors argued against the claim, but did not prove it false." Which verb does Prof. Ward use?', ['refuted', 'rebutted', 'corroborated'], 1, 'CO', 'Rebut = argue against; refute = prove wrong.'), '"Os autores argumentaram contra a afirmação, mas não provaram que era falsa." Que verbo o Prof. Ward usa?'),
            build: ord('Build Prof. Ward\'s sentence: "Estes dados corroboram resultados anteriores."', 'These data corroborate earlier findings.', 'CO', 'Corroborate = confirmar.'),
            gap: [
              fill('Complete Prof. Ward\'s line: "From these results, we ___ that motivation matters." (inferimos)', 'infer', 'CO', 'The reader infers; the data imply.'),
              lis('These conclusions are tentative', 'CO', 'Tentative = provisório.')
            ],
            fix: cor('The results infer that the policy failed.', 'infer', 'imply', 'CO', 'Data imply/suggest; people infer.', ['suggest', 'indicate']),
            produce: wr('Final challenge: Prof. Ward asks: "Write one careful sentence about what your data show." Use a precise reporting verb.', [['corroborate', 'imply', 'suggest', 'indicate', 'infer', 'tentative', 'salient']], 12, 'Our new data corroborate earlier findings, but our conclusions still remain tentative.', 'CO', 'Precise evidence verbs.')
          })
        },
        pop: {
          title: 'Reviewing with the right connotation',
          context: 'You write a sharp review of an indie film where every adjective counts.',
          scene: scene(
            'Film bloggers Nanda and Oliver record a podcast episode about an indie film.',
            line('Nanda', 'I loved it. A whimsical little film.', 'Adorei. Um filminho fantasioso e charmoso.'),
            line('Oliver', 'The lead actor was brilliant: an understated performance.', 'O ator principal foi brilhante: uma atuação contida.'),
            line('Nanda', 'And it captures childlike wonder. Adults will love it.', 'E captura o encantamento infantil. Os adultos vão adorar.'),
            line('Oliver', 'Some of the dialogue feels pretentious, though. And the jokes were childish.', 'Mas alguns diálogos parecem pretensiosos. E as piadas foram infantis.'),
            line('Nanda', 'True. Honestly, the ending was cringe-worthy.', 'Verdade. Sinceramente, o final foi constrangedor.')
          ),
          chunks: [
            ch('Whimsical', 'Fantasioso, caprichoso (charmoso)', 'A whimsical little film.', '/ˈwɪmzɪkəl/'),
            ch('Pretentious', 'Pretensioso', 'The dialogue feels pretentious.', '/prɪˈtɛnʃəs/'),
            ch('Understated', 'Contido, sutil', 'An understated performance.', '/ˌʌndərˈsteɪtɪd/'),
            ch('Childlike wonder', 'Encantamento infantil', 'It captures childlike wonder.', '/ˈtʃaɪldˌlaɪk ˈwʌndər/'),
            ch('Cringe-worthy', 'Constrangedor', 'The ending was cringe-worthy.', '/ˈkrɪndʒ ˌwɜrði/')
          ],
          exercises: steps({
            recognize: [
              tr(mcq('How does Oliver praise the subtle lead actor?', ['an understated performance', 'an underwhelming performance', 'a pretentious performance'], 0, 'CO', 'Understated = positive subtlety; underwhelming = disappointing.'), 'Como o Oliver elogia o ator principal sutil?'),
              tr(mcq('Oliver says "the jokes were childish". Is it praise or criticism?', ['a compliment', 'a criticism', 'neutral'], 1, 'CO', 'Childish = immature (pejorative).'), 'O Oliver diz que "as piadas foram childish". É elogio ou crítica?')
            ],
            build: ord('Build Nanda\'s sentence: "Um filminho fantasioso e charmoso."', 'A whimsical little film.', 'CO', 'Whimsical = fantasioso, charmoso.'),
            gap: [
              fill('Complete Oliver\'s line: "Some of the dialogue feels ___, though." (pretensioso)', 'pretentious', 'CO', 'Pretentious = pretensioso.'),
              lis('The ending was cringe worthy', 'CO', 'Cringe-worthy = constrangedor.')
            ],
            fix: cor('And it captures childish wonder. Adults will love it.', 'childish', 'childlike', 'CO', 'Positive innocence: childlike.'),
            produce: wr('Final challenge: Nanda asks: "Review the last film you watched in two sentences, with precise adjectives."', [['whimsical', 'understated', 'pretentious', 'childlike', 'childish', 'cringe-worthy', 'cringe']], 15, 'It was a whimsical story with an understated performance by the lead. The ending, however, was a bit pretentious.', 'CO', 'Adjectives with the right connotation.')
          })
        }
      }
    },
    // ───────────────────────── C2.2 ─────────────────────────
    {
      code: 'C2.2',
      title: 'Mandative subjunctive, ellipsis and living formal structures',
      recap: 'Subjunctive after <em>insist/require/recommend that</em>: <strong>base form</strong> (<em>that he <strong>be</strong></em>). Formal inversion: <strong>Should you require...</strong>, <strong>Had it not been for...</strong>, <strong>Were it to...</strong>. <strong>Be that as it may</strong> = seja como for.',
      core: {
        title: 'The formal toolkit of native experts',
        context: 'Legal, academic and diplomatic texts that require compact and formal structures.',
        scene: scene(
          'After a major outage, compliance director Ms. Hale briefs the legal counsel, André, on the board\'s decisions.',
          line('André', 'How bad was the outage?', 'Quão grave foi a queda?'),
          line('Ms. Hale', 'Suffice it to say, it did not go well. Had it not been for the contingency plan, the outage would have been catastrophic.', 'Basta dizer que não foi bem. Não fosse pelo plano de contingência, a queda teria sido catastrófica.'),
          line('André', 'And what did the board decide?', 'E o que o conselho decidiu?'),
          line('Ms. Hale', 'The committee insisted that the final draft be submitted before the audit. It is vital that every employee complete the training.', 'O comitê exigiu que a versão final fosse enviada antes da auditoria. É vital que todos os funcionários concluam o treinamento.'),
          line('André', 'The budget is frozen, though. Were it to fail again, the cost would be huge.', 'Mas o orçamento está congelado. Se viesse a falhar de novo, o custo seria enorme.'),
          line('Ms. Hale', 'Be that as it may, our hands are tied. Should you require further assistance, please contact my office.', 'Seja como for, estamos de mãos atadas. Caso precise de mais assistência, por favor, contate meu escritório.')
        ),
        contrast: 'Portuguese marks the subjunctive with distinct forms (<em>"exigiu que ele <strong>fosse</strong>"</em>). English uses the <strong>bare base form</strong> after verbs/adjectives of demand: <em>The board insisted that the draft <strong>be</strong> submitted</em>; <em>It is essential that she <strong>attend</strong></em> (no -s). <strong>Conditional inversion</strong> replaces "if": <em><strong>Should</strong> you require assistance</em> (= If you should require), <em><strong>Had</strong> it not been for the plan</em> (= If it had not been), <em><strong>Were</strong> it to fail</em> (= If it were to fail). <strong>Ellipsis</strong> removes what is recoverable: <em>She can attend, but I can\'t [attend]</em>. Fossilized formulas still alive: <em>Be that as it may</em>, <em>Suffice it to say</em>, <em>Come what may</em>.',
        chunks: [
          ch('Should you require further assistance...', 'Caso precise de mais assistência...', 'Should you require further assistance, please contact us.', '/ʃʊd ju rɪˈkwaɪər ˈfɜrðər əˈsɪstəns/'),
          ch('Had it not been for...', 'Não fosse por...', 'Had it not been for you, we would have failed.', '/hæd ɪt nɑt bɪn fɔr/'),
          ch('Be that as it may...', 'Seja como for...', 'Be that as it may, our hands are tied.', '/bi ðæt æz ɪt meɪ/'),
          ch('Suffice it to say...', 'Basta dizer...', 'Suffice it to say, it did not go well.', '/səˈfaɪs ɪt tu seɪ/'),
          ch('Were it to fail...', 'Se viesse a falhar...', 'Were it to fail, the cost would be huge.', '/wɜr ɪt tu feɪl/'),
          ch('It is essential that he be...', 'É essencial que ele seja...', 'It is essential that he be informed.', '/ɪt ɪz ɪˈsɛnʃəl ðæt hi bi/')
        ],
        exercises: steps({
          recognize: [
            tr(mcq('Which formal sentence does Ms. Hale use for "If you need more help, call us"?', ['Should you require further assistance, please contact my office.', 'If you will require assistance, contact my office.', 'Would you require assistance, contact my office.'], 0, 'SO', 'Should-inversion for polite conditions.'), 'Que frase formal a Ms. Hale usa para "Se precisar de mais ajuda, ligue para nós"?'),
            tr(mcq('Ms. Hale says: "Be that as it may, our hands are tied." What does "Be that as it may" mean?', ['Seja como for', 'Talvez seja assim', 'Que assim seja'], 0, 'CO', 'Fossilized formula: be that as it may = seja como for.'), 'A Ms. Hale diz: "Be that as it may, our hands are tied." O que significa "Be that as it may"?')
          ],
          build: ord('Build André\'s sentence: "Se viesse a falhar de novo, o custo seria enorme."', 'Were it to fail again, the cost would be huge.', 'SO', 'Were + subject + to + base verb.'),
          gap: [
            fill('Complete Ms. Hale\'s line: "___ it not been for the contingency plan, the outage would have been catastrophic."', 'Had', 'SO', 'Inverted third conditional: Had it not been for...'),
            lis('Be that as it may our hands are tied', 'CO', '"Seja como for, estamos de mãos atadas."')
          ],
          fix: cor('The committee insisted that the final draft is submitted before the audit.', 'is', 'be', 'SO', 'After "insist that" (demand): base form "be".'),
          produce: wr('Final challenge: André asks: "What does the new policy require from managers?" Answer formally with the mandative subjunctive (require/essential/insist that + base form).', [['that'], ['require', 'required', 'essential', 'vital', 'imperative', 'insist', 'insisted', 'recommend']], 12, 'It is essential that every manager review the security report before Friday.', 'SO', 'That + base form (no -s).')
        })
      },
      practice: {
        tech: {
          title: 'Writing a formal SLA',
          context: 'You draft the formal service-level agreement clauses of a cloud contract.',
          scene: scene(
            'Cloud provider lawyer Ms. Kemp drafts the SLA clauses with engineer Tiago.',
            line('Tiago', 'How do we write "if the service goes down, the client gets credits"?', 'Como escrevemos "se o serviço cair, o cliente ganha créditos"?'),
            line('Ms. Kemp', 'Should the service become unavailable, credits apply. We guarantee 99.9% uptime.', 'Caso o serviço fique indisponível, aplicam-se créditos. Garantimos 99,9% de disponibilidade.'),
            line('Tiago', 'And about encryption?', 'E sobre criptografia?'),
            line('Ms. Kemp', 'It is required that all data be encrypted at rest.', 'Exige-se que todos os dados sejam criptografados em repouso.'),
            line('Tiago', 'What if someone steals the data?', 'E se alguém roubar os dados?'),
            line('Ms. Kemp', 'Were a breach to occur, the client shall be notified. The provider shall notify the client within 24 hours.', 'Caso ocorra uma violação, o cliente deverá ser notificado. O fornecedor deverá notificar o cliente em até 24 horas.')
          ),
          chunks: [
            ch('Should the service become unavailable...', 'Caso o serviço fique indisponível...', 'Should the service become unavailable, credits apply.', '/ʃʊd ðə ˈsɜrvɪs bɪˈkʌm ˌʌnəˈveɪləbəl/'),
            ch('It is required that all data be encrypted.', 'Exige-se que todos os dados sejam criptografados.', 'It is required that all data be encrypted at rest.', '/ɪt ɪz rɪˈkwaɪərd ðæt ɔl ˈdeɪtə bi ɛnˈkrɪptɪd/'),
            ch('Were a breach to occur...', 'Caso ocorra uma violação...', 'Were a breach to occur, the client shall be notified.', '/wɜr ə britʃ tu əˈkɜr/'),
            ch('Shall', 'Deverá (obrigação contratual)', 'The provider shall notify the client within 24 hours.', '/ʃæl/'),
            ch('Uptime', 'Tempo de disponibilidade', 'We guarantee 99.9% uptime.', '/ˈʌpˌtaɪm/')
          ],
          exercises: steps({
            recognize: tr(mcq('Ms. Kemp writes: "It is required that all data ___ encrypted at rest." Which form?', ['are', 'be', 'will be'], 1, 'SO', 'Subjunctive: be.'), 'A Ms. Kemp escreve: "Exige-se que todos os dados ___ criptografados em repouso." Qual forma?'),
            build: ord('Build Ms. Kemp\'s clause: "O fornecedor deverá notificar o cliente em até 24 horas."', 'The provider shall notify the client within 24 hours.', 'CO', 'Contractual "shall".'),
            gap: [
              fill('Complete Ms. Kemp\'s line: "___ the service become unavailable, credits apply." (formal "If")', 'Should', 'SO', 'Should-inversion.'),
              lis('We guarantee 99.9% uptime', 'CO', 'Uptime = tempo de disponibilidade.')
            ],
            fix: cor('Were a breach occurs, the client shall be notified.', 'occurs', 'to occur', 'SO', 'Were + subject + to + base verb.'),
            produce: wr('Final challenge: Tiago asks: "Write one formal clause about what happens if the backup fails."', [['should', 'were', 'had'], ['shall', 'be', 'would']], 10, 'Should the backup fail, the provider shall restore the data within 48 hours.', 'SO', 'Inversion + contractual shall.')
          })
        },
        business: {
          title: 'Formal board resolutions',
          context: 'You draft the minutes and resolutions of a board meeting.',
          scene: scene(
            'Company secretary Lúcia dictates the board minutes to her assistant, Ben.',
            line('Ben', 'What happened with the dividend?', 'O que aconteceu com o dividendo?'),
            line('Lúcia', 'Write: it was resolved that the dividend be suspended.', 'Escreva: ficou resolvido que o dividendo seja suspenso.'),
            line('Lúcia', 'Then: the chair proposed that the vote be postponed, and the CEO recommended that each director review the report.', 'Depois: o presidente propôs que a votação fosse adiada, e o CEO recomendou que cada diretor revisasse o relatório.'),
            line('Ben', 'And the explanation for the missed targets?', 'E a explicação para as metas não atingidas?'),
            line('Lúcia', 'Had the market not shifted, we would have met our targets. Notwithstanding the delay, the deal closed.', 'Não tivesse o mercado mudado, teríamos atingido nossas metas. Não obstante o atraso, o negócio foi fechado.'),
            line('Lúcia', 'Finish with: the board hereby approves the plan.', 'Termine com: o conselho, por meio deste, aprova o plano.')
          ),
          chunks: [
            ch('It was resolved that...', 'Ficou resolvido que...', 'It was resolved that the dividend be suspended.', '/ɪt wʌz rɪˈzɑlvd ðæt/'),
            ch('The chair proposed that...', 'O presidente propôs que...', 'The chair proposed that the vote be postponed.', '/ðə tʃɛr prəˈpoʊzd ðæt/'),
            ch('Had the market not shifted...', 'Não tivesse o mercado mudado...', 'Had the market not shifted, we would have met targets.', '/hæd ðə ˈmɑrkɪt nɑt ˈʃɪftɪd/'),
            ch('Notwithstanding', 'Não obstante', 'Notwithstanding the delay, the deal closed.', '/ˌnɑtwɪθˈstændɪŋ/'),
            ch('Hereby', 'Por meio deste', 'The board hereby approves the plan.', '/ˈhɪrˌbaɪ/')
          ],
          exercises: steps({
            recognize: tr(mcq('Lúcia dictates: "The chair proposed that the vote ___ postponed." Which form?', ['is', 'be', 'was'], 1, 'SO', 'Subjunctive after propose: be.'), 'A Lúcia dita: "O presidente propôs que a votação ___ adiada." Qual forma?'),
            build: ord('Build Lúcia\'s sentence: "O conselho, por meio deste, aprova o plano."', 'The board hereby approves the plan.', 'CO', 'Hereby = por meio deste.'),
            gap: [
              fill('Complete Lúcia\'s line: "___ the market not shifted, we would have met our targets."', 'Had', 'SO', 'Inverted conditional.'),
              lis('Notwithstanding the delay the deal closed', 'CO', 'Notwithstanding = não obstante.')
            ],
            fix: cor('The CEO recommended that each director reviews the report.', 'reviews', 'review', 'SO', 'Subjunctive: base form.'),
            produce: wr('Final challenge: Ben asks: "Write one resolution about the new office for the minutes."', [['resolved', 'proposed', 'recommended', 'hereby', 'required'], ['that', 'approves', 'approve']], 10, 'It was resolved that the new office be opened in March.', 'SO', 'Formal resolution with subjunctive.')
          })
        },
        travel: {
          title: 'Formal hospitality correspondence',
          context: 'As a hotel director, you answer a VIP guest\'s formal complaint.',
          scene: scene(
            'Hotel director Mr. Laurent answers a VIP guest\'s complaint, dictating the letter to his assistant, Bia.',
            line('Bia', 'The guest says nobody told the kitchen about her allergy.', 'A hóspede diz que ninguém avisou a cozinha sobre a alergia dela.'),
            line('Mr. Laurent', 'Write: had we known about your allergy, we would have warned you. Had we been informed, we would have prepared the suite too.', 'Escreva: se soubéssemos da sua alergia, teríamos avisado a senhora. Se tivéssemos sido informados, teríamos preparado a suíte também.'),
            line('Mr. Laurent', 'Breakfast will be complimentary for the rest of your stay.', 'O café da manhã será cortesia pelo resto da sua estadia.'),
            line('Bia', 'Should I mention the pool rules?', 'Devo mencionar as regras da piscina?'),
            line('Mr. Laurent', 'Yes: we kindly request that guests vacate the pool by 9 PM. Should you wish to extend your stay, let us know.', 'Sim: solicitamos gentilmente que os hóspedes deixem a piscina até as 21h. Caso deseje prolongar sua estadia, avise-nos.'),
            line('Mr. Laurent', 'And close with: please reply at your earliest convenience.', 'E feche com: por favor, responda assim que lhe for conveniente.')
          ),
          chunks: [
            ch('Should you wish to...', 'Caso deseje...', 'Should you wish to extend your stay, let us know.', '/ʃʊd ju wɪʃ tu/'),
            ch('We request that guests be...', 'Solicitamos que os hóspedes sejam...', 'We request that guests be quiet after 10 PM.', '/wi rɪˈkwɛst ðæt ɡɛsts bi/'),
            ch('Had we been informed...', 'Se tivéssemos sido informados...', 'Had we been informed, we would have prepared the suite.', '/hæd wi bɪn ɪnˈfɔrmd/'),
            ch('At your earliest convenience', 'Assim que lhe for conveniente', 'Please reply at your earliest convenience.', '/æt jɔr ˈɜrliəst kənˈvinjəns/'),
            ch('Complimentary', 'Cortesia', 'Breakfast will be complimentary.', '/ˌkɑmpləˈmɛntəri/')
          ],
          exercises: steps({
            recognize: tr(mcq('Mr. Laurent writes: "We kindly request that guests ___ the pool by 9 PM." Which form?', ['vacate', 'vacates', 'vacated'], 0, 'SO', 'Subjunctive: base form.'), 'O Mr. Laurent escreve: "Solicitamos gentilmente que os hóspedes ___ a piscina até as 21h." Qual forma?'),
            build: ord('Build Mr. Laurent\'s sentence: "O café da manhã será cortesia."', 'Breakfast will be complimentary.', 'CO', 'Complimentary = cortesia (not "elogioso").'),
            gap: [
              fill('Complete Mr. Laurent\'s line: "___ you wish to extend your stay, let us know."', 'Should', 'SO', 'Should-inversion.'),
              lis('Please reply at your earliest convenience', 'CO', 'Formal closing.')
            ],
            fix: cor('Had we know about your allergy, we would have warned you.', 'know', 'known', 'SO', 'Had + participle: known.'),
            produce: wr('Final challenge: Bia asks: "How do we tell the guest that the spa is closed on Monday, formally?"', [['should', 'request', 'kindly', 'were', 'had'], ['spa', 'monday', 'closed']], 10, 'Should you wish to use the spa, we kindly note that it is closed on Monday.', 'SO', 'Formal hospitality language.')
          })
        },
        academic: {
          title: 'Formal academic recommendations',
          context: 'You write the recommendations section of a policy paper.',
          scene: scene(
            'Policy researchers Dr. Shah and Luana write the recommendations section of their education report.',
            line('Luana', 'Our main recommendation is about the new framework.', 'Nossa principal recomendação é sobre o novo marco.'),
            line('Dr. Shah', 'Write: we recommend that the ministry adopt the framework. It is imperative that funding be maintained.', 'Escreva: recomendamos que o ministério adote o marco. É imperativo que o financiamento seja mantido.'),
            line('Luana', 'And the rural schools?', 'E as escolas rurais?'),
            line('Dr. Shah', 'Were the policy to be expanded to rural areas, costs would rise sharply.', 'Caso a política fosse ampliada para áreas rurais, os custos subiriam muito.'),
            line('Luana', 'We still lack evidence on teacher training.', 'Ainda nos faltam evidências sobre formação de professores.'),
            line('Dr. Shah', 'Suffice it to say that more data are needed. The report covers, inter alia, costs and equity.', 'Basta dizer que mais dados são necessários. O relatório trata, entre outros, de custos e equidade.')
          ),
          chunks: [
            ch('We recommend that the ministry adopt...', 'Recomendamos que o ministério adote...', 'We recommend that the ministry adopt the framework.', '/wi ˌrɛkəˈmɛnd ðæt ðə ˈmɪnɪstri əˈdɑpt/'),
            ch('It is imperative that...', 'É imperativo que...', 'It is imperative that funding be maintained.', '/ɪt ɪz ɪmˈpɛrətɪv ðæt/'),
            ch('Were the policy to be expanded...', 'Caso a política fosse ampliada...', 'Were the policy to be expanded, costs would rise.', '/wɜr ðə ˈpɑləsi tu bi ɪkˈspændɪd/'),
            ch('Suffice it to say that...', 'Basta dizer que...', 'Suffice it to say that more data are needed.', '/səˈfaɪs ɪt tu seɪ ðæt/'),
            ch('Inter alia', 'Entre outros', 'The report covers, inter alia, costs and equity.', '/ˌɪntər ˈeɪliə/')
          ],
          exercises: steps({
            recognize: tr(mcq('Dr. Shah writes: "We recommend that the ministry ___ the framework." Which form?', ['adopts', 'adopt', 'will adopt'], 1, 'SO', 'Subjunctive: adopt.'), 'O Dr. Shah escreve: "Recomendamos que o ministério ___ o marco." Qual forma?'),
            build: ord('Build Dr. Shah\'s sentence: "Basta dizer que mais dados são necessários."', 'Suffice it to say that more data are needed.', 'CO', 'Fossilized formula.'),
            gap: [
              fill('Complete Dr. Shah\'s line: "It is imperative that funding ___ maintained."', 'be', 'SO', 'Subjunctive: be.'),
              lis('The report covers inter alia costs and equity', 'CO', 'Inter alia = entre outros.')
            ],
            fix: cor('Were the policy expanded to rural areas, costs would rise sharply.', 'expanded', 'to be expanded', 'SO', 'Were + subject + to be + participle (a bare "Were the policy expanded" is also heard, but the full form is safer).', ['expanded']),
            produce: wr('Final challenge: Luana asks: "Write one formal recommendation for your city\'s transport policy."', [['recommend', 'imperative', 'essential', 'vital'], ['that']], 10, 'We recommend that the city expand the bus network to the suburbs.', 'SO', 'Recommend that + base form.')
          })
        },
        pop: {
          title: 'Formal language for comic effect',
          context: 'You write a humorous post that uses ultra-formal English about trivial things.',
          scene: scene(
            'Comedian Duda and her friend Ryan write funny, ultra-formal posts for her social media.',
            line('Duda', 'Mock-formal posts are hilarious. Listen: I hereby declare pizza a vegetable.', 'Posts formais de brincadeira são hilários. Escuta: declaro, por meio deste, que pizza é um vegetal.'),
            line('Ryan', 'Ha! Another one: I demand that my cat be fed immediately.', 'Rá! Outro: exijo que meu gato seja alimentado imediatamente.'),
            line('Duda', 'Should you find yourself without snacks, panic.', 'Caso você se encontre sem petiscos, entre em pânico.'),
            line('Ryan', 'And: come what may, I will finish this series tonight.', 'E: aconteça o que acontecer, vou terminar esta série hoje à noite.'),
            line('Duda', 'Perfect. Last one: I have eaten three pizzas. Be that as it may, I am still hungry.', 'Perfeito. Último: comi três pizzas. Seja como for, ainda estou com fome.')
          ),
          chunks: [
            ch('Should you find yourself...', 'Caso você se encontre...', 'Should you find yourself without snacks, panic.', '/ʃʊd ju faɪnd jərˈsɛlf/'),
            ch('I hereby declare...', 'Declaro por meio deste...', 'I hereby declare pizza a vegetable.', '/aɪ ˈhɪrˌbaɪ dɪˈklɛr/'),
            ch('Come what may...', 'Aconteça o que acontecer...', 'Come what may, I will finish this series.', '/kʌm wʌt meɪ/'),
            ch('Be that as it may...', 'Seja como for...', 'Be that as it may, I am still hungry.', '/bi ðæt æz ɪt meɪ/'),
            ch('Mock-formal', 'Formal de brincadeira', 'Her mock-formal tweets are hilarious.', '/mɑk ˈfɔrməl/')
          ],
          exercises: steps({
            recognize: tr(mcq('Ryan writes: "I demand that my cat ___ fed immediately." Which form?', ['is', 'be', 'was'], 1, 'SO', 'Subjunctive after demand: be.'), 'O Ryan escreve: "Exijo que meu gato ___ alimentado imediatamente." Qual forma?'),
            build: ord('Build Duda\'s sentence: "Declaro, por meio deste, que pizza é um vegetal."', 'I hereby declare pizza a vegetable.', 'CO', 'Hereby = por meio deste (mock-formal).'),
            gap: [
              fill('Complete Ryan\'s line: "___ what may, I will finish this series tonight."', 'Come', 'CO', 'Fossilized subjunctive: come what may.'),
              lis('Should you find yourself without snacks panic', 'CO', 'Should-inversion for comic effect.')
            ],
            fix: cor('Be that as it might, I am still hungry.', 'might', 'may', 'CO', 'Fixed formula: be that as it may.'),
            produce: wr('Final challenge: Duda asks: "Write a funny mock-formal post about Monday mornings."', [['hereby', 'should', 'come what may', 'be that as it may', 'suffice it to say', 'demand that', 'insist that']], 10, 'I hereby declare Monday mornings illegal. Should you see one, run.', 'CO', 'Mock-formal formulas.')
          })
        }
      }
    },
    // ───────────────────────── C2.3 ─────────────────────────
    {
      code: 'C2.3',
      title: 'Irony, cultural subtext and register shifting',
      recap: '<strong>Understatement</strong> says less to mean more (<em>"not ideal"</em> = terrible). <strong>Register shifting</strong>: same idea, colloquial ↔ neutral ↔ legal/academic.',
      core: {
        title: 'Reading between the lines',
        context: 'You move instantly between idiomatic colloquial English, subtle humor and high-level formal discourse.',
        scene: scene(
          'At a London office, Brazilian analyst Felipe talks to his British manager, Oliver, after a bad product launch.',
          line('Felipe', 'So, how did the launch go?', 'E aí, como foi o lançamento?'),
          line('Oliver', "The server crashed twice and the client called. That's not ideal.", 'O servidor caiu duas vezes e o cliente ligou. Isso não é o ideal.'),
          line('Oliver', 'Also, losing our biggest client would be a bit of a setback.', 'Além disso, perder nosso maior cliente seria um pequeno revés.'),
          line('Felipe', 'Should we ask the director for more budget?', 'Devemos pedir mais orçamento ao diretor?'),
          line('Oliver', "I'm not entirely convinced by the plan. The budget is frozen. Be that as it may, our hands are tied.", 'Não estou totalmente convencido do plano. O orçamento está congelado. Seja como for, estamos de mãos atadas.'),
          line('Oliver', 'And when the director says "with the greatest respect", start worrying. Last time his comment was tongue-in-cheek: "Lovely work, we messed up beautifully."', 'E quando o diretor disser "com todo o respeito", comece a se preocupar. Da última vez o comentário dele foi irônico: "Belo trabalho, estragamos tudo lindamente."')
        ),
        contrast: 'British-influenced English relies heavily on <strong>understatement</strong>: <em>"That\'s not ideal"</em> may mean a disaster; <em>"I\'m not entirely convinced"</em> means "I disagree"; <em>"With the greatest respect..."</em> often precedes strong disagreement; <em>"Quite good"</em> can be lukewarm. Portuguese speakers tend to read these literally and miss the alarm. <strong>Register shifting</strong> is choosing the right version for the audience: <em>"We messed up"</em> (colloquial) → <em>"We made a mistake"</em> (neutral) → <em>"An error was made in the execution"</em> (formal) → <em>"The party failed to perform its obligations"</em> (legal).',
        chunks: [
          ch("That's not ideal.", 'Isso não é o ideal (= está bem ruim).', "The server is on fire? That's not ideal.", '/ðæts nɑt aɪˈdiəl/'),
          ch('With the greatest respect...', 'Com todo o respeito (= discordo fortemente)...', 'With the greatest respect, that is wrong.', '/wɪð ðə ˈɡreɪtəst rɪˈspɛkt/'),
          ch("I'm not entirely convinced.", 'Não estou totalmente convencido (= discordo).', "I'm not entirely convinced by the plan.", '/aɪm nɑt ɪnˈtaɪərli kənˈvɪnst/'),
          ch('A bit of a setback', 'Um pequeno revés (= grande problema)', 'Losing our biggest client is a bit of a setback.', '/ə bɪt əv ə ˈsɛtˌbæk/'),
          ch('Our hands are tied.', 'Estamos de mãos atadas.', 'Be that as it may, our hands are tied.', '/ˈaʊər hændz ɑr taɪd/'),
          ch('Tongue-in-cheek', 'Em tom de brincadeira, irônico', 'His comment was tongue-in-cheek.', '/ˌtʌŋ ɪn ˈtʃik/')
        ],
        exercises: steps({
          recognize: [
            tr(mcq('Oliver says the launch was "not ideal". What does he most likely mean?', ['It went perfectly.', 'It had serious problems.', 'It was slightly late.'], 1, 'PT', 'Understatement: "not ideal" often means quite bad.'), 'O Oliver diz que o lançamento "não foi o ideal". O que ele provavelmente quer dizer?'),
            tr(mcq('Natural Portuguese for Oliver\'s "Be that as it may, our hands are tied":', ['Que assim seja, nossas mãos estão amarradas.', 'Seja como for, estamos de mãos atadas.', 'Pode ser, mas estamos amarrados.'], 1, 'PT', 'Register-equivalent translation, not word-for-word.'), 'Tradução natural da frase do Oliver "Be that as it may, our hands are tied":')
          ],
          build: ord('Build Oliver\'s sentence: "Não estou totalmente convencido do plano."', "I'm not entirely convinced by the plan.", 'PT', 'Understatement for disagreement.'),
          gap: [
            fill('Complete Oliver\'s line: "Losing our biggest client would be a bit of a ___." (revés)', 'setback', 'CO', 'Fixed understatement: a bit of a setback.'),
            lis('That is not ideal', 'PT', 'Understatement.')
          ],
          fix: cor('Losing our biggest client would be a little of a setback.', 'a little', 'a bit', 'CO', 'Fixed understatement: a bit of a setback.'),
          produce: wr('Final challenge: Oliver asks: "How would you describe our launch to the board, the team and a friend?" Write the same bad news in two registers (formal and colloquial).', [['error', 'occurred', 'failed', 'setback', 'not ideal', 'mistake'], ['messed', 'blew', 'tight spot', 'disaster', 'terrible']], 15, 'To the board: an error occurred during the launch. To a friend: honestly, we messed up big time.', 'CO', 'Register shifting.')
        })
      },
      practice: {
        tech: {
          title: 'Decoding a status update',
          context: 'A British engineering lead posts an understated status update; you need to read its real meaning.',
          scene: scene(
            'Engineering lead Fiona posts a status update in the team channel. Developer Igor reads it with a colleague.',
            line('Fiona', "Just a heads-up: we've hit a bit of a snag with the migration.", 'Só um aviso: tivemos um pequeno contratempo com a migração.'),
            line('Fiona', "We're slightly behind schedule, and performance could be better.", 'Estamos um pouco atrasados, e o desempenho poderia ser melhor.'),
            line('Igor', 'Does that mean everything is fine?', 'Isso quer dizer que está tudo bem?'),
            line('Colleague', 'No. It means there is a real problem. We could miss the deadline.', 'Não. Quer dizer que há um problema real. Podemos perder o prazo.'),
            line('Igor', 'And she wrote "interesting approach" about my pull request.', 'E ela escreveu "abordagem interessante" sobre o meu pull request.'),
            line('Colleague', "That's an interesting approach... means she has doubts. Talk to her today.", '"Abordagem interessante"... quer dizer que ela tem dúvidas. Fale com ela hoje.')
          ),
          chunks: [
            ch("We've hit a bit of a snag.", 'Tivemos um pequeno contratempo (= problema sério).', "We've hit a bit of a snag with the migration.", '/wiv hɪt ə bɪt əv ə snæɡ/'),
            ch('Slightly behind schedule', 'Um pouco atrasados (= bem atrasados)', "We're slightly behind schedule.", '/ˈslaɪtli bɪˈhaɪnd ˈskɛdʒul/'),
            ch('It could be better.', 'Poderia ser melhor (= está ruim).', 'Performance could be better.', '/ɪt kʊd bi ˈbɛtər/'),
            ch('Interesting approach', 'Abordagem interessante (= estranha, duvidosa)', "That's an interesting approach.", '/ˈɪntrəstɪŋ əˈproʊtʃ/'),
            ch('Heads-up', 'Aviso prévio', 'Just a heads-up: prod is down.', '/ˈhɛdz ˌʌp/')
          ],
          exercises: steps({
            recognize: [
              tr(mcq('Fiona writes: "We\'ve hit a bit of a snag." What does it most likely mean?', ['Everything is fine.', 'There is a real problem that may cause delays.', 'A tiny cosmetic bug.'], 1, 'PT', 'Understatement.'), 'A Fiona escreve: "We\'ve hit a bit of a snag." O que provavelmente significa?'),
              tr(mcq('Fiona calls Igor\'s code an "interesting approach". Most likely:', ['enthusiastic praise', 'polite doubt', 'no opinion'], 1, 'PT', 'Often signals skepticism.'), 'A Fiona chama o código do Igor de "abordagem interessante". Provavelmente é:')
            ],
            build: ord('Build Fiona\'s sentence: "O desempenho poderia ser melhor."', 'Performance could be better.', 'PT', 'Understatement: it is bad.'),
            gap: [
              fill('Complete Fiona\'s line: "We\'re slightly behind ___." (cronograma)', 'schedule', 'PT', 'Slightly behind schedule = (bem) atrasados.'),
              lis('We are slightly behind schedule', 'PT', 'Understatement.')
            ],
            fix: cor('Just a head-up: we have hit a bit of a snag with the migration.', 'head-up', 'heads-up', 'CO', 'Fixed noun: a heads-up.'),
            produce: wr('Final challenge: Igor asks: "Write a British-style status update about a server that crashed three times today."', [['bit of a snag', 'not ideal', 'could be better', 'slightly', 'setback', 'heads-up']], 10, 'Just a heads-up: the server has hit a bit of a snag. Stability could be better.', 'PT', 'Understatement in a status update.')
          })
        },
        business: {
          title: 'Register shifting in a crisis',
          context: 'The same bad news must be told to your team, to the board and to the regulator.',
          scene: scene(
            'CFO Marina and her deputy, Owen, prepare three versions of the same bad news about late financial reports.',
            line('Owen', 'For the team chat, can I just be honest?', 'No chat da equipe, posso ser só sincero?'),
            line('Marina', "Yes: honestly, we're in a tight spot. But it's not the end of the world.", 'Sim: sinceramente, estamos numa situação difícil. Mas não é o fim do mundo.'),
            line('Owen', 'And for the board?', 'E para o conselho?'),
            line('Marina', 'We are facing significant headwinds this quarter. Market headwinds hurt sales.', 'Estamos enfrentando ventos contrários significativos neste trimestre. Os ventos contrários do mercado prejudicaram as vendas.'),
            line('Owen', 'And for the regulator? Can I say we kind of dropped the ball?', 'E para o órgão regulador? Posso dizer que meio que vacilamos?'),
            line('Marina', 'Never. Write: the company failed to meet its reporting obligations.', 'Nunca. Escreva: a empresa não cumpriu suas obrigações de prestação de informações.')
          ),
          chunks: [
            ch("We're in a tight spot.", 'Estamos numa situação difícil (informal).', "Honestly, we're in a tight spot.", '/wɪr ɪn ə taɪt spɑt/'),
            ch('We are facing significant headwinds.', 'Enfrentamos ventos contrários significativos (formal).', 'We are facing significant headwinds this quarter.', '/wi ɑr ˈfeɪsɪŋ sɪɡˈnɪfɪkənt ˈhɛdˌwɪndz/'),
            ch('The company failed to meet its obligations.', 'A empresa não cumpriu suas obrigações (jurídico).', 'The company failed to meet its reporting obligations.', '/ðə ˈkʌmpəni feɪld tu mit ɪts ˌɑblɪˈɡeɪʃənz/'),
            ch('Not the end of the world', 'Não é o fim do mundo', "It's not the end of the world.", '/nɑt ði ɛnd əv ðə wɜrld/'),
            ch('Headwinds', 'Dificuldades / ventos contrários', 'Market headwinds hurt sales.', '/ˈhɛdˌwɪndz/')
          ],
          exercises: steps({
            recognize: [
              tr(mcq('Which version does Marina choose for the regulator?', ['We kind of dropped the ball.', 'The company failed to meet its reporting obligations.', "We're in a tight spot, guys."], 1, 'CO', 'Legal register: impersonal and precise.'), 'Qual versão a Marina escolhe para o órgão regulador?'),
              tr(mcq('Which version is for the informal team chat?', ["Honestly, we're in a tight spot.", 'The entity is experiencing adverse conditions.', 'Headwinds have been encountered by the organization.'], 0, 'CO', 'Colloquial register.'), 'Qual versão é para o chat informal da equipe?')
            ],
            build: ord('Build Marina\'s sentence: "Não é o fim do mundo."', "It's not the end of the world.", 'CO', 'Colloquial reassurance.'),
            gap: [
              fill('Complete Marina\'s line: "The company failed to meet its reporting ___." (obrigações)', 'obligations', 'CO', 'Legal register.'),
              lis('We are facing significant headwinds this quarter', 'CO', 'Formal register.')
            ],
            fix: cor('We are facing significant headwind this quarter.', 'headwind', 'headwinds', 'CO', 'Fixed plural in this metaphor: headwinds.'),
            produce: wr('Final challenge: Owen asks: "We lost a big contract. Write it for the team (informal) and for the board (formal)."', [['tight spot', 'not the end of the world', 'honestly', 'lost'], ['headwinds', 'failed', 'significant', 'facing']], 15, "Team: honestly, we're in a tight spot. Board: we are facing significant headwinds after losing the contract.", 'CO', 'Register shifting.')
          })
        },
        travel: {
          title: 'Reading between the lines of reviews',
          context: 'You read hotel reviews written with irony and understatement before booking.',
          scene: scene(
            'Friends Camila and Noah read online reviews of a hotel in Lisbon before booking.',
            line('Camila', 'This review says: "The room was... cosy."', 'Esta avaliação diz: "O quarto era... aconchegante."'),
            line('Noah', 'Cosy means tiny. What else?', '"Cosy" quer dizer minúsculo. Que mais?'),
            line('Camila', 'The hotel is in a lively area, and the building is full of character.', 'O hotel fica numa área animada, e o prédio é cheio de personalidade.'),
            line('Noah', 'So it is noisy and old. And the prices?', 'Então é barulhento e velho. E os preços?'),
            line('Camila', 'The minibar is not exactly cheap.', 'O frigobar não é exatamente barato.'),
            line('Noah', 'Ha! It was a tongue-in-cheek review. Let\'s look for another hotel.', 'Rá! Era uma avaliação irônica. Vamos procurar outro hotel.')
          ),
          chunks: [
            ch('Cosy (= tiny)', 'Aconchegante (= minúsculo)', 'The room was... cosy.', '/ˈkoʊzi/'),
            ch('Lively area (= noisy)', 'Área animada (= barulhenta)', 'The hotel is in a lively area.', '/ˈlaɪvli ˈɛriə/'),
            ch('Full of character (= old)', 'Cheio de personalidade (= velho)', 'The building is full of character.', '/fʊl əv ˈkɛrɪktər/'),
            ch('Not exactly cheap', 'Não exatamente barato (= caro)', 'The minibar is not exactly cheap.', '/nɑt ɪɡˈzæktli tʃip/'),
            ch('Tongue-in-cheek review', 'Avaliação irônica', 'It was a tongue-in-cheek review.', '/ˌtʌŋ ɪn ˈtʃik rɪˈvju/')
          ],
          exercises: steps({
            recognize: [
              tr(mcq('The review says the hotel is in a "lively area". What should Camila expect?', ['peace and quiet', 'noise at night', 'a big park'], 1, 'PT', 'Euphemism: lively = noisy.'), 'A avaliação diz que o hotel fica numa "área animada". O que a Camila deve esperar?'),
              tr(mcq('"The minibar is not exactly cheap" means:', ['It is cheap.', 'It is expensive.', 'It is free.'], 1, 'PT', 'Understatement: not exactly cheap = expensive.'), '"O frigobar não é exatamente barato" significa:')
            ],
            build: ord('Build the sentence from the review: "O prédio é cheio de personalidade."', 'The building is full of character.', 'PT', 'Euphemism for old.'),
            gap: [
              fill('Complete the review: "The room was... ___." (aconchegante = minúsculo)', 'cosy', 'PT', 'Euphemism: cosy = tiny.', ['cozy']),
              lis('The building is full of character', 'PT', 'Euphemism for old.')
            ],
            fix: cor('It was a tongue-on-cheek review.', 'tongue-on-cheek', 'tongue-in-cheek', 'CO', 'Fixed idiom: tongue-in-cheek.'),
            produce: wr('Final challenge: Noah asks: "Write a tongue-in-cheek review of a small, old, noisy hotel."', [['cosy', 'cozy', 'lively', 'full of character', 'not exactly', 'charming']], 12, 'The room was cosy, the area was lively, and the building was full of character.', 'PT', 'Euphemism and understatement.')
          })
        },
        academic: {
          title: 'Decoding reviewer politeness',
          context: 'You read reviewers\' comments, which hide strong criticism behind polite language.',
          scene: scene(
            'PhD student Bruna reads the reviews of her first paper with her supervisor, Prof. Hughes.',
            line('Bruna', 'Good news! The reviewer says: "The authors may wish to consider a larger sample." It is optional, right?', 'Boa notícia! O revisor diz: "Os autores talvez queiram considerar uma amostra maior." É opcional, né?'),
            line('Prof. Hughes', 'Not at all. It means: do it.', 'De jeito nenhum. Quer dizer: faça.'),
            line('Bruna', 'He also writes: "It is not entirely clear how the data were coded."', 'Ele também escreve: "Não está totalmente claro como os dados foram codificados."'),
            line('Prof. Hughes', 'That means the method section is confusing. And "the claims are somewhat ambitious" means we overclaimed.', 'Isso quer dizer que a seção de método está confusa. E "as afirmações são um tanto ambiciosas" quer dizer que exageramos.'),
            line('Bruna', 'So the paper needs minor revisions?', 'Então o artigo precisa de pequenas revisões?'),
            line('Prof. Hughes', 'No. The editor asked for major revisions. But it is not a rejection.', 'Não. O editor pediu revisões substanciais. Mas não é uma rejeição.')
          ),
          chunks: [
            ch('The authors may wish to consider...', 'Os autores talvez queiram considerar (= façam isso).', 'The authors may wish to consider a larger sample.', '/ði ˈɔθərz meɪ wɪʃ tu kənˈsɪdər/'),
            ch('It is not entirely clear...', 'Não está totalmente claro (= está confuso).', 'It is not entirely clear how data were coded.', '/ɪt ɪz nɑt ɪnˈtaɪərli klɪr/'),
            ch('Somewhat ambitious', 'Um tanto ambicioso (= exagerado)', 'The claims are somewhat ambitious.', '/ˈsʌmˌwʌt æmˈbɪʃəs/'),
            ch('Minor revisions', 'Pequenas revisões', 'The paper needs minor revisions.', '/ˈmaɪnər rɪˈvɪʒənz/'),
            ch('Major revisions', 'Revisões substanciais', 'The editor asked for major revisions.', '/ˈmeɪdʒər rɪˈvɪʒənz/')
          ],
          exercises: steps({
            recognize: [
              tr(mcq('"The authors may wish to consider a larger sample" really means:', ['Optional idea, ignore it.', 'You should do this.', 'The reviewer is unsure.'], 1, 'PT', 'Polite form of a requirement.'), '"Os autores talvez queiram considerar uma amostra maior" na verdade significa:'),
              tr(mcq('"The claims are somewhat ambitious" means:', ['The claims are well supported.', 'The claims go beyond the evidence.', 'The claims are modest.'], 1, 'PT', 'Understatement for overclaiming.'), '"As afirmações são um tanto ambiciosas" significa:')
            ],
            build: ord('Build Prof. Hughes\'s sentence: "O editor pediu revisões substanciais."', 'The editor asked for major revisions.', 'CO', 'Major revisions = revisões substanciais.'),
            gap: [
              fill('Complete Bruna\'s question: "So the paper needs ___ revisions?" (pequenas)', 'minor', 'CO', 'Minor revisions = pequenas revisões.'),
              lis('The authors may wish to consider a larger sample', 'PT', 'Polite requirement.')
            ],
            fix: cor('It is not entirely clearly how the data were coded.', 'clearly', 'clear', 'SO', 'Adjective after "is": clear.'),
            produce: wr('Final challenge: Prof. Hughes asks: "Write one polite reviewer comment that really means: your conclusion is wrong."', [['may wish', 'not entirely', 'somewhat', 'might', 'perhaps', 'consider'], ['conclusion', 'claims', 'results', 'evidence', 'data']], 10, 'The authors may wish to reconsider whether the evidence fully supports the conclusion.', 'PT', 'Polite academic criticism.')
          })
        },
        pop: {
          title: 'Irony and sarcasm online',
          context: 'You read comments under a viral video and need to tell sarcasm from sincerity.',
          scene: scene(
            'Teenagers Lia and Sam read comments under a viral gaming video.',
            line('Lia', 'Look at this comment: "He beat the game in an hour? Yeah, right."', 'Olha este comentário: "Ele zerou o jogo em uma hora? Ahã, sei."'),
            line('Sam', 'They don\'t believe it. And this one: "You told everyone the ending. Thanks a lot."', 'Eles não acreditam. E este: "Você contou o final para todo mundo. Valeu mesmo."'),
            line('Lia', 'That person is annoyed. Sarcasm.', 'Essa pessoa está irritada. Sarcasmo.'),
            line('Sam', 'The streamer wrote: "Rain on my day off? Oh, great. Just what I needed."', 'O streamer escreveu: "Chuva na minha folga? Ah, ótimo. Era só o que faltava."'),
            line('Lia', 'And his mom is watching the live stream. "The whole family is watching. No pressure!"', 'E a mãe dele está assistindo à live. "A família toda está assistindo. Sem pressão!"'),
            line('Sam', "Honestly, I low-key loved that episode, but don't tell anyone.", 'Sinceramente, eu meio que adorei aquele episódio, mas não conta para ninguém.')
          ),
          chunks: [
            ch('Oh, great. Just what I needed.', 'Ah, ótimo. Era só o que faltava.', 'Rain on my day off? Oh, great. Just what I needed.', '/oʊ ɡreɪt dʒʌst wʌt aɪ ˈnidɪd/'),
            ch('Yeah, right.', 'Ahã, sei. (descrença)', 'He finished it in one day? Yeah, right.', '/jɛə raɪt/'),
            ch('Thanks a lot (sarcastic)', 'Valeu mesmo (irônico)', 'You spoiled the ending. Thanks a lot.', '/θæŋks ə lɑt/'),
            ch('No pressure!', 'Sem pressão! (irônico)', 'The whole family is watching. No pressure!', '/noʊ ˈprɛʃər/'),
            ch('Low-key', 'Discretamente / meio que', 'I low-key loved that episode.', '/ˈloʊ ˈki/')
          ],
          exercises: steps({
            recognize: [
              tr(mcq('"You told everyone the ending. Thanks a lot." The commenter is:', ['grateful', 'annoyed (sarcastic)', 'confused'], 1, 'PT', 'Sarcasm.'), '"Você contou o final para todo mundo. Valeu mesmo." Quem comentou está:'),
              tr(mcq('"He beat the game in an hour? Yeah, right." means:', ['I believe it.', "I don't believe it.", "I'm impressed."], 1, 'PT', '"Yeah, right" = disbelief.'), '"Ele zerou o jogo em uma hora? Ahã, sei." significa:')
            ],
            build: ord('Build the streamer\'s sentence: "Ah, ótimo. Era só o que faltava."', 'Oh, great. Just what I needed.', 'PT', 'Sarcasm.'),
            gap: [
              fill('Complete the mom\'s line: "The whole family is watching. No ___!"', 'pressure', 'PT', 'Ironic "no pressure".'),
              lis('Oh great just what I needed', 'PT', 'Sarcasm.')
            ],
            fix: cor("Honestly, I high-key loved that episode, but don't tell anyone.", 'high-key', 'low-key', 'CO', 'Low-key = secretly/somewhat.'),
            produce: wr('Final challenge: Sam asks: "Your bus is late again and it is raining. Write a sarcastic post."', [['oh, great', 'great', 'thanks a lot', 'yeah, right', 'no pressure', 'just what i needed', 'perfect']], 8, 'Late bus and rain? Oh, great. Just what I needed today.', 'PT', 'Sarcasm.')
          })
        }
      }
    },
    // ───────────────────────── C2.4 ─────────────────────────
    {
      code: 'C2.4',
      title: 'Rhetoric, critical argumentation and fallacies',
      recap: '<strong>Straw man</strong> (distorce o argumento), <strong>false dichotomy</strong> (só duas opções), <strong>begging the question</strong> (conclusão na premissa), <strong>cherry-picking</strong> (só os dados convenientes).',
      core: {
        title: 'Dismantle arguments with elegance',
        context: 'You deconstruct opposing arguments elegantly in debates, reviews and negotiations.',
        scene: scene(
          'In a televised debate about remote work, economist Dr. Rocha answers a CEO, Mr. Blake.',
          line('Mr. Blake', 'Either we bring everyone back to the office or the company dies.', 'Ou trazemos todo mundo de volta ao escritório, ou a empresa morre.'),
          line('Dr. Rocha', 'This is a false dichotomy. There are hybrid options.', 'Isso é uma falsa dicotomia. Há opções híbridas.'),
          line('Mr. Blake', 'So you think nobody should ever see their colleagues!', 'Então você acha que ninguém deveria nunca ver os colegas!'),
          line('Dr. Rocha', "With respect, that's a straw man of my position. And you're cherry-picking the data from one quarter.", 'Com respeito, isso é um espantalho da minha posição. E você está escolhendo só os dados de um trimestre.'),
          line('Mr. Blake', 'Productivity fell last spring. Remote work caused it.', 'A produtividade caiu na primavera passada. O trabalho remoto causou isso.'),
          line('Dr. Rocha', 'While I take your point, it does not necessarily follow that remote work caused it. That argument rests on the assumption that demand is stable.', 'Embora eu entenda seu argumento, não se segue necessariamente que o trabalho remoto tenha causado isso. Esse argumento se apoia na premissa de que a demanda é estável.')
        ),
        contrast: 'Naming a fallacy politely is a C2 skill. <strong>Straw man</strong>: misrepresenting the other side to attack it (<em>"That\'s not quite what I argued..."</em>). <strong>False dichotomy</strong>: presenting only two options (<em>"This is a false choice; there are other options"</em>). <strong>Begging the question</strong>: assuming the conclusion in the premise (in everyday speech it also means "raising the question", but in logic it is circular reasoning). <strong>Cherry-picking</strong>: citing only favorable data. <strong>Ad hominem</strong>: attacking the person, not the idea. Useful frames: <em>"While I take your point, ..."</em>, <em>"That argument rests on the assumption that..."</em>, <em>"It doesn\'t necessarily follow that..."</em>',
        chunks: [
          ch("That's a straw man.", 'Isso é um espantalho (distorção).', "With respect, that's a straw man of my position.", '/ðæts ə strɔ mæn/'),
          ch('This is a false dichotomy.', 'É uma falsa dicotomia.', 'Growth or quality? This is a false dichotomy.', '/ðɪs ɪz ə fɔls daɪˈkɑtəmi/'),
          ch("You're cherry-picking the data.", 'Você está escolhendo só os dados convenientes.', "You're cherry-picking the data from one quarter.", '/jʊr ˈtʃɛri ˌpɪkɪŋ ðə ˈdeɪtə/'),
          ch('It does not necessarily follow that...', 'Não se segue necessariamente que...', 'It does not necessarily follow that prices will fall.', '/ɪt dʌz nɑt ˌnɛsəˈsɛrəli ˈfɑloʊ ðæt/'),
          ch('That argument rests on the assumption that...', 'Esse argumento se apoia na premissa de que...', 'That argument rests on the assumption that demand is stable.', '/ðæt ˈɑrɡjəmənt rɛsts ɑn ði əˈsʌmpʃən ðæt/'),
          ch('While I take your point...', 'Embora eu entenda seu argumento...', 'While I take your point, the evidence is thin.', '/waɪl aɪ teɪk jɔr pɔɪnt/')
        ],
        exercises: steps({
          recognize: [
            tr(mcq('Mr. Blake says: "Either we bring everyone back to the office or the company dies." This is:', ['cherry-picking', 'a false dichotomy', 'ad hominem'], 1, 'CO', 'Only two options are presented.'), 'O Mr. Blake diz: "Ou trazemos todo mundo de volta ao escritório, ou a empresa morre." Isso é:'),
            tr(mcq('Mr. Blake says: "So you think nobody should ever see their colleagues!" This is:', ['a straw man', 'begging the question', 'a valid inference'], 0, 'CO', 'The position is distorted to be attacked.'), 'O Mr. Blake diz: "Então você acha que ninguém deveria nunca ver os colegas!" Isso é:')
          ],
          build: ord('Build Dr. Rocha\'s sentence: "Isso é uma falsa dicotomia."', 'This is a false dichotomy.', 'CO', 'Naming the fallacy.'),
          gap: [
            fill('Complete Dr. Rocha\'s line: "It does not necessarily ___ that remote work caused it."', 'follow', 'CO', 'It does not (necessarily) follow that...'),
            lis('That argument rests on the assumption that demand is stable', 'CO', 'Exposing a hidden premise.')
          ],
          fix: cor('While I take your argument, it does not necessarily follow that remote work caused it.', 'argument', 'point', 'CO', 'Fixed phrase: I take your point.'),
          produce: wr('Final challenge: Mr. Blake says: "Young people don\'t want to work hard anymore. My nephew quit his job." Counter the argument elegantly.', [['take your point', 'necessarily follow', 'assumption', 'anecdotal', 'generalization', 'cherry-picking', 'straw man']], 15, 'While I take your point, one nephew is anecdotal evidence, and it does not necessarily follow that a whole generation is lazy.', 'CO', 'Concede, then expose the flaw.')
        })
      },
      practice: {
        tech: {
          title: 'Architecture debate',
          context: 'In an architecture review, a colleague argues poorly for rewriting everything.',
          scene: scene(
            'In an architecture review, Kai wants to rewrite the whole system. Tech lead Beatriz disagrees.',
            line('Kai', 'Netflix uses microservices and succeeded, so we must rewrite everything too. Rewrite or die!', 'A Netflix usa microsserviços e deu certo, então temos que reescrever tudo também. Reescrever ou morrer!'),
            line('Beatriz', 'Rewrite or die is a false choice; we can refactor. And those success stories show survivorship bias.', '"Reescrever ou morrer" é uma falsa escolha; podemos refatorar. E essas histórias de sucesso mostram viés de sobrevivência.'),
            line('Kai', 'But my benchmark shows the new framework is faster.', 'Mas o meu benchmark mostra que o framework novo é mais rápido.'),
            line('Beatriz', 'One benchmark is anecdotal evidence.', 'Um benchmark é evidência anedótica.'),
            line('Kai', 'Teams that switched had faster builds and fewer bugs!', 'Equipes que trocaram tiveram builds mais rápidos e menos bugs!'),
            line('Beatriz', 'Faster builds and fewer bugs? Correlation is not causation. The burden of proof is on the new proposal.', 'Builds mais rápidos e menos bugs? Correlação não é causalidade. O ônus da prova é da nova proposta.')
          ),
          chunks: [
            ch('Rewrite or die is a false choice.', '"Reescrever ou morrer" é uma falsa escolha.', 'Rewrite or die is a false choice; we can refactor.', '/ˈriˌraɪt ɔr daɪ ɪz ə fɔls tʃɔɪs/'),
            ch('Survivorship bias', 'Viés de sobrevivência', 'Those success stories show survivorship bias.', '/sərˈvaɪvərˌʃɪp ˈbaɪəs/'),
            ch('Anecdotal evidence', 'Evidência anedótica', 'One benchmark is anecdotal evidence.', '/ˌænɪkˈdoʊtəl ˈɛvɪdəns/'),
            ch('Correlation is not causation.', 'Correlação não é causalidade.', 'Faster builds and fewer bugs? Correlation is not causation.', '/ˌkɔrəˈleɪʃən ɪz nɑt kɔˈzeɪʃən/'),
            ch('Burden of proof', 'Ônus da prova', 'The burden of proof is on the new proposal.', '/ˈbɜrdən əv pruf/')
          ],
          exercises: steps({
            recognize: tr(mcq('Kai says: "Netflix uses microservices and succeeded, so we must too." Main flaw:', ['survivorship bias / weak analogy', 'straw man', 'hedging'], 0, 'CO', 'Only successful cases are considered.'), 'O Kai diz: "A Netflix usa microsserviços e deu certo, então temos que usar também." Principal falha:'),
            build: ord('Build Beatriz\'s sentence: "O ônus da prova é da nova proposta."', 'The burden of proof is on the new proposal.', 'CO', 'Burden of proof = ônus da prova.'),
            gap: [
              fill('Complete Beatriz\'s line: "Correlation is not ___."', 'causation', 'CO', 'Classic principle.'),
              lis('Rewrite or die is a false choice', 'CO', 'False dichotomy.')
            ],
            fix: cor('One benchmark is anecdotic evidence.', 'anecdotic', 'anecdotal', 'CO', 'Correct form: anecdotal.'),
            produce: wr('Final challenge: Kai says: "Every company that uses our language grows fast, so our language causes growth." Counter it.', [['correlation', 'causation', 'survivorship', 'anecdotal', 'burden of proof', 'necessarily follow']], 10, 'Correlation is not causation; that claim also shows survivorship bias.', 'CO', 'Name the fallacy.')
          })
        },
        business: {
          title: 'Countering a pitch',
          context: 'An investor dismisses your proposal with weak arguments; you counter calmly.',
          scene: scene(
            'Founder Laís pitches a loyalty program to an investor, Mr. Crane, who pushes back.',
            line('Mr. Crane', 'So you want to give everything away for free?', 'Então você quer dar tudo de graça?'),
            line('Laís', "With respect, that's not what I proposed. Let me reframe the issue in terms of risk.", 'Com respeito, não foi isso que propus. Deixe-me reformular a questão em termos de risco.'),
            line('Mr. Crane', 'If we give one discount, soon we will give everything away. One discount leads to bankruptcy.', 'Se dermos um desconto, logo vamos dar tudo. Um desconto leva à falência.'),
            line('Laís', 'That is a slippery slope. And "all loyalty programs fail" is a sweeping generalization.', 'Isso é uma ladeira escorregadia. E "todos os programas de fidelidade fracassam" é uma generalização ampla.'),
            line('Mr. Crane', 'What about last year\'s pilot?', 'E o piloto do ano passado?'),
            line('Laís', "The pilot ended in January. That's a moot point now.", 'O piloto terminou em janeiro. Isso é uma questão irrelevante agora.')
          ),
          chunks: [
            ch("With respect, that's not what I proposed.", 'Com respeito, não foi isso que propus.', "With respect, that's not what I proposed.", '/wɪð rɪˈspɛkt ðæts nɑt wʌt aɪ prəˈpoʊzd/'),
            ch('Let me reframe the issue.', 'Deixe-me reformular a questão.', 'Let me reframe the issue in terms of risk.', '/lɛt mi riˈfreɪm ði ˈɪʃu/'),
            ch('Sweeping generalization', 'Generalização ampla', "That's a sweeping generalization.", '/ˈswipɪŋ ˌdʒɛnərələˈzeɪʃən/'),
            ch('Slippery slope', 'Ladeira escorregadia', 'One discount leads to bankruptcy? That is a slippery slope.', '/ˈslɪpəri sloʊp/'),
            ch('Moot point', 'Questão irrelevante (já resolvida)', "That's a moot point now.", '/mut pɔɪnt/')
          ],
          exercises: steps({
            recognize: tr(mcq('Mr. Crane says: "If we give one discount, soon we will give everything away." This is:', ['a slippery slope', 'cherry-picking', 'a valid forecast'], 0, 'CO', 'An unjustified chain of consequences.'), 'O Mr. Crane diz: "Se dermos um desconto, logo vamos dar tudo." Isso é:'),
            build: ord('Build Laís\'s sentence: "Deixe-me reformular a questão em termos de risco."', 'Let me reframe the issue in terms of risk.', 'CO', 'Reframing.'),
            gap: [
              fill('Complete Laís\'s line: "With respect, that\'s not what I ___." (propus)', 'proposed', 'CO', 'Answering a straw man.'),
              lis('That is a slippery slope', 'CO', 'Slippery slope = ladeira escorregadia.')
            ],
            fix: cor("The pilot ended in January. That's a mute point now.", 'mute', 'moot', 'CO', 'Moot point = irrelevant/academic.'),
            produce: wr('Final challenge: Mr. Crane says: "Startups from Brazil never scale." Counter him calmly.', [['with respect', 'sweeping', 'generalization', 'reframe', 'necessarily', 'evidence']], 10, "With respect, that's a sweeping generalization; several Brazilian startups have scaled globally.", 'CO', 'Calm counter-argument.')
          })
        },
        travel: {
          title: 'Debating overtourism',
          context: 'At a tourism forum, you counter simplistic arguments about overtourism.',
          scene: scene(
            'At a tourism forum in Barcelona, councillor Mr. Puig and researcher Elena debate cruise ships.',
            line('Mr. Puig', 'Overtourism hurts residents. Either we ban cruise ships or the city dies.', 'O excesso de turismo prejudica os moradores. Ou proibimos os navios de cruzeiro, ou a cidade morre.'),
            line('Elena', '"Either ban tourists or lose the city" is a false dichotomy.', '"Ou proíbe turistas ou perde a cidade" é uma falsa dicotomia.'),
            line('Elena', "Let's not oversimplify the issue; there are many factors.", 'Não vamos simplificar demais a questão; há muitos fatores.'),
            line('Mr. Puig', 'So what do you suggest?', 'Então o que você sugere?'),
            line('Elena', 'We need a nuanced policy. Sustainable tourism needs local input.', 'Precisamos de uma política com nuances. O turismo sustentável precisa da participação local.')
          ),
          chunks: [
            ch('Either ban tourists or lose the city.', 'Ou proíbe turistas ou perde a cidade.', '"Either ban tourists or lose the city" is a false dichotomy.', '/ˈiðər bæn ˈtʊrɪsts ɔr luz ðə ˈsɪti/'),
            ch('Sustainable tourism', 'Turismo sustentável', 'Sustainable tourism needs local input.', '/səˈsteɪnəbəl ˈtʊrɪzəm/'),
            ch('Overtourism', 'Excesso de turismo', 'Overtourism hurts residents.', '/ˌoʊvərˈtʊrɪzəm/'),
            ch('Oversimplify', 'Simplificar demais', "Let's not oversimplify the issue.", '/ˌoʊvərˈsɪmpləˌfaɪ/'),
            ch('Nuanced', 'Matizado, com nuances', 'We need a nuanced policy.', '/ˈnuˌɑnst/')
          ],
          exercises: steps({
            recognize: tr(mcq('Mr. Puig says: "Either we ban cruise ships or the city dies." This is:', ['a false dichotomy', 'a nuanced view', 'cherry-picking'], 0, 'CO', 'Two extreme options only.'), 'O Mr. Puig diz: "Ou proibimos os navios de cruzeiro, ou a cidade morre." Isso é:'),
            build: ord('Build Elena\'s sentence: "O turismo sustentável precisa da participação local."', 'Sustainable tourism needs local input.', 'CO', 'Key term.'),
            gap: [
              fill('Complete Elena\'s line: "Let\'s not ___ the issue; there are many factors." (simplificar demais)', 'oversimplify', 'CO', 'Oversimplify.', ['oversimplify']),
              lis('Overtourism hurts residents', 'CO', 'Overtourism = excesso de turismo.')
            ],
            fix: cor('We need a nuance policy.', 'nuance', 'nuanced', 'CO', 'Adjective: nuanced.'),
            produce: wr('Final challenge: Mr. Puig asks: "What should a city do about overtourism?" Give a nuanced answer and reject a false choice.', [['nuanced', 'sustainable', 'false dichotomy', 'oversimplify', 'local input', 'balance']], 12, 'Banning tourists is not the only option; a nuanced plan with local input can make tourism sustainable.', 'CO', 'Nuanced position.')
          })
        },
        academic: {
          title: 'Critical review of a paper',
          context: 'You write a critical review of a paper that overreaches its evidence.',
          scene: scene(
            'Peer reviewers Dr. Moss and Dr. Freitas discuss a weak paper on school success.',
            line('Dr. Moss', 'The authors write: "Our method is reliable because it produces reliable results."', 'Os autores escrevem: "Nosso método é confiável porque produz resultados confiáveis."'),
            line('Dr. Freitas', 'That is circular reasoning. Defining success as growth and then proving growth begs the question.', 'Isso é raciocínio circular. Definir sucesso como crescimento e depois provar o crescimento é uma petição de princípio.'),
            line('Dr. Moss', 'And the authors overgeneralize from a single school.', 'E os autores generalizam demais a partir de uma única escola.'),
            line('Dr. Freitas', 'Agreed. The claim about national policy is unwarranted given the sample.', 'Concordo. A afirmação sobre política nacional é injustificada, dada a amostra.'),
            line('Dr. Moss', 'They only report the good years, too. Selective reporting weakens the paper.', 'Eles também só relatam os anos bons. O relato seletivo enfraquece o artigo.')
          ),
          chunks: [
            ch('The conclusion begs the question.', 'A conclusão é circular.', 'Defining success as growth and then proving growth begs the question.', '/ðə kənˈkluʒən bɛɡz ðə ˈkwɛstʃən/'),
            ch('Selective reporting', 'Relato seletivo', 'Selective reporting weakens the paper.', '/sɪˈlɛktɪv rɪˈpɔrtɪŋ/'),
            ch('Overgeneralize from...', 'Generalizar demais a partir de...', 'The authors overgeneralize from one school.', '/ˌoʊvərˈdʒɛnərəˌlaɪz frʌm/'),
            ch('Unwarranted', 'Injustificado', 'This claim is unwarranted.', '/ʌnˈwɔrəntɪd/'),
            ch('Circular reasoning', 'Raciocínio circular', 'This is circular reasoning.', '/ˈsɜrkjələr ˈrizənɪŋ/')
          ],
          exercises: steps({
            recognize: tr(mcq('"Our method is reliable because it produces reliable results." This is:', ['circular reasoning (begging the question)', 'a false dichotomy', 'a straw man'], 0, 'CO', 'The conclusion is assumed in the premise.'), '"Nosso método é confiável porque produz resultados confiáveis." Isso é:'),
            build: ord('Build Dr. Moss\'s sentence: "O relato seletivo enfraquece o artigo."', 'Selective reporting weakens the paper.', 'CO', 'Cherry-picking in research.'),
            gap: [
              fill('Complete Dr. Moss\'s line: "And the authors ___ from a single school." (generalizam demais)', 'overgeneralize', 'CO', 'Overgeneralize from.', ['overgeneralise']),
              lis('That is circular reasoning', 'CO', 'Circular reasoning = raciocínio circular.')
            ],
            fix: cor('The claim about national policy is unwarrant given the sample.', 'unwarrant', 'unwarranted', 'CO', 'Adjective: unwarranted.'),
            produce: wr('Final challenge: Dr. Freitas asks: "Write one sentence for the review explaining the main weakness of the paper."', [['unwarranted', 'overgeneralize', 'selective', 'circular', 'begs the question', 'sample']], 12, 'The conclusions are unwarranted, as the authors overgeneralize from a single school.', 'CO', 'Critical review language.')
          })
        },
        pop: {
          title: 'Winning an online debate',
          context: 'A heated online thread about a movie franchise is full of fallacies.',
          scene: scene(
            'In an online thread about a superhero franchise, fans Duda and Max argue.',
            line('Max', "Here's my hot take: the sequel is better than the original.", 'Aqui vai minha opinião polêmica: a sequência é melhor que o original.'),
            line('Duda', 'You only like this movie because you are a teenager.', 'Você só gosta desse filme porque é adolescente.'),
            line('Max', 'Please attack the argument, not the person. And bringing up another movie is whataboutism.', 'Por favor, ataque o argumento, não a pessoa. E trazer outro filme para a conversa é desviar do assunto.'),
            line('Duda', 'OK. It made less money at the box office. And it won no awards.', 'Tá. Rendeu menos na bilheteria. E não ganhou nenhum prêmio.'),
            line('Max', "First you said box office, now awards. You're moving the goalposts.", 'Primeiro você falou de bilheteria, agora de prêmios. Você está mudando as regras no meio do jogo.'),
            line('Duda', "Fair point, I hadn't thought of that.", 'Ponto válido, eu não tinha pensado nisso.')
          ),
          chunks: [
            ch("That's whataboutism.", 'Isso é "e o fulano?" (desviar o assunto).', 'Bringing up another movie is whataboutism.', '/ðæts ˈwʌtəˌbaʊtɪzəm/'),
            ch('Moving the goalposts', 'Mudar as regras no meio do jogo', "You're moving the goalposts now.", '/ˈmuvɪŋ ðə ˈɡoʊlˌpoʊsts/'),
            ch('Attack the argument, not the person', 'Ataque o argumento, não a pessoa', 'Please attack the argument, not the person.', '/əˈtæk ði ˈɑrɡjəmənt nɑt ðə ˈpɜrsən/'),
            ch('Hot take', 'Opinião polêmica', "Here's my hot take: the sequel is better.", '/hɑt teɪk/'),
            ch('Fair point', 'Ponto válido', "Fair point, I hadn't thought of that.", '/fɛr pɔɪnt/')
          ],
          exercises: steps({
            recognize: tr(mcq('Duda says: "You only like this movie because you are a teenager." This is:', ['ad hominem', 'cherry-picking', 'a fair point'], 0, 'CO', 'Attacks the person, not the argument.'), 'A Duda diz: "Você só gosta desse filme porque é adolescente." Isso é:'),
            build: ord('Build Max\'s sentence: "Por favor, ataque o argumento, não a pessoa."', 'Please attack the argument, not the person.', 'CO', 'Anti ad hominem.'),
            gap: [
              fill('Complete Max\'s line: "First you said box office, now awards. You\'re moving the ___."', 'goalposts', 'CO', 'Moving the goalposts.'),
              lis('Here is my hot take the sequel is better than the original', 'CO', 'Hot take = opinião polêmica.')
            ],
            fix: cor("Fair spot, I hadn't thought of that.", 'spot', 'point', 'CO', 'Fixed phrase: fair point.'),
            produce: wr('Final challenge: Max writes: "Your favourite series is terrible because only kids watch it." Reply and name the fallacy.', [['ad hominem', 'attack the argument', 'goalposts', 'whataboutism', 'generalization']], 10, "That's ad hominem; please attack the argument, not the people who watch it.", 'CO', 'Name the fallacy politely.')
          })
        }
      }
    },
    // ───────────────────────── C2.5 ─────────────────────────
    {
      code: 'C2.5',
      title: 'Synthesis and expert-level production',
      recap: 'Expert texts: <strong>claim → concession → rebuttal → evidence → implication</strong>. Tools: <em>Admittedly...</em>, <em>That said...</em>, <em>On balance...</em>, <em>It remains to be seen whether...</em>',
      core: {
        title: 'Write like a senior expert',
        context: 'You write strategic opinions, analytical essays and complex negotiation positions without losing nuance between Portuguese thought and native English expression.',
        scene: scene(
          'Senior consultant Dr. Prado reviews a board memo on AI in auditing with her junior colleague, Tom.',
          line('Tom', 'My memo starts with three paragraphs of context. Is that OK?', 'Meu memorando começa com três parágrafos de contexto. Tudo bem?'),
          line('Dr. Prado', 'Start with the claim: this is arguably the biggest shift in decades. AI will reshape auditing.', 'Comece pela tese: esta é possivelmente a maior mudança em décadas. A IA vai remodelar a auditoria.'),
          line('Dr. Prado', 'Then concede: admittedly, the tools are still immature. That said, adoption is accelerating across the sector.', 'Depois faça a concessão: é verdade que as ferramentas ainda são imaturas. Dito isso, a adoção está acelerando no setor.'),
          line('Tom', 'And the new regulation?', 'E a nova regulação?'),
          line('Dr. Prado', 'It remains to be seen whether regulation will keep up. The policy is ostensibly about safety.', 'Resta saber se a regulação vai acompanhar. A política é aparentemente sobre segurança.'),
          line('Dr. Prado', 'Finish with the implication: on balance, the benefits outweigh the risks. The gains outweigh the costs.', 'Termine com a implicação: pesando tudo, os benefícios superam os riscos. Os ganhos superam os custos.')
        ),
        contrast: 'Portuguese expert texts often build up long context before the point. English expert writing is <strong>claim-first</strong> and moves in clear steps: <strong>claim</strong> (<em>AI will reshape auditing</em>) → <strong>concession</strong> (<em>Admittedly, the tools are immature</em>) → <strong>rebuttal</strong> (<em>That said, adoption is accelerating</em>) → <strong>evidence</strong> → <strong>implication</strong> (<em>On balance, firms should invest now</em>). Precision markers: <em>arguably, ostensibly, to a large extent, it remains to be seen whether</em>. Avoid "translationese" like <em>"It is important to emphasize that..."</em> stacked on every paragraph.',
        chunks: [
          ch('Admittedly, ...', 'É verdade que... (concessão)', 'Admittedly, the tools are still immature.', '/ədˈmɪtɪdli/'),
          ch('That said, ...', 'Dito isso, ...', 'That said, adoption is accelerating.', '/ðæt sɛd/'),
          ch('On balance, ...', 'Pesando tudo, ...', 'On balance, the benefits outweigh the risks.', '/ɑn ˈbæləns/'),
          ch('It remains to be seen whether...', 'Resta saber se...', 'It remains to be seen whether regulation will keep up.', '/ɪt rɪˈmeɪnz tu bi sin ˈwɛðər/'),
          ch('Arguably', 'Possivelmente / pode-se argumentar que', 'This is arguably the biggest shift in decades.', '/ˈɑrɡjuəbli/'),
          ch('Ostensibly', 'Aparentemente (na superfície)', 'The policy is ostensibly about safety.', '/ɑˈstɛnsəbli/'),
          ch('Outweigh', 'Superar (em peso)', 'The gains outweigh the costs.', '/aʊtˈweɪ/')
        ],
        exercises: steps({
          recognize: [
            tr(mcq('Which marker does Dr. Prado use to open the concession?', ['Admittedly,', 'Firstly,', 'In conclusion,'], 0, 'CO', 'Admittedly introduces a concession.'), 'Que marcador a Dr. Prado usa para abrir a concessão?'),
            tr(mcq('Dr. Prado says the policy is "ostensibly about safety". What does she suggest?', ['It is clearly about safety.', 'It seems to be about safety, but maybe it is not.', 'It is against safety.'], 1, 'CO', 'Ostensibly = apparently, on the surface.'), 'A Dr. Prado diz que a política é "aparentemente sobre segurança". O que ela sugere?')
          ],
          build: ord('Build Dr. Prado\'s sentence: "Dito isso, a adoção está acelerando no setor."', 'That said, adoption is accelerating across the sector.', 'SO', 'That said + rebuttal.'),
          gap: [
            fill('Complete Dr. Prado\'s line: "It remains to be ___ whether regulation will keep up."', 'seen', 'CO', 'It remains to be seen whether...'),
            lis('On balance the benefits outweigh the risks', 'CO', 'Expert conclusion.')
          ],
          fix: cor('The gains overweigh the costs.', 'overweigh', 'outweigh', 'CO', 'Outweigh = be greater than.'),
          produce: wr('Final challenge: Dr. Prado asks: "Should our company allow remote work? Give me a short expert opinion: claim, concession, rebuttal, conclusion."', [['admittedly', 'that said', 'although', 'while'], ['on balance', 'ultimately', 'arguably', 'remains to be seen']], 25, 'Remote work arguably improves focus. Admittedly, it can weaken team culture. That said, regular meetings solve most of that. On balance, a hybrid model seems the best option.', 'CO', 'Claim → concession → rebuttal → implication.')
        })
      },
      practice: {
        tech: {
          title: 'Strategic technology opinion',
          context: 'The board asks for your written opinion on adopting AI coding assistants company-wide.',
          scene: scene(
            'CTO Rebeca drafts her opinion for the board on AI coding assistants with her deputy, Hugo.',
            line('Hugo', 'Should we just say AI is good and we must use it everywhere now?', 'Devemos só dizer que a IA é boa e temos que usá-la em tudo agora?'),
            line('Rebeca', 'No. Early data show productivity gains of 20%, but the trade-off is speed versus control.', 'Não. Os primeiros dados mostram ganhos de produtividade de 20%, mas a troca é velocidade versus controle.'),
            line('Rebeca', 'Admittedly, vendor lock-in is a real risk. That said, adoption is accelerating.', 'É verdade que a dependência de fornecedor é um risco real. Dito isso, a adoção está acelerando.'),
            line('Hugo', 'So what is our recommendation?', 'Então qual é a nossa recomendação?'),
            line('Rebeca', 'We need a governance framework first. I recommend a phased rollout.', 'Precisamos primeiro de uma estrutura de governança. Recomendo uma implantação em fases.'),
            line('Rebeca', 'On balance, a phased rollout under a clear governance framework seems the most prudent course.', 'Pesando tudo, uma implantação em fases sob uma estrutura de governança clara parece o caminho mais prudente.')
          ),
          chunks: [
            ch('Productivity gains', 'Ganhos de produtividade', 'Early data show productivity gains of 20%.', '/ˌproʊdʌkˈtɪvəti ɡeɪnz/'),
            ch('Governance framework', 'Estrutura de governança', 'We need a governance framework first.', '/ˈɡʌvərnəns ˈfreɪmˌwɜrk/'),
            ch('Vendor lock-in', 'Dependência de fornecedor', 'Vendor lock-in is a real risk.', '/ˈvɛndər ˈlɑkˌɪn/'),
            ch('Phased rollout', 'Implantação em fases', 'I recommend a phased rollout.', '/feɪzd ˈroʊlˌaʊt/'),
            ch('Trade-off', 'Compromisso / troca', 'The trade-off is speed versus control.', '/ˈtreɪdˌɔf/')
          ],
          exercises: steps({
            recognize: tr(mcq('Which sentence does Rebeca choose as her final recommendation?', ['AI is good, we must use it everywhere now.', 'On balance, a phased rollout under a clear governance framework seems the most prudent course.', 'Maybe AI, maybe not, who knows.'], 1, 'CO', 'Claim + hedge + structure.'), 'Que frase a Rebeca escolhe como recomendação final?'),
            build: ord('Build Rebeca\'s sentence: "Recomendo uma implantação em fases."', 'I recommend a phased rollout.', 'CO', 'Phased rollout.'),
            gap: [
              fill('Complete Rebeca\'s line: "Admittedly, vendor ___ is a real risk." (dependência)', 'lock-in', 'CO', 'Vendor lock-in.'),
              lis('Early data show productivity gains of 20%', 'CO', 'Productivity gains = ganhos de produtividade.')
            ],
            fix: cor('That saying, adoption is accelerating.', 'saying', 'said', 'CO', 'Fixed phrase: That said.'),
            produce: wr('Final challenge: Hugo asks: "Should we move all our servers to the cloud? Give me your expert view in three sentences."', [['admittedly', 'that said', 'on balance', 'trade-off', 'arguably'], ['recommend', 'phased', 'rollout', 'governance', 'risk']], 20, 'Admittedly, the cloud brings vendor lock-in. That said, the productivity gains are clear. On balance, I recommend a phased rollout.', 'CO', 'Expert recommendation.')
          })
        },
        business: {
          title: 'Negotiation position paper',
          context: 'You draft your company\'s position for a complex merger negotiation.',
          scene: scene(
            'Before a merger negotiation, CEO Mr. Grant and strategy director Paula define their position.',
            line('Paula', 'Our position rests on three pillars: data, people and price.', 'Nossa posição se apoia em três pilares: dados, pessoas e preço.'),
            line('Mr. Grant', 'What can we give up?', 'Do que podemos abrir mão?'),
            line('Paula', 'Data ownership is non-negotiable; we are, however, prepared to concede on timing.', 'A propriedade dos dados é inegociável; estamos, porém, dispostos a ceder no prazo.'),
            line('Mr. Grant', 'And the price?', 'E o preço?'),
            line('Paula', 'Our walk-away point is a 20% premium.', 'Nosso ponto de desistência é um ágio de 20%.'),
            line('Paula', 'The synergies are ostensibly large, but the integration costs are unclear.', 'As sinergias são aparentemente grandes, mas os custos de integração não estão claros.')
          ),
          chunks: [
            ch('Our position rests on three pillars.', 'Nossa posição se apoia em três pilares.', 'Our position rests on three pillars.', '/ˈaʊər pəˈzɪʃən rɛsts ɑn θri ˈpɪlərz/'),
            ch('Non-negotiable', 'Inegociável', 'Data ownership is non-negotiable.', '/ˌnɑnnɪˈɡoʊʃiəbəl/'),
            ch('We are prepared to concede...', 'Estamos dispostos a ceder...', 'We are prepared to concede on timing.', '/wi ɑr prɪˈpɛrd tu kənˈsid/'),
            ch('Walk-away point', 'Ponto de desistência', 'Our walk-away point is a 20% premium.', '/ˈwɔk əˌweɪ pɔɪnt/'),
            ch('Synergies', 'Sinergias', 'The synergies are ostensibly large.', '/ˈsɪnərdʒiz/')
          ],
          exercises: steps({
            recognize: tr(mcq('How does Paula phrase the firm limit?', ['We maybe do not want to lose data ownership.', 'Data ownership is non-negotiable; we are, however, prepared to concede on timing.', 'Data is ours, period.'], 1, 'CO', 'Firm + concession.'), 'Como a Paula formula o limite firme?'),
            build: ord('Build Paula\'s sentence: "Nossa posição se apoia em três pilares."', 'Our position rests on three pillars.', 'CO', 'Structured position.'),
            gap: [
              fill('Complete Paula\'s line: "The synergies are ___ large, but the integration costs are unclear." (aparentemente)', 'ostensibly', 'CO', 'Ostensibly = apparently (but maybe not).', ['apparently', 'seemingly']),
              lis('Our walk away point is a 20% premium', 'CO', 'Walk-away point = ponto de desistência.')
            ],
            fix: cor('We are prepared to concede in timing.', 'in', 'on', 'CO', 'Concede on (a point).'),
            produce: wr('Final challenge: Mr. Grant asks: "Write our position on salaries for the merger: one firm limit and one concession."', [['non-negotiable', 'walk-away', 'rests on', 'pillars'], ['prepared to concede', 'concede', 'however', 'flexible']], 15, 'Current salaries are non-negotiable; however, we are prepared to concede on the timing of bonuses.', 'CO', 'Firm limit + concession.')
          })
        },
        travel: {
          title: 'Tourism policy brief',
          context: 'You write a policy brief for a city council on short-term rentals.',
          scene: scene(
            'Policy adviser Joana presents a brief on short-term rentals to a city councillor, Mr. Hart.',
            line('Mr. Hart', 'Residents are angry. Should we ban all rentals now?', 'Os moradores estão com raiva. Devemos proibir todos os aluguéis agora?'),
            line('Joana', 'Short-term rentals have raised housing costs. To a large extent, rising rents reflect tourist demand.', 'Os aluguéis de curta temporada aumentaram o custo da moradia. Em grande medida, a alta dos aluguéis reflete a demanda turística.'),
            line('Joana', 'Admittedly, the problem is real. That said, a blanket ban may have unintended consequences.', 'É verdade que o problema é real. Dito isso, uma proibição geral pode ter consequências não intencionais.'),
            line('Mr. Hart', 'So what do you recommend?', 'Então o que você recomenda?'),
            line('Joana', 'We need an evidence-based policy. Stakeholder consultation is essential.', 'Precisamos de uma política baseada em evidências. A consulta às partes interessadas é essencial.'),
            line('Joana', 'On balance, licensing appears more effective than a ban.', 'Pesando tudo, o licenciamento parece mais eficaz do que a proibição.')
          ),
          chunks: [
            ch('Short-term rentals', 'Aluguéis de curta temporada', 'Short-term rentals have raised housing costs.', '/ʃɔrt tɜrm ˈrɛntəlz/'),
            ch('To a large extent', 'Em grande medida', 'To a large extent, prices reflect demand.', '/tu ə lɑrdʒ ɪkˈstɛnt/'),
            ch('Unintended consequences', 'Consequências não intencionais', 'Bans can have unintended consequences.', '/ˌʌnɪnˈtɛndɪd ˈkɑnsəkwɛnsɪz/'),
            ch('Evidence-based', 'Baseado em evidências', 'We need an evidence-based policy.', '/ˈɛvɪdəns beɪst/'),
            ch('Stakeholder consultation', 'Consulta às partes interessadas', 'Stakeholder consultation is essential.', '/ˈsteɪkˌhoʊldər ˌkɑnsəlˈteɪʃən/')
          ],
          exercises: steps({
            recognize: tr(mcq('Which sentence best sums up Joana\'s balanced position?', ['Ban all rentals now!', 'A blanket ban may have unintended consequences; on balance, licensing appears more effective.', 'Rentals are fine, do nothing.'], 1, 'CO', 'Concession + hedge + recommendation.'), 'Que frase resume melhor a posição equilibrada da Joana?'),
            build: ord('Build Joana\'s sentence: "A consulta às partes interessadas é essencial."', 'Stakeholder consultation is essential.', 'CO', 'Stakeholder consultation.'),
            gap: [
              fill('Complete Joana\'s line: "To a large ___, rising rents reflect tourist demand."', 'extent', 'CO', 'To a large extent.'),
              lis('We need an evidence based policy', 'CO', 'Evidence-based.')
            ],
            fix: cor('A blanket ban may have unintentional consequences.', 'unintentional', 'unintended', 'CO', 'Fixed collocation: unintended consequences.'),
            produce: wr('Final challenge: Mr. Hart asks: "Should the city charge a tourist tax? Give me a balanced recommendation."', [['admittedly', 'that said', 'on balance', 'to a large extent', 'unintended'], ['recommend', 'evidence-based', 'consultation', 'appears', 'seems']], 18, 'Admittedly, a tourist tax may reduce visits. That said, it could fund local services. On balance, a small tax appears reasonable.', 'CO', 'Balanced policy advice.')
          })
        },
        academic: {
          title: 'Analytical essay conclusion',
          context: 'You write the conclusion of an analytical essay for an international journal.',
          scene: scene(
            'Researcher Dr. Vidal helps her student, Arthur, rewrite the conclusion of an essay on algorithms in schools.',
            line('Arthur', 'My conclusion says: "So, to finish, I said many things about tools."', 'Minha conclusão diz: "Então, para terminar, falei muitas coisas sobre ferramentas."'),
            line('Dr. Vidal', 'Try: this essay has argued that, far from being neutral, algorithmic tools shape institutional behavior.', 'Tente: este ensaio argumentou que, longe de serem neutras, as ferramentas algorítmicas moldam o comportamento institucional.'),
            line('Arthur', 'But the data from rural schools were different.', 'Mas os dados das escolas rurais foram diferentes.'),
            line('Dr. Vidal', 'Then add: when context is considered, a more nuanced picture emerges. Ultimately, the evidence is mixed.', 'Então acrescente: quando o contexto é considerado, surge um quadro mais matizado. Em última análise, as evidências são mistas.'),
            line('Arthur', 'And the last sentence?', 'E a última frase?'),
            line('Dr. Vidal', 'Two avenues for future research stand out: teacher training and student privacy.', 'Dois caminhos para pesquisas futuras se destacam: formação de professores e privacidade dos alunos.')
          ),
          chunks: [
            ch('This essay has argued that...', 'Este ensaio argumentou que...', 'This essay has argued that the policy failed.', '/ðɪs ˈɛseɪ hæz ˈɑrɡjud ðæt/'),
            ch('A more nuanced picture emerges.', 'Surge um quadro mais matizado.', 'When context is considered, a more nuanced picture emerges.', '/ə mɔr ˈnuˌɑnst ˈpɪktʃər ɪˈmɜrdʒɪz/'),
            ch('Avenues for future research', 'Caminhos para pesquisas futuras', 'Two avenues for future research stand out.', '/ˈævəˌnuz fɔr ˈfjutʃər ˈrisɜrtʃ/'),
            ch('Far from being...', 'Longe de ser...', 'Far from being neutral, the tool shapes behavior.', '/fɑr frʌm ˈbiɪŋ/'),
            ch('Ultimately', 'Em última análise', 'Ultimately, the evidence is mixed.', '/ˈʌltəmətli/')
          ],
          exercises: steps({
            recognize: tr(mcq('Which opening does Dr. Vidal suggest for the conclusion?', ['So, to finish, I said many things.', 'This essay has argued that, far from being neutral, algorithmic tools shape institutional behavior.', 'In this text we talked about tools.'], 1, 'CO', 'Expert synthesis.'), 'Que abertura a Dr. Vidal sugere para a conclusão?'),
            build: ord('Build Dr. Vidal\'s sentence: "Em última análise, as evidências são mistas."', 'Ultimately, the evidence is mixed.', 'CO', 'Ultimately = em última análise.'),
            gap: [
              fill('Complete Dr. Vidal\'s line: "Two ___ for future research stand out." (caminhos)', 'avenues', 'CO', 'Avenues for future research.'),
              lis('A more nuanced picture emerges', 'CO', 'Synthesis phrase.')
            ],
            fix: cor('Far from be neutral, algorithmic tools shape institutional behavior.', 'be', 'being', 'SO', 'Far from + -ing.'),
            produce: wr('Final challenge: Arthur asks: "Write the first sentence of a conclusion about social media and teenagers."', [['this essay has argued', 'far from', 'ultimately', 'nuanced picture', 'arguably'], ['social media', 'teenagers', 'young people']], 15, 'This essay has argued that, far from being harmless, social media shapes how teenagers see themselves.', 'CO', 'Expert synthesis.')
          })
        },
        pop: {
          title: 'Long-form cultural criticism',
          context: 'You write a long-form essay about how streaming changed storytelling.',
          scene: scene(
            'Culture critic Nina and her editor, Leo, discuss her long-form essay on streaming.',
            line('Leo', 'Your first line says: "This is the best show ever, no discussion." Too strong.', 'Sua primeira linha diz: "Esta é a melhor série de todas, sem discussão." Forte demais.'),
            line('Nina', 'OK: it is arguably the defining series of the decade, though its final season felt derivative.', 'Ok: é possivelmente a série que definiu a década, embora a última temporada tenha parecido pouco original.'),
            line('Leo', 'Better. What about streaming in general?', 'Melhor. E o streaming em geral?'),
            line('Nina', 'It is no exaggeration to say that streaming rewrote TV.', 'Não é exagero dizer que o streaming reescreveu a TV.'),
            line('Nina', 'The show captured the zeitgeist of the 2020s, and the film became a cultural touchstone.', 'A série capturou o espírito da época dos anos 2020, e o filme se tornou uma referência cultural.'),
            line('Leo', 'Great. And the sequel?', 'Ótimo. E a sequência?'),
            line('Nina', 'The sequel felt derivative.', 'A sequência pareceu pouco original.')
          ),
          chunks: [
            ch('It is no exaggeration to say that...', 'Não é exagero dizer que...', 'It is no exaggeration to say that streaming rewrote TV.', '/ɪt ɪz noʊ ɪɡˌzædʒəˈreɪʃən tu seɪ ðæt/'),
            ch('The zeitgeist', 'O espírito da época', 'The show captured the zeitgeist.', '/ðə ˈtsaɪtˌɡaɪst/'),
            ch('Arguably', 'Possivelmente', 'It is arguably the best series of the decade.', '/ˈɑrɡjuəbli/'),
            ch('Cultural touchstone', 'Referência cultural', 'The film became a cultural touchstone.', '/ˈkʌltʃərəl ˈtʌtʃˌstoʊn/'),
            ch('Derivative', 'Derivativo, pouco original', 'The sequel felt derivative.', '/dɪˈrɪvətɪv/')
          ],
          exercises: steps({
            recognize: tr(mcq('Which sentence does Nina write after Leo\'s feedback?', ['This is the best show ever, no discussion.', 'It is arguably the defining series of the decade, though its final season felt derivative.', 'The show is good and bad.'], 1, 'CO', 'Hedge + concession.'), 'Que frase a Nina escreve depois do comentário do Leo?'),
            build: ord('Build Nina\'s sentence: "O filme se tornou uma referência cultural."', 'The film became a cultural touchstone.', 'CO', 'Cultural touchstone.'),
            gap: [
              fill('Complete Nina\'s line: "The show captured the ___ of the 2020s." (espírito da época)', 'zeitgeist', 'CO', 'Zeitgeist.'),
              lis('The sequel felt derivative', 'CO', 'Derivative = pouco original.')
            ],
            fix: cor('It is no exaggerate to say that streaming rewrote TV.', 'exaggerate', 'exaggeration', 'CO', 'Noun: no exaggeration.'),
            produce: wr('Final challenge: Leo asks: "Write two sentences of criticism about a famous album or film, with nuance."', [['arguably', 'no exaggeration', 'zeitgeist', 'touchstone', 'derivative'], ['though', 'although', 'while', 'that said', 'admittedly']], 15, 'It is arguably the album that defined the decade, though some of its songs felt derivative.', 'CO', 'Nuanced criticism.')
          })
        }
      }
    }
  ],
  exam: {
    passScore: 80,
    questions: [
      tr(fill('Formal conditional inversion: "___ it not been for the contingency plan, the outage would have been catastrophic."', 'Had', 'SO', 'Had it not been for...'), 'Não fosse pelo plano de contingência, a queda teria sido catastrófica.'),
      tr(mcq('Which pair is correct?', ['A disinterested referee is bored; an uninterested referee is impartial.', 'A disinterested referee is impartial; an uninterested referee is bored.', 'Both mean bored.'], 1, 'FF', 'Disinterested = imparcial; uninterested = desinteressado.'), 'Qual par está correto?'),
      tr(mcq('In a process review, "Let\'s not throw the baby out with the bathwater" means:', ['Discard the whole process because of a few flaws.', "Don't discard what works while fixing what doesn't.", 'Start over from scratch.'], 1, 'CO', 'Keep the valuable parts when removing the bad.'), 'Numa revisão de processos, o que significa "Let\'s not throw the baby out with the bathwater"?'),
      tr(fill('Subjunctive: "The board moved that the motion ___ tabled indefinitely." (be)', 'be', 'SO', 'Mandative subjunctive: be.'), 'O conselho propôs que a moção fosse adiada por tempo indeterminado.'),
      tr(fill('Replace "very careful and detailed" with one C2 adjective: "Her review was ___."', 'meticulous', 'CO', 'Meticulous / scrupulous / painstaking.', ['scrupulous', 'painstaking']), 'A revisão dela foi meticulosa.'),
      tr(mcq('Natural Portuguese for "Be that as it may, our hands are tied":', ['Seja como for, estamos de mãos atadas.', 'Que assim seja, nossas mãos estão amarradas.', 'Talvez seja, mas temos as mãos.'], 0, 'PT', 'Register-equivalent translation.'), 'Tradução natural de "Be that as it may, our hands are tied":'),
      tr(cor('The CEO was very complacent with the new regulations.', 'complacent', 'compliant', 'FF', '"Complacent" = acomodado; em conformidade com regras = compliant.'), 'O CEO estava totalmente em conformidade com as novas regras.'),
      tr(mcq('"Either we ban AI tools or we lose all control over our code." This is:', ['a false dichotomy', 'a nuanced position', 'cherry-picking'], 0, 'CO', 'Only two extreme options.'), '"Ou proibimos as ferramentas de IA, ou perdemos todo o controle do nosso código." Isso é:'),
      tr(mcq('A British manager calls a major outage "a bit of a setback". This is:', ['understatement', 'exaggeration', 'a literal description'], 0, 'PT', 'Understatement.'), 'Um gestor britânico chama uma grande queda de "um pequeno revés". Isso é:'),
      tr(wr('Write a critical opinion (8–10 lines) on the impact of Artificial Intelligence in your field, showing inversion, hedging, precise vocabulary and rhetorical cohesion.', [['rarely', 'seldom', 'never', 'not only', 'only', 'little', 'by no means', 'nowhere', 'at no point', 'hardly', 'had', 'should', 'were'], ['arguably', 'might', 'may', 'seems', 'appears', 'perhaps', 'to some extent', 'to a large extent', 'it remains to be seen'], ['admittedly', 'that said', 'however', 'nevertheless', 'on balance', 'although', 'whereas', 'while', 'ultimately']], 80, "Rarely has a technology reshaped professional work as quickly as artificial intelligence. In my field, it has arguably transformed how we analyse data, draft documents and serve clients. Admittedly, the current tools are far from flawless: they may produce confident but inaccurate answers, and their reasoning is often opaque. That said, dismissing them would be a false dichotomy between blind adoption and outright rejection. Not only do these systems save time on routine tasks, but they also free experts to focus on judgement and strategy. It remains to be seen whether regulation will keep pace. On balance, organisations should adopt AI cautiously, under clear governance and with meticulous human oversight.", 'CO', 'Needs: an inversion (Rarely/Not only/Had...), hedging (arguably, may, seems...), a cohesion marker (Admittedly, That said, On balance...) and at least 80 words.'), 'Escreva uma opinião crítica (8 a 10 linhas) sobre o impacto da Inteligência Artificial na sua área, com inversão, linguagem atenuada, vocabulário preciso e coesão retórica.')
    ]
  }
};
