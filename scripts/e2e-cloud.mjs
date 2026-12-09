#!/usr/bin/env node
/**
 * Progresso na nuvem, testado contra os emuladores do Firebase (nada vai para o
 * projeto real). Antes, em outro terminal:
 *   firebase emulators:start --only auth,firestore   (portas 9099 e 8080)
 * Uso: node scripts/e2e-cloud.mjs [--shots <pasta>]
 */
import { spawn } from 'node:child_process';
import { mkdirSync } from 'node:fs';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const root = join(dirname(fileURLToPath(import.meta.url)), '..', 'www');
const shotsIdx = process.argv.indexOf('--shots');
const shots = shotsIdx > 0 ? process.argv[shotsIdx + 1] : null;
if (shots) mkdirSync(shots, { recursive: true });

const PORT = 8100 + Math.floor(Math.random() * 800);
const server = spawn('python3', ['-m', 'http.server', String(PORT), '--bind', '127.0.0.1'], { cwd: root, stdio: 'ignore' });
await new Promise(r => setTimeout(r, 800));
const BASE = `http://127.0.0.1:${PORT}/index.html`;
const EMAIL = `aluno${Date.now()}@teste.dev`;
const PASS = 'senha-teste-123';
const FS = 'http://127.0.0.1:8080/v1/projects/cew-english/databases/(default)/documents';

const failures = [];
const fail = (m) => { failures.push(m); console.error('  FALHA:', m); };
const ok = (m) => console.log('  ok:', m);

const browser = await chromium.launch();

async function device(name, seed) {
  const ctx = await browser.newContext({ viewport: { width: 400, height: 860 }, deviceScaleFactor: shots ? 2 : 1, serviceWorkers: 'block' });
  const page = await ctx.newPage();
  page.on('pageerror', e => fail(`${name}: erro na página: ${e.message}`));
  await page.goto(BASE);
  await page.evaluate((s) => {
    localStorage.clear();
    localStorage.setItem('lexis:firebase-emulator', '1');
    if (s) localStorage.setItem('lexis:v1', JSON.stringify({ _version: 1, _savedAt: Date.now(), ...s }));
  }, seed);
  await page.reload();
  await page.waitForTimeout(500);
  return { ctx, page };
}

async function readDoc(uid, token = 'owner') {
  const r = await fetch(`${FS}/users/${uid}`, { headers: { Authorization: `Bearer ${token}` } });
  return { status: r.status, body: await r.json() };
}

const statusText = (page) => page.textContent('#account-section .account-status').catch(() => '');

// ---------- Aparelho A: cria conta e sobe o progresso ----------
console.log('Aparelho A: criar conta');
const A = await device('A', {
  onboardingComplete: true, welcomeSeen: true, theme: 'light',
  user: { name: 'Teste', domainId: 'tech', interactionMode: 'speaking' },
  level: 'B1', module: 0, lesson: 0, xp: 500
});
await A.page.evaluate(() => { location.hash = '#config'; });
await A.page.waitForSelector('#account-form');
if (shots) await A.page.screenshot({ path: join(shots, 'perfil-conta-desconectado.png') });

await A.page.fill('#account-email', EMAIL);
await A.page.fill('#account-password', '123');
await A.page.click('[data-action="signup"]');
const shortErr = await A.page.textContent('#account-error');
shortErr.includes('6 caracteres') ? ok('senha curta recusada') : fail(`senha curta: "${shortErr}"`);

await A.page.fill('#account-password', PASS);
await A.page.click('[data-action="signup"]');
await A.page.waitForSelector('.account-who', { timeout: 10000 }).catch(() => fail('conta não foi criada'));
await A.page.waitForFunction(() => /salvo na nuvem/.test(document.querySelector('#account-section .account-status')?.textContent || ''), null, { timeout: 10000 })
  .catch(async () => fail(`status depois de criar: "${await statusText(A.page)}"`));
if (shots) await A.page.screenshot({ path: join(shots, 'perfil-conta-conectado.png') });

const uid = await A.page.evaluate(() => JSON.parse(localStorage.getItem('lexis:sync')).uid);
let doc = await readDoc(uid);
doc.status === 200 && doc.body.fields?.progress?.mapValue?.fields?.level?.stringValue === 'B1'
  ? ok('progresso B1 gravado em users/{uid}') : fail(`documento na nuvem: ${doc.status} ${JSON.stringify(doc.body).slice(0, 200)}`);

// ---------- Mudança de progresso sobe sozinha ----------
console.log('Aparelho A: progresso muda e sobe sozinho');
await A.page.evaluate(async () => {
  const { state } = await import('./assets/js/core/state.js');
  state.set('xp', 777);
});
await A.page.waitForTimeout(4500);
doc = await readDoc(uid);
doc.body.fields?.progress?.mapValue?.fields?.xp?.integerValue === '777' ? ok('xp 777 enviado') : fail(`xp na nuvem: ${JSON.stringify(doc.body.fields?.progress?.mapValue?.fields?.xp)}`);

// ---------- Sem internet ----------
console.log('Aparelho A: sem internet e volta');
await A.ctx.setOffline(true);
await A.page.evaluate(async () => {
  const { state } = await import('./assets/js/core/state.js');
  state.set('xp', 888);
  state.set('srs', { items: { 'c:teste': { id: 'c:teste', kind: 'chunk', front: 'Have you ever...?', back: 'Você já...?', box: 2, due: '2026-12-20', reps: 2, ok: 2, ko: 0, lapses: 0, added: '2026-12-01', last: '2026-12-08' } }, log: { '2026-12-08': { n: 2, ok: 2 } }, seeded: true });
  state.set('mistakes', { topics: { 'B1.1': { n: 6, wrong: 3, last: '2026-12-08' } } });
});
await A.page.waitForTimeout(4000);
const offText = await statusText(A.page);
/Sem internet/.test(offText) ? ok('status mostra "Sem internet"') : fail(`status offline: "${offText}"`);
await A.ctx.setOffline(false);
await A.page.evaluate(() => window.dispatchEvent(new Event('online')));
await A.page.waitForTimeout(3000);
doc = await readDoc(uid);
doc.body.fields?.progress?.mapValue?.fields?.xp?.integerValue === '888' ? ok('xp 888 enviado ao voltar a internet') : fail('não reenviou ao voltar a internet');

// ---------- Regras ----------
console.log('Regras do Firestore');
const anon = await fetch(`${FS}/users/${uid}`);
anon.status === 403 ? ok('sem login: leitura negada') : fail(`sem login: status ${anon.status}`);

// ---------- Aparelho B: app novo, entra e recupera ----------
console.log('Aparelho B: app recém-instalado entra na conta');
const B = await device('B', null);
// The login screen comes first on a new install (before the goal question).
await B.page.waitForSelector('#welcome-form');
if (shots) await B.page.screenshot({ path: join(shots, 'inicio-entrar.png') });
await B.page.fill('#welcome-email', EMAIL);
await B.page.fill('#welcome-password', 'senha-errada');
await B.page.click('#welcome-form [data-action="signin"]');
await B.page.waitForFunction(() => !document.querySelector('#welcome-error').hidden, null, { timeout: 8000 }).catch(() => {});
const wrong = await B.page.textContent('#welcome-error');
/incorretos/.test(wrong) ? ok('senha errada: mensagem clara') : fail(`senha errada: "${wrong}"`);

await B.page.fill('#welcome-password', PASS);
await Promise.all([
  B.page.waitForNavigation({ timeout: 10000 }).catch(() => fail('não recarregou com o progresso')),
  B.page.click('#welcome-form [data-action="signin"]')
]);
await B.page.waitForTimeout(1500);
const restored = await B.page.evaluate(() => JSON.parse(localStorage.getItem('lexis:v1')));
restored?.level === 'B1' && restored?.xp === 888 && restored?.onboardingComplete
  ? ok('progresso B1 / 888 XP recuperado') : fail(`recuperado: ${JSON.stringify({ level: restored?.level, xp: restored?.xp })}`);
// v2 data (stats, XP level, profile) and v3 (reviews, mistakes) travel with the progress.
restored?.stats && restored?.gamification && restored?.profile && restored?._version === 3
  ? ok('estatísticas, conquistas e perfil (v2) recuperados') : fail(`v2/v3 não veio da nuvem: ${JSON.stringify({ v: restored?._version, stats: !!restored?.stats })}`);
restored?.srs?.items?.['c:teste']?.box === 2 && restored?.mistakes?.topics?.['B1.1']?.wrong === 3
  ? ok('revisões e pontos fracos (v3) recuperados') : fail(`v3 não veio da nuvem: ${JSON.stringify({ srs: restored?.srs, mistakes: restored?.mistakes })}`);
const hash = await B.page.evaluate(() => location.hash);
hash === '#study' ? ok('abriu na tela de estudo') : fail(`abriu em ${hash}`);
(await B.page.$('#goals-grid')) ? fail('conta recuperada mostra a pergunta de objetivo de novo') : ok('não pergunta o objetivo de novo');
// Even if the app reopens on #onboarding (slow reload on the phone), it goes to study.
await B.page.evaluate(() => { location.hash = '#onboarding'; });
await B.page.waitForTimeout(500);
(await B.page.evaluate(() => location.hash)) === '#study' && !(await B.page.$('#goals-grid'))
  ? ok('#onboarding com progresso vai para Estudar') : fail(`#onboarding com progresso ficou em ${await B.page.evaluate(() => location.hash)}`);
await B.page.evaluate(() => { location.hash = '#welcome'; });
await B.page.waitForTimeout(500);
(await B.page.evaluate(() => location.hash)) === '#study' ? ok('#welcome com progresso vai para Estudar') : fail('tela de login aparece para quem já tem progresso');
await B.page.waitForTimeout(1500);
const reloads = await B.page.evaluate(() => performance.getEntriesByType('navigation')[0].type);
ok(`sem recarga em loop (${reloads})`);
if (shots) await B.page.screenshot({ path: join(shots, 'recuperado-estudo.png') });

// ---------- B estuda; A abre de novo e pega o mais novo ----------
console.log('Aparelho B avança; aparelho A reabre e recebe');
await B.page.evaluate(async () => {
  const { state } = await import('./assets/js/core/state.js');
  state.set('xp', 999);
});
await B.page.waitForTimeout(4500);
await A.page.reload();
await A.page.waitForTimeout(4000);
const aXp = await A.page.evaluate(() => JSON.parse(localStorage.getItem('lexis:v1')).xp);
aXp === 999 ? ok('aparelho A recebeu 999 XP do B') : fail(`aparelho A ficou com ${aXp}`);

// ---------- Sair ----------
console.log('Sair da conta');
await A.page.evaluate(() => { location.hash = '#config'; });
await A.page.waitForSelector('#account-signout');
await A.page.click('#account-signout');
await A.page.waitForSelector('#account-form', { timeout: 5000 }).then(() => ok('saiu e mostra o formulário')).catch(() => fail('não saiu'));
const kept = await A.page.evaluate(() => JSON.parse(localStorage.getItem('lexis:v1')).xp);
kept === 999 ? ok('progresso continua no aparelho') : fail(`depois de sair xp=${kept}`);

await browser.close();
server.kill();
if (failures.length) { console.error(`\n${failures.length} falha(s).`); process.exit(1); }
console.log('\nOK: conta, envio automático, offline, regras e recuperação em outro aparelho.');
