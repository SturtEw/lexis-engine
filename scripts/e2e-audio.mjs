#!/usr/bin/env node
/**
 * Áudio das lições em Chromium headless (Playwright), em 4 cenários:
 *  1. App Android: plugin nativo TextToSpeech recebe a frase limpa, em en-US.
 *  2. App Android sem voz em inglês: aparece a oferta de instalar a voz.
 *  3. Navegador com Web Speech: usa speechSynthesis.
 *  4. Sem nenhum motor de voz: o aviso mostra a fonética IPA do cartão,
 *     nunca o texto em inglês entre barras.
 * Também confere que todo cartão de bloco tem fonética IPA (não o texto).
 *
 * Uso: node scripts/e2e-audio.mjs [--shots <dir>]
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
const shotsDir = shotsIdx > 0 ? process.argv[shotsIdx + 1] : null;
if (shotsDir) mkdirSync(shotsDir, { recursive: true });

const PORT = 8000 + Math.floor(Math.random() * 900);
const server = spawn('python3', ['-m', 'http.server', String(PORT), '--bind', '127.0.0.1'], { cwd: root, stdio: 'ignore' });
await new Promise(r => setTimeout(r, 800));
const BASE = `http://127.0.0.1:${PORT}/`;

const failures = [];
const fail = (msg) => { failures.push(msg); console.error('  FALHA:', msg); };
const browser = await chromium.launch();

// Lição do print do Carlos: A2, tech, módulo 0, lição 1 (cartão "Yesterday / Last week / Two days ago")
const LESSON = { level: 'A2', module: 0, lesson: 0 };

async function scenario(name, initScript, check) {
  console.log(`\n${name}`);
  const context = await browser.newContext({ viewport: { width: 400, height: 860 }, deviceScaleFactor: shotsDir ? 2 : 1, serviceWorkers: 'block' });
  await context.addInitScript(initScript);
  const page = await context.newPage();
  page.on('pageerror', e => fail(`${name}: erro na página: ${e.message}`));
  await page.goto(BASE + 'index.html');
  await page.evaluate((s) => {
    localStorage.clear();
    localStorage.setItem('lexis:v1', JSON.stringify({
      _version: 1, onboardingComplete: true, theme: 'dark',
      user: { name: 'Teste', domainId: 'tech', interactionMode: 'speaking' },
      level: s.level, module: s.module, lesson: s.lesson
    }));
  }, LESSON);
  await page.reload();
  await page.waitForTimeout(300);
  await page.evaluate((s) => { location.hash = `#lesson/${s.level}/${s.module}/${s.lesson}`; }, LESSON);
  await page.waitForSelector('.speaker-btn[data-chunk]', { timeout: 8000 }).catch(() => fail(`${name}: lição sem cartões com áudio`));
  await check(page);
  if (shotsDir) await page.screenshot({ path: join(shotsDir, name.replace(/\W+/g, '-').toLowerCase() + '.png') });
  await context.close();
}

const nativeMock = (fail) => `
  window.__spoken = [];
  window.Capacitor = {
    isNativePlatform: () => true,
    Plugins: { TextToSpeech: {
      speak: async (o) => { window.__spoken.push(o); ${fail ? "throw new Error('This language is not supported.');" : ''} },
      stop: async () => {},
      openInstall: async () => { window.__openInstall = true; }
    } }
  };
  // O WebView do Android não tem speechSynthesis
  delete window.speechSynthesis; delete window.SpeechSynthesisUtterance;
  Object.defineProperty(window, 'speechSynthesis', { value: undefined, configurable: true });
`;

await scenario('1 app Android com voz', nativeMock(false), async (page) => {
  const ipa = await page.$$eval('.chunk-card', cards => cards.map(c => ({
    phrase: c.querySelector('.chunk-phrase')?.textContent.trim(),
    ipa: c.querySelector('.chunk-phonetic')?.textContent.trim()
  })));
  for (const c of ipa) {
    if (!/^\/.+\/$/.test(c.ipa || '')) fail(`cartão "${c.phrase}" sem fonética IPA`);
    else if (c.ipa.toLowerCase().includes(c.phrase.toLowerCase().replace(/[.?!]+$/, ''))) fail(`cartão "${c.phrase}" mostra o texto como fonética: ${c.ipa}`);
  }
  await page.click('.speaker-btn[data-chunk]');
  await page.waitForTimeout(300);
  const spoken = await page.evaluate(() => window.__spoken);
  console.log('  falado:', JSON.stringify(spoken[0]));
  if (!spoken.length) fail('plugin nativo não foi chamado');
  else {
    if (spoken[0].lang !== 'en-US') fail(`idioma errado: ${spoken[0].lang}`);
    if (/\/|\.\.\./.test(spoken[0].text)) fail(`texto falado não foi limpo: ${spoken[0].text}`);
  }
  if (await page.$('.toast.warning')) fail('apareceu aviso de áudio com o plugin funcionando');
});

await scenario('2 app Android sem voz em ingles', nativeMock(true), async (page) => {
  await page.click('.speaker-btn[data-chunk]');
  await page.waitForSelector('.confirm-modal', { timeout: 3000 }).catch(() => fail('não ofereceu instalar a voz'));
  const msg = await page.textContent('.confirm-modal').catch(() => '');
  console.log('  modal:', msg.replace(/\s+/g, ' ').trim());
  if (!/\/.+\//.test(msg)) fail('modal sem a fonética');
});

await scenario('3 navegador com Web Speech', `
  window.__spoken = [];
  const synth = { speaking: false, getVoices: () => [{ name: 'Google US English', lang: 'en-US' }], cancel() {},
    speak(u) { window.__spoken.push({ text: u.text, lang: u.lang }); setTimeout(() => u.onend && u.onend(), 10); }, onvoiceschanged: null };
  Object.defineProperty(window, 'speechSynthesis', { value: synth, configurable: true });
  window.SpeechSynthesisUtterance = function (t) { this.text = t; };
`, async (page) => {
  await page.click('.speaker-btn[data-chunk]');
  await page.waitForTimeout(300);
  const spoken = await page.evaluate(() => window.__spoken);
  console.log('  falado:', JSON.stringify(spoken[0]));
  if (!spoken.length) fail('speechSynthesis não foi chamado');
  if (await page.$('.toast.warning')) fail('apareceu aviso de áudio com Web Speech funcionando');
});

await scenario('4 sem motor de voz', `
  Object.defineProperty(window, 'speechSynthesis', { value: undefined, configurable: true });
  delete window.speechSynthesis;
`, async (page) => {
  const btn = await page.$('.speaker-btn[data-chunk]');
  const { phrase, ipa } = await btn.evaluate(b => ({ phrase: b.dataset.chunk, ipa: b.dataset.phonetic }));
  await btn.click();
  await page.waitForSelector('.toast.warning', { timeout: 3000 }).catch(() => fail('sem aviso quando não há voz'));
  const msg = (await page.textContent('.toast.warning .toast-message').catch(() => '')).trim();
  console.log('  aviso:', msg);
  if (!msg.includes(ipa)) fail(`aviso não mostra a IPA ${ipa}: "${msg}"`);
  if (msg.toLowerCase().includes('/' + phrase.toLowerCase())) fail(`aviso mostra o texto como fonética: "${msg}"`);
});

await browser.close();
server.kill();
if (failures.length) { console.error(`\n${failures.length} falha(s).`); process.exit(1); }
console.log('\nOK: áudio e fonética funcionam nos 4 cenários.');
