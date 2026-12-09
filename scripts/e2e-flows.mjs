#!/usr/bin/env node
/**
 * End-to-end check of the main flows in headless Chromium (Playwright),
 * at a phone viewport, tapping the real buttons (no hash shortcuts):
 *  - onboarding for every area (A1, a different skill each), "Começar do Zero"
 *  - Estudar never shows "em produção" for any area x skill x level
 *  - Estudar > "Continuar" > every lesson start to finish > "Continuar" to the
 *    next lesson (also across modules) > level exam > results > next level
 *  - onboarding with "Teste de Nivelamento", and Provas > placement test
 *  - Progresso (analytics), Perfil (config), theme buttons, header toggle
 *  - "Procurar atualizações" on the web and inside a fake APK
 *  - back button out of a lesson, reload on a lesson link, reset progress
 *  - login screen before the questions, header back arrow on every screen,
 *    Android back button (fake plugin), lesson resume (continue / start over)
 * Every tap is followed by a liveness probe: if the page stops answering for
 * 4 s, that is reported as a freeze. Page errors and console errors fail too.
 *
 * Usage: node scripts/e2e-flows.mjs [--shots <dir>]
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

const known = [];
Object.values(QUESTION_BANK).forEach(list => known.push(...list));
const storiesData = JSON.parse(readFileSync(join(root, 'assets/data/stories.json'), 'utf8'));
storiesData.stories.forEach(st => st.chapters.forEach(c => known.push(...c.challenge)));
const tracks = [];
for (const [domainId, domain] of Object.entries(curriculum.domains)) {
  for (const [mode, levels] of Object.entries(domain)) {
    if (typeof levels !== 'object' || !levels) continue;
    for (const [level, data] of Object.entries(levels)) {
      known.push(...(data?.exam?.questions || []));
      const lessons = [];
      data?.modules?.forEach((m, mi) => m.lessons?.forEach((l, li) => {
        lessons.push({ mi, li, title: l.title, count: l.exercises?.length || 0 });
        known.push(...(l.exercises || []));
      }));
      if (lessons.length) tracks.push({ domainId, mode, level, lessons });
    }
  }
}

const PORT = 8000 + Math.floor(Math.random() * 900);
const server = spawn('python3', ['-m', 'http.server', String(PORT), '--bind', '127.0.0.1'], { cwd: root, stdio: 'ignore' });
await new Promise(r => setTimeout(r, 800));
const BASE = `http://127.0.0.1:${PORT}/`;

const failures = [];
const fail = (msg) => { failures.push(msg); console.error('  FALHA:', msg); };

const browser = await chromium.launch();
let context, page, frozen = false;

async function newPage({ native = false } = {}) {
  if (context) await context.close().catch(() => {});
  context = await browser.newContext({ viewport: { width: 400, height: 860 }, deviceScaleFactor: shotsDir ? 2 : 1, serviceWorkers: 'block', acceptDownloads: true });
  await context.addInitScript((native) => {
    window.__spoken = [];
    const synth = {
      speak(u) { window.__spoken.push(u.text); setTimeout(() => u.onend && u.onend(), 10); },
      cancel() {}, getVoices() { return []; }, onvoiceschanged: null
    };
    Object.defineProperty(window, 'speechSynthesis', { value: synth, configurable: true });
    window.SpeechSynthesisUtterance = function (text) { this.text = text; };
    if (native) window.Capacitor = { isNativePlatform: () => true, getPlatform: () => 'android' };
  }, native);
  if (native) {
    await context.route('**/version.json', r => r.fulfill({ contentType: 'application/json', body: '{"versionCode":10,"versionName":"1.0.10"}' }));
    await context.route('https://api.github.com/**', r => r.fulfill({
      contentType: 'application/json',
      body: JSON.stringify({ tag_name: 'v1.0.12', assets: [{ name: 'cew-english.apk', browser_download_url: 'https://example.invalid/cew-english.apk' }] })
    }));
  }
  page = await context.newPage();
  frozen = false;
  page.on('pageerror', e => fail(`erro na página: ${e.message}`));
  page.on('console', m => {
    if (m.type() !== 'error') return;
    const t = m.text();
    if (/Failed to load resource|net::ERR/.test(t)) return; // offline / blocked network in tests
    fail(`console.error: ${t}`);
  });
}

/** Fails and returns false if the page stopped answering (infinite loop). */
async function alive(where) {
  const ok = await Promise.race([
    page.evaluate(() => true).catch(() => false),
    new Promise(r => setTimeout(() => r(false), 4000))
  ]);
  if (!ok) { fail(`${where}: a tela TRAVOU (página não responde)`); frozen = true; }
  return ok;
}

async function tap(sel, where) {
  if (frozen) return false;
  try {
    await page.click(sel, { timeout: 4000, noWaitAfter: true });
  } catch (e) {
    fail(`${where}: não consegui tocar em ${sel} (${e.message.split('\n')[0]})`);
    await alive(where);
    return false;
  }
  await page.waitForTimeout(150);
  return alive(where);
}

async function hash() { return page.evaluate(() => location.hash); }

async function goHash(h, where) {
  if (frozen) return false;
  await page.evaluate((h) => { location.hash = h; }, h).catch(() => {});
  await page.waitForTimeout(300);
  return alive(where);
}

async function seed(s) {
  await page.goto(BASE + 'index.html');
  await page.evaluate((s) => {
    localStorage.clear();
    localStorage.setItem('lexis:v1', JSON.stringify({
      _version: 1, onboardingComplete: true, welcomeSeen: true, theme: 'light',
      user: { name: 'Teste', domain: 'tech', domainId: 'tech', interactionMode: 'speaking' },
      level: 'A1', module: 0, lesson: 0, ...s
    }));
  }, s);
  await page.reload();
  await page.waitForTimeout(300);
}

/** Answers the question on screen (right or wrong). Same as e2e-questions.mjs. */
async function answer(scopeSel, wantRight) {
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
    } else if (type === 'correct') {
      const words = [...scope.querySelectorAll('.qk-word')];
      words[q.errorIndex ?? 0].click();
      setText(wantRight ? q.answer : 'xyz');    } else if (type === 'write') {
      setText(wantRight ? q.answer : 'ok');
    }
    return { type };
  }, { scopeSel, wantRight, known });
}

/** Lesson step 1 (Contexto Real): "Começar prática" before the exercises. */
async function startPractice(name) {
  await page.waitForSelector('#start-practice, #exercise-content, .resume-card', { timeout: 3000 }).catch(() => {});
  if (await page.$('#start-practice')) return tap('#start-practice', `${name}: Começar prática`);
  return true;
}

/**
 * Answers the whole lesson: `count` steps, then the questions brought back
 * after a mistake (mastery loop), until "Lição Concluída".
 */
async function doLessonExercises(name, count, wantRight = () => true) {
  if (!(await startPractice(name))) return false;
  for (let i = 0; i < count * 4 && !frozen; i++) {
    if (i >= count && (await page.$('.lesson-complete'))) break;
    await page.waitForSelector('#exercise-content', { timeout: 3000 }).catch(() => {});
    const r = await answer('#exercise-content', wantRight(i));
    if (r.error) { fail(`${name} ex${i + 1}: ${r.error}`); return false; }
    if (await page.$('#submit-exercise')) {
      if (!(await tap('#submit-exercise', `${name} ex${i + 1} Verificar`))) return false;
    }
    if (!(await tap('#next-exercise', `${name} ex${i + 1} Próximo`))) return false;
  }
  return page.waitForSelector('.lesson-complete', { timeout: 3000 }).then(() => true)
    .catch(() => { fail(`${name}: não chegou em "Lição Concluída"`); return false; });
}

async function doExam(name, wantRight = () => true) {
  const ok = await page.waitForSelector('#exam-options', { timeout: 4000 }).then(() => true).catch(() => false);
  if (!ok) { fail(`${name}: prova não abriu`); return null; }
  const counter = await page.textContent('.exam-question-counter');
  const total = parseInt(counter.match(/de (\d+)/)[1], 10);
  const first = parseInt(counter.match(/Questão (\d+)/)[1], 10) - 1; // a saved exam resumes mid-way
  for (let i = first; i < total && !frozen; i++) {
    const r = await answer('#exam-options', wantRight(i));
    if (r.error) { fail(`${name} q${i + 1}: ${r.error}`); return null; }
    if (!(await tap('#next-question', `${name} q${i + 1}`))) return null;
  }
  await page.waitForSelector('.exam-results-score', { timeout: 3000 }).catch(() => fail(`${name}: sem tela de resultado`));
  return (await page.textContent('.exam-results-score').catch(() => '?')).trim();
}

async function doPlacement(name, wantRight) {
  let i = 0;
  for (; i < 21 && !frozen; i++) {
    const which = await Promise.race([
      page.waitForSelector('#placement-options', { timeout: 3000 }).then(() => 'q'),
      page.waitForSelector('#start-learning', { timeout: 3000 }).then(() => 'end')
    ]).catch(() => null);
    if (which === 'end') break;
    if (!which) { fail(`${name}: questão ${i + 1} não apareceu`); return null; }
    const r = await answer('#placement-options', wantRight(i));
    if (r.error) { fail(`${name} q${i + 1}: ${r.error}`); return null; }
    if (!(await tap('#placement-next', `${name} q${i + 1}`))) return null;
  }
  await page.waitForSelector('#start-learning', { timeout: 3000 }).catch(() => fail(`${name}: sem resultado`));
  if (i < 15 || i > 20) fail(`${name}: o teste teve ${i} questões (esperado 15 a 20)`);
  if (!(await page.$('.placement-bands'))) fail(`${name}: resultado sem pontuação por faixa`);
  return (await page.textContent('.placement-page h2').catch(() => '?')).trim();
}

async function onboarding(domainId, mode, start) {
  await page.goto(BASE + 'index.html');
  await page.evaluate(() => localStorage.clear());
  await page.reload();
  await page.waitForTimeout(300);
  // Login screen first: this run goes on without an account.
  if (await page.$('.welcome-page')) await tap('#welcome-skip', 'entrada: Continuar sem conta');
  else fail(`primeira abertura sem a tela de login (rota ${await hash()})`);
  // Goal first (it pre-selects area and skill), then area and skill steps.
  if (await page.$('#goals-grid')) {
    await tap('#goals-grid [data-goal="work"]', 'onboarding objetivo');
    await tap('#next-step', 'onboarding Próximo (objetivo)');
  } else fail('onboarding sem a etapa de objetivo');
  for (let step = 0; step < 2 && !frozen; step++) {
    if (await page.$('#domains-grid')) await tap(`#domains-grid [data-domain="${domainId}"]`, 'onboarding área');
    else if (await page.$('#modes-grid')) await tap(`#modes-grid [data-mode="${mode}"]`, 'onboarding habilidade');
    await tap('#next-step', 'onboarding Próximo');
  }
  if (await page.$('#daily-goal-grid [data-minutes="15"]')) await tap('#daily-goal-grid [data-minutes="15"]', 'onboarding meta diária');
  await tap(start === 'test' ? '#start-test' : '#start-zero', 'onboarding começar');
  // The profile is saved (300 ms debounce) before the app moves on.
  await page.waitForFunction(() => location.hash !== '#onboarding', null, { timeout: 2000 }).catch(() => {});
  await page.waitForTimeout(200);
}

const mainText = () => page.textContent('#main-content').catch(() => '');

// ---------- 1. Every track: onboarding > Continuar > all lessons > exam > next level ----------
// Every skill uses the same core track, so each area runs A1 with a different skill.
const SKILLS = ['speaking', 'reading', 'writing', 'listening', 'full'];
const trackRuns = tracks.filter(t => t.level === 'A1')
  .map((t, i) => ({ ...t, chosen: SKILLS[i % SKILLS.length] }));

for (const t of trackRuns) {
  const name = `${t.domainId}/${t.chosen}`;
  console.log(`Trilha ${name} (${t.lessons.length} lições)`);
  await newPage();
  await onboarding(t.domainId, t.chosen, 'zero');
  if (frozen) continue;
  if ((await hash()) !== '#study') fail(`${name}: após onboarding a rota é ${await hash()}`);
  const txt = await mainText();
  if (/Modo Aceleração/.test(txt)) fail(`${name}: "Modo Aceleração" aparece antes de qualquer exercício`);
  if (/lições de Completa/.test(txt)) fail(`${name}: aviso "lições de Completa"`);
  const domName = curriculum.domains[t.domainId].name;
  if (!txt.includes(domName)) fail(`${name}: "Seu Foco Atual" não mostra "${domName}"`);
  if (shotsDir && t.domainId === 'travel' && t.chosen === 'full') await page.screenshot({ path: join(shotsDir, 'estudar-travel-completa.png') });

  for (const [n, l] of t.lessons.entries()) {
    if (frozen) break;
    const lname = `${name} lição ${l.mi + 1}.${l.li + 1} "${l.title}"`;
    if (n === 0 && !(await tap('#continue-lesson', `${lname}: Continuar (Estudar)`))) break;
    const h = await hash();
    if (h !== `#lesson/${t.level}/${l.mi}/${l.li}`) { fail(`${lname}: rota ${h}`); break; }
    const title = (await page.textContent('#lesson-title').catch(() => '')).trim();
    if (title !== l.title) { fail(`${lname}: abriu "${title}"`); break; }
    if (n === 0 && shotsDir && t.domainId === 'travel' && t.chosen === 'full') await page.screenshot({ path: join(shotsDir, 'licao-aberta.png') });
    // Some lessons with wrong answers too.
    if (!(await doLessonExercises(lname, l.count, (i) => n % 2 === 0 || i % 3 !== 0))) break;
    if (!(await tap('.lesson-complete #continue-btn', `${lname}: Continuar (Lição Concluída)`))) break;
    if (n === 1 && t.lessons[n + 1]) {
      // Leave mid-track, come back through Estudar: it must show the next lesson.
      if (!(await goHash('#study', `${lname}: ir para Estudar`))) break;
      const next = t.lessons[n + 1];
      const card = await page.textContent('#current-lesson-card').catch(() => '');
      if (!card.includes(next.title)) fail(`${lname}: Estudar não mostra a próxima lição "${next.title}"`);
      if (!(await tap('#continue-lesson', `${lname}: Continuar de novo`))) break;
    }
  }
  if (frozen) continue;
  const h = await hash();
  if (h !== `#exam/${t.level}`) { fail(`${name}: ao fim das lições a rota é ${h} (esperado prova)`); continue; }
  const score = await doExam(`${name} prova`, () => true);
  console.log(`  prova: ${score}`);
  if (score !== '100%') fail(`${name}: prova tudo certo deu ${score}`);
  if (!(await tap('#continue-btn', `${name}: Continuar após prova`))) continue;
  const level = await page.evaluate(() => window.LexisEngine.state.get('level'));
  if (level !== 'A2') fail(`${name}: após passar na prova o nível é ${level}`);
  {
    // Learning journal: every finished lesson, the exam and the profile.
    const saved = await page.evaluate(() => JSON.parse(localStorage.getItem('lexis:v1')));
    const done = Object.keys(saved?.stats?.lessonsDone || {}).length;
    if (done !== t.lessons.length) fail(`${name}: stats.lessonsDone = ${done} (esperado ${t.lessons.length})`);
    if (saved?.stats?.levelCredit?.A1 !== 'exam') fail(`${name}: A1 não marcado como concluído pela prova`);
    if (!(saved?.gamification?.xpEarned > 0)) fail(`${name}: XP ganho não registrado`);
    if (!(saved?.stats?.studySeconds > 0)) fail(`${name}: tempo de estudo não registrado`);
    if (saved?.profile?.goal !== 'work' || saved?.profile?.dailyMinutes !== 15) fail(`${name}: perfil do onboarding ${JSON.stringify(saved?.profile)}`);
    if (!saved?.gamification?.achievements?.['first-lesson']) fail(`${name}: conquista "Primeiro passo" não desbloqueou`);
    if (saved?._version !== 3) fail(`${name}: progresso salvo com _version ${saved?._version}`);
    // Spaced repetition: expressions of finished lessons and wrong answers.
    const items = Object.values(saved?.srs?.items || {});
    if (!items.some(i => i.kind === 'chunk')) fail(`${name}: expressões das lições não entraram nas revisões`);
    if (!items.some(i => i.kind === 'exercise' && i.q?.prompt)) fail(`${name}: exercícios errados não entraram nas revisões`);
    if (!(saved?.mistakes?.topics?.['A1.1']?.n > 0)) fail(`${name}: respostas por tópico não registradas (${JSON.stringify(saved?.mistakes)})`);
  }
  if ((await hash()) !== '#study') fail(`${name}: Continuar após prova foi para ${await hash()}`);
  { const t2 = await mainText(); if (/em produção/i.test(t2) || !/Continuar/.test(t2)) fail(`${name}: Estudar após a prova não mostra a próxima lição`); }
}

// ---------- 1b. No area x skill x level shows "em produção" ----------
console.log('Estudar em todas as áreas, habilidades e níveis');
await newPage();
for (const domainId of Object.keys(curriculum.domains)) {
  for (const mode of SKILLS) {
    for (const level of ['A1', 'A2', 'B1', 'B2', 'C1', 'C2']) {
      if (frozen) break;
      await seed({ level, user: { name: 'Teste', domain: domainId, domainId, interactionMode: mode } });
      await goHash('#study', `Estudar ${domainId}/${mode}/${level}`);
      const txt = await mainText();
      if (/em produção/i.test(txt)) fail(`Estudar ${domainId}/${mode}/${level}: mostra "em produção"`);
      const first = curriculum.domains[domainId].core[level].modules[0].lessons[0].title;
      if (!txt.includes(first)) fail(`Estudar ${domainId}/${mode}/${level}: não mostra a lição "${first}"`);
    }
  }
}

// ---------- 2. Onboarding with placement test ----------
console.log('Onboarding com nivelamento');
await newPage();
await onboarding('tech', 'speaking', 'test');
if ((await hash()) !== '#placement') fail(`onboarding teste: rota ${await hash()}`);
else {
  const lvl = await doPlacement('nivelamento (onboarding)', (i) => i % 2 === 0);
  console.log(`  resultado: ${lvl}`);
  await tap('#start-learning', 'nivelamento: Começar a Estudar');
  if ((await hash()) !== '#study') fail(`nivelamento: Começar a Estudar foi para ${await hash()}`);
  const stLevel = await page.evaluate(() => window.LexisEngine.state.get('level'));
  if (stLevel !== lvl) fail(`nivelamento: resultado ${lvl} mas nível salvo ${stLevel}`);
  { const t3 = await mainText(); if (/em produção/i.test(t3) || !/Continuar/.test(t3)) fail('nivelamento: Estudar sem lição após o teste'); }
  if (await page.$('.track-option')) {
    await tap('.track-option', 'Conteúdo em produção: escolher trilha');
  }
}

// ---------- 3. Tabs, Provas, Progresso, Perfil ----------
console.log('Abas, provas, tema, backup, reset');
await newPage();
await seed({});
for (const tab of ['practice-hub', 'exams', 'analytics', 'config', 'study']) {
  await tap(`[data-tab="${tab}"]`, `aba ${tab}`);
  if ((await hash()) !== `#${tab}`) fail(`aba ${tab}: rota ${await hash()}`);
  if (!(await mainText()).trim()) fail(`aba ${tab}: tela vazia`);
}
await tap('[data-tab="exams"]', 'Provas');
await tap('#start-placement', 'Provas: Iniciar nivelamento');
const lvl2 = await doPlacement('nivelamento (Provas, tudo errado)', () => false);
if (lvl2 !== 'A1') fail(`nivelamento tudo errado deu ${lvl2}`);
await tap('#retake-test', 'nivelamento: Refazer');
await page.waitForSelector('#placement-options', { timeout: 3000 }).catch(() => fail('Refazer teste não reabriu o nivelamento'));
await goHash('#exams', 'voltar para Provas');
if (await page.$('.exam-card:not(.locked) .exam-action button')) {
  await tap('.exam-card:not(.locked) .exam-action button', 'Provas: prova A1');
  const sc = await doExam('prova A1 (tudo errado)', () => false);
  console.log(`  prova errada: ${sc}`);
  if (await page.$('#review-btn')) await tap('#review-btn', 'Revisar Erros');
  await goHash('#exams', 'voltar para Provas');
} else fail('Provas: nenhuma prova liberada no A1');
// Locked exam must not open.
await goHash('#exam/C2', 'prova C2 bloqueada');
if (await page.$('#exam-options')) fail('prova C2 abriu sem ter chegado ao C2');

await goHash('#analytics', 'Progresso');
await page.waitForSelector('#dash-title', { timeout: 3000 }).catch(() => fail('Progresso: Dashboard não apareceu'));
{
  const txt = await mainText();
  for (const label of ['Palavras e expressões', 'Exercícios feitos', 'Tempo de estudo', 'Taxa de acerto', 'Streak atual', 'Melhor streak', 'Mapa CEFR', 'Recordes pessoais', 'Conquistas']) {
    if (!txt.includes(label)) fail(`Dashboard sem "${label}"`);
  }
  if ((await page.$$('.cefr-row')).length !== 6) fail('Mapa CEFR não tem as 6 faixas');
  // The exam answered above counts as exercises done.
  const answers = await page.evaluate(() => JSON.parse(localStorage.getItem('lexis:v1'))?.stats?.answers || 0);
  if (answers < 1) fail(`stats.answers não contou as respostas da prova (${answers})`);
}
await page.waitForTimeout(600);
if (!(await page.$('#weekly-chart'))) fail('Dashboard sem gráfico semanal');
if (shotsDir) await page.screenshot({ path: join(shotsDir, 'progresso.png'), fullPage: true });
await tap('#see-achievements', 'Ver todas as conquistas');
if ((await hash()) !== '#achievements') fail(`Ver todas foi para ${await hash()}`);
if ((await page.$$('.ach-card')).length < 30) fail('catálogo de conquistas incompleto');
await tap('[data-filter="habit"]', 'Conquistas: filtro Consistência');
if (shotsDir) await page.screenshot({ path: join(shotsDir, 'conquistas.png'), fullPage: true });
await tap('#ach-back', 'Conquistas: voltar');
if ((await hash()) !== '#analytics') fail(`voltar das conquistas foi para ${await hash()}`);

await goHash('#config', 'Perfil');
for (const th of ['dark', 'light', 'system']) {
  if (await page.$(`.tab-trigger[data-theme="${th}"]`)) await tap(`.tab-trigger[data-theme="${th}"]`, `tema ${th}`);
}
await tap('.tab-trigger[data-theme="light"]', 'tema claro');
const before = await page.evaluate(() => document.documentElement.dataset.theme);
await tap('#theme-toggle', 'botão de tema do topo');
const afterTheme = await page.evaluate(() => document.documentElement.dataset.theme);
if (before === afterTheme) fail(`botão de tema do topo não mudou o tema (${before})`);
await page.reload(); await page.waitForTimeout(400);
const persisted = await page.evaluate(() => document.documentElement.dataset.theme);
if (persisted !== afterTheme) fail(`tema não ficou salvo após recarregar (${afterTheme} -> ${persisted})`);

await goHash('#config', 'Perfil');
// Objetivo, meta diária e acessibilidade de leitura
await page.selectOption('#goal-select', 'travel');
await page.selectOption('#daily-select', '20');
await page.waitForTimeout(400);
{
  const prof = await page.evaluate(() => JSON.parse(localStorage.getItem('lexis:v1'))?.profile);
  if (prof?.goal !== 'travel' || prof?.dailyMinutes !== 20) fail(`Perfil: objetivo/meta não salvos (${JSON.stringify(prof)})`);
}
await tap('#high-contrast', 'Alto contraste');
await tap('.tab-trigger[data-font-size="large"]', 'Fonte grande');
await tap('#dyslexia-font', 'Fonte para dislexia');
{
  const attrs = await page.evaluate(() => [document.documentElement.dataset.contrast, document.documentElement.dataset.fontSize, document.documentElement.dataset.font]);
  if (attrs.join() !== 'high,large,dyslexic') fail(`acessibilidade não aplicada: ${attrs}`);
  if (shotsDir) await page.screenshot({ path: join(shotsDir, 'perfil-acessibilidade.png') });
  await page.waitForTimeout(400);
  await page.reload(); await page.waitForTimeout(500);
  const kept = await page.evaluate(() => [document.documentElement.dataset.contrast, document.documentElement.dataset.fontSize, document.documentElement.dataset.font]);
  if (kept.join() !== 'high,large,dyslexic') fail(`acessibilidade não ficou salva: ${kept}`);
  await goHash('#config', 'Perfil');
  await tap('#high-contrast', 'Alto contraste (desligar)');
  await tap('.tab-trigger[data-font-size="normal"]', 'Fonte normal');
  await tap('#dyslexia-font', 'Fonte para dislexia (desligar)');
}
if (await page.$('#check-update-btn')) {
  await tap('#check-update-btn', 'Procurar atualizações (web)');
  await page.waitForTimeout(400);
}
const dl = page.waitForEvent('download', { timeout: 3000 }).catch(() => null);
await tap('#export-backup', 'Exportar backup');
if (!(await dl)) fail('Exportar backup não baixou arquivo');

// Change area in Perfil (with confirmation) -> study shows the new area.
if (await page.$('#domain-select')) {
  await page.selectOption('#domain-select', 'business');
  await tap('#profile-form [type="submit"]', 'Perfil: salvar área');
  if (await page.$('#confirm-btn')) await tap('#confirm-btn', 'Perfil: confirmar troca');
  await page.waitForTimeout(300);
  if (!(await mainText()).includes(curriculum.domains.business.name)) fail('trocar área no Perfil: Estudar não mostra a nova área');
  await goHash('#config', 'Perfil');
}

await tap('#reset-progress', 'Resetar');
await tap('#confirm-btn', 'Resetar: confirmar 1');
await page.waitForTimeout(300);
await tap('#confirm-btn', 'Resetar: confirmar 2');
await page.waitForTimeout(300);
if ((await hash()) !== '#welcome') fail(`após reset a rota é ${await hash()} (esperado a tela de login)`);
await tap('#welcome-skip', 'após reset: Continuar sem conta');
if (await page.$('.option-card.selected')) fail('após reset o onboarding já vem com opção marcada (dados antigos)');

// ---------- 4. Lesson links and back button ----------
console.log('Links e voltar');
await newPage();
await seed({});
await page.goto(BASE + 'index.html#lesson/A1/0/0'); await page.waitForTimeout(500);
await alive('abrir link de lição');
await goHash('#lesson?level=A1&module=0&lesson=0', 'link antigo #lesson?level=...');
if (!frozen && !(await page.$('#lesson-title'))) fail('link antigo de lição não abriu a lição');
await goHash('#study', 'Estudar');
await tap('#continue-lesson', 'Continuar');
await page.goBack(); await page.waitForTimeout(300);
if (await alive('voltar da lição') && (await hash()) !== '#study') fail(`voltar da lição foi para ${await hash()}`);
// A lesson far ahead is redirected to the current one, without freezing.
await goHash('#lesson/A1/0/2', 'lição bloqueada');
if (!frozen && (await hash()) !== '#lesson/A1/0/0') fail(`lição bloqueada foi para ${await hash()}`);

// ---------- 4b. Retake placement: never moves down, keeps XP, offers up ----------
console.log('Refazer nivelamento (sem rebaixar)');
await newPage();
await seed({ level: 'B1', module: 1, lesson: 0, xp: 1234, _version: 3,
  stats: { answers: 40, correct: 30, lessonsDone: { 'A1|0|0': '2026-12-01' } }, gamification: { xpEarned: 1234, bestStreak: 3, achievements: {} } });
await goHash('#config', 'Perfil');
await tap('#config-placement', 'Perfil: Refazer nivelamento');
{
  const lvl = await doPlacement('refazer (tudo errado)', () => false);
  const st = await page.evaluate(() => ({ level: window.LexisEngine.state.get('level'), xp: window.LexisEngine.state.get('gamification').xpEarned }));
  if (lvl !== 'A1') fail(`refazer tudo errado: resultado ${lvl}`);
  if (st.level !== 'B1') fail(`refazer tudo errado rebaixou para ${st.level}`);
  if (st.xp !== 1234) fail(`refazer apagou XP (${st.xp})`);
  if (shotsDir) await page.screenshot({ path: join(shotsDir, 'nivelamento-refazer.png'), fullPage: true });
  await tap('#retake-test', 'refazer de novo');
  const up = await doPlacement('refazer (tudo certo)', () => true);
  if (up !== 'C2') fail(`refazer tudo certo: resultado ${up}`);
  if (shotsDir) await page.screenshot({ path: join(shotsDir, 'nivelamento-resultado.png'), fullPage: true });
  if (!(await page.$('#accept-level'))) fail('refazer tudo certo não ofereceu subir de nível');
  else {
    await tap('#accept-level', 'Ir para o nível novo');
    const st2 = await page.evaluate(() => ({ level: window.LexisEngine.state.get('level'), xp: window.LexisEngine.state.get('gamification').xpEarned, credit: window.LexisEngine.state.get('stats').levelCredit }));
    if (st2.level !== 'C2') fail(`aceitar nível novo: nível ${st2.level}`);
    if (st2.xp !== 1234) fail(`aceitar nível novo apagou XP (${st2.xp})`);
    if (st2.credit?.C1 !== 'placement') fail(`níveis abaixo não marcados como dominados: ${JSON.stringify(st2.credit)}`);
    if ((await hash()) !== '#study') fail(`aceitar nível novo foi para ${await hash()}`);
  }
}

// ---------- 4c. Login first, back arrow everywhere, lesson resume ----------
console.log('Login no início, seta voltar e retomar lição');
const visible = (sel) => page.isVisible(sel).catch(() => false);
const lessonCount = (m, l) => curriculum.domains.tech.core.A1.modules[m].lessons[l].exercises.length;
async function doSomeExercises(name, n) {
  if (!(await startPractice(name))) return false;
  for (let i = 0; i < n && !frozen; i++) {
    await page.waitForSelector('#exercise-content', { timeout: 3000 }).catch(() => {});
    const r = await answer('#exercise-content', true);
    if (r.error) { fail(`${name} ex${i + 1}: ${r.error}`); return false; }
    if (await page.$('#submit-exercise')) await tap('#submit-exercise', `${name} ex${i + 1} Verificar`);
    if (!(await tap('#next-exercise', `${name} ex${i + 1} Próximo`))) return false;
  }
  return true;
}

await newPage();
await page.goto(BASE + 'index.html');
await page.evaluate(() => localStorage.clear());
await page.reload(); await page.waitForTimeout(400);
if ((await hash()) !== '#welcome') fail(`primeira abertura: rota ${await hash()} (esperado #welcome)`);
if (!(await page.$('#welcome-email')) || !(await page.$('#welcome-form [data-action="signup"]'))) fail('tela de login sem e-mail ou "Criar conta"');
if (await visible('#app-back')) fail('seta voltar aparece na tela de login');
if (await visible('#tabbar')) fail('menu inferior aparece na tela de login');
if (shotsDir) await page.screenshot({ path: join(shotsDir, 'login-inicio.png') });
await goHash('#placement', 'nivelamento sem passar pelo login');
if ((await hash()) !== '#welcome') fail(`nivelamento antes do login: rota ${await hash()}`);
await tap('#welcome-skip', 'Continuar sem conta');
if ((await hash()) !== '#onboarding') fail(`Continuar sem conta foi para ${await hash()}`);
if (!(await visible('#app-back'))) fail('onboarding sem seta voltar');
await tap('#app-back', 'voltar do onboarding');
if ((await hash()) !== '#welcome') fail(`voltar do onboarding foi para ${await hash()}`);
await tap('#welcome-skip', 'Continuar sem conta (2)');
await tap('#goals-grid [data-goal="work"]', 'objetivo');
await tap('#next-step', 'Próximo');
await tap('#app-back', 'voltar na etapa 2 do onboarding');
if (!(await page.$('#goals-grid'))) fail('voltar na etapa 2 não voltou para a pergunta anterior');
await page.waitForTimeout(400);
await page.reload(); await page.waitForTimeout(400);
if ((await hash()) !== '#onboarding') fail(`login pulado volta a aparecer ao reabrir (rota ${await hash()})`);

// Someone who already studies without an account (site or app): login once, then study.
await seed({ welcomeSeen: false });
if ((await hash()) !== '#welcome') fail(`aluno sem conta não viu a tela de login (rota ${await hash()})`);
await goHash('#analytics', 'aba antes de escolher no login');
if ((await hash()) !== '#welcome') fail(`aba abriu sem passar pelo login (${await hash()})`);
await tap('#welcome-skip', 'aluno antigo: Continuar sem conta');
if ((await hash()) !== '#study') fail(`aluno antigo: Continuar sem conta foi para ${await hash()}`);
await page.waitForTimeout(400);
await page.reload(); await page.waitForTimeout(400);
if ((await hash()) !== '#study') fail(`login volta a aparecer depois de escolher (rota ${await hash()})`);

// Back arrow on every tab and screen
await seed({});
if (await visible('#app-back')) fail('seta voltar aparece no Estudar (tela inicial)');
await tap('.tab-item[data-tab="exams"]', 'aba Provas');
if (!(await visible('#app-back'))) fail('aba Provas sem seta voltar');
await tap('.tab-item[data-tab="analytics"]', 'aba Progresso');
if (!(await visible('#app-back'))) fail('aba Progresso sem seta voltar');
await tap('#app-back', 'voltar de Progresso');
if ((await hash()) !== '#exams') fail(`voltar de Progresso foi para ${await hash()} (esperado #exams)`);
await tap('#app-back', 'voltar de Provas');
if ((await hash()) !== '#study') fail(`voltar de Provas foi para ${await hash()}`);
await tap('.tab-item[data-tab="config"]', 'aba Perfil');
if (shotsDir) await page.screenshot({ path: join(shotsDir, 'perfil-com-voltar.png') });
await tap('#app-back', 'voltar de Perfil');
if ((await hash()) !== '#study') fail(`voltar de Perfil foi para ${await hash()}`);
for (const [h, parent] of [['#achievements', '#study'], ['#reviews', '#study']]) {
  await goHash(h, h);
  if (!(await visible('#app-back'))) fail(`${h} sem seta voltar`);
  await tap('#app-back', `voltar de ${h}`);
  if ((await hash()) !== parent) fail(`voltar de ${h} foi para ${await hash()}`);
}

// Lesson: leave halfway, come back, continue from there
{
  const total = lessonCount(0, 0);
  await tap('#continue-lesson', 'retomar: abrir lição 1.1');
  if (!(await visible('#app-back'))) fail('lição sem seta voltar');
  await doSomeExercises('retomar: lição 1.1', 3);
  if (shotsDir) await page.screenshot({ path: join(shotsDir, 'licao-com-voltar.png') });
  await tap('#app-back', 'voltar no meio da lição');
  if ((await hash()) !== '#study') fail(`voltar da lição foi para ${await hash()}`);
  const toast = await page.textContent('#toast-container').catch(() => '');
  if (!/exercício 4 de/.test(toast)) fail(`voltar da lição sem aviso de progresso salvo ("${toast.trim()}")`);
  const hint = await page.textContent('#resume-hint').catch(() => '');
  if (!/exercício 4 de/.test(hint)) fail(`Estudar não mostra a lição em andamento ("${hint}")`);
  if (shotsDir) await page.screenshot({ path: join(shotsDir, 'estudar-licao-em-andamento.png') });
  await page.waitForTimeout(400);
  await page.reload(); await page.waitForTimeout(400); // as if the app was closed
  await tap('#continue-lesson', 'retomar: abrir de novo');
  if (!(await page.$('.resume-card'))) fail('lição incompleta não oferece continuar ou recomeçar');
  else {
    if (shotsDir) { await page.waitForTimeout(300); await page.screenshot({ path: join(shotsDir, 'licao-continuar-ou-recomecar.png') }); }
    await tap('#resume-continue', 'Continuar de onde parei');
    // Only the remaining exercises: starting over would not reach the end here.
    if (await doLessonExercises('retomar: resto da lição 1.1', total - 3)) {
      await page.waitForTimeout(450); // saves are debounced (300 ms)
      const left = await page.evaluate(() => JSON.parse(localStorage.getItem('lexis:v1'))?.lessonResume || {});
      if (left['A1|0|0']) fail('lição concluída continua marcada como em andamento');
      await tap('.lesson-complete #continue-btn', 'retomar: Continuar (Lição Concluída)');
    }
  }
}
// Next lesson: leave halfway, come back, start over
{
  const total = lessonCount(0, 1);
  if ((await hash()) !== '#lesson/A1/0/1') fail(`depois da lição 1.1 a rota é ${await hash()}`);
  await doSomeExercises('recomeçar: lição 1.2', 2);
  await tap('#app-back', 'voltar no meio da lição 1.2');
  await tap('#continue-lesson', 'recomeçar: abrir de novo');
  if (!(await page.$('#resume-restart'))) fail('lição 1.2 incompleta não oferece recomeçar');
  else {
    await tap('#resume-restart', 'Recomeçar do início');
    if (await doLessonExercises('recomeçar: lição 1.2 inteira', total)) await tap('.lesson-complete #continue-btn', 'recomeçar: Continuar');
  }
}
// Exam: leaving asks first
await goHash('#exam/A1', 'abrir prova');
await tap('#app-back', 'voltar na prova');
if (!(await page.$('[data-stay]'))) fail('sair da prova não pede confirmação');
else {
  if (shotsDir) await page.screenshot({ path: join(shotsDir, 'prova-sair.png') });
  await tap('[data-stay]', 'prova: Continuar aqui');
  await page.waitForTimeout(250);
  if ((await hash()) !== '#exam/A1') fail(`"Continuar aqui" saiu da prova (${await hash()})`);
  await tap('#app-back', 'voltar na prova (2)');
  await tap('[data-leave]', 'prova: Sair da prova');
  await page.waitForTimeout(250);
  if ((await hash()).startsWith('#exam')) fail('"Sair da prova" não saiu');
}

// Android back button (plugin @capacitor/app simulated)
await newPage({ native: true });
await context.addInitScript(() => {
  window.__minimized = 0;
  window.Capacitor.Plugins = { App: {
    addListener(ev, fn) { if (ev === 'backButton') window.__androidBack = fn; return { remove() {} }; },
    minimizeApp() { window.__minimized++; }
  } };
});
await seed({});
await page.waitForTimeout(3800); // update notice opens 3 s after start
const androidBack = async (where) => { await page.evaluate(() => window.__androidBack?.()); await page.waitForTimeout(350); return alive(where); };
if (!(await page.evaluate(() => typeof window.__androidBack === 'function'))) fail('Android: botão voltar não foi registrado');
else {
  if (await page.$('#confirm-btn')) {
    await androidBack('Android: voltar com aviso aberto');
    if (await page.$('#confirm-btn')) fail('Android: voltar não fechou o aviso aberto');
  }
  await goHash('#analytics', 'Android: Progresso');
  await androidBack('Android: voltar de Progresso');
  if ((await hash()) !== '#study') fail(`Android: voltar de Progresso foi para ${await hash()}`);
  await tap('#continue-lesson', 'Android: abrir lição');
  await doSomeExercises('Android: lição', 1);
  await androidBack('Android: voltar da lição');
  if ((await hash()) !== '#study') fail(`Android: voltar da lição foi para ${await hash()}`);
  await androidBack('Android: voltar no início');
  if ((await page.evaluate(() => window.__minimized)) !== 1) fail('Android: voltar no início não minimizou o app');
}

// ---------- 5. Update check inside a (fake) APK ----------
console.log('Atualização dentro do APK (simulado)');
await newPage({ native: true });
await seed({});
await page.waitForTimeout(3800); // the app checks 3 s after opening
await alive('APK abrindo');
if (!(await page.$('#confirm-btn'))) fail('APK: aviso de versão nova não apareceu ao abrir');
else {
  if (shotsDir) await page.screenshot({ path: join(shotsDir, 'aviso-atualizacao.png') });
  await tap('#cancel-btn', 'APK: Agora não');
}
await goHash('#config', 'APK Perfil');
await tap('#check-update-btn', 'APK: Procurar atualizações');
await page.waitForTimeout(500);
if (!(await page.$('#confirm-btn'))) fail('APK: botão manual não ofereceu a versão nova');
else await tap('#cancel-btn', 'APK: Agora não (manual)');

// ---------- 6. Revisões Pendentes, Seus Pontos Fracos, treino por tópico ----------
console.log('Revisões e pontos fracos');
await newPage();
await seed({});
await tap('#continue-lesson', 'revisões: Continuar');
{
  const cur = curriculum.domains.tech.core.A1.modules[0].lessons[0];
  await doLessonExercises('revisões: lição 1.1 (tudo errado)', cur.exercises.length, () => false);
  await tap('.lesson-complete #continue-btn', 'revisões: Continuar (Lição Concluída)');
}
// Everything due yesterday, as if a day had passed.
await page.evaluate(() => {
  const st = window.LexisEngine.state;
  const srs = st.get('srs');
  const d = new Date(); d.setDate(d.getDate() - 1);
  const pad = n => String(n).padStart(2, '0');
  const y = `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  Object.values(srs.items).forEach(i => { i.due = y; });
  st.set('srs', { ...srs, items: { ...srs.items } });
});
await goHash('#analytics', 'revisões: Estudar (via Progresso)');
await goHash('#study', 'revisões: Estudar');
if (!(await page.$('#study-reviews'))) fail('Estudar não mostra "Revisões pendentes"');
if (!(await page.$('#study-weak'))) fail('Estudar não sugere o ponto fraco');
if (shotsDir) await page.screenshot({ path: join(shotsDir, 'estudar-revisoes.png'), fullPage: true });
await tap('#study-reviews', 'Revisões pendentes');
if ((await hash()) !== '#reviews') fail(`Revisar foi para ${await hash()}`);
if (!/Revisões Pendentes/.test(await mainText())) fail('tela de Revisões não abriu');
if (shotsDir) await page.screenshot({ path: join(shotsDir, 'revisoes.png'), fullPage: true });
const due0 = await page.evaluate(() => Object.keys(window.LexisEngine.state.get('srs').items).length);
await tap('#rev-start', 'Revisar agora');
let cards = 0; let exercises = 0;
for (let i = 0; i < 60 && !frozen; i++) {
  if (await page.$('#rev-again')) break;
  if (await page.$('#rev-show')) {
    if (shotsDir && cards === 0) await page.screenshot({ path: join(shotsDir, 'revisao-cartao.png') });
    await tap('#rev-show', 'Mostrar resposta');
    if (await page.isVisible('#rev-show')) fail('revisão: "Mostrar resposta" continua visível depois de tocar');
    if (shotsDir && cards === 0) await page.screenshot({ path: join(shotsDir, 'revisao-cartao-verso.png') });
    await tap(cards % 3 === 2 ? '#rev-no' : '#rev-yes', 'Lembrei / Não lembrei');
    cards++;
  } else if (await page.$('#exercise-content')) {
    const r = await answer('#exercise-content', true);
    if (r.error) { fail(`revisão: ${r.error}`); break; }
    if (await page.$('#submit-exercise')) await tap('#submit-exercise', 'revisão: Verificar');
    await tap('#next-exercise', 'revisão: Próximo');
    exercises++;
  } else { fail('revisão: nem cartão nem exercício na tela'); break; }
}
if (!(await page.$('#rev-again'))) fail('revisão não terminou');
if (!cards || !exercises) fail(`revisão sem os dois tipos (cartões ${cards}, exercícios ${exercises})`);
{
  const saved = await page.evaluate(() => JSON.parse(JSON.stringify(window.LexisEngine.state.get('srs'))));
  const items = Object.values(saved.items);
  const moved = items.filter(i => i.box > 0).length;
  const reset = items.filter(i => i.reps > 0 && i.box === 0).length;
  if (!moved) fail('revisão: nenhum item subiu de intervalo');
  if (!reset) fail('revisão: "Não lembrei" não voltou o item para o início');
  const today = Object.keys(saved.log).sort().pop();
  if (!(saved.log[today]?.n >= Math.min(20, due0))) fail(`revisão: log ${JSON.stringify(saved.log)}`);
}
await tap('#rev-again', 'Ver revisões');
if (!/Retenção/.test(await mainText())) fail('resumo de revisões sem retenção');
await goHash('#analytics', 'Progresso (pontos fracos)');
await page.waitForSelector('.weak-topics', { timeout: 4000 }).catch(() => {});
if (!/Seus Pontos Fracos/.test(await mainText())) fail('Progresso sem "Seus Pontos Fracos"');
if (!(await page.$('.weak-train[data-topic="A1.1"]'))) fail('Pontos fracos não lista o tópico A1.1');
if (shotsDir) { await page.waitForTimeout(800); await page.locator('.weak-topics').screenshot({ path: join(shotsDir, 'pontos-fracos.png') }); }
await tap('.weak-train[data-topic="A1.1"]', 'Treinar ponto fraco');
if ((await hash()) !== '#practice?topic=A1.1') fail(`Treinar foi para ${await hash()}`);
await page.waitForSelector('#practice-exercise', { timeout: 4000 }).catch(() => {});
if (!(await page.$('#practice-exercise'))) fail('treino por tópico sem exercícios');
else {
  const title = await mainText();
  if (!/Verbo to be/.test(title)) fail('treino por tópico sem o nome do tópico');
  await tap('#practice-exit', 'Sair do treino');
  if ((await hash()) !== '#analytics') fail(`Sair do treino foi para ${await hash()}`);
}
await goHash('#reviews?recurring=1', 'Erros recorrentes');
if (!/Erros recorrentes/.test(await mainText())) fail('tela de erros recorrentes não abriu');

// ---------- 7. Praticar e Story Mode ----------
console.log('Praticar e Story Mode');
await newPage();
await seed({});
await tap('[data-tab="practice-hub"]', 'aba Praticar');
if ((await hash()) !== '#practice-hub') fail(`aba Praticar: rota ${await hash()}`);
await page.waitForSelector('#hub-story', { timeout: 4000 }).catch(() => fail('Praticar sem o card do Story Mode'));
if (!(await page.$('#hub-reviews'))) fail('Praticar sem o card de revisões');
if (shotsDir) await page.screenshot({ path: join(shotsDir, 'praticar.png'), fullPage: true });
await tap('#hub-story', 'Story Mode: Começar');
if ((await hash()) !== '#story?id=london-1') fail(`Story Mode abriu ${await hash()}`);
await page.waitForSelector('.story-line', { timeout: 4000 }).catch(() => fail('capítulo sem cena'));
await tap('#story-translate', 'Mostrar tradução');
if (!(await page.isVisible('.story-pt'))) fail('tradução da cena não apareceu');
await tap('#story-play-all', 'Ouvir a cena');
await page.waitForTimeout(600);
const spoken = await page.evaluate(() => window.__spoken.length);
if (spoken < 3) fail(`"Ouvir a cena" falou só ${spoken} frases`);
if (shotsDir) { await page.evaluate(() => window.scrollTo(0, 0)); await page.waitForTimeout(300); } if (shotsDir) await page.screenshot({ path: join(shotsDir, 'story-cena.png'), fullPage: true });
await tap('#story-next', 'cena: Continuar');
if (!(await page.$('.story-grammar'))) fail('capítulo sem gramática');
if (shotsDir) await page.screenshot({ path: join(shotsDir, 'story-vocabulario.png'), fullPage: true });
await tap('#story-next', 'Fazer o desafio');
await doLessonExercises('Story Mode desafio', storiesData.stories[0].chapters[0].challenge.length, (i) => i !== 1);
await page.waitForSelector('#story-next-chapter', { timeout: 4000 }).catch(() => fail('capítulo não terminou'));
{
  const st = await page.evaluate(() => ({ story: window.LexisEngine.state.get('story'), srs: window.LexisEngine.state.get('srs'), gam: window.LexisEngine.state.get('gamification') }));
  if (!st.story?.done?.['london-1']) fail(`capítulo não salvo: ${JSON.stringify(st.story)}`);
  const vocab = Object.values(st.srs?.items || {}).filter(i => i.kind === 'chunk' && i.topic === 'A1.1');
  if (vocab.length < 3) fail(`vocabulário do capítulo não foi para as revisões (${vocab.length})`);
  if (!st.gam?.achievements?.['story-1']) fail('conquista "Era uma vez" não desbloqueou');
  if (!(st.gam?.xpEarned >= 50)) fail(`XP do capítulo não somou (${st.gam?.xpEarned})`);
}
if (shotsDir) await page.screenshot({ path: join(shotsDir, 'story-fim.png') });
await tap('#story-next-chapter', 'Próximo capítulo');
if ((await hash()) !== '#story?id=london-2') fail(`próximo capítulo abriu ${await hash()}`);
await goHash('#story', 'lista de capítulos');
await page.waitForSelector('.story-chapter', { timeout: 4000 }).catch(() => {});
{
  const states = await page.$$eval('.story-chapter', els => els.map(e => e.classList.contains('locked') ? 'L' : e.classList.contains('done') ? 'D' : 'O').join(''));
  if (states !== 'DOLLLLLLLLLL') fail(`estados dos capítulos no A1: ${states}`);
  if (shotsDir) await page.screenshot({ path: join(shotsDir, 'story-capitulos.png'), fullPage: true });
}
// A locked chapter by link falls back to the list.
await goHash('#story?id=london-7', 'capítulo bloqueado por link');
if (await page.$('.story-line')) fail('capítulo bloqueado abriu pelo link');
const active = await page.$eval('.tab-item.active', el => el.dataset.tab).catch(() => null);
if (active !== 'practice-hub') fail(`aba ativa no Story Mode: ${active}`);
// Six tabs fit with the largest font.
await page.evaluate(() => { document.documentElement.dataset.fontSize = 'xlarge'; });
await page.waitForTimeout(200);
{
  const overflow = await page.$$eval('.tab-label', els => els.some(e => e.scrollWidth > e.clientWidth + 1));
  if (overflow) fail('rótulos das 6 abas cortados com fonte grande');
  if (shotsDir) await page.screenshot({ path: join(shotsDir, 'abas-fonte-grande.png') });
}

// ---------- 8. Translation in every tab, save at every answer ----------
console.log('Tradução em todas as abas e salvamento a cada resposta');
await newPage();
await seed({});
// Lesson: "Ocultar" from step 1, "Reler" after.
await goHash('#lesson/A1/0/0', 'lição para ocultar contexto');
await page.waitForSelector('#start-practice', { timeout: 4000 }).catch(() => {});
const ctxBtn = async () => (await page.textContent('#lesson-context .context-reopen').catch(() => '')).trim();
if ((await ctxBtn()) !== 'Ocultar') fail(`passo 1 sem botão Ocultar no Contexto Real (veio "${await ctxBtn()}")`);
else {
  await tap('#lesson-context .context-reopen', 'Ocultar contexto');
  if (await page.isVisible('#lesson-context .context-body')) fail('Ocultar não escondeu o Contexto Real');
  if ((await ctxBtn()) !== 'Reler') fail('depois de ocultar, o botão não virou Reler');
  await tap('#lesson-context .context-reopen', 'Reler contexto');
  if (!(await page.isVisible('#lesson-context .context-body'))) fail('Reler não mostrou o Contexto Real');
}
// Save at once after an answer (no 300 ms debounce).
const savedAt = () => page.evaluate(() => JSON.parse(localStorage.getItem('lexis:v1'))?._savedAt || 0);
const savedBefore = await savedAt();
await page.evaluate(() => window.dispatchEvent(new CustomEvent('lexis:learned', { detail: { at: Date.now(), type: 'answer', correct: true, source: 'practice', xp: 0 } })));
await page.waitForTimeout(40);
if (!((await savedAt()) > savedBefore)) fail('resposta não foi salva na hora (localStorage sem _savedAt novo)');
// Treino: translation button on the exercises of a topic.
await goHash('#practice?topic=A1.1', 'Treino A1.1');
let sawTr = false;
for (let i = 0; i < 6 && !sawTr && !frozen; i++) {
  await page.waitForSelector('#practice-exercise #exercise-content', { timeout: 3000 }).catch(() => {});
  if (await page.$('#practice-exercise .tr-toggle')) { sawTr = true; break; }
  const r = await answer('#practice-exercise #exercise-content', true);
  if (r.error) { fail(`Treino: ${r.error}`); break; }
  if (await page.$('#submit-exercise')) await tap('#submit-exercise', 'Treino Verificar');
  await tap('#next-exercise', 'Treino Próximo');
}
if (!sawTr) fail('Treino A1.1 sem botão "Ver tradução"');
else {
  await tap('#practice-exercise .tr-toggle', 'Treino: Ver tradução');
  if (!((await page.textContent('#practice-exercise .tr-text').catch(() => '')).trim()) || !(await page.isVisible('#practice-exercise .tr-text'))) fail('Treino: tradução não apareceu');
}
// Exam: answers saved at every question, resumed after closing the app.
await goHash('#exam/A1', 'prova para retomar');
await page.waitForSelector('#exam-options', { timeout: 4000 }).catch(() => {});
for (let i = 0; i < 2 && !frozen; i++) {
  const r = await answer('#exam-options', true);
  if (r.error) { fail(`prova retomar q${i + 1}: ${r.error}`); break; }
  await tap('#next-question', `prova retomar q${i + 1}`);
}
await page.reload();
await page.waitForTimeout(400);
await goHash('#exam/A1', 'reabrir prova');
await page.waitForSelector('.exam-question-counter', { timeout: 4000 }).catch(() => {});
const resumed = (await page.textContent('.exam-question-counter').catch(() => '')).trim();
if (!/Questão 3 de/.test(resumed)) fail(`prova não retomou na questão 3 (${resumed})`);
let examTr = false;
for (let i = 0; i < 3 && !examTr && !frozen; i++) {
  if (await page.$('.exam-question .tr-toggle')) { examTr = true; break; }
  await tap('#prev-question', 'prova: anterior');
}
if (!examTr) fail('prova A1 sem botão "Ver tradução"');
const sc7 = await doExam('prova A1 retomada');
if (!sc7) fail('prova retomada não terminou');
const leftover = await page.evaluate(() => JSON.parse(localStorage.getItem('lexis:v1'))?.examResume ?? null);
await page.waitForTimeout(400);
if (await page.evaluate(() => JSON.parse(localStorage.getItem('lexis:v1'))?.examResume)) fail(`prova terminada continua salva para retomar (${JSON.stringify(leftover).slice(0, 80)})`);

await browser.close();
server.kill();

if (failures.length) {
  console.error(`\n${failures.length} falha(s).`);
  process.exit(1);
}
console.log('OK: fluxos principais sem travar e sem erros.');
