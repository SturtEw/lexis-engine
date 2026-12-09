#!/usr/bin/env node
/**
 * End-to-end check in headless Chromium (Playwright):
 *  - placement test, 3 full runs (all right, all wrong, alternating)
 *  - every lesson of the curriculum, every exercise answered right
 *  - level exams A1-C2 (from curriculum.json), answered right,
 *    including the "Anterior" button keeping the answer
 * Fails on any "não suportado", invalid question, page error or wrong grading.
 *
 * Usage: node scripts/e2e-questions.mjs [--shots <dir>] [--skip-listening]
 *   --skip-listening: aluno com "Pular questões de escuta" ligado no Perfil.
 *   Nenhuma questão de escuta pode aparecer; cada uma vira "order" e precisa
 *   ser aceita, com 100% nas provas.
 * Needs: playwright (require('playwright') resolvable) and python3 for the static server.
 */
import { spawn } from 'node:child_process';
import { readFileSync, mkdirSync } from 'node:fs';
import { createRequire } from 'node:module';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { dirname, join } from 'node:path';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');

const root = join(dirname(fileURLToPath(import.meta.url)), '..', 'www');
const shotsIdx = process.argv.indexOf('--shots');
const shotsDir = shotsIdx > 0 ? process.argv[shotsIdx + 1] : null;
if (shotsDir) mkdirSync(shotsDir, { recursive: true });

const { QUESTION_BANK } = await import(pathToFileURL(join(root, 'assets/js/features/question-bank.js')));
const curriculum = JSON.parse(readFileSync(join(root, 'assets/data/curriculum.json'), 'utf8'));

const skipListening = process.argv.includes('--skip-listening');
const { listenToWritten } = await import(pathToFileURL(join(root, 'assets/js/features/question-kit.js')));
const known = [];
Object.values(QUESTION_BANK).forEach(list => known.push(...list));
const lessons = [];
for (const [domainId, domain] of Object.entries(curriculum.domains)) {
  for (const [mode, levels] of Object.entries(domain)) {
    if (typeof levels !== 'object' || !levels) continue;
    for (const [level, data] of Object.entries(levels)) {
      known.push(...(data?.exam?.questions || []));
      data?.modules?.forEach((m, mi) => m.lessons?.forEach((l, li) => {
        lessons.push({ domainId, mode, level, mi, li, title: l.title, count: l.exercises?.length || 0 });
        known.push(...(l.exercises || []));
      }));
    }
  }
}

if (skipListening) {
  known.filter(k => k.type === 'listen').forEach(k => known.push(listenToWritten(JSON.parse(JSON.stringify(k)))));
}

const PORT = 8000 + Math.floor(Math.random() * 900);
const server = spawn('python3', ['-m', 'http.server', String(PORT), '--bind', '127.0.0.1'], { cwd: root, stdio: 'ignore' });
await new Promise(r => setTimeout(r, 800));
const BASE = `http://127.0.0.1:${PORT}/`;

const failures = [];
const seenTypes = { placement: {}, lesson: {}, exam: {} };
const fail = (msg) => { failures.push(msg); console.error('  FALHA:', msg); };

const browser = await chromium.launch();
const context = await browser.newContext({ viewport: { width: 400, height: 860 }, deviceScaleFactor: shotsDir ? 2 : 1, serviceWorkers: 'block' });
// Fake speech: record what the app would say and finish at once.
await context.addInitScript(() => {
  window.__spoken = [];
  const synth = {
    speak(u) { window.__spoken.push(u.text); setTimeout(() => u.onend && u.onend(), 10); },
    cancel() {}, getVoices() { return []; }, onvoiceschanged: null
  };
  Object.defineProperty(window, 'speechSynthesis', { value: synth, configurable: true });
  window.SpeechSynthesisUtterance = function (text) { this.text = text; };
});
const page = await context.newPage();
page.on('pageerror', e => fail(`erro na página: ${e.message}`));
page.on('console', m => { if (m.type() === 'error') fail(`console.error: ${m.text()}`); });

async function boot(stateOverrides, hash) {
  await page.goto(BASE + 'index.html');
  await page.evaluate((s) => {
    localStorage.clear();
    localStorage.setItem('lexis:v1', JSON.stringify({
      _version: 1, onboardingComplete: true, welcomeSeen: true, theme: 'light',
      user: { name: 'Teste', domainId: 'tech', interactionMode: 'speaking' },
      level: 'A1', module: 0, lesson: 0, ...s
    }));
  }, skipListening ? { skipListening: true, ...stateOverrides } : stateOverrides);
  await page.reload();
  await page.waitForTimeout(300);
  // Same path as tapping in the app: a hash change after startup.
  await page.evaluate((h) => { location.hash = '#' + h; }, hash);
  await page.waitForTimeout(300);
}

async function assertNoUnsupported(where) {
  const bad = await page.evaluate(() =>
    /tipo de (questão|exercício) (não suportado|desconhecido)/i.test(document.body.innerText) || !!document.querySelector('.qk-invalid'));
  if (bad) fail(`${where}: tela mostra questão não suportada/inválida`);
}

/** Answers the question on screen (right or wrong). Returns its type. */
async function answer(scopeSel, wantRight) {
  // Listen: press play first so the fake speech records the sentence.
  if (await page.$(`${scopeSel} .qk-play`)) {
    await page.click(`${scopeSel} .qk-play`);
    await page.waitForTimeout(60);
  }
  return page.evaluate(({ scopeSel, wantRight, known }) => {
    const scope = document.querySelector(scopeSel);
    const holder = scope.closest('[data-question-type],[data-exercise-type]') || document.querySelector('[data-question-type],[data-exercise-type]');
    const type = holder.dataset.questionType || holder.dataset.exerciseType;
    const title = (document.querySelector('#placement-question, #question-prompt, .exercise-prompt')?.textContent || '').trim();
    const setText = (v) => { const i = scope.querySelector('.qk-text'); i.hidden = false; i.value = v; i.dispatchEvent(new Event('input', { bubbles: true })); };
    let q;
    if (type === 'correct') {
      const sentence = [...scope.querySelectorAll('.qk-word')].map(w => w.textContent).join(' ');
      q = known.find(k => k.type === 'correct' && k.prompt.split(' ').filter(Boolean).join(' ') === sentence);
    } else if (type === 'listen') {
      const said = window.__spoken[window.__spoken.length - 1];
      q = known.find(k => k.type === 'listen' && (k.audioText || k.answer) === said);
    } else if (type === 'mcq' || type === 'order') {
      // Several questions share a generic prompt ("Qual frase está correta?"): match the options too.
      const opts = [...scope.querySelectorAll('.exam-option-text, .qk-order-bank .qk-chip')].map(o => o.textContent).sort().join('|');
      q = known.find(k => k.type === type && k.prompt === title && [...k.options].sort().join('|') === opts);
    } else {
      q = known.find(k => k.type === type && k.prompt === title);
    }
    if (!q) return { type, error: `questão não encontrada nos dados: ${type} "${title}"` };

    if (type === 'mcq') {
      const idx = wantRight ? q.answer : (q.answer + 1) % q.options.length;
      scope.querySelector(`.exam-option[data-index="${idx}"]`).click();
    } else if (type === 'fill') {
      setText(wantRight ? q.answer : 'xyz');
    } else if (type === 'listen') {
      setText(wantRight ? (q.audioText || q.answer) : 'xyz');
    } else if (type === 'order') {
      const words = wantRight ? q.answer : [...q.answer].reverse();
      const used = new Set();
      for (const w of words) {
        const chip = [...scope.querySelectorAll('.qk-order-bank .qk-chip')].find(c => c.textContent === w && !used.has(c));
        chip.click();
      }
      const built = [...scope.querySelectorAll('.qk-order-answer .qk-chip')].map(c => c.textContent);
      if (built.join(' ') !== words.join(' ')) return { type, error: `ordem montada errada: ${built.join(' ')}` };
    } else if (type === 'correct') {
      const words = [...scope.querySelectorAll('.qk-word')];
      words[q.errorIndex ?? 0].click();
      setText(wantRight ? q.answer : 'xyz');    } else if (type === 'write') {
      setText(wantRight ? q.answer : 'ok');
    }
    return { type, prompt: q.prompt };
  }, { scopeSel, wantRight, known });
}

// ---------- Placement ----------
for (const [label, pattern] of [['tudo certo', () => true], ['tudo errado', () => false], ['alternado', (i) => i % 2 === 0]]) {
  console.log(`Nivelamento (${label})`);
  await boot({}, 'placement');
  for (let i = 0; i < 10; i++) {
    await page.waitForSelector('#placement-options');
    await assertNoUnsupported(`nivelamento ${label} q${i + 1}`);
    const counter = await page.textContent('.placement-progress p');
    if (!counter.includes(`Questão ${i + 1} de 10`)) fail(`nivelamento ${label}: contador "${counter.trim()}" na questão ${i + 1}`);
    if (!(await page.isDisabled('#placement-next'))) fail(`nivelamento ${label} q${i + 1}: "Próxima" habilitado sem resposta`);
    const r = await answer('#placement-options', pattern(i));
    if (r.error) { fail(`nivelamento ${label} q${i + 1}: ${r.error}`); break; }
    seenTypes.placement[r.type] = (seenTypes.placement[r.type] || 0) + 1;
    if (shotsDir && label === 'tudo certo' && ['order', 'correct'].includes(r.type) && !seenTypes[`shot_${r.type}`]) {
      seenTypes[`shot_${r.type}`] = true;
      await page.screenshot({ path: join(shotsDir, `nivelamento-${r.type}.png`) });
    }
    if (await page.isDisabled('#placement-next')) { fail(`nivelamento ${label} q${i + 1} (${r.type}): "Próxima" continua desabilitado após responder`); break; }
    await page.click('#placement-next');
  }
  await page.waitForSelector('#start-learning', { timeout: 3000 }).catch(() => fail(`nivelamento ${label}: tela de resultado não apareceu`));
  const level = await page.textContent('.placement-page h2').catch(() => '?');
  console.log(`  resultado: ${level}`);
  if (label === 'tudo certo' && !['C1', 'C2'].includes(level)) fail(`nivelamento tudo certo deu ${level} (esperado C1/C2)`);
  if (label === 'tudo errado' && level !== 'A1') fail(`nivelamento tudo errado deu ${level} (esperado A1)`);
  if (shotsDir && label === 'tudo certo') await page.screenshot({ path: join(shotsDir, 'nivelamento-resultado.png') });
}

// ---------- Lessons ----------
for (const l of lessons) {
  console.log(`Lição ${l.domainId}/${l.mode}/${l.level} ${l.mi + 1}.${l.li + 1} "${l.title}" (${l.count} exercícios)`);
  await boot({ level: l.level, module: l.mi, lesson: l.li, user: { name: 'Teste', domainId: l.domainId, interactionMode: l.mode } }, `lesson/${l.level}/${l.mi}/${l.li}`);
  // Step 1 is the Contexto Real: "Começar prática" opens the exercises.
  await page.waitForSelector('#start-practice', { timeout: 3000 }).then(() => page.click('#start-practice')).catch(() => fail(`lição ${l.title}: sem "Começar prática"`));
  for (let i = 0; i < l.count; i++) {
    await page.waitForSelector('#exercise-content', { timeout: 3000 }).catch(() => {});
    await assertNoUnsupported(`lição ${l.title} ex${i + 1}`);
    const r = await answer('#exercise-content', true);
    if (r.error) { fail(`lição ${l.title} ex${i + 1}: ${r.error}`); break; }
    seenTypes.lesson[r.type] = (seenTypes.lesson[r.type] || 0) + 1;
    if (await page.$('#submit-exercise')) {
      if (await page.isDisabled('#submit-exercise')) { fail(`lição ${l.title} ex${i + 1} (${r.type}): "Verificar" desabilitado após responder`); break; }
      await page.click('#submit-exercise');
    }
    const ok = await page.$('#exercise-feedback .exercise-feedback.success');
    if (!ok) fail(`lição ${l.title} ex${i + 1} (${r.type}): resposta certa não foi aceita`);
    if (shotsDir && ['order', 'correct'].includes(r.type) && !seenTypes[`lshot_${r.type}`]) {
      seenTypes[`lshot_${r.type}`] = true;
      await page.screenshot({ path: join(shotsDir, `licao-${r.type}.png`), fullPage: false });
    }
    await page.click('#next-exercise');
  }
  await page.waitForSelector('.lesson-complete', { timeout: 3000 }).catch(() => fail(`lição ${l.title}: não chegou em "Lição Concluída"`));
}

// ---------- Exams ----------
for (const level of ['A1', 'A2', 'B1', 'B2', 'C1', 'C2']) {
  console.log(`Prova ${level}`);
  await boot({ level }, `exam/${level}`);
  await page.waitForSelector('#exam-options');
  const total = parseInt((await page.textContent('.exam-question-counter')).match(/de (\d+)/)[1], 10);
  if (total < 8) fail(`prova ${level}: só ${total} questões`);
  for (let i = 0; i < total; i++) {
    await assertNoUnsupported(`prova ${level} q${i + 1}`);
    const r = await answer('#exam-options', true);
    if (r.error) { fail(`prova ${level} q${i + 1}: ${r.error}`); break; }
    seenTypes.exam[r.type] = (seenTypes.exam[r.type] || 0) + 1;
    if (i === 1) {
      // Back and forward: the answer of question 2 must still be there.
      await page.click('#prev-question');
      await page.click('#next-question');
      const kept = await page.evaluate(() => !!document.querySelector('#exam-options .exam-option.selected, #exam-options .qk-order-answer .qk-chip, #exam-options .qk-word.selected') || [...document.querySelectorAll('#exam-options .qk-text')].some(i => i.value));
      if (!kept) fail(`prova ${level}: resposta perdida ao voltar/avançar`);
    }
    await page.click('#next-question');
  }
  await page.waitForSelector('.exam-results-score', { timeout: 3000 }).catch(() => fail(`prova ${level}: tela de resultado não apareceu`));
  const score = await page.textContent('.exam-results-score').catch(() => '?');
  console.log(`  nota: ${score}`);
  if (score.trim() !== '100%') fail(`prova ${level}: tudo certo deu ${score}`);
  if (shotsDir && level === 'A1') await page.screenshot({ path: join(shotsDir, 'prova-resultado.png') });
}

await browser.close();
server.kill();

console.log('\nTipos vistos:', JSON.stringify({ placement: seenTypes.placement, lesson: seenTypes.lesson, exam: seenTypes.exam }));
for (const t of ['mcq', 'fill', 'order', 'correct', ...(skipListening ? [] : ['listen'])]) {
  if (!seenTypes.lesson[t]) fail(`nenhuma lição testou o tipo ${t}`);
}
if (skipListening && (seenTypes.lesson.listen || seenTypes.exam.listen || seenTypes.placement.listen)) {
  fail('com "Pular questões de escuta" ligado ainda apareceu questão de escuta');
}
if (!seenTypes.exam.write) fail('nenhuma prova testou o tipo write (produção)');
for (const t of ['mcq', 'fill', 'order', 'correct']) {
  if (!seenTypes.placement[t]) fail(`nivelamento não mostrou o tipo ${t} em 3 rodadas`);
}
if (failures.length) {
  console.error(`\n${failures.length} falha(s).`);
  process.exit(1);
}
console.log('OK: nivelamento, todas as lições e provas sem erro.');
