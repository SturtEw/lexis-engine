#!/usr/bin/env node
/**
 * End-to-end check of the Falar tab (speaking & phonetics) in headless
 * Chromium at a phone viewport, with a fake SpeechRecognition that "hears"
 * the sentences queued in window.__speech:
 *  - 6th tab, home, accent toggle
 *  - Repetição: right sentence, wrong one (word by word colors, -20 XP on the
 *    balance, difficult words saved), live text, silence
 *  - Guia fonético: focus word swapped fails
 *  - Roleplay: natural suggestion (+130) and free answers
 *  - Ditado and Ler em voz alta (rhythm)
 *  - Progresso: Fonética & Dicção bottleneck with "Treinar Pronúncia Deste Item"
 *  - Lesson: "🎙️ Treinar fala" sheet over the lesson
 *  - No microphone: self-assessment only, +50 XP
 * Run: npm run e2e:speak [-- --shots <dir>] (also part of npm run e2e:flows)
 */
import { spawn } from 'node:child_process';
import { readFileSync, mkdirSync } from 'node:fs';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');

const root = join(dirname(fileURLToPath(import.meta.url)), '..', 'www');
const shotsIdx = process.argv.indexOf('--shots');
const shotsDir = shotsIdx > 0 ? process.argv[shotsIdx + 1] : null;
if (shotsDir) mkdirSync(shotsDir, { recursive: true });
const speaking = JSON.parse(readFileSync(join(root, 'assets/data/speaking.json'), 'utf8'));

const PORT = 8000 + Math.floor(Math.random() * 900);
const server = spawn('python3', ['-m', 'http.server', String(PORT), '--bind', '127.0.0.1'], { cwd: root, stdio: 'ignore' });
await new Promise(r => setTimeout(r, 800));
const BASE = `http://127.0.0.1:${PORT}/`;

const failures = [];
const fail = (msg) => { failures.push(msg); console.error('  FALHA:', msg); };
const browser = await chromium.launch();
let context, page;

async function newPage({ mic = true, dark = false } = {}) {
  if (context) await context.close().catch(() => {});
  context = await browser.newContext({ viewport: { width: 400, height: 860 }, deviceScaleFactor: shotsDir ? 2 : 1, serviceWorkers: 'block', colorScheme: dark ? 'dark' : 'light' });
  await context.addInitScript((mic) => {
    window.__spoken = [];
    const synth = {
      speak(u) { window.__spoken.push({ text: u.text, rate: u.rate, lang: u.lang }); setTimeout(() => u.onend && u.onend(), 10); },
      cancel() {},
      getVoices() { return [{ name: 'Google US English', lang: 'en-US' }, { name: 'Google UK English Female', lang: 'en-GB' }]; },
      onvoiceschanged: null,
      speaking: false
    };
    Object.defineProperty(window, 'speechSynthesis', { value: synth, configurable: true });
    window.SpeechSynthesisUtterance = function (text) { this.text = text; };
    if (!mic) {
      // Headless Chromium has webkitSpeechRecognition: remove it to test a device without one.
      Object.defineProperty(window, 'webkitSpeechRecognition', { value: undefined, configurable: true });
      Object.defineProperty(window, 'SpeechRecognition', { value: undefined, configurable: true });
      return;
    }
    window.__speech = [];
    window.SpeechRecognition = class {
      start() {
        setTimeout(() => {
          this.onstart?.();
          const t = window.__speech.shift();
          if (!t) { this.onerror?.({ error: 'no-speech' }); this.onend?.(); return; }
          this.onspeechstart?.();
          const words = t.split(' ');
          const half = { 0: { transcript: words.slice(0, Math.ceil(words.length / 2)).join(' ') }, length: 1, isFinal: false };
          this.onresult?.({ resultIndex: 0, results: { 0: half, length: 1 } });
          setTimeout(() => {
            const fin = { 0: { transcript: t }, length: 1, isFinal: true, [Symbol.iterator]: function* () { yield this[0]; } };
            this.onresult?.({ resultIndex: 0, results: { 0: fin, length: 1 } });
            setTimeout(() => this.onend?.(), 30);
          }, 600);
        }, 30);
      }
      stop() {}
    };
  }, mic);
  page = await context.newPage();
  page.on('pageerror', e => fail(`erro na página: ${e.message}`));
  page.on('console', m => {
    if (m.type() !== 'error') return;
    if (/Failed to load resource|net::ERR/.test(m.text())) return;
    fail(`console.error: ${m.text()}`);
  });
}

async function seed(s = {}) {
  await page.goto(BASE + 'index.html');
  await page.evaluate((s) => {
    localStorage.clear();
    localStorage.setItem('lexis:v1', JSON.stringify({
      _version: 1, onboardingComplete: true, welcomeSeen: true, theme: 'light',
      user: { name: 'Teste', domain: 'tech', domainId: 'tech', interactionMode: 'speaking' },
      level: 'A1', module: 0, lesson: 0, xp: 300, ...s
    }));
  }, s);
  await page.reload();
  await page.waitForTimeout(600);
}

async function go(h) {
  await page.evaluate((h) => { location.hash = h; }, h);
  await page.waitForTimeout(500);
}
async function tap(sel, where) {
  try { await page.click(sel, { timeout: 4000 }); await page.waitForTimeout(150); return true; } catch (e) { fail(`${where}: não toquei em ${sel} (${e.message.split('\n')[0]})`); return false; }
}
const st = (path) => page.evaluate((p) => window.LexisEngine.state.get(p), path);
const shot = async (name, full = true) => { if (shotsDir) { await page.waitForTimeout(250); await page.screenshot({ path: join(shotsDir, `${name}.png`), fullPage: full }); } };
const say = (t) => page.evaluate((t) => window.__speech.push(t), t);
async function speakAndWait(where) {
  await tap('.drill-mic:visible', where);
  await page.waitForSelector('.drill-result:not([hidden])', { timeout: 5000 }).catch(() => fail(`${where}: resultado não apareceu`));
  return page.$eval('.drill-result:not([hidden])', el => el.dataset.ok).catch(() => null);
}

// ---------- 1. Aba e início ----------
console.log('Falar: aba e início');
await newPage();
await seed();
const tabs = await page.$$eval('.tab-item', els => els.map(e => e.dataset.tab));
if (tabs.join() !== 'study,practice-hub,speak,exams,analytics,config') fail(`abas: ${tabs}`);
await tap('[data-tab="speak"]', 'aba Falar');
await page.waitForSelector('#speak-repeat', { timeout: 4000 }).catch(() => fail('Falar sem os 4 modos'));
for (const id of ['#speak-repeat', '#speak-listen', '#speak-roleplay', '#speak-phonetics', '#speak-lesson']) if (!(await page.$(id))) fail(`Falar sem ${id}`);
if ((await page.$eval('.tab-item.active', e => e.dataset.tab)) !== 'speak') fail('aba Falar não ficou ativa');
{
  const overflow = await page.$$eval('.tab-label', els => els.some(e => e.scrollWidth > e.clientWidth + 1));
  if (overflow) fail('rótulos das 6 abas cortados');
}
await shot('falar-inicio');
await tap('[data-accent="en-GB"]', 'sotaque britânico');
if ((await st('speaking'))?.prefs?.accent !== 'en-GB') fail('sotaque não salvo');
{
  const last = await page.evaluate(() => window.__spoken.at(-1));
  if (last?.lang !== 'en-GB') fail(`voz britânica tocou com lang ${last?.lang}`);
}
await tap('[data-accent="en-US"]', 'sotaque americano');

// ---------- 2. Repetição e dicção ----------
console.log('Falar: repetição');
await tap('#speak-repeat', 'Repetição');
await page.waitForSelector('.drill-target', { timeout: 4000 }).catch(() => fail('repetição sem frase'));
const first = speaking.phrases.tech.basic[0].en;
if ((await page.textContent('.drill-target')).trim() !== first) fail('repetição não começou pela 1ª frase de tech/basic');
await tap('[data-rate="0.75"]', 'ouvir 0.75x');
{
  const last = await page.evaluate(() => window.__spoken.at(-1));
  if (!last || Math.abs(last.rate - 0.75) > 0.01) fail(`0.75x falou com rate ${last?.rate}`);
}
const xp0 = (await st('gamification'))?.xpEarned || 0;
await say(first.replace(/[?,.!]/g, ''));
let ok = await speakAndWait('repetição frase 1');
if (ok !== '1') fail('frase dita certa não passou');
{
  const xp1 = (await st('gamification'))?.xpEarned || 0;
  if (xp1 - xp0 !== 50) fail(`XP após ouvir em 0.75x: ${xp1 - xp0} (esperado 50)`);
}
await tap('[data-next]', 'próxima frase');
const second = speaking.phrases.tech.basic[1].en;
const bal0 = await st('xp');
await say('the apple is walking on my phone');
ok = await speakAndWait('repetição frase 2 errada');
if (ok !== '0') fail('frase errada passou');
if (!(await page.$('.dw-swap, .dw-miss'))) fail('comparação sem palavras em vermelho');
if (!(await page.$('.dw-ok'))) fail('comparação sem palavras em verde');
if ((await st('xp')) !== Math.max(0, bal0 - 20)) fail(`saldo de XP após erro: ${bal0} -> ${await st('xp')}`);
await shot('falar-comparacao');
await say(second.replace(/[?,.!]/g, ''));
await tap('[data-retry]', 'tentar de novo');
await page.waitForSelector('.drill-result[data-ok="1"]', { timeout: 5000 }).catch(() => fail('segunda tentativa não passou'));
if ((await st('xp')) !== Math.max(0, bal0 - 20) + 50) fail(`retry: saldo ${await st('xp')} (esperado ${Math.max(0, bal0 - 20) + 50})`);
{
  const sp = await st('speaking');
  if (!sp?.words?.not) fail(`palavra difícil "not" não salva: ${JSON.stringify(sp?.words)}`);
  if (sp?.total?.n !== 3) fail(`tentativas salvas: ${sp?.total?.n}`);
}
await tap('[data-next]', 'próxima frase 3');
await say(speaking.phrases.tech.basic[2].en);
await tap('.drill-mic:visible', 'gravar 3');
await page.waitForTimeout(250);
{
  const live = await page.textContent('.drill-live-text').catch(() => '');
  if (!live || /Ouvindo/.test(live)) fail(`texto ao vivo não apareceu: "${live}"`);
  await shot('falar-ouvindo', false);
}
await page.waitForSelector('.drill-result[data-ok="1"]', { timeout: 5000 }).catch(() => fail('frase 3 não passou'));
await tap('[data-next]', 'próxima frase 4');
const bal1 = await st('xp');
await tap('.drill-mic:visible', 'gravar em silêncio');
await page.waitForSelector('.drill-msg:not([hidden])', { timeout: 4000 }).catch(() => fail('silêncio sem mensagem'));
if ((await st('xp')) !== bal1) fail('silêncio tirou XP');
if (!(await page.isVisible('.drill-mic'))) fail('botão de gravar sumiu após silêncio');

// ---------- 3. Guia fonético ----------
console.log('Falar: guia fonético');
await go('#speak?mode=phonetics');
if ((await page.$$('[data-point]')).length !== speaking.phonetics.length) fail('guia sem todos os sons');
await shot('falar-fonetica-lista');
await tap('[data-point="th-voiceless"]', 'TH sem voz');
await page.waitForSelector('.phon-pair', { timeout: 4000 }).catch(() => fail('sem pares de contraste'));
if ((await page.$$('.drill-target .dw-focus')).length < 3) fail('palavras-foco não destacadas');
await tap('.phon-pair .speaker-btn', 'ouvir par');
await say('I sink tree of them are thirsty');
ok = await speakAndWait('fonética th errado');
if (ok !== '0') fail('"sink" no lugar de "think" passou no treino de TH');
await shot('falar-fonetica-th');
await say('I think three of them are thirsty');
await tap('[data-retry]', 'TH de novo');
await page.waitForSelector('.drill-result[data-ok="1"]', { timeout: 5000 }).catch(() => fail('TH certo não passou'));
{
  const p = (await st('speaking'))?.points?.['th-voiceless'];
  if (!p || p.n !== 2 || p.ok !== 1) fail(`progresso do som: ${JSON.stringify(p)}`);
}

// ---------- 4. Roleplay ----------
console.log('Falar: roleplay');
await go('#speak?mode=roleplay');
if ((await page.$$('[data-roleplay]')).length !== 3) fail('roleplays de tecnologia != 3');
await tap('[data-roleplay="tech-standup"]', 'abrir roleplay');
await page.waitForSelector('[data-reply="1"]', { timeout: 4000 }).catch(() => fail('roleplay sem sugestões'));
await shot('falar-roleplay');
const rp = speaking.roleplays.find(r => r.id === 'tech-standup');
const xp2 = (await st('gamification')).xpEarned;
await tap('[data-reply="1"]', 'resposta natural');
await say(rp.turns[0].replies[1].en);
ok = await speakAndWait('roleplay natural');
if (ok !== '1') fail('resposta natural não passou');
if ((await st('gamification')).xpEarned - xp2 !== 130) fail(`XP resposta natural: ${(await st('gamification')).xpEarned - xp2} (esperado 130)`);
await tap('#rp-next', 'continuar conversa');
await page.waitForSelector('#rp-free', { timeout: 4000 }).catch(() => fail('sem resposta livre'));
await tap('#rp-free', 'resposta livre');
await say('no blockers but I need access to the server');
ok = await speakAndWait('roleplay livre');
if (ok !== '1') fail('resposta livre adequada não passou');
await tap('#rp-next', 'continuar 2');
await tap('#rp-free', 'resposta livre 2');
await say('I like pizza');
ok = await speakAndWait('roleplay livre fora do contexto');
if (ok !== '0') fail('resposta fora do contexto passou');
await shot('falar-roleplay-livre');

// ---------- 5. Escuta: ditado e leitura ----------
console.log('Falar: escuta, ditado, leitura');
await go('#speak?mode=listen');
await page.waitForSelector('.speak-lines .story-line', { timeout: 4000 }).catch(() => fail('diálogo não apareceu'));
await tap('#dlg-text', 'ocultar inglês');
if (await page.isVisible('.dlg-en')) fail('inglês não ocultou');
if ((await st('speaking'))?.prefs?.showText !== false) fail('preferência "mostrar texto" não salva');
await tap('#dlg-text', 'mostrar inglês');
await tap('#dlg-play', 'ouvir diálogo');
await page.waitForTimeout(400);
await shot('falar-escuta');
await go('#speak?mode=listen&sub=dictation');
await page.fill('#dict-input', speaking.texts.tech.basic.dialogue[0].en.toLowerCase());
await tap('#dict-check', 'conferir ditado');
if ((await page.$eval('.drill-result', el => el.dataset.ok).catch(() => null)) !== '1') fail('ditado certo não passou');
await shot('falar-ditado');
await go('#speak?mode=listen&sub=read');
await say(speaking.texts.tech.basic.read);
ok = await speakAndWait('ler em voz alta');
if (ok !== '1') fail('leitura certa não passou');
if (!(await page.$('.drill-rhythm'))) fail('leitura sem ritmo');
await shot('falar-leitura');

// ---------- 6. Progresso ----------
console.log('Falar: diagnóstico no Progresso');
await page.evaluate(() => {
  const sp = window.LexisEngine.state.get('speaking');
  const words = { ...sp.words, think: { n: 4, miss: 3, cat: 'phonetics', last: Date.now() } };
  window.LexisEngine.state.set('speaking', { ...sp, words, cats: { phonetics: { n: 10, ok: 5 }, oral: { n: 8, ok: 7 } } });
});
await go('#analytics');
await page.waitForSelector('.speech-insight', { timeout: 5000 }).catch(() => fail('Progresso sem os itens de fala'));
{
  const text = await page.$$eval('.speech-insight', els => els.map(e => e.textContent).join(' '));
  if (!/Fonética & Dicção/.test(text)) fail('sem gargalo Fonética & Dicção');
  if (!/Conversação & Escuta/.test(text)) fail('sem ponto forte Conversação & Escuta');
}
await page.$eval('#strengths-title', el => el.scrollIntoView());
await shot('falar-progresso', false);
await tap('a:has-text("Treinar Pronúncia Deste Item")', 'treinar item');
if (!/mode=drill&word=/.test(await page.evaluate(() => location.hash))) fail('botão não abriu o treino do item');
await page.waitForSelector('.drill-target', { timeout: 4000 }).catch(() => fail('treino do item sem frase'));

// ---------- 7. Dentro da lição ----------
console.log('Falar: dentro da lição');
await go('#lesson/A1/0/0');
await page.waitForSelector('#scene-speak', { timeout: 5000 }).catch(() => fail('lição sem "Treinar fala"'));
await shot('falar-licao-botao', false);
await tap('#scene-speak', 'Treinar fala');
await page.waitForSelector('.speech-sheet-overlay .drill', { timeout: 4000 }).catch(() => fail('folha de fala não abriu'));
await shot('falar-licao', false);
await tap('.speech-sheet-overlay .modal-close', 'fechar folha');
await page.waitForTimeout(300);
if (await page.$('.speech-sheet-overlay')) fail('folha não fechou');
if (!(await page.$('#start-practice'))) fail('lição perdeu o passo 1 depois da folha');

// ---------- 8. Sem microfone ----------
console.log('Falar: sem microfone');
await newPage({ mic: false });
await seed();
await go('#speak?mode=repeat');
await page.waitForSelector('.drill-self[open]', { timeout: 4000 }).catch(() => fail('autoavaliação não abriu sem microfone'));
if (await page.isVisible('.drill-mic')) fail('botão de gravar visível sem microfone');
await shot('falar-sem-microfone');
const xp3 = (await st('gamification'))?.xpEarned || 0;
await tap('[data-self="stuck"]', 'travou');
await tap('.drill-stuck-words .chip >> nth=0', 'palavra travada');
if (!Object.keys((await st('speaking'))?.words || {}).length) fail('palavra travada não salva');
await tap('[data-self="good"]', 'pronunciei bem');
if (((await st('gamification'))?.xpEarned || 0) - xp3 !== 50) fail('autoavaliação não deu +50');
if (!(await page.isVisible('[data-next]'))) fail('sem "Próxima" após autoavaliação');
await go('#speak');
await page.waitForSelector('.speak-mic.is-off', { timeout: 4000 }).catch(() => fail('início não avisa falta de microfone'));

// ---------- 9. Modo escuro ----------
await newPage({ dark: true });
await seed({ theme: 'dark' });
await go('#speak?mode=repeat');
await say('the app is fine on my phone');
await speakAndWait('modo escuro');
await shot('falar-escuro', false);

await browser.close();
server.kill();
if (failures.length) {
  console.error(`\n${failures.length} falha(s).`);
  process.exit(1);
}
console.log('OK: aba Falar sem erros.');
