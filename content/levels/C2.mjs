import { mcq, fill, ord, cor, lis, wr, ch } from '../lib.mjs';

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
        exercises: [
          mcq('"A ___ judge has no personal stake in the outcome."', ['uninterested', 'disinterested', 'disinteresting'], 1, 'FF', 'Disinterested = impartial. Uninterested = bored.'),
          mcq('Choose: "The fall of the Berlin Wall was a ___ moment."', ['historic', 'historical'], 0, 'CO', 'Historic = momentous, important.'),
          cor('The CEO was very complacent with the new regulations.', 'complacent', 'compliant', 'FF', '"Complacent" = acomodado diante de um perigo. Conformidade com regras: compliant.'),
          mcq('Which word PRAISES an adult\'s innocence?', ['childish', 'childlike', 'infantile'], 1, 'CO', 'Childlike = positive; childish/infantile = pejorative.'),
          fill('Replace "very careful and detailed" with one C2 adjective: "Her analysis was ___."', 'meticulous', 'CO', 'Meticulous / scrupulous / painstaking.', ['scrupulous', 'painstaking', 'thorough']),
          lis('We grew complacent about security', 'FF', 'Complacent = acomodado, autoconfiante demais.')
        ]
      },
      practice: {
        tech: {
          title: 'Precise wording in a security audit',
          context: 'You write the conclusions of a security audit where every word may have legal weight.',
          chunks: [
            ch('Non-compliant', 'Fora de conformidade', 'Two services are non-compliant with the policy.', '/ˌnɑnkəmˈplaɪənt/'),
            ch('Robust vs. resilient', 'Robusto vs. resiliente', 'The system is robust, but not yet resilient.', '/roʊˈbʌst/ /rɪˈzɪljənt/'),
            ch('Deprecated', 'Obsoleto (descontinuado)', 'This endpoint is deprecated.', '/ˈdɛprəˌkeɪtɪd/'),
            ch('Mitigate vs. eliminate', 'Mitigar vs. eliminar', 'We mitigated the risk; we did not eliminate it.', '/ˈmɪtəˌɡeɪt/ /ɪˈlɪməˌneɪt/'),
            ch('Complacency', 'Acomodação', 'Complacency is the biggest risk.', '/kəmˈpleɪsənsi/')
          ],
          exercises: [
            mcq('"We reduced the risk, but it still exists." Best verb:', ['eliminated', 'mitigated', 'exacerbated'], 1, 'CO', 'Mitigate = reduce the impact, not remove.'),
            fill('Complete: "This API version is ___; please migrate to v3." (obsoleta/descontinuada)', 'deprecated', 'CO', 'Deprecated = still works but should not be used.'),
            cor('After years without incidents, the team became compliant about patches.', 'compliant', 'complacent', 'FF', 'Smugly unaware of risk: complacent.'),
            lis('Two services are non compliant with the policy', 'CO', 'Compliance vocabulary.')
          ]
        },
        business: {
          title: 'Choosing the exact word in a negotiation',
          context: 'You review a contract draft where the wrong word could change obligations.',
          chunks: [
            ch('Binding', 'Vinculante', 'This clause is legally binding.', '/ˈbaɪndɪŋ/'),
            ch('Contingent on', 'Condicionado a', 'Payment is contingent on delivery.', '/kənˈtɪndʒənt ɑn/'),
            ch('Discreet vs. discrete', 'Discreto vs. distinto/separado', 'Be discreet; these are discrete phases.', '/dɪˈskrit/ /dɪˈskrit/'),
            ch('Eventually', 'Por fim (não "eventualmente")', 'Eventually, they signed.', '/ɪˈvɛntʃuəli/'),
            ch('Stakeholder', 'Parte interessada', 'Every stakeholder must approve.', '/ˈsteɪkˌhoʊldər/')
          ],
          exercises: [
            mcq('"Eventually, they signed" means:', ['Eventualmente (às vezes) eles assinaram.', 'Por fim, eles assinaram.', 'Talvez eles assinem.'], 1, 'FF', 'Eventually = finalmente/por fim. "Eventualmente" = occasionally.'),
            fill('Complete: "Payment is ___ on successful delivery." (condicionado)', 'contingent', 'CO', 'Contingent on = condicionado a.'),
            cor('The project has three discreet phases.', 'discreet', 'discrete', 'CO', 'Discrete = separate; discreet = reserved.'),
            lis('This clause is legally binding', 'CO', 'Binding = vinculante.')
          ]
        },
        travel: {
          title: 'Writing a nuanced destination guide',
          context: 'You write a premium travel guide where connotation shapes how readers see a place.',
          chunks: [
            ch('Quaint', 'Pitoresco (charmoso, antigo)', 'A quaint fishing village.', '/kweɪnt/'),
            ch('Touristy', 'Turístico demais (pejorativo)', 'The old town is a bit touristy.', '/ˈtʊrɪsti/'),
            ch('Secluded vs. isolated', 'Reservado (positivo) vs. isolado (neutro/negativo)', 'A secluded beach, not an isolated one.', '/sɪˈkludɪd/ /ˈaɪsəˌleɪtɪd/'),
            ch('Historic quarter', 'Bairro histórico', 'Stay in the historic quarter.', '/hɪˈstɔrɪk ˈkwɔrtər/'),
            ch('Off the beaten path', 'Fora do roteiro comum', 'An inn off the beaten path.', '/ɔf ðə ˈbitən pæθ/')
          ],
          exercises: [
            mcq('Which word sells a remote beach POSITIVELY?', ['isolated', 'secluded', 'deserted'], 1, 'CO', 'Secluded = pleasantly private.'),
            mcq('"The museum holds ___ documents from the colonial period."', ['historic', 'historical'], 1, 'CO', 'Historical = from the past.'),
            cor('The guide was disinterested and kept checking his phone.', 'disinterested', 'uninterested', 'FF', 'Bored: uninterested. Disinterested = impartial.'),
            lis('A quaint fishing village', 'CO', 'Quaint = pitoresco.')
          ]
        },
        academic: {
          title: 'Precise verbs of evidence',
          context: 'You revise a paper where reviewers flagged imprecise reporting verbs.',
          chunks: [
            ch('Corroborate', 'Corroborar', 'These data corroborate earlier findings.', '/kəˈrɑbəˌreɪt/'),
            ch('Refute vs. rebut', 'Refutar (provar falso) vs. contestar', 'They rebutted the claim but did not refute it.', '/rɪˈfjut/ /rɪˈbʌt/'),
            ch('Imply vs. infer', 'Implicar/sugerir vs. inferir', 'The data imply X; we infer Y.', '/ɪmˈplaɪ/ /ɪnˈfɜr/'),
            ch('Salient', 'Saliente, mais relevante', 'The salient point is the cost.', '/ˈseɪliənt/'),
            ch('Tentative', 'Provisório, hesitante', 'These conclusions are tentative.', '/ˈtɛntətɪv/')
          ],
          exercises: [
            mcq('"The authors argued against the claim, but did not prove it false." Best verb:', ['refuted', 'rebutted', 'corroborated'], 1, 'CO', 'Rebut = argue against; refute = prove wrong.'),
            fill('Complete: "From these results, we ___ that motivation matters." (inferimos)', 'infer', 'CO', 'The reader infers; the data imply.'),
            cor('The results infer that the policy failed.', 'infer', 'imply', 'CO', 'Data imply/suggest; people infer.', ['suggest', 'indicate']),
            lis('These data corroborate earlier findings', 'CO', 'Corroborate = confirmar.')
          ]
        },
        pop: {
          title: 'Reviewing with the right connotation',
          context: 'You write a sharp review of an indie film where every adjective counts.',
          chunks: [
            ch('Whimsical', 'Fantasioso, caprichoso (charmoso)', 'A whimsical little film.', '/ˈwɪmzɪkəl/'),
            ch('Pretentious', 'Pretensioso', 'The dialogue feels pretentious.', '/prɪˈtɛnʃəs/'),
            ch('Understated', 'Contido, sutil', 'An understated performance.', '/ˌʌndərˈsteɪtɪd/'),
            ch('Childlike wonder', 'Encantamento infantil', 'It captures childlike wonder.', '/ˈtʃaɪldˌlaɪk ˈwʌndər/'),
            ch('Cringe-worthy', 'Constrangedor', 'The ending was cringe-worthy.', '/ˈkrɪndʒ ˌwɜrði/')
          ],
          exercises: [
            mcq('Praise a subtle actor:', ['an understated performance', 'an underwhelming performance', 'a pretentious performance'], 0, 'CO', 'Understated = positive subtlety; underwhelming = disappointing.'),
            mcq('"The jokes were childish" is:', ['a compliment', 'a criticism', 'neutral'], 1, 'CO', 'Childish = immature (pejorative).'),
            cor('The film has a childish sense of wonder that adults will love.', 'childish', 'childlike', 'CO', 'Positive innocence: childlike.'),
            lis('An understated performance', 'CO', 'Understated = sutil.')
          ]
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
        contrast: 'Portuguese marks the subjunctive with distinct forms (<em>"exigiu que ele <strong>fosse</strong>"</em>). English uses the <strong>bare base form</strong> after verbs/adjectives of demand: <em>The board insisted that the draft <strong>be</strong> submitted</em>; <em>It is essential that she <strong>attend</strong></em> (no -s). <strong>Conditional inversion</strong> replaces "if": <em><strong>Should</strong> you require assistance</em> (= If you should require), <em><strong>Had</strong> it not been for the plan</em> (= If it had not been), <em><strong>Were</strong> it to fail</em> (= If it were to fail). <strong>Ellipsis</strong> removes what is recoverable: <em>She can attend, but I can\'t [attend]</em>. Fossilized formulas still alive: <em>Be that as it may</em>, <em>Suffice it to say</em>, <em>Come what may</em>.',
        chunks: [
          ch('Should you require further assistance...', 'Caso precise de mais assistência...', 'Should you require further assistance, please contact us.', '/ʃʊd ju rɪˈkwaɪər ˈfɜrðər əˈsɪstəns/'),
          ch('Had it not been for...', 'Não fosse por...', 'Had it not been for you, we would have failed.', '/hæd ɪt nɑt bɪn fɔr/'),
          ch('Be that as it may...', 'Seja como for...', 'Be that as it may, our hands are tied.', '/bi ðæt æz ɪt meɪ/'),
          ch('Suffice it to say...', 'Basta dizer...', 'Suffice it to say, it did not go well.', '/səˈfaɪs ɪt tu seɪ/'),
          ch('Were it to fail...', 'Se viesse a falhar...', 'Were it to fail, the cost would be huge.', '/wɜr ɪt tu feɪl/'),
          ch('It is essential that he be...', 'É essencial que ele seja...', 'It is essential that he be informed.', '/ɪt ɪz ɪˈsɛnʃəl ðæt hi bi/')
        ],
        exercises: [
          fill('Complete: "___ it not been for the contingency plan, the outage would have been catastrophic."', 'Had', 'SO', 'Inverted third conditional: Had it not been for...'),
          fill('Subjunctive: "The board moved that the motion ___ tabled indefinitely." (be)', 'be', 'SO', 'Mandative subjunctive: base form "be".'),
          cor('The committee insisted that the final draft is submitted before the audit.', 'is', 'be', 'SO', 'After "insist that" (demand): base form "be".'),
          mcq('Formal equivalent of "If you need more help, call us":', ['Should you require further assistance, please contact us.', 'If you will require assistance, contact us.', 'Would you require assistance, contact us.'], 0, 'SO', 'Should-inversion for polite conditions.'),
          cor('It is vital that every employee completes the training.', 'completes', 'complete', 'SO', 'Subjunctive after "vital that": base form (no -s).'),
          lis('Be that as it may our hands are tied', 'CO', '"Seja como for, estamos de mãos atadas."')
        ]
      },
      practice: {
        tech: {
          title: 'Writing a formal SLA',
          context: 'You draft the formal service-level agreement clauses of a cloud contract.',
          chunks: [
            ch('Should the service become unavailable...', 'Caso o serviço fique indisponível...', 'Should the service become unavailable, credits apply.', '/ʃʊd ðə ˈsɜrvɪs bɪˈkʌm ˌʌnəˈveɪləbəl/'),
            ch('It is required that all data be encrypted.', 'Exige-se que todos os dados sejam criptografados.', 'It is required that all data be encrypted at rest.', '/ɪt ɪz rɪˈkwaɪərd ðæt ɔl ˈdeɪtə bi ɛnˈkrɪptɪd/'),
            ch('Were a breach to occur...', 'Caso ocorra uma violação...', 'Were a breach to occur, the client shall be notified.', '/wɜr ə britʃ tu əˈkɜr/'),
            ch('Shall', 'Deverá (obrigação contratual)', 'The provider shall notify the client within 24 hours.', '/ʃæl/'),
            ch('Uptime', 'Tempo de disponibilidade', 'We guarantee 99.9% uptime.', '/ˈʌpˌtaɪm/')
          ],
          exercises: [
            fill('Complete: "___ the service become unavailable, the client will receive credits." (formal "If")', 'Should', 'SO', 'Should-inversion.'),
            mcq('Choose: "It is required that all backups ___ encrypted."', ['are', 'be', 'will be'], 1, 'SO', 'Subjunctive: be.'),
            cor('Were a breach occurs, the client shall be notified.', 'occurs', 'to occur', 'SO', 'Were + subject + to + base verb.'),
            lis('The provider shall notify the client within 24 hours', 'CO', 'Contractual "shall".')
          ]
        },
        business: {
          title: 'Formal board resolutions',
          context: 'You draft the minutes and resolutions of a board meeting.',
          chunks: [
            ch('It was resolved that...', 'Ficou resolvido que...', 'It was resolved that the dividend be suspended.', '/ɪt wʌz rɪˈzɑlvd ðæt/'),
            ch('The chair proposed that...', 'O presidente propôs que...', 'The chair proposed that the vote be postponed.', '/ðə tʃɛr prəˈpoʊzd ðæt/'),
            ch('Had the market not shifted...', 'Não tivesse o mercado mudado...', 'Had the market not shifted, we would have met targets.', '/hæd ðə ˈmɑrkɪt nɑt ˈʃɪftɪd/'),
            ch('Notwithstanding', 'Não obstante', 'Notwithstanding the delay, the deal closed.', '/ˌnɑtwɪθˈstændɪŋ/'),
            ch('Hereby', 'Por meio deste', 'The board hereby approves the plan.', '/ˈhɪrˌbaɪ/')
          ],
          exercises: [
            mcq('Choose: "The chair proposed that the vote ___ postponed."', ['is', 'be', 'was'], 1, 'SO', 'Subjunctive after propose: be.'),
            fill('Complete: "___ the market not shifted, we would have met our targets."', 'Had', 'SO', 'Inverted conditional.'),
            cor('The CEO recommended that each director reviews the report.', 'reviews', 'review', 'SO', 'Subjunctive: base form.'),
            lis('Notwithstanding the delay the deal closed', 'CO', 'Notwithstanding = não obstante.')
          ]
        },
        travel: {
          title: 'Formal hospitality correspondence',
          context: 'As a hotel director, you answer a VIP guest\'s formal complaint.',
          chunks: [
            ch('Should you wish to...', 'Caso deseje...', 'Should you wish to extend your stay, let us know.', '/ʃʊd ju wɪʃ tu/'),
            ch('We request that guests be...', 'Solicitamos que os hóspedes sejam...', 'We request that guests be quiet after 10 PM.', '/wi rɪˈkwɛst ðæt ɡɛsts bi/'),
            ch('Had we been informed...', 'Se tivéssemos sido informados...', 'Had we been informed, we would have prepared the suite.', '/hæd wi bɪn ɪnˈfɔrmd/'),
            ch('At your earliest convenience', 'Assim que lhe for conveniente', 'Please reply at your earliest convenience.', '/æt jɔr ˈɜrliəst kənˈvinjəns/'),
            ch('Complimentary', 'Cortesia', 'Breakfast will be complimentary.', '/ˌkɑmpləˈmɛntəri/')
          ],
          exercises: [
            fill('Complete: "___ you wish to change your booking, please contact reception."', 'Should', 'SO', 'Should-inversion.'),
            mcq('Choose: "We kindly request that guests ___ the pool by 9 PM."', ['vacate', 'vacates', 'vacated'], 0, 'SO', 'Subjunctive: base form.'),
            cor('Had we know about your allergy, we would have warned you.', 'know', 'known', 'SO', 'Had + participle: known.'),
            lis('Please reply at your earliest convenience', 'CO', 'Formal closing.')
          ]
        },
        academic: {
          title: 'Formal academic recommendations',
          context: 'You write the recommendations section of a policy paper.',
          chunks: [
            ch('We recommend that the ministry adopt...', 'Recomendamos que o ministério adote...', 'We recommend that the ministry adopt the framework.', '/wi ˌrɛkəˈmɛnd ðæt ðə ˈmɪnɪstri əˈdɑpt/'),
            ch('It is imperative that...', 'É imperativo que...', 'It is imperative that funding be maintained.', '/ɪt ɪz ɪmˈpɛrətɪv ðæt/'),
            ch('Were the policy to be expanded...', 'Caso a política fosse ampliada...', 'Were the policy to be expanded, costs would rise.', '/wɜr ðə ˈpɑləsi tu bi ɪkˈspændɪd/'),
            ch('Suffice it to say that...', 'Basta dizer que...', 'Suffice it to say that more data are needed.', '/səˈfaɪs ɪt tu seɪ ðæt/'),
            ch('Inter alia', 'Entre outros', 'The report covers, inter alia, costs and equity.', '/ˌɪntər ˈeɪliə/')
          ],
          exercises: [
            mcq('Choose: "We recommend that the ministry ___ the framework."', ['adopts', 'adopt', 'will adopt'], 1, 'SO', 'Subjunctive: adopt.'),
            fill('Complete: "It is imperative that funding ___ maintained."', 'be', 'SO', 'Subjunctive: be.'),
            cor('Were the policy expanded to rural areas, costs would rise sharply.', 'expanded', 'to be expanded', 'SO', 'Were + subject + to be + participle (a bare "Were the policy expanded" is also heard, but the full form is safer).', ['expanded']),
            lis('Suffice it to say that more data are needed', 'CO', 'Fossilized formula.')
          ]
        },
        pop: {
          title: 'Formal language for comic effect',
          context: 'You write a humorous post that uses ultra-formal English about trivial things.',
          chunks: [
            ch('Should you find yourself...', 'Caso você se encontre...', 'Should you find yourself without snacks, panic.', '/ʃʊd ju faɪnd jərˈsɛlf/'),
            ch('I hereby declare...', 'Declaro por meio deste...', 'I hereby declare pizza a vegetable.', '/aɪ ˈhɪrˌbaɪ dɪˈklɛr/'),
            ch('Come what may...', 'Aconteça o que acontecer...', 'Come what may, I will finish this series.', '/kʌm wʌt meɪ/'),
            ch('Be that as it may...', 'Seja como for...', 'Be that as it may, I am still hungry.', '/bi ðæt æz ɪt meɪ/'),
            ch('Mock-formal', 'Formal de brincadeira', 'Her mock-formal tweets are hilarious.', '/mɑk ˈfɔrməl/')
          ],
          exercises: [
            fill('Complete: "___ what may, I will binge the whole season tonight."', 'Come', 'CO', 'Fossilized subjunctive: come what may.'),
            mcq('Choose: "I demand that my cat ___ fed immediately."', ['is', 'be', 'was'], 1, 'SO', 'Subjunctive after demand: be.'),
            cor('Be that as it might, I am still hungry.', 'might', 'may', 'CO', 'Fixed formula: be that as it may.'),
            lis('Come what may I will finish this series', 'CO', 'Fixed formula.')
          ]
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
        contrast: 'British-influenced English relies heavily on <strong>understatement</strong>: <em>"That\'s not ideal"</em> may mean a disaster; <em>"I\'m not entirely convinced"</em> means "I disagree"; <em>"With the greatest respect..."</em> often precedes strong disagreement; <em>"Quite good"</em> can be lukewarm. Portuguese speakers tend to read these literally and miss the alarm. <strong>Register shifting</strong> is choosing the right version for the audience: <em>"We messed up"</em> (colloquial) → <em>"We made a mistake"</em> (neutral) → <em>"An error was made in the execution"</em> (formal) → <em>"The party failed to perform its obligations"</em> (legal).',
        chunks: [
          ch("That's not ideal.", 'Isso não é o ideal (= está bem ruim).', 'The server is on fire? That\'s not ideal.', '/ðæts nɑt aɪˈdiəl/'),
          ch('With the greatest respect...', 'Com todo o respeito (= discordo fortemente)...', 'With the greatest respect, that is wrong.', '/wɪð ðə ˈɡreɪtəst rɪˈspɛkt/'),
          ch("I'm not entirely convinced.", 'Não estou totalmente convencido (= discordo).', "I'm not entirely convinced by the plan.", '/aɪm nɑt ɪnˈtaɪərli kənˈvɪnst/'),
          ch('A bit of a setback', 'Um pequeno revés (= grande problema)', 'Losing our biggest client is a bit of a setback.', '/ə bɪt əv ə ˈsɛtˌbæk/'),
          ch('Our hands are tied.', 'Estamos de mãos atadas.', 'Be that as it may, our hands are tied.', '/ˈaʊər hændz ɑr taɪd/'),
          ch('Tongue-in-cheek', 'Em tom de brincadeira, irônico', 'His comment was tongue-in-cheek.', '/ˌtʌŋ ɪn ˈtʃik/')
        ],
        exercises: [
          mcq('A British colleague says the launch was "not ideal". Most likely meaning:', ['It went perfectly.', 'It had serious problems.', 'It was slightly late.'], 1, 'PT', 'Understatement: "not ideal" often means quite bad.'),
          mcq('Natural Portuguese for "Be that as it may, our hands are tied":', ['Que assim seja, nossas mãos estão amarradas.', 'Seja como for, estamos de mãos atadas.', 'Pode ser, mas estamos amarrados.'], 1, 'PT', 'Register-equivalent translation, not word-for-word.'),
          mcq('Most FORMAL version of "We messed up the delivery":', ['We totally blew the delivery.', 'We made a mistake with the delivery.', 'An error occurred in the execution of the delivery.'], 2, 'CO', 'Formal: impersonal, nominal style.'),
          mcq('"With the greatest respect, I think you\'re mistaken" signals:', ['mild agreement', 'strong disagreement politely framed', 'admiration'], 1, 'PT', 'A classic polite prelude to firm disagreement.'),
          cor('Losing half our clients is a little of a setback.', 'a little', 'a bit', 'CO', 'Fixed understatement: a bit of a setback.'),
          lis('That is not ideal', 'PT', 'Understatement.')
        ]
      },
      practice: {
        tech: {
          title: 'Decoding a status update',
          context: 'A British engineering lead posts an understated status update; you need to read its real meaning.',
          chunks: [
            ch("We've hit a bit of a snag.", 'Tivemos um pequeno contratempo (= problema sério).', "We've hit a bit of a snag with the migration.", '/wiv hɪt ə bɪt əv ə snæɡ/'),
            ch('Slightly behind schedule', 'Um pouco atrasados (= bem atrasados)', "We're slightly behind schedule.", '/ˈslaɪtli bɪˈhaɪnd ˈskɛdʒul/'),
            ch('It could be better.', 'Poderia ser melhor (= está ruim).', 'Performance could be better.', '/ɪt kʊd bi ˈbɛtər/'),
            ch('Interesting approach', 'Abordagem interessante (= estranha, duvidosa)', "That's an interesting approach.", '/ˈɪntrəstɪŋ əˈproʊtʃ/'),
            ch('Heads-up', 'Aviso prévio', 'Just a heads-up: prod is down.', '/ˈhɛdz ˌʌp/')
          ],
          exercises: [
            mcq('"We\'ve hit a bit of a snag" in a status update most likely means:', ['Everything is fine.', 'There is a real problem that may cause delays.', 'A tiny cosmetic bug.'], 1, 'PT', 'Understatement.'),
            mcq('A reviewer writes "Interesting approach." Most likely:', ['enthusiastic praise', 'polite doubt', 'no opinion'], 1, 'PT', 'Often signals skepticism.'),
            cor('Just a head-up: the build is broken.', 'head-up', 'heads-up', 'CO', 'Fixed noun: a heads-up.'),
            lis('We are slightly behind schedule', 'PT', 'Understatement.')
          ]
        },
        business: {
          title: 'Register shifting in a crisis',
          context: 'The same bad news must be told to your team, to the board and to the regulator.',
          chunks: [
            ch("We're in a tight spot.", 'Estamos numa situação difícil (informal).', "Honestly, we're in a tight spot.", '/wɪr ɪn ə taɪt spɑt/'),
            ch('We are facing significant headwinds.', 'Enfrentamos ventos contrários significativos (formal).', 'We are facing significant headwinds this quarter.', '/wi ɑr ˈfeɪsɪŋ sɪɡˈnɪfɪkənt ˈhɛdˌwɪndz/'),
            ch('The company failed to meet its obligations.', 'A empresa não cumpriu suas obrigações (jurídico).', 'The company failed to meet its reporting obligations.', '/ðə ˈkʌmpəni feɪld tu mit ɪts ˌɑblɪˈɡeɪʃənz/'),
            ch('Not the end of the world', 'Não é o fim do mundo', "It's not the end of the world.", '/nɑt ði ɛnd əv ðə wɜrld/'),
            ch('Headwinds', 'Dificuldades / ventos contrários', 'Market headwinds hurt sales.', '/ˈhɛdˌwɪndz/')
          ],
          exercises: [
            mcq('Best version for a regulator:', ["We kind of dropped the ball.", 'The company failed to meet its reporting obligations.', "We're in a tight spot, guys."], 1, 'CO', 'Legal register: impersonal and precise.'),
            mcq('Best version for an informal team chat:', ["Honestly, we're in a tight spot.", 'The entity is experiencing adverse conditions.', 'Headwinds have been encountered by the organization.'], 0, 'CO', 'Colloquial register.'),
            cor('We are facing significant headwind this quarter.', 'headwind', 'headwinds', 'CO', 'Fixed plural in this metaphor: headwinds.'),
            lis('We are facing significant headwinds', 'CO', 'Formal register.')
          ]
        },
        travel: {
          title: 'Reading between the lines of reviews',
          context: 'You read hotel reviews written with irony and understatement before booking.',
          chunks: [
            ch('Cosy (= tiny)', 'Aconchegante (= minúsculo)', 'The room was... cosy.', '/ˈkoʊzi/'),
            ch('Lively area (= noisy)', 'Área animada (= barulhenta)', 'The hotel is in a lively area.', '/ˈlaɪvli ˈɛriə/'),
            ch('Full of character (= old)', 'Cheio de personalidade (= velho)', 'The building is full of character.', '/fʊl əv ˈkɛrɪktər/'),
            ch('Not exactly cheap', 'Não exatamente barato (= caro)', 'The minibar is not exactly cheap.', '/nɑt ɪɡˈzæktli tʃip/'),
            ch('Tongue-in-cheek review', 'Avaliação irônica', 'It was a tongue-in-cheek review.', '/ˌtʌŋ ɪn ˈtʃik rɪˈvju/')
          ],
          exercises: [
            mcq('A review says the hotel is in a "lively area". You should expect:', ['peace and quiet', 'noise at night', 'a big park'], 1, 'PT', 'Euphemism: lively = noisy.'),
            mcq('"The minibar is not exactly cheap" means:', ['It is cheap.', 'It is expensive.', 'It is free.'], 1, 'PT', 'Understatement: not exactly cheap = expensive.'),
            cor('The review was tongue-on-cheek.', 'tongue-on-cheek', 'tongue-in-cheek', 'CO', 'Fixed idiom: tongue-in-cheek.'),
            lis('The building is full of character', 'PT', 'Euphemism for old.')
          ]
        },
        academic: {
          title: 'Decoding reviewer politeness',
          context: 'You read reviewers\' comments, which hide strong criticism behind polite language.',
          chunks: [
            ch('The authors may wish to consider...', 'Os autores talvez queiram considerar (= façam isso).', 'The authors may wish to consider a larger sample.', '/ði ˈɔθərz meɪ wɪʃ tu kənˈsɪdər/'),
            ch('It is not entirely clear...', 'Não está totalmente claro (= está confuso).', 'It is not entirely clear how data were coded.', '/ɪt ɪz nɑt ɪnˈtaɪərli klɪr/'),
            ch('Somewhat ambitious', 'Um tanto ambicioso (= exagerado)', 'The claims are somewhat ambitious.', '/ˈsʌmˌwʌt æmˈbɪʃəs/'),
            ch('Minor revisions', 'Pequenas revisões', 'The paper needs minor revisions.', '/ˈmaɪnər rɪˈvɪʒənz/'),
            ch('Major revisions', 'Revisões substanciais', 'The editor asked for major revisions.', '/ˈmeɪdʒər rɪˈvɪʒənz/')
          ],
          exercises: [
            mcq('"The authors may wish to consider a larger sample" really means:', ['Optional idea, ignore it.', 'You should do this.', 'The reviewer is unsure.'], 1, 'PT', 'Polite form of a requirement.'),
            mcq('"The claims are somewhat ambitious" means:', ['The claims are well supported.', 'The claims go beyond the evidence.', 'The claims are modest.'], 1, 'PT', 'Understatement for overclaiming.'),
            cor('It is not entirely clearly how the data were coded.', 'clearly', 'clear', 'SO', 'Adjective after "is": clear.'),
            lis('The authors may wish to consider a larger sample', 'PT', 'Polite requirement.')
          ]
        },
        pop: {
          title: 'Irony and sarcasm online',
          context: 'You read comments under a viral video and need to tell sarcasm from sincerity.',
          chunks: [
            ch('Oh, great. Just what I needed.', 'Ah, ótimo. Era só o que faltava.', 'Rain on my day off? Oh, great. Just what I needed.', '/oʊ ɡreɪt dʒʌst wʌt aɪ ˈnidɪd/'),
            ch('Yeah, right.', 'Ahã, sei. (descrença)', 'He finished it in one day? Yeah, right.', '/jɛə raɪt/'),
            ch('Thanks a lot (sarcastic)', 'Valeu mesmo (irônico)', 'You spoiled the ending. Thanks a lot.', '/θæŋks ə lɑt/'),
            ch('No pressure!', 'Sem pressão! (irônico)', 'The whole family is watching. No pressure!', '/noʊ ˈprɛʃər/'),
            ch('Low-key', 'Discretamente / meio que', "I low-key loved that episode.", '/ˈloʊ ˈki/')
          ],
          exercises: [
            mcq('"You told everyone the ending. Thanks a lot." The speaker is:', ['grateful', 'annoyed (sarcastic)', 'confused'], 1, 'PT', 'Sarcasm.'),
            mcq('"He beat the game in an hour? Yeah, right." means:', ['I believe it.', "I don't believe it.", "I'm impressed."], 1, 'PT', '"Yeah, right" = disbelief.'),
            cor('I high-key loved the finale, but don\'t tell anyone.', 'high-key', 'low-key', 'CO', 'Low-key = secretly/somewhat.'),
            lis('Oh great just what I needed', 'PT', 'Sarcasm.')
          ]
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
        contrast: 'Naming a fallacy politely is a C2 skill. <strong>Straw man</strong>: misrepresenting the other side to attack it (<em>"That\'s not quite what I argued..."</em>). <strong>False dichotomy</strong>: presenting only two options (<em>"This is a false choice; there are other options"</em>). <strong>Begging the question</strong>: assuming the conclusion in the premise (in everyday speech it also means "raising the question", but in logic it is circular reasoning). <strong>Cherry-picking</strong>: citing only favorable data. <strong>Ad hominem</strong>: attacking the person, not the idea. Useful frames: <em>"While I take your point, ..."</em>, <em>"That argument rests on the assumption that..."</em>, <em>"It doesn\'t necessarily follow that..."</em>',
        chunks: [
          ch("That's a straw man.", 'Isso é um espantalho (distorção).', "With respect, that's a straw man of my position.", '/ðæts ə strɔ mæn/'),
          ch('This is a false dichotomy.', 'É uma falsa dicotomia.', 'Growth or quality? This is a false dichotomy.', '/ðɪs ɪz ə fɔls daɪˈkɑtəmi/'),
          ch("You're cherry-picking the data.", 'Você está escolhendo só os dados convenientes.', "You're cherry-picking the data from one quarter.", '/jʊr ˈtʃɛri ˌpɪkɪŋ ðə ˈdeɪtə/'),
          ch('It does not necessarily follow that...', 'Não se segue necessariamente que...', 'It does not necessarily follow that prices will fall.', '/ɪt dʌz nɑt ˌnɛsəˈsɛrəli ˈfɑloʊ ðæt/'),
          ch('That argument rests on the assumption that...', 'Esse argumento se apoia na premissa de que...', 'That argument rests on the assumption that demand is stable.', '/ðæt ˈɑrɡjəmənt rɛsts ɑn ði əˈsʌmpʃən ðæt/'),
          ch('While I take your point...', 'Embora eu entenda seu argumento...', 'While I take your point, the evidence is thin.', '/waɪl aɪ teɪk jɔr pɔɪnt/')
        ],
        exercises: [
          mcq('"Either we cut 30% of staff or the company dies." This is:', ['cherry-picking', 'a false dichotomy', 'ad hominem'], 1, 'CO', 'Only two options are presented.'),
          mcq('"You want stricter rules? So you think nobody can be trusted!" This is:', ['a straw man', 'begging the question', 'a valid inference'], 0, 'CO', 'The position is distorted to be attacked.'),
          mcq('Citing only the best quarter to prove growth is:', ['cherry-picking', 'hedging', 'a straw man'], 0, 'CO', 'Selective evidence.'),
          fill('Complete: "It does not necessarily ___ that higher prices mean higher quality."', 'follow', 'CO', 'It does not (necessarily) follow that...'),
          cor('While I take your argument, the data are thin.', 'argument', 'point', 'CO', 'Fixed phrase: I take your point.'),
          lis('That argument rests on the assumption that demand is stable', 'CO', 'Exposing a hidden premise.')
        ]
      },
      practice: {
        tech: {
          title: 'Architecture debate',
          context: 'In an architecture review, a colleague argues poorly for rewriting everything.',
          chunks: [
            ch('Rewrite or die is a false choice.', '"Reescrever ou morrer" é uma falsa escolha.', 'Rewrite or die is a false choice; we can refactor.', '/ˈriˌraɪt ɔr daɪ ɪz ə fɔls tʃɔɪs/'),
            ch('Survivorship bias', 'Viés de sobrevivência', 'Those success stories show survivorship bias.', '/sərˈvaɪvərˌʃɪp ˈbaɪəs/'),
            ch('Anecdotal evidence', 'Evidência anedótica', 'One benchmark is anecdotal evidence.', '/ˌænɪkˈdoʊtəl ˈɛvɪdəns/'),
            ch('Correlation is not causation.', 'Correlação não é causalidade.', 'Faster builds and fewer bugs? Correlation is not causation.', '/ˌkɔrəˈleɪʃən ɪz nɑt kɔˈzeɪʃən/'),
            ch('Burden of proof', 'Ônus da prova', 'The burden of proof is on the new proposal.', '/ˈbɜrdən əv pruf/')
          ],
          exercises: [
            mcq('"Netflix uses microservices and succeeded, so we must too." Main flaw:', ['survivorship bias / weak analogy', 'straw man', 'hedging'], 0, 'CO', 'Only successful cases are considered.'),
            fill('Complete: "Correlation is not ___."', 'causation', 'CO', 'Classic principle.'),
            cor('One benchmark is anecdotic evidence.', 'anecdotic', 'anecdotal', 'CO', 'Correct form: anecdotal.'),
            lis('The burden of proof is on the new proposal', 'CO', 'Burden of proof = ônus da prova.')
          ]
        },
        business: {
          title: 'Countering a pitch',
          context: 'An investor dismisses your proposal with weak arguments; you counter calmly.',
          chunks: [
            ch("With respect, that's not what I proposed.", 'Com respeito, não foi isso que propus.', "With respect, that's not what I proposed.", '/wɪð rɪˈspɛkt ðæts nɑt wʌt aɪ prəˈpoʊzd/'),
            ch('Let me reframe the issue.', 'Deixe-me reformular a questão.', 'Let me reframe the issue in terms of risk.', '/lɛt mi riˈfreɪm ði ˈɪʃu/'),
            ch('Sweeping generalization', 'Generalização ampla', "That's a sweeping generalization.", '/ˈswipɪŋ ˌdʒɛnərələˈzeɪʃən/'),
            ch('Slippery slope', 'Ladeira escorregadia', 'One discount leads to bankruptcy? That is a slippery slope.', '/ˈslɪpəri sloʊp/'),
            ch('Moot point', 'Questão irrelevante (já resolvida)', "That's a moot point now.", '/mut pɔɪnt/')
          ],
          exercises: [
            mcq('"If we give one discount, soon we will give everything away." This is:', ['a slippery slope', 'cherry-picking', 'a valid forecast'], 0, 'CO', 'An unjustified chain of consequences.'),
            fill('Complete: "With respect, that is not what I ___." (propus)', 'proposed', 'CO', 'Answering a straw man.'),
            cor("That's a mute point now that the deal closed.", 'mute', 'moot', 'CO', 'Moot point = irrelevant/academic.'),
            lis('Let me reframe the issue in terms of risk', 'CO', 'Reframing.')
          ]
        },
        travel: {
          title: 'Debating overtourism',
          context: 'At a tourism forum, you counter simplistic arguments about overtourism.',
          chunks: [
            ch('Either ban tourists or lose the city.', 'Ou proíbe turistas ou perde a cidade.', '"Either ban tourists or lose the city" is a false dichotomy.', '/ˈiðər bæn ˈtʊrɪsts ɔr luz ðə ˈsɪti/'),
            ch('Sustainable tourism', 'Turismo sustentável', 'Sustainable tourism needs local input.', '/səˈsteɪnəbəl ˈtʊrɪzəm/'),
            ch('Overtourism', 'Excesso de turismo', 'Overtourism hurts residents.', '/ˌoʊvərˈtʊrɪzəm/'),
            ch('Oversimplify', 'Simplificar demais', "Let's not oversimplify the issue.", '/ˌoʊvərˈsɪmpləˌfaɪ/'),
            ch('Nuanced', 'Matizado, com nuances', 'We need a nuanced policy.', '/ˈnuˌɑnst/')
          ],
          exercises: [
            mcq('"Either we ban cruise ships or the city dies" is:', ['a false dichotomy', 'a nuanced view', 'cherry-picking'], 0, 'CO', 'Two extreme options only.'),
            fill('Complete: "Let\'s not ___ the issue; there are many factors." (simplificar demais)', 'oversimplify', 'CO', 'Oversimplify.'),
            cor('We need a nuance policy for tourism.', 'nuance', 'nuanced', 'CO', 'Adjective: nuanced.'),
            lis('Sustainable tourism needs local input', 'CO', 'Key term.')
          ]
        },
        academic: {
          title: 'Critical review of a paper',
          context: 'You write a critical review of a paper that overreaches its evidence.',
          chunks: [
            ch('The conclusion begs the question.', 'A conclusão é circular.', 'Defining success as growth and then proving growth begs the question.', '/ðə kənˈkluʒən bɛɡz ðə ˈkwɛstʃən/'),
            ch('Selective reporting', 'Relato seletivo', 'Selective reporting weakens the paper.', '/sɪˈlɛktɪv rɪˈpɔrtɪŋ/'),
            ch('Overgeneralize from...', 'Generalizar demais a partir de...', 'The authors overgeneralize from one school.', '/ˌoʊvərˈdʒɛnərəˌlaɪz frʌm/'),
            ch('Unwarranted', 'Injustificado', 'This claim is unwarranted.', '/ʌnˈwɔrəntɪd/'),
            ch('Circular reasoning', 'Raciocínio circular', 'This is circular reasoning.', '/ˈsɜrkjələr ˈrizənɪŋ/')
          ],
          exercises: [
            mcq('"Our method is reliable because it produces reliable results." This is:', ['circular reasoning (begging the question)', 'a false dichotomy', 'a straw man'], 0, 'CO', 'The conclusion is assumed in the premise.'),
            fill('Complete: "The authors ___ from a single school." (generalizam demais)', 'overgeneralize', 'CO', 'Overgeneralize from.', ['overgeneralise']),
            cor('This claim is unwarrant given the sample.', 'unwarrant', 'unwarranted', 'CO', 'Adjective: unwarranted.'),
            lis('Selective reporting weakens the paper', 'CO', 'Cherry-picking in research.')
          ]
        },
        pop: {
          title: 'Winning an online debate',
          context: 'A heated online thread about a movie franchise is full of fallacies.',
          chunks: [
            ch("That's whataboutism.", 'Isso é "e o fulano?" (desviar o assunto).', 'Bringing up another movie is whataboutism.', '/ðæts ˈwʌtəˌbaʊtɪzəm/'),
            ch('Moving the goalposts', 'Mudar as regras no meio do jogo', "You're moving the goalposts now.", '/ˈmuvɪŋ ðə ˈɡoʊlˌpoʊsts/'),
            ch('Attack the argument, not the person', 'Ataque o argumento, não a pessoa', 'Please attack the argument, not the person.', '/əˈtæk ði ˈɑrɡjəmənt nɑt ðə ˈpɜrsən/'),
            ch('Hot take', 'Opinião polêmica', "Here's my hot take: the sequel is better.", '/hɑt teɪk/'),
            ch('Fair point', 'Ponto válido', "Fair point, I hadn't thought of that.", '/fɛr pɔɪnt/')
          ],
          exercises: [
            mcq('"You only like this movie because you\'re a teenager." This is:', ['ad hominem', 'cherry-picking', 'a fair point'], 0, 'CO', 'Attacks the person, not the argument.'),
            fill('Complete: "First you said box office, now awards. You\'re moving the ___."', 'goalposts', 'CO', 'Moving the goalposts.'),
            cor("That's a fair spot, I hadn't considered it.", 'spot', 'point', 'CO', 'Fixed phrase: fair point.'),
            lis('Please attack the argument not the person', 'CO', 'Anti ad hominem.')
          ]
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
        exercises: [
          mcq('Best concession marker to open a counterpoint:', ['Admittedly,', 'Firstly,', 'In conclusion,'], 0, 'CO', 'Admittedly introduces a concession.'),
          fill('Complete: "On ___, the benefits outweigh the risks."', 'balance', 'CO', 'On balance = all things considered.'),
          fill('Complete: "It remains to be ___ whether the policy will work."', 'seen', 'CO', 'It remains to be seen whether...'),
          cor('The gains overweigh the costs.', 'overweigh', 'outweigh', 'CO', 'Outweigh = be greater than.'),
          ord('Order the argument opener:', 'That said, adoption is accelerating across the sector.', 'SO', 'That said + rebuttal.'),
          lis('On balance the benefits outweigh the risks', 'CO', 'Expert conclusion.')
        ]
      },
      practice: {
        tech: {
          title: 'Strategic technology opinion',
          context: 'The board asks for your written opinion on adopting AI coding assistants company-wide.',
          chunks: [
            ch('Productivity gains', 'Ganhos de produtividade', 'Early data show productivity gains of 20%.', '/ˌproʊdʌkˈtɪvəti ɡeɪnz/'),
            ch('Governance framework', 'Estrutura de governança', 'We need a governance framework first.', '/ˈɡʌvərnəns ˈfreɪmˌwɜrk/'),
            ch('Vendor lock-in', 'Dependência de fornecedor', 'Vendor lock-in is a real risk.', '/ˈvɛndər ˈlɑkˌɪn/'),
            ch('Phased rollout', 'Implantação em fases', 'I recommend a phased rollout.', '/feɪzd ˈroʊlˌaʊt/'),
            ch('Trade-off', 'Compromisso / troca', 'The trade-off is speed versus control.', '/ˈtreɪdˌɔf/')
          ],
          exercises: [
            mcq('Best expert recommendation:', ['AI is good, we must use it everywhere now.', 'On balance, a phased rollout under a clear governance framework seems the most prudent course.', 'Maybe AI, maybe not, who knows.'], 1, 'CO', 'Claim + hedge + structure.'),
            fill('Complete: "Admittedly, vendor ___ is a real risk." (dependência)', 'lock-in', 'CO', 'Vendor lock-in.'),
            cor('That saying, adoption is accelerating.', 'saying', 'said', 'CO', 'Fixed phrase: That said.'),
            lis('I recommend a phased rollout', 'CO', 'Phased rollout.')
          ]
        },
        business: {
          title: 'Negotiation position paper',
          context: 'You draft your company\'s position for a complex merger negotiation.',
          chunks: [
            ch('Our position rests on three pillars.', 'Nossa posição se apoia em três pilares.', 'Our position rests on three pillars.', '/ˈaʊər pəˈzɪʃən rɛsts ɑn θri ˈpɪlərz/'),
            ch('Non-negotiable', 'Inegociável', 'Data ownership is non-negotiable.', '/ˌnɑnnɪˈɡoʊʃiəbəl/'),
            ch('We are prepared to concede...', 'Estamos dispostos a ceder...', 'We are prepared to concede on timing.', '/wi ɑr prɪˈpɛrd tu kənˈsid/'),
            ch('Walk-away point', 'Ponto de desistência', 'Our walk-away point is a 20% premium.', '/ˈwɔk əˌweɪ pɔɪnt/'),
            ch('Synergies', 'Sinergias', 'The synergies are ostensibly large.', '/ˈsɪnərdʒiz/')
          ],
          exercises: [
            mcq('Best phrasing of a firm limit:', ['We maybe do not want to lose data ownership.', 'Data ownership is non-negotiable; we are, however, prepared to concede on timing.', 'Data is ours, period.'], 1, 'CO', 'Firm + concession.'),
            fill('Complete: "The synergies are ___ large, but the integration costs are unclear." (aparentemente)', 'ostensibly', 'CO', 'Ostensibly = apparently (but maybe not).', ['apparently', 'seemingly']),
            cor('We are prepared to concede in timing.', 'in', 'on', 'CO', 'Concede on (a point).'),
            lis('Our position rests on three pillars', 'CO', 'Structured position.')
          ]
        },
        travel: {
          title: 'Tourism policy brief',
          context: 'You write a policy brief for a city council on short-term rentals.',
          chunks: [
            ch('Short-term rentals', 'Aluguéis de curta temporada', 'Short-term rentals have raised housing costs.', '/ʃɔrt tɜrm ˈrɛntəlz/'),
            ch('To a large extent', 'Em grande medida', 'To a large extent, prices reflect demand.', '/tu ə lɑrdʒ ɪkˈstɛnt/'),
            ch('Unintended consequences', 'Consequências não intencionais', 'Bans can have unintended consequences.', '/ˌʌnɪnˈtɛndɪd ˈkɑnsəkwɛnsɪz/'),
            ch('Evidence-based', 'Baseado em evidências', 'We need an evidence-based policy.', '/ˈɛvɪdəns beɪst/'),
            ch('Stakeholder consultation', 'Consulta às partes interessadas', 'Stakeholder consultation is essential.', '/ˈsteɪkˌhoʊldər ˌkɑnsəlˈteɪʃən/')
          ],
          exercises: [
            mcq('Most balanced policy sentence:', ['Ban all rentals now!', 'A blanket ban may have unintended consequences; on balance, licensing appears more effective.', 'Rentals are fine, do nothing.'], 1, 'CO', 'Concession + hedge + recommendation.'),
            fill('Complete: "To a large ___, rising rents reflect tourist demand."', 'extent', 'CO', 'To a large extent.'),
            cor('Bans can have unintentional consequences for residents.', 'unintentional', 'unintended', 'CO', 'Fixed collocation: unintended consequences.'),
            lis('We need an evidence based policy', 'CO', 'Evidence-based.')
          ]
        },
        academic: {
          title: 'Analytical essay conclusion',
          context: 'You write the conclusion of an analytical essay for an international journal.',
          chunks: [
            ch('This essay has argued that...', 'Este ensaio argumentou que...', 'This essay has argued that the policy failed.', '/ðɪs ˈɛseɪ hæz ˈɑrɡjud ðæt/'),
            ch('A more nuanced picture emerges.', 'Surge um quadro mais matizado.', 'When context is considered, a more nuanced picture emerges.', '/ə mɔr ˈnuˌɑnst ˈpɪktʃər ɪˈmɜrdʒɪz/'),
            ch('Avenues for future research', 'Caminhos para pesquisas futuras', 'Two avenues for future research stand out.', '/ˈævəˌnuz fɔr ˈfjutʃər ˈrisɜrtʃ/'),
            ch('Far from being...', 'Longe de ser...', 'Far from being neutral, the tool shapes behavior.', '/fɑr frʌm ˈbiɪŋ/'),
            ch('Ultimately', 'Em última análise', 'Ultimately, the evidence is mixed.', '/ˈʌltəmətli/')
          ],
          exercises: [
            mcq('Best opening for a conclusion:', ['So, to finish, I said many things.', 'This essay has argued that, far from being neutral, algorithmic tools shape institutional behavior.', 'In this text we talked about tools.'], 1, 'CO', 'Expert synthesis.'),
            fill('Complete: "Two ___ for future research stand out." (caminhos)', 'avenues', 'CO', 'Avenues for future research.'),
            cor('Far from be neutral, the tool shapes behavior.', 'be', 'being', 'SO', 'Far from + -ing.'),
            lis('A more nuanced picture emerges', 'CO', 'Synthesis phrase.')
          ]
        },
        pop: {
          title: 'Long-form cultural criticism',
          context: 'You write a long-form essay about how streaming changed storytelling.',
          chunks: [
            ch('It is no exaggeration to say that...', 'Não é exagero dizer que...', 'It is no exaggeration to say that streaming rewrote TV.', '/ɪt ɪz noʊ ɪɡˌzædʒəˈreɪʃən tu seɪ ðæt/'),
            ch('The zeitgeist', 'O espírito da época', 'The show captured the zeitgeist.', '/ðə ˈtsaɪtˌɡaɪst/'),
            ch('Arguably', 'Possivelmente', 'It is arguably the best series of the decade.', '/ˈɑrɡjuəbli/'),
            ch('Cultural touchstone', 'Referência cultural', 'The film became a cultural touchstone.', '/ˈkʌltʃərəl ˈtʌtʃˌstoʊn/'),
            ch('Derivative', 'Derivativo, pouco original', 'The sequel felt derivative.', '/dɪˈrɪvətɪv/')
          ],
          exercises: [
            mcq('Most nuanced critical sentence:', ['This is the best show ever, no discussion.', 'It is arguably the defining series of the decade, though its final season felt derivative.', 'The show is good and bad.'], 1, 'CO', 'Hedge + concession.'),
            fill('Complete: "The film captured the ___ of the 2020s." (espírito da época)', 'zeitgeist', 'CO', 'Zeitgeist.'),
            cor('It is no exaggerate to say that streaming changed TV.', 'exaggerate', 'exaggeration', 'CO', 'Noun: no exaggeration.'),
            lis('The film became a cultural touchstone', 'CO', 'Cultural touchstone.')
          ]
        }
      }
    }
  ],
  exam: {
    passScore: 80,
    questions: [
      fill('Formal conditional inversion: "___ it not been for the contingency plan, the outage would have been catastrophic."', 'Had', 'SO', 'Had it not been for...'),
      mcq('Which pair is correct?', ['A disinterested referee is bored; an uninterested referee is impartial.', 'A disinterested referee is impartial; an uninterested referee is bored.', 'Both mean bored.'], 1, 'FF', 'Disinterested = imparcial; uninterested = desinteressado.'),
      mcq('In a process review, "Let\'s not throw the baby out with the bathwater" means:', ['Discard the whole process because of a few flaws.', "Don't discard what works while fixing what doesn't.", 'Start over from scratch.'], 1, 'CO', 'Keep the valuable parts when removing the bad.'),
      fill('Subjunctive: "The board moved that the motion ___ tabled indefinitely." (be)', 'be', 'SO', 'Mandative subjunctive: be.'),
      fill('Replace "very careful and detailed" with one C2 adjective: "Her review was ___."', 'meticulous', 'CO', 'Meticulous / scrupulous / painstaking.', ['scrupulous', 'painstaking']),
      mcq('Natural Portuguese for "Be that as it may, our hands are tied":', ['Seja como for, estamos de mãos atadas.', 'Que assim seja, nossas mãos estão amarradas.', 'Talvez seja, mas temos as mãos.'], 0, 'PT', 'Register-equivalent translation.'),
      cor('The CEO was very complacent with the new regulations.', 'complacent', 'compliant', 'FF', '"Complacent" = acomodado; em conformidade com regras = compliant.'),
      mcq('"Either we ban AI tools or we lose all control over our code." This is:', ['a false dichotomy', 'a nuanced position', 'cherry-picking'], 0, 'CO', 'Only two extreme options.'),
      mcq('A British manager calls a major outage "a bit of a setback". This is:', ['understatement', 'exaggeration', 'a literal description'], 0, 'PT', 'Understatement.'),
      wr('Write a critical opinion (8–10 lines) on the impact of Artificial Intelligence in your field, showing inversion, hedging, precise vocabulary and rhetorical cohesion.', [['rarely', 'seldom', 'never', 'not only', 'only', 'little', 'by no means', 'nowhere', 'at no point', 'hardly', 'had', 'should', 'were'], ['arguably', 'might', 'may', 'seems', 'appears', 'perhaps', 'to some extent', 'to a large extent', 'it remains to be seen'], ['admittedly', 'that said', 'however', 'nevertheless', 'on balance', 'although', 'whereas', 'while', 'ultimately']], 80, "Rarely has a technology reshaped professional work as quickly as artificial intelligence. In my field, it has arguably transformed how we analyse data, draft documents and serve clients. Admittedly, the current tools are far from flawless: they may produce confident but inaccurate answers, and their reasoning is often opaque. That said, dismissing them would be a false dichotomy between blind adoption and outright rejection. Not only do these systems save time on routine tasks, but they also free experts to focus on judgement and strategy. It remains to be seen whether regulation will keep pace. On balance, organisations should adopt AI cautiously, under clear governance and with meticulous human oversight.", 'CO', 'Needs: an inversion (Rarely/Not only/Had...), hedging (arguably, may, seems...), a cohesion marker (Admittedly, That said, On balance...) and at least 80 words.')
    ]
  }
};
