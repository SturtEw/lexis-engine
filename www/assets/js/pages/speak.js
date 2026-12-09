/**
 * CEW English - Falar (6ª aba): conversação e fonética.
 *
 * #speak                          início: microfone, sotaque, 4 modos, palavras difíceis
 * #speak?mode=repeat              Repetição e Dicção (shadowing) por área e nível
 * #speak?mode=listen&sub=…        Escuta: ouvir & repetir (repeat), ditado (dictation), ler em voz alta (read)
 * #speak?mode=roleplay[&id=…]     Simulador de conversa guiada
 * #speak?mode=phonetics[&id=…]    Guia fonético contrastivo PT-BR -> inglês
 * #speak?mode=drill&word=…        Treinar a pronúncia de um item (palavras difíceis, Progresso)
 * #speak?mode=lesson              Falas da lição atual
 *
 * Content: assets/data/speaking.json (built from content/speaking).
 */

import { state } from '../core/state.js';
import { router } from '../core/router.js';
import { loadContent } from '../core/content.js';
import { emitLearned } from '../core/events.js';
import { Curriculum } from '../features/curriculum.js';
import { TTS } from '../features/tts.js';
import { Recognizer } from '../features/speech-recognition.js';
import { escapeHtml } from '../features/question-kit.js';
import { translationToggleHTML, bindTranslationToggles } from '../features/exercise-engine.js';
import { mountDrill, runSession, playModel, speechPrefs, setSpeechPref } from '../components/speech-drill.js';
import { compareSpeech, evaluateFree, normalizeTokens, PASS_SCORE } from '../services/speech-match.js';
import { speakingSummary, defaultSpeaking, bandFor, areaFor, speechXp, SPEECH_XP } from '../services/speaking.js';

export const loadSpeaking = () => loadContent('speaking', null);

const AREAS = { tech: 'Tecnologia', business: 'Negócios', travel: 'Viagens', academic: 'Acadêmico', pop: 'Cotidiano' };
const BANDS = { basic: 'Básico · A1–A2', mid: 'Intermediário · B1–B2', adv: 'Avançado · C1–C2' };
const KIND_LABEL = { simple: 'Simples', natural: 'Natural', idiomatic: 'Idiomática' };
const STATUS_CLASS = { ok: 'dw-ok', close: 'dw-close', missed: 'dw-miss', swapped: 'dw-swap' };

let active = null; // running drill/session (stopped when leaving)
let watching = false;

function stopActive() {
  try { active?.destroy?.(); } catch { /* gone */ }
  active = null;
  if (Recognizer.isListening()) Recognizer.stop();
  TTS.stop();
}

const getSpeaking = () => ({ ...defaultSpeaking(), ...(state.get('speaking') || {}) });
const userArea = () => areaFor(state.get('user.domainId'));
const userBand = () => bandFor(state.get('level') || 'A1');
const href = (params) => `#speak?${new URLSearchParams(params).toString()}`;
const stillHere = () => location.hash.split('?')[0] === '#speak';

function pageShell(title, subtitle, body, { back = true } = {}) {
  return `
    <div class="analytics-page speak-page">
      <header class="analytics-header">
        ${back ? '<a class="speak-back" href="#speak">‹ Falar</a>' : ''}
        <h1 class="analytics-title">${title}</h1>
        ${subtitle ? `<p class="analytics-subtitle">${subtitle}</p>` : ''}
      </header>
      ${body}
    </div>`;
}

function pickers(params, { band = true } = {}) {
  const area = params.area || userArea();
  const b = params.band || userBand();
  const chip = (key, value, label, on) => `<a class="chip ${on ? 'chip-primary' : ''}" href="${href({ ...params, [key]: value })}" aria-current="${on ? 'true' : 'false'}">${label}</a>`;
  return `
    <nav class="speak-pickers" aria-label="Área e nível">
      <div class="speak-chips">${Object.entries(AREAS).map(([k, l]) => chip('area', k, l, k === area)).join('')}</div>
      ${band ? `<div class="speak-chips">${Object.entries(BANDS).map(([k, l]) => chip('band', k, l, k === b)).join('')}</div>` : ''}
    </nav>`;
}

function hubCard({ id, href: to, icon, title, text, action, accent = '' }) {
  return `
    <a class="card hub-card ${accent}" href="${to}" id="${id}">
      <span class="hub-icon" aria-hidden="true">${icon}</span>
      <span class="hub-text"><strong>${title}</strong><small>${text}</small></span>
      <span class="btn btn-primary btn-sm">${action}</span>
    </a>`;
}

function summaryCard({ ok, total, xp, label, actions }) {
  return `
    <div class="speak-summary card" role="status">
      <p class="speak-summary-big">${ok}/${total}</p>
      <p>${label}</p>
      <p class="speak-summary-xp">${xp >= 0 ? '+' : ''}${xp} XP</p>
      <div class="speak-summary-actions">${actions}</div>
    </div>`;
}

export async function renderSpeak(container, params = {}) {
  stopActive();
  if (!watching) {
    watching = true;
    router.subscribe(({ route }) => { if (route !== 'speak') stopActive(); });
  }
  const data = await loadSpeaking();
  if (!stillHere()) return; // left while loading
  if (!data) {
    container.innerHTML = pageShell('Falar', '', '<p class="empty-state-message">O conteúdo de fala não carregou. Verifique a internet e tente de novo.</p>', { back: false });
    return;
  }
  const mode = params.mode || '';
  if (mode === 'repeat') return renderRepeat(container, data, params);
  if (mode === 'listen') return renderListen(container, data, params);
  if (mode === 'roleplay') return params.id ? renderRoleplay(container, data, params) : renderRoleplayList(container, data, params);
  if (mode === 'phonetics') return params.id ? renderPhoneticPoint(container, data, params) : renderPhoneticList(container, data);
  if (mode === 'drill') return renderWordDrill(container, data, params);
  if (mode === 'lesson') return renderLessonLines(container);
  return renderHome(container, data);
}

// ---------- Início ----------

async function renderHome(container, data) {
  await Curriculum.load().catch(() => {});
  const sum = speakingSummary(getSpeaking());
  const micOk = await Recognizer.isAvailable();
  const accents = await TTS.accents().catch(() => ['en-US']);
  const prefs = speechPrefs();
  if (!stillHere()) return;
  const lesson = currentLessonLines();
  const phonDone = Object.values(getSpeaking().points || {}).filter(p => p.ok > 0).length;

  container.innerHTML = pageShell('Falar', 'Treine pronúncia, escuta e conversa em inglês', `
    <section class="card speak-status" aria-label="Microfone e voz">
      <p class="speak-mic ${micOk ? 'is-on' : 'is-off'}">${micOk
        ? '🎙️ Microfone pronto: fale e veja a comparação palavra por palavra.'
        : '🎧 Sem reconhecimento de voz neste aparelho: você treina ouvindo, repetindo e se autoavaliando.'}</p>
      <div class="speak-accent" role="radiogroup" aria-label="Sotaque da voz modelo">
        <span>Sotaque:</span>
        <button type="button" class="chip ${prefs.accent === 'en-US' ? 'chip-primary' : ''}" role="radio" aria-checked="${prefs.accent === 'en-US'}" data-accent="en-US">🇺🇸 Americano</button>
        <button type="button" class="chip ${prefs.accent === 'en-GB' ? 'chip-primary' : ''}" role="radio" aria-checked="${prefs.accent === 'en-GB'}" data-accent="en-GB" ${accents.includes('en-GB') ? '' : 'disabled title="Voz britânica não instalada neste aparelho"'}>🇬🇧 Britânico</button>
      </div>
      ${sum.attempts ? `<p class="speak-stats"><strong>${sum.attempts}</strong> treinos · <strong>${sum.accuracy}%</strong> claros · <strong>${sum.xp}</strong> XP de fala</p>` : ''}
    </section>

    ${lesson ? hubCard({ id: 'speak-lesson', href: href({ mode: 'lesson' }), icon: '📍', title: 'Falas da sua lição', text: `${escapeHtml(lesson.title)} · ${lesson.items.length} frases`, action: 'Treinar', accent: 'hub-accent' }) : ''}

    <div class="hub-grid">
      ${hubCard({ id: 'speak-repeat', href: href({ mode: 'repeat' }), icon: '🔁', title: 'Repetição e Dicção', text: `Shadowing de frases de ${AREAS[userArea()]} no seu nível`, action: 'Repetir' })}
      ${hubCard({ id: 'speak-listen', href: href({ mode: 'listen' }), icon: '🎧', title: 'Escuta, Ditado e Leitura', text: 'Ouça e repita, escreva o que ouviu, leia em voz alta', action: 'Ouvir' })}
      ${hubCard({ id: 'speak-roleplay', href: href({ mode: 'roleplay' }), icon: '💬', title: 'Simulador de Conversa', text: 'Situações reais, do simples ao idiomático', action: 'Conversar' })}
      ${hubCard({ id: 'speak-phonetics', href: href({ mode: 'phonetics' }), icon: '👄', title: 'Guia Fonético PT-BR → Inglês', text: `Os sons que mais travam o brasileiro · ${phonDone}/${data.phonetics.length} treinados`, action: 'Estudar' })}
    </div>

    <section class="speak-difficult" aria-labelledby="difficult-title">
      <h2 class="section-title" id="difficult-title">Suas palavras difíceis na fala</h2>
      ${sum.difficult.length ? `
        <ul class="speak-word-list">
          ${sum.difficult.map(w => `
            <li class="card speak-word">
              <span><strong lang="en">${escapeHtml(w.word)}</strong><small>${w.miss} de ${w.n} vezes não saiu claro</small></span>
              <button type="button" class="icon-btn speaker-btn" data-say="${escapeHtml(w.word)}" aria-label="Ouvir ${escapeHtml(w.word)}">🔊</button>
              <a class="btn btn-secondary btn-sm" href="${href({ mode: 'drill', word: w.word })}">Treinar</a>
            </li>`).join('')}
        </ul>` : '<p class="empty-state-message">Ainda nada por aqui. As palavras que você omitir ou trocar ao falar aparecem nesta lista.</p>'}
    </section>`, { back: false });

  container.querySelectorAll('[data-accent]').forEach(b => b.addEventListener('click', () => {
    setSpeechPref('accent', b.dataset.accent);
    container.querySelectorAll('[data-accent]').forEach(x => {
      const on = x.dataset.accent === b.dataset.accent;
      x.classList.toggle('chip-primary', on);
      x.setAttribute('aria-checked', String(on));
    });
    playModel(b.dataset.accent === 'en-GB' ? 'Hello! This is the British voice.' : 'Hello! This is the American voice.');
  }));
  container.querySelectorAll('[data-say]').forEach(b => b.addEventListener('click', () => playModel(b.dataset.say)));
}

// ---------- Repetição e Dicção ----------

function renderRepeat(container, data, params) {
  const area = params.area || userArea();
  const band = params.band || userBand();
  const items = data.phrases[area]?.[band] || [];
  container.innerHTML = pageShell('🔁 Repetição e Dicção', 'Ouça o modelo, repita logo em seguida e compare palavra por palavra.', `
    ${pickers({ mode: 'repeat', area, band })}
    <div id="speak-run"></div>`);
  active = runSession(container.querySelector('#speak-run'), { mode: 'repeat', items, onBack: () => { location.hash = '#speak'; }, backLabel: 'Voltar ao Falar' });
}

// ---------- Escuta, Ditado e Leitura ----------

function renderListen(container, data, params) {
  const area = params.area || userArea();
  const band = params.band || userBand();
  const sub = params.sub || 'repeat';
  const text = data.texts[area]?.[band];
  const tab = (id, label) => `<a class="tab-trigger" role="tab" aria-selected="${sub === id}" href="${href({ mode: 'listen', area, band, sub: id })}">${label}</a>`;
  container.innerHTML = pageShell('🎧 Escuta, Ditado e Leitura', text ? escapeHtml(text.title) : '', `
    ${pickers({ mode: 'listen', area, band, sub })}
    <div class="tabs-list speak-subtabs" role="tablist">
      ${tab('repeat', 'Ouvir & Repetir')}${tab('dictation', 'Ditado')}${tab('read', 'Ler em voz alta')}
    </div>
    <div id="speak-run"></div>`);
  const host = container.querySelector('#speak-run');
  if (!text) { host.innerHTML = '<p class="empty-state-message">Sem texto para esta combinação.</p>'; return; }
  if (sub === 'dictation') { renderDictation(host, text); return; }
  if (sub === 'read') {
    active = mountDrill(host, {
      item: { en: text.read },
      mode: 'read',
      id: `read-${text.id}`,
      read: true,
      maxMs: 40000,
      label: 'Leia o trecho em voz alta, sem pausar entre as palavras. Depois veja a correspondência e o seu ritmo.',
      onDone: () => {}
    });
    return;
  }
  renderDialogue(host, text);
}

function renderDialogue(host, text) {
  const show = speechPrefs().showText !== false;
  host.innerHTML = `
    <div class="speak-dialogue card">
      <div class="speak-dialogue-actions">
        <button type="button" class="btn btn-secondary btn-sm" id="dlg-play">🔊 Ouvir diálogo</button>
        <button type="button" class="btn btn-ghost btn-sm" id="dlg-slow">🐢 0.75x</button>
        <button type="button" class="tr-toggle" id="dlg-text" aria-pressed="${show}">${show ? '🙈 Ocultar inglês' : '👁️ Mostrar inglês'}</button>
        <button type="button" class="tr-toggle" aria-expanded="false" aria-controls="${text.dialogue.map((_, i) => `dlg-pt-${i}`).join(' ')}">🌐 Ver tradução</button>
      </div>
      <ol class="story-scene speak-lines">
        ${text.dialogue.map((l, i) => `
          <li class="story-line${i % 2 ? ' me' : ''}" data-line="${i}">
            <span class="story-who">${escapeHtml(l.speaker)}</span>
            <div class="story-bubble">
              <p lang="en" class="dlg-en" ${show ? '' : 'hidden'}>${escapeHtml(l.en)}</p>
              <p class="dlg-hidden" ${show ? 'hidden' : ''}>• • •</p>
              <p class="story-pt" id="dlg-pt-${i}" lang="pt-BR" hidden>${escapeHtml(l.pt)}</p>
            </div>
            <button type="button" class="icon-btn speaker-btn" data-say="${i}" aria-label="Ouvir fala ${i + 1}">🔊</button>
          </li>`).join('')}
      </ol>
    </div>
    <h2 class="section-title">Agora repita cada fala</h2>
    <div id="dlg-session"></div>`;
  bindTranslationToggles(host);
  const lines = host.querySelectorAll('.speak-lines .story-line');
  const playAll = async (rate) => {
    for (const [i, l] of text.dialogue.entries()) {
      if (!stillHere()) break;
      lines.forEach(x => x.classList.toggle('playing', Number(x.dataset.line) === i));
      await playModel(l.en, rate);
    }
    lines.forEach(x => x.classList.remove('playing'));
  };
  host.querySelector('#dlg-play').addEventListener('click', () => playAll(1));
  host.querySelector('#dlg-slow').addEventListener('click', () => playAll(0.75));
  host.querySelectorAll('[data-say]').forEach(b => b.addEventListener('click', () => playModel(text.dialogue[Number(b.dataset.say)].en)));
  host.querySelector('#dlg-text').addEventListener('click', (e) => {
    const on = e.currentTarget.getAttribute('aria-pressed') !== 'true';
    setSpeechPref('showText', on);
    e.currentTarget.setAttribute('aria-pressed', String(on));
    e.currentTarget.textContent = on ? '🙈 Ocultar inglês' : '👁️ Mostrar inglês';
    host.querySelectorAll('.dlg-en').forEach(p => { p.hidden = !on; });
    host.querySelectorAll('.dlg-hidden').forEach(p => { p.hidden = on; });
  });
  active = runSession(host.querySelector('#dlg-session'), {
    mode: 'listen',
    hideText: !show,
    items: text.dialogue.map((l, i) => ({ en: l.en, pt: l.pt, id: `${text.id}-l${i}`, label: escapeHtml(l.speaker) })),
    onBack: () => { location.hash = '#speak'; },
    backLabel: 'Voltar ao Falar'
  });
}

/** Ditado: ouvir a fala e escrever; correção palavra por palavra (sem microfone). */
function renderDictation(host, text) {
  let index = 0;
  const total = { ok: 0, xp: 0 };
  const draw = () => {
    if (index >= text.dialogue.length) {
      host.innerHTML = summaryCard({ ok: total.ok, total: text.dialogue.length, xp: total.xp, label: 'falas escritas certas', actions: '<a class="btn btn-primary" href="#speak">Voltar ao Falar</a>' });
      return;
    }
    const line = text.dialogue[index];
    let tries = 0;
    let slow = false;
    let penalized = false;
    host.innerHTML = `
      <div class="card dictation">
        <p class="speak-session-count">Fala ${index + 1} de ${text.dialogue.length} · ${escapeHtml(line.speaker)}</p>
        <div class="drill-listen">
          <button type="button" class="btn btn-secondary btn-sm" data-rate="1">🔊 Ouvir</button>
          <button type="button" class="btn btn-ghost btn-sm" data-rate="0.75">🐢 0.75x</button>
        </div>
        <label class="form-label" for="dict-input">Escreva o que você ouviu (em inglês)</label>
        <textarea id="dict-input" class="form-input" rows="2" lang="en" autocapitalize="off" autocomplete="off" spellcheck="false"></textarea>
        <button type="button" class="btn btn-primary btn-block" id="dict-check">Conferir</button>
        <div class="drill-result" hidden></div>
      </div>`;
    host.querySelectorAll('[data-rate]').forEach(b => b.addEventListener('click', () => {
      if (Number(b.dataset.rate) < 1) slow = true;
      playModel(line.en, Number(b.dataset.rate));
    }));
    const res = host.querySelector('.drill-result');
    const check = host.querySelector('#dict-check');
    check.addEventListener('click', () => {
      const typed = host.querySelector('#dict-input').value.trim();
      if (!typed) return;
      tries += 1;
      const r = compareSpeech(line.en, typed);
      const ok = r.score >= PASS_SCORE;
      const xp = ok ? speechXp({ ok: true, firstTry: tries === 1, slow }) : (penalized ? 0 : SPEECH_XP.FAIL);
      if (!ok) penalized = true;
      emitLearned({ type: 'speech', mode: 'dictation', id: `${text.id}-d${index}`, text: line.en, correct: ok, score: r.score, xp, trouble: r.words.filter(w => w.status === 'missed' || w.status === 'swapped').map(w => w.tokens.join(' ')), said: [] });
      res.hidden = false;
      res.dataset.ok = ok ? '1' : '0';
      res.innerHTML = `
        <p class="drill-compare" lang="en">${r.words.map(w => `<span class="dw ${STATUS_CLASS[w.status]}">${escapeHtml(w.display)}</span>`).join(' ')}</p>
        <p class="drill-score">${r.score}% certo</p>
        ${translationToggleHTML(line.pt, `dict-pt-${index}`)}
        <p class="drill-verdict">${ok ? '✅ Muito bem!' : '🔁 Ouça de novo e corrija.'} <strong class="drill-xp">${xp ? `${xp > 0 ? '+' : ''}${xp} XP` : ''}</strong></p>
        <button type="button" class="btn ${ok ? 'btn-primary' : 'btn-ghost'} btn-sm" id="dict-next">${ok ? 'Próxima fala' : 'Pular'}</button>`;
      bindTranslationToggles(res);
      if (ok) check.disabled = true;
      res.querySelector('#dict-next').addEventListener('click', () => {
        if (ok) total.ok += 1;
        total.xp += xp;
        index += 1;
        draw();
      });
    });
  };
  draw();
}

// ---------- Simulador de conversa ----------

function renderRoleplayList(container, data, params) {
  const area = params.area || userArea();
  const mine = userBand();
  const done = getSpeaking().done || {};
  const list = data.roleplays.filter(r => r.area === area);
  container.innerHTML = pageShell('💬 Simulador de Conversa', 'Escolha uma situação. Responda com uma sugestão ou fale livremente.', `
    ${pickers({ mode: 'roleplay', area }, { band: false })}
    <ul class="story-chapters">
      ${list.map(r => {
        const ok = done[`rp-${r.id}`]?.ok;
        return `
        <li>
          <a class="card story-chapter ${ok ? 'done' : 'open'}" href="${href({ mode: 'roleplay', id: r.id })}" data-roleplay="${r.id}">
            <span class="story-chapter-n" aria-hidden="true">${ok ? '✓' : '💬'}</span>
            <span class="story-chapter-text"><strong>${escapeHtml(r.title)}</strong><small>${escapeHtml(r.setting)}</small><small>${BANDS[r.band]}${r.band === mine ? ' · <strong>seu nível</strong>' : ''}</small></span>
          </a>
        </li>`;
      }).join('')}
    </ul>`);
}

function renderRoleplay(container, data, params) {
  const rp = data.roleplays.find(r => r.id === params.id);
  if (!rp) { location.hash = href({ mode: 'roleplay' }); return; }
  let turn = 0;
  const summary = { ok: 0, xp: 0 };
  container.innerHTML = pageShell(`💬 ${escapeHtml(rp.title)}`, escapeHtml(rp.setting), `
    <ol class="story-scene speak-chat" id="rp-chat" aria-live="polite"></ol>
    <div id="rp-turn"></div>`);
  const chat = container.querySelector('#rp-chat');
  const box = container.querySelector('#rp-turn');

  const bubble = (who, en, pt, me = false) => {
    const i = chat.children.length;
    chat.insertAdjacentHTML('beforeend', `
      <li class="story-line${me ? ' me' : ''}">
        <span class="story-who">${escapeHtml(who)}</span>
        <div class="story-bubble"><p lang="en">${escapeHtml(en)}</p>${pt ? `<p class="story-pt" id="rp-pt-${i}" lang="pt-BR" hidden>${escapeHtml(pt)}</p>` : ''}</div>
        <button type="button" class="icon-btn speaker-btn" aria-label="Ouvir">🔊</button>
      </li>`);
    chat.lastElementChild.querySelector('.speaker-btn').addEventListener('click', () => playModel(en));
    return i;
  };

  const next = async () => {
    active?.destroy?.();
    if (turn >= rp.turns.length) { end(); return; }
    const t = rp.turns[turn];
    const i = bubble(rp.partner, t.partner.en, t.partner.pt);
    const micOk = await Recognizer.isAvailable();
    if (!stillHere()) return;
    box.innerHTML = `
      <div class="card rp-turn">
        <button type="button" class="tr-toggle" aria-expanded="false" aria-controls="rp-pt-${i}">🌐 Ver tradução</button>
        <h2 class="rp-question">Como você responde?</h2>
        <div class="rp-options">
          ${t.replies.map((r, k) => `
            <button type="button" class="card rp-option rp-${r.kind}" data-reply="${k}">
              <span class="rp-kind">${KIND_LABEL[r.kind]}${r.kind !== 'simple' ? ' · +30 XP' : ''}</span>
              <span lang="en">${escapeHtml(r.en)}</span>
              <small lang="pt-BR">${escapeHtml(r.pt)}</small>
            </button>`).join('')}
        </div>
        ${micOk ? '<button type="button" class="btn btn-secondary btn-block" id="rp-free">🎙️ Responder livremente</button>' : ''}
        <div id="rp-drill"></div>
      </div>`;
    bindTranslationToggles(box);
    playModel(t.partner.en);
    const drillHost = box.querySelector('#rp-drill');
    const after = (en) => ({ ok, xp }) => {
      summary.xp += xp;
      if (ok) summary.ok += 1;
      if (ok && en) bubble('Você', en, null, true);
      drillHost.insertAdjacentHTML('beforeend', `<button type="button" class="btn btn-primary btn-lg btn-block" id="rp-next">${turn + 1 < rp.turns.length ? 'Continuar conversa' : 'Ver resultado'}</button>`);
      drillHost.querySelector('#rp-next').addEventListener('click', () => { turn += 1; next(); });
    };
    box.querySelectorAll('[data-reply]').forEach(b => b.addEventListener('click', () => {
      const r = t.replies[Number(b.dataset.reply)];
      box.querySelectorAll('.rp-option').forEach(x => x.classList.toggle('selected', x === b));
      box.querySelector('#rp-free')?.remove();
      active?.destroy?.();
      active = mountDrill(drillHost, {
        item: { en: r.en, pt: r.pt },
        mode: 'roleplay',
        id: `rp-${rp.id}-${turn}`,
        advanced: r.kind !== 'simple',
        label: 'Agora diga a resposta em voz alta:',
        onDone: ({ ok, xp, heard }) => after(ok ? (heard || r.en) : null)({ ok, xp })
      });
    }));
    box.querySelector('#rp-free')?.addEventListener('click', (e) => {
      e.currentTarget.remove();
      box.querySelectorAll('.rp-option').forEach(x => { x.disabled = true; });
      active?.destroy?.();
      active = mountDrill(drillHost, {
        item: { en: '' },
        mode: 'roleplay',
        id: `rp-${rp.id}-${turn}`,
        label: 'Fale a sua resposta com suas palavras:',
        evaluate: (alts) => {
          const best = alts
            .map(a => evaluateFree(a, t.keywords, { need: t.need }))
            .sort((x, y) => (Number(y.ok) - Number(x.ok)) || (y.hits - x.hits))[0];
          return {
            ok: best.ok,
            score: best.ok ? 100 : 0,
            // A free answer of 5+ words that fits the context counts as natural (+30).
            advanced: best.ok && best.words >= 5,
            feedback: best.ok ? 'Resposta adequada ao contexto.' : `Dica: “${t.replies[1].en}”`
          };
        },
        onDone: ({ ok, xp, heard }) => after(ok ? heard : null)({ ok, xp })
      });
    });
  };

  const end = () => {
    // Marks the scenario as done (✓ in the list); XP was already given per answer.
    if (summary.ok === rp.turns.length) emitLearned({ type: 'speech', mode: 'roleplay', id: `rp-${rp.id}`, text: rp.title, correct: true, xp: 0, trouble: [], said: [] });
    box.innerHTML = summaryCard({
      ok: summary.ok, total: rp.turns.length, xp: summary.xp, label: 'respostas faladas com clareza',
      actions: `<a class="btn btn-secondary" href="${href({ mode: 'roleplay', id: rp.id, again: Date.now() })}">Conversar de novo</a>
                <a class="btn btn-primary" href="${href({ mode: 'roleplay', area: rp.area })}">Outra situação</a>`
    });
  };
  next();
}

// ---------- Guia fonético ----------

function renderPhoneticList(container, data) {
  const points = getSpeaking().points || {};
  container.innerHTML = pageShell('👄 Guia Fonético PT-BR → Inglês', 'Os sons que mais travam quem fala português. Cada um com explicação e 3 frases para ouvir e gravar.', `
    <ul class="story-chapters">
      ${data.phonetics.map(p => {
        const st = points[p.id];
        return `
        <li>
          <a class="card story-chapter ${st?.ok ? 'done' : 'open'}" href="${href({ mode: 'phonetics', id: p.id })}" data-point="${p.id}">
            <span class="story-chapter-n" aria-hidden="true">${st?.ok ? '✓' : p.icon}</span>
            <span class="story-chapter-text"><strong>${escapeHtml(p.title)}</strong><small lang="en">${escapeHtml(p.sound)}</small>${st ? `<small>${st.ok}/${st.n} frases claras</small>` : ''}</span>
          </a>
        </li>`;
      }).join('')}
    </ul>`);
}

function renderPhoneticPoint(container, data, params) {
  const p = data.phonetics.find(x => x.id === params.id);
  if (!p) { location.hash = href({ mode: 'phonetics' }); return; }
  container.innerHTML = pageShell(`${p.icon} ${escapeHtml(p.title)}`, `<span lang="en">${escapeHtml(p.sound)}</span>`, `
    <section class="card phon-explain">
      <h2 class="section-title">O que trava o brasileiro</h2>
      <p>${escapeHtml(p.problem)}</p>
      <h2 class="section-title">Como fazer</h2>
      <p>${escapeHtml(p.how)}</p>
    </section>
    <section aria-labelledby="pairs-title">
      <h2 class="section-title" id="pairs-title">Ouça a diferença</h2>
      <ul class="phon-pairs">
        ${p.pairs.map(([w, ipa, tip]) => `
          <li class="card phon-pair">
            <button type="button" class="icon-btn speaker-btn" data-say="${escapeHtml(w)}" aria-label="Ouvir ${escapeHtml(w)}">🔊</button>
            <span><strong lang="en">${escapeHtml(w)}</strong> <span class="phon-ipa">/${escapeHtml(ipa)}/</span><small>${escapeHtml(tip)}</small></span>
          </li>`).join('')}
      </ul>
    </section>
    <h2 class="section-title">Treino imediato: 3 frases</h2>
    <p class="speak-hint">As palavras <span class="dw dw-focus">destacadas</span> têm o som do treino e precisam sair claras.</p>
    <div id="speak-run"></div>`);
  container.querySelectorAll('[data-say]').forEach(b => b.addEventListener('click', () => playModel(b.dataset.say, 0.85)));
  active = runSession(container.querySelector('#speak-run'), {
    mode: 'phonetics',
    point: p.id,
    items: p.phrases.map((f, i) => ({ ...f, id: `ph-${p.id}-${i}` })),
    onBack: () => { location.hash = href({ mode: 'phonetics' }); },
    backLabel: 'Outros sons'
  });
}

// ---------- Item difícil (Progresso > "Treinar Pronúncia Deste Item") ----------

function sentencesWith(data, word) {
  const want = normalizeTokens(word);
  const has = (en) => { const t = normalizeTokens(en); return want.every(w => t.includes(w)); };
  const pool = [
    ...Object.values(data.phrases).flatMap(b => Object.values(b).flat()),
    ...data.phonetics.flatMap(p => p.phrases),
    ...data.roleplays.flatMap(r => r.turns.flatMap(t => t.replies))
  ];
  const seen = new Set();
  return pool
    .filter(p => p.en && has(p.en) && !seen.has(p.en) && seen.add(p.en))
    .sort((a, b) => a.en.length - b.en.length)
    .slice(0, 2);
}

function renderWordDrill(container, data, params) {
  const word = String(params.word || '').slice(0, 60);
  if (!word) { location.hash = '#speak'; return; }
  const items = [
    { en: word, label: 'Primeiro a palavra sozinha:' },
    ...sentencesWith(data, word).map(p => ({ en: p.en, pt: p.pt, label: 'Agora dentro de uma frase:' }))
  ];
  container.innerHTML = pageShell('🎯 Treinar pronúncia', `Item: <strong lang="en">${escapeHtml(word)}</strong>`, '<div id="speak-run"></div>');
  active = runSession(container.querySelector('#speak-run'), {
    mode: params.cat === 'oral' ? 'listen' : 'repeat',
    items,
    onBack: () => { location.hash = params.from === 'analytics' ? '#analytics' : '#speak'; },
    backLabel: 'Voltar'
  });
}

// ---------- Lição atual ----------

/** Lines of a lesson's dialogue (or its expressions, in old-format lessons). */
export function lessonSpeechItems(lesson) {
  if (!lesson) return [];
  if (lesson.scene?.lines?.length) return lesson.scene.lines.map(l => ({ en: l.en, pt: l.pt, label: escapeHtml(l.speaker || '') }));
  return (lesson.chunks || []).filter(c => c?.example || c?.phrase).map(c => ({ en: c.example || c.phrase, pt: c.meaning || '' }));
}

function currentLessonLines() {
  if (!Curriculum.getCurriculum()) return null;
  const lesson = Curriculum.getLesson(state.get('level') || 'A1', state.get('module') || 0, state.get('lesson') || 0);
  const items = lessonSpeechItems(lesson).slice(0, 8);
  return items.length ? { title: lesson.title || 'Lição atual', items } : null;
}

async function renderLessonLines(container) {
  await Curriculum.load().catch(() => {});
  if (!stillHere()) return;
  const cur = currentLessonLines();
  if (!cur) { location.hash = '#speak'; return; }
  container.innerHTML = pageShell('📍 Falas da sua lição', escapeHtml(cur.title), '<div id="speak-run"></div>');
  active = runSession(container.querySelector('#speak-run'), { mode: 'lesson', items: cur.items, onBack: () => { location.hash = '#speak'; }, backLabel: 'Voltar ao Falar' });
}

export default { renderSpeak, lessonSpeechItems };
