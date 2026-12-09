#!/usr/bin/env node
/**
 * Checks that every question the app can show renders and can be graded:
 * all lesson exercises and exams in www/assets/data/curriculum.json and the
 * level bank in www/assets/js/features/question-bank.js.
 * Also checks that every screen that shows questions uses question-kit.js.
 *
 * Usage: node scripts/check-questions.mjs   (exit code 1 on any problem)
 */
import { readFileSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { dirname, join } from 'node:path';
import { isPortuguese } from './translations.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..', 'www');
const kit = await import(pathToFileURL(join(root, 'assets/js/features/question-kit.js')));
const { QUESTION_BANK } = await import(pathToFileURL(join(root, 'assets/js/features/question-bank.js')));
const { CATEGORY_CODES } = await import(pathToFileURL(join(root, 'assets/js/features/diagnostics.js')));
const { buildCurriculum, buildStories, buildSpeaking, DOMAINS } = await import(pathToFileURL(join(root, '..', 'scripts/build-curriculum.mjs')));
const LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];

const problems = [];
const counts = {};
let total = 0;

function check(q, where) {
  total++;
  counts[q?.type] = (counts[q?.type] || 0) + 1;
  const issues = kit.validateQuestion(q);
  if (issues.length) {
    problems.push(`${where}: ${issues.join('; ')}\n    ${JSON.stringify(q?.prompt)}`);
    return;
  }
  if (!CATEGORY_CODES.includes(q.category)) problems.push(`${where}: categoria "${q.category}" fora da matriz (${CATEGORY_CODES.join(', ')})`);
  const html = kit.renderQuestion({ ...q });
  if (!html.trim() || html.includes('qk-invalid')) problems.push(`${where}: não renderiza`);
  // The expected answer must grade as correct.
  const right = {
    mcq: { index: q.answer },
    fill: { text: q.answer },
    listen: { text: q.audioText || q.answer },
    order: { words: q.answer },
    correct: { wordIndex: q.errorIndex ?? 0, text: q.answer },
    write: { text: q.answer }
  }[q.type];
  if (!kit.isCorrect(q, right)) {
    const extra = q.type === 'write' ? ` (faltam: ${JSON.stringify(kit.writeReport(q, q.answer))})` : '';
    problems.push(`${where}: a resposta certa não é aceita${extra}`);
  }
  // A wrong answer must not be accepted.
  const wrongFor = {
    mcq: () => ({ index: (q.answer + 1) % q.options.length }),
    fill: () => ({ text: 'xyz' }),
    listen: () => ({ text: 'xyz' }),
    order: () => ({ words: [...q.answer].reverse() }),
    correct: () => ({ wordIndex: q.errorIndex ?? 0, text: 'xyz' }),
    write: () => ({ text: 'ok' })
  };
  const wrong = wrongFor[q.type]();
  const reversedSame = q.type === 'order' && [...q.answer].reverse().join(' ') === q.answer.join(' ');
  if (!reversedSame && kit.isCorrect(q, wrong)) problems.push(`${where}: uma resposta errada é aceita`);
}

// Curriculum
const curriculum = JSON.parse(readFileSync(join(root, 'assets/data/curriculum.json'), 'utf8'));
for (const [domainId, domain] of Object.entries(curriculum.domains || {})) {
  for (const [mode, levels] of Object.entries(domain)) {
    if (typeof levels !== 'object' || levels === null) continue;
    for (const [level, levelData] of Object.entries(levels)) {
      levelData?.modules?.forEach((mod, mi) => {
        mod.lessons?.forEach((lesson, li) => {
          lesson.exercises?.forEach((ex, ei) => check(ex, `curriculum ${domainId}/${mode}/${level} módulo ${mi + 1} lição ${li + 1} (${lesson.title || lesson.id || ''}) exercício ${ei + 1}`));
        });
      });
      levelData?.exam?.questions?.forEach((q, qi) => check(q, `curriculum ${domainId}/${mode}/${level} prova questão ${qi + 1}`));
    }
  }
}

// Story Mode: every challenge question works, chapters are complete and the
// JSON is built from content/stories.
const storiesFile = join(root, 'assets/data/stories.json');
const stories = JSON.parse(readFileSync(storiesFile, 'utf8'));
if (JSON.stringify(await buildStories()) !== JSON.stringify(stories)) {
  problems.push('stories.json desatualizado: rode node scripts/build-curriculum.mjs');
}
stories.stories.forEach(story => story.chapters.forEach(c => {
  const where = `história ${story.id} capítulo ${c.id}`;
  if (!LEVELS.includes(c.level)) problems.push(`${where}: nível ${c.level}`);
  if (!c.title || !c.summary || !c.grammar?.title || !c.grammar?.note) problems.push(`${where}: falta título, resumo ou gramática`);
  if ((c.scene || []).length < 4 || c.scene.some(l => l.length !== 3 || l.some(x => typeof x !== 'string' || !x.trim()))) problems.push(`${where}: cena precisa de 4+ falas [quem, inglês, português]`);
  if ((c.vocab || []).length < 2 || c.vocab.some(v => !v.phrase || !v.meaning)) problems.push(`${where}: vocabulário incompleto`);
  if ((c.challenge || []).length < 3) problems.push(`${where}: desafio com menos de 3 questões`);
  c.challenge?.forEach((q, i) => check(q, `${where} questão ${i + 1}`));
}));

// Falar / Fonética: speaking.json built from content/speaking; every
// suggested roleplay answer fits its own keywords, phonetic phrases contain
// their focus words.
{
  const { evaluateFree, normalizeTokens } = await import(pathToFileURL(join(root, 'assets/js/services/speech-match.js')));
  const speakingFile = join(root, 'assets/data/speaking.json');
  const speaking = JSON.parse(readFileSync(speakingFile, 'utf8'));
  if (JSON.stringify(await buildSpeaking()) !== JSON.stringify(speaking)) problems.push('speaking.json desatualizado: rode node scripts/build-curriculum.mjs');
  const words = (t) => new Set(normalizeTokens(t));
  speaking.roleplays.forEach(r => {
    if (r.turns.length < 3) problems.push(`roleplay ${r.id}: menos de 3 turnos`);
    r.turns.forEach((t, i) => {
      if (t.replies.map(x => x.kind).join() !== 'simple,natural,idiomatic') problems.push(`roleplay ${r.id} turno ${i + 1}: respostas devem ser simples, natural, idiomática`);
      t.replies.forEach(x => {
        if (!x.en || !x.pt) problems.push(`roleplay ${r.id} turno ${i + 1}: resposta sem texto ou tradução`);
        if (!evaluateFree(x.en, t.keywords, { need: t.need, minWords: 1 }).ok) problems.push(`roleplay ${r.id} turno ${i + 1}: a sugestão "${x.en}" não passa nas palavras-chave`);
      });
    });
  });
  if (speaking.phonetics.length < 8) problems.push('guia fonético com menos de 8 sons');
  speaking.phonetics.forEach(p => {
    if (p.phrases.length !== 3) problems.push(`fonética ${p.id}: precisa de 3 frases`);
    p.phrases.forEach(f => {
      const w = words(f.en);
      if (!f.pt) problems.push(`fonética ${p.id}: frase sem tradução`);
      (f.focus || []).forEach(x => { if (!normalizeTokens(x).every(t => w.has(t))) problems.push(`fonética ${p.id}: "${x}" não está em "${f.en}"`); });
    });
  });
}

// Curriculum must be built from content/levels and cover every area x level.
const built = await buildCurriculum();
if (JSON.stringify(built) !== JSON.stringify(curriculum)) {
  problems.push('curriculum.json desatualizado: rode node scripts/build-curriculum.mjs');
}
for (const domainId of Object.keys(DOMAINS)) {
  for (const level of LEVELS) {
    const data = curriculum.domains?.[domainId]?.core?.[level];
    if (!data?.modules?.length) { problems.push(`${domainId}/${level}: sem módulos ("Conteúdo em produção")`); continue; }
    if (data.modules.length < 5) problems.push(`${domainId}/${level}: só ${data.modules.length} módulos (mínimo 5)`);
    data.modules.forEach((m, mi) => {
      if ((m.lessons || []).length < 3) problems.push(`${domainId}/${level} módulo ${mi + 1}: menos de 3 lições (núcleo, prática da área, leitura)`);
      m.lessons?.forEach((l, li) => {
        if (!l.title || !l.context || !l.contrast) problems.push(`${domainId}/${level} módulo ${mi + 1} lição ${li + 1}: falta título, contexto ou contraste`);
        if ((l.chunks || []).length < 4) problems.push(`${domainId}/${level} módulo ${mi + 1} lição ${li + 1}: menos de 4 blocos`);
        if ((l.exercises || []).length < 4) problems.push(`${domainId}/${level} módulo ${mi + 1} lição ${li + 1}: menos de 4 exercícios`);
      });
    });
    const exam = data.exam;
    if ((exam?.questions || []).length < 10) problems.push(`${domainId}/${level}: prova com menos de 10 questões`);
    const expectedPass = level === 'C2' ? 80 : 75;
    if (exam?.passScore !== expectedPass) problems.push(`${domainId}/${level}: nota mínima ${exam?.passScore}, esperado ${expectedPass}`);
  }
}

// Lessons in the step format (scene): dialogue with translation, the full
// ladder of stages, and every exercise taken from the scene (Contexto Real).
const STAGES = ['recognize', 'build', 'gap', 'fix', 'produce'];
const STOP = new Set('this that with from your have here there what when where which they them their about very also into just like will would could should been were does doesn'.split(' '));
const contentWords = (text) => String(text || '').toLowerCase().replace(/<[^>]+>/g, ' ').match(/[a-z']{4,}/g)?.filter(w => !STOP.has(w)) || [];
function englishOf(ex) {
  switch (ex.type) {
    case 'mcq': return ex.options?.[ex.answer];
    case 'order': return (ex.answer || []).join(' ');
    case 'fill': return (ex.prompt.match(/"([^"]+)"/) || [])[1] || '';
    case 'correct': return ex.prompt;
    case 'listen': return ex.audioText || ex.answer;
    default: return ''; // write: the student's own answer
  }
}
// Levels already rewritten in the step format: every lesson needs its scene.
const STEP_LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
let stepLessons = 0;
for (const [domainId, domain] of Object.entries(curriculum.domains || {})) {
  for (const [level, data] of Object.entries(domain.core || {})) {
    data.modules?.forEach((m, mi) => m.lessons?.forEach((l, li) => {
      if (!l.scene) {
        if (STEP_LEVELS.includes(level)) problems.push(`${domainId}/${level} ${m.code} lição ${li + 1} (${l.title}): sem Contexto Real em diálogo (scene), e o nível já está no formato em passos`);
        return;
      }
      stepLessons++;
      const where = `${domainId}/${level} ${m.code} lição ${li + 1} (${l.title})`;
      const lines = l.scene.lines || [];
      if (!l.scene.setting) problems.push(`${where}: cena sem situação (setting)`);
      if (lines.length < 4) problems.push(`${where}: diálogo com menos de 4 falas`);
      lines.forEach((ln, i) => { if (!ln.speaker || !ln.en || !ln.pt) problems.push(`${where}: fala ${i + 1} sem quem fala, inglês ou tradução`); });
      const missing = STAGES.filter(st => !l.exercises.some(e => e.stage === st));
      if (missing.length) problems.push(`${where}: faltam etapas ${missing.join(', ')}`);
      const sceneWords = new Set(contentWords(lines.map(x => x.en).join(' ')));
      l.exercises.forEach((ex, ei) => {
        const en = englishOf(ex);
        if (!en) return;
        const words = contentWords(en);
        // An mcq may also tie to the scene through its prompt ("Léo diz: ...").
        const extra = ex.type === 'mcq' ? contentWords(ex.prompt) : [];
        if (words.length && ![...words, ...extra].some(w => sceneWords.has(w))) {
          problems.push(`${where} exercício ${ei + 1}: não sai do diálogo do Contexto Real ("${en}")`);
        }
      });
    }));
  }
}

// Every area needs its own practice lesson in each module (not a copy of another area's).
for (const level of LEVELS) {
  for (let mi = 0; mi < 5; mi++) {
    const seen = new Map();
    for (const domainId of Object.keys(DOMAINS)) {
      const practice = curriculum.domains?.[domainId]?.core?.[level]?.modules?.[mi]?.lessons?.[1];
      if (!practice) continue;
      const key = practice.title + '|' + JSON.stringify(practice.exercises?.map(e => e.prompt));
      if (seen.has(key)) problems.push(`${level} módulo ${mi + 1}: a prática de ${domainId} é igual à de ${seen.get(key)}`);
      seen.set(key, domainId);
    }
  }
}

// Bank: every level needs enough questions for the placement test and exams.
for (const level of LEVELS) {
  const list = QUESTION_BANK[level] || [];
  if (list.length < 6) problems.push(`banco ${level}: só ${list.length} questões (mínimo 6)`);
  list.forEach((q, i) => check(q, `banco ${level} questão ${i + 1}`));
}

// Every screen that shows questions must go through question-kit.js.
for (const file of ['placement.js', 'exam.js', 'exercise-engine.js', 'practice.js']) {
  const src = readFileSync(join(root, 'assets/js/features', file), 'utf8');
  if (!src.includes("from './question-kit.js'")) problems.push(`${file} não usa question-kit.js`);
  if (/não suportado|desconhecido/i.test(src)) problems.push(`${file} ainda tem um caminho "tipo não suportado"`);
}

console.log(`Questões verificadas: ${total} ${JSON.stringify(counts)}`);
console.log(`Lições em passos (com Contexto Real em diálogo): ${stepLessons}`);

// "🌐 Ver tradução" everywhere: in the step levels, an exercise whose prompt
// is in English needs a translation (tr), so Treino, Revisões and the exam
// show it too.
let withTranslation = 0;
let englishPrompts = 0;
for (const [domainId, domain] of Object.entries(curriculum.domains || {})) {
  for (const level of STEP_LEVELS) {
    const data = domain.core?.[level];
    if (!data) continue;
    const all = [
      ...(data.modules || []).flatMap(m => (m.lessons || []).flatMap((l, li) => (l.exercises || []).map((ex, ei) => [ex, `${m.code} lição ${li + 1} exercício ${ei + 1}`]))),
      ...(data.exam?.questions || []).map((ex, ei) => [ex, `prova questão ${ei + 1}`])
    ];
    for (const [ex, where] of all) {
      if (ex.type === 'write') continue;
      if (ex.tr) { withTranslation++; continue; }
      if (isPortuguese(String(ex.prompt || ''))) continue;
      englishPrompts++;
      problems.push(`${domainId}/${level} ${where}: enunciado em inglês sem tradução ("${ex.prompt}")`);
    }
  }
}
console.log(`Exercícios com tradução nos níveis em passos: ${withTranslation}${englishPrompts ? ` (faltam ${englishPrompts})` : ''}`);
if (problems.length) {
  console.error(`\n${problems.length} problema(s):\n- ${problems.join('\n- ')}`);
  process.exit(1);
}
console.log('OK: todas as questões renderizam e a resposta certa é aceita.');
