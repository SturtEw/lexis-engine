/**
 * CEW English - Speaking drill: one sentence to hear, say and compare.
 * Used by every mode of the Falar tab and by "🎙️ Treinar fala" in lessons.
 *
 *   🔊 Ouvir modelo (1.0x) · 🐢 0.75x · accent en-US/en-GB (state.speaking.prefs)
 *   🎙️ Gravar / Falar agora -> live text -> word by word comparison
 *   Sem microfone? self-assessment (Pronunciei bem / Preciso repetir / Travou)
 *
 * Each evaluated try is announced as a `speech` learning event (XP, history,
 * difficult words); services/learning.js saves it.
 */

import { state } from '../core/state.js';
import { emitLearned } from '../core/events.js';
import { TTS } from '../features/tts.js';
import { Recognizer, RECOGNITION_MESSAGES } from '../features/speech-recognition.js';
import { escapeHtml } from '../features/question-kit.js';
import { translationToggleHTML, bindTranslationToggles } from '../features/exercise-engine.js';
import { bestComparison, isPass, troubleWords, normalizeTokens, rhythm, PASS_SCORE } from '../services/speech-match.js';
import { speechXp, SPEECH_XP } from '../services/speaking.js';
import { createModal } from '../ui/components.js';

let uid = 0;

export function speechPrefs() {
  return { accent: 'en-US', showText: true, ...(state.get('speaking')?.prefs || {}) };
}

export function setSpeechPref(key, value) {
  const sp = state.get('speaking') || {};
  state.set('speaking', { ...sp, prefs: { ...speechPrefs(), [key]: value } });
}

/** Speak with the chosen accent; a new play always cancels the previous one. */
export async function playModel(text, rate = 1.0) {
  TTS.stop();
  try {
    await TTS.speak(text, { rate, lang: speechPrefs().accent });
  } catch (e) {
    await TTS.reportFailure(e);
  }
}

const xpText = (xp) => (xp > 0 ? `+${xp} XP` : xp < 0 ? `${xp} XP` : '');

function targetHTML(text, focus = []) {
  const want = new Set(focus.flatMap(f => normalizeTokens(f)));
  return String(text).split(/\s+/).filter(Boolean).map(w => {
    const isFocus = normalizeTokens(w).some(t => want.has(t));
    return `<span class="dw${isFocus ? ' dw-focus' : ''}">${escapeHtml(w)}</span>`;
  }).join(' ');
}

function comparisonHTML(result) {
  return result.words.map(w => {
    const cls = { ok: 'dw-ok', close: 'dw-close', missed: 'dw-miss', swapped: 'dw-swap' }[w.status];
    const title = w.status === 'missed' ? 'não captada' : w.status === 'swapped' ? `ouvi "${w.heard}"` : w.status === 'close' ? 'quase' : 'clara';
    const heard = w.status === 'swapped' && w.heard ? `<small class="dw-heard">${escapeHtml(w.heard)}</small>` : '';
    return `<span class="dw ${cls}" title="${escapeHtml(title)}">${escapeHtml(w.display)}${heard}</span>`;
  }).join(' ');
}

/**
 * Mount a drill in `host`.
 * opts: {
 *   item: { en, pt?, focus?: [], ipa? }, mode, id?, point?, label?,
 *   hideText?: start with the English hidden (listening),
 *   advanced?: +30 XP bonus when said well (roleplay natural/idiomatic answer),
 *   evaluate?: (alternatives) => { ok, score?, trouble?, said?, feedback? } (free answer),
 *   read?: true shows the reading rhythm, maxMs?: longest recording,
 *   onDone({ ok, xp, firstTry, heard })
 * }
 * Returns { destroy(), skip() }.
 */
export function mountDrill(host, opts) {
  const id = `drill-${++uid}`;
  const { item } = opts;
  const free = typeof opts.evaluate === 'function';
  let tries = 0;
  let slow = false;
  let penalized = false;
  let finished = false;
  let alive = true;

  host.innerHTML = `
    <div class="drill" id="${id}">
      ${opts.label ? `<p class="drill-label">${opts.label}</p>` : ''}
      ${free ? '' : `
      <div class="drill-target-wrap">
        <p class="drill-target" lang="en" ${opts.hideText ? 'hidden' : ''}>${targetHTML(item.en, item.focus)}</p>
        ${opts.hideText ? '<button type="button" class="tr-toggle drill-show-en" aria-expanded="false">👁️ Mostrar texto em inglês</button>' : ''}
        ${item.ipa ? `<p class="drill-ipa">${escapeHtml(item.ipa)}</p>` : ''}
        ${item.pt ? translationToggleHTML(item.pt, `${id}-pt`) : ''}
      </div>
      <div class="drill-listen">
        <button type="button" class="btn btn-secondary btn-sm" data-rate="1">🔊 Ouvir modelo</button>
        <button type="button" class="btn btn-ghost btn-sm" data-rate="0.75" aria-label="Ouvir em velocidade lenta, 0.75x">🐢 0.75x</button>
      </div>`}
      <button type="button" class="btn btn-primary btn-lg btn-block drill-mic" hidden>🎙️ ${free ? 'Responder falando' : 'Gravar / Falar agora'}</button>
      <div class="drill-live" aria-live="polite" hidden>
        <span class="mic-dot" aria-hidden="true"></span>
        <span class="drill-live-text">Ouvindo… fale agora</span>
        <button type="button" class="btn btn-ghost btn-sm drill-stop">Parar</button>
      </div>
      <p class="drill-msg" role="status" hidden></p>
      <div class="drill-result" hidden></div>
      <details class="drill-self">
        <summary>Sem microfone? Avalie você mesmo</summary>
        <p class="drill-self-hint">Ouça o modelo, fale em voz alta e diga como foi.</p>
        <div class="drill-self-buttons">
          <button type="button" class="btn btn-secondary btn-sm" data-self="good">✅ Pronunciei bem</button>
          <button type="button" class="btn btn-secondary btn-sm" data-self="repeat">🔁 Preciso repetir</button>
          <button type="button" class="btn btn-secondary btn-sm" data-self="stuck">🧱 Travou em alguma palavra</button>
        </div>
        <div class="drill-stuck" hidden></div>
      </details>
    </div>`;

  const root = host.querySelector(`#${id}`);
  const $ = (sel) => root.querySelector(sel);
  const mic = $('.drill-mic');
  const live = $('.drill-live');
  const liveText = $('.drill-live-text');
  const msg = $('.drill-msg');
  const resultBox = $('.drill-result');
  const self = $('.drill-self');
  bindTranslationToggles(root);

  const say = (text, kind = 'info') => {
    msg.hidden = !text;
    msg.textContent = text || '';
    msg.dataset.kind = kind;
  };

  root.querySelectorAll('[data-rate]').forEach(btn => btn.addEventListener('click', async () => {
    const rate = Number(btn.dataset.rate);
    if (rate < 1) slow = true;
    btn.disabled = true;
    root.classList.add('is-playing');
    await playModel(item.en, rate);
    root.classList.remove('is-playing');
    btn.disabled = false;
  }));

  $('.drill-show-en')?.addEventListener('click', (e) => {
    const t = $('.drill-target');
    t.hidden = !t.hidden;
    e.currentTarget.setAttribute('aria-expanded', String(!t.hidden));
    e.currentTarget.textContent = t.hidden ? '👁️ Mostrar texto em inglês' : '🙈 Ocultar texto';
  });

  function emit({ ok, score = null, xp, trouble = [], said = [], ms = 0, selfRated = false }) {
    emitLearned({
      type: 'speech',
      mode: opts.mode,
      id: opts.id || null,
      point: opts.point || null,
      text: item.en || '',
      correct: ok,
      score,
      xp,
      trouble,
      said,
      ms,
      self: selfRated
    });
  }

  function finish(ok, xp, heard = '') {
    finished = true;
    mic.hidden = true;
    self.hidden = true;
    opts.onDone?.({ ok, xp, firstTry: tries <= 1, heard });
  }

  /** -20 once per sentence: missing the same one again costs nothing more. */
  function penalty() {
    const xp = penalized ? 0 : SPEECH_XP.FAIL;
    penalized = true;
    return xp;
  }

  async function record() {
    if (finished || !alive) return;
    say('');
    resultBox.hidden = true;
    mic.hidden = true;
    live.hidden = false;
    liveText.textContent = 'Ouvindo… fale agora';
    root.classList.add('is-listening');
    let heard;
    try {
      heard = await Recognizer.listen({
        lang: speechPrefs().accent,
        maxMs: opts.maxMs || 15000,
        onPartial: (t) => { if (alive) liveText.textContent = t; }
      });
    } catch (e) {
      if (!alive) return;
      root.classList.remove('is-listening');
      live.hidden = true;
      mic.hidden = false;
      say(RECOGNITION_MESSAGES[e.code] || RECOGNITION_MESSAGES.failed, 'warn');
      if (['unavailable', 'not-allowed', 'network'].includes(e.code)) {
        self.open = true;
        if (e.code !== 'network') mic.hidden = true;
        Recognizer.reset();
      }
      return;
    }
    if (!alive) return;
    tries += 1;
    root.classList.remove('is-listening');
    live.hidden = true;
    show(heard);
  }

  function show(heard) {
    let ok;
    let score = null;
    let trouble = [];
    let said = [];
    let html;
    let feedback = '';
    let advanced = !!opts.advanced;
    if (free) {
      const ev = opts.evaluate(heard.alternatives);
      ok = !!ev.ok;
      score = ev.score ?? null;
      trouble = ev.trouble || [];
      said = ev.said || [];
      feedback = ev.feedback || '';
      if (ev.advanced !== undefined) advanced = !!ev.advanced;
      html = `<p class="drill-heard"><span>Ouvi:</span> “${escapeHtml(heard.transcript)}”</p>`;
    } else {
      const result = bestComparison(item.en, heard.alternatives);
      ok = isPass(result, item.focus || []);
      score = result.score;
      trouble = troubleWords(result);
      // Focus words not said exactly also count as difficult.
      const want = new Set((item.focus || []).flatMap(f => normalizeTokens(f)));
      result.words.forEach(w => { if (w.status === 'close' && w.tokens.some(t => want.has(t))) trouble.push(w.tokens.join(' ')); });
      said = result.words.filter(w => w.status === 'ok').map(w => w.tokens.join(' '));
      html = `
        <p class="drill-compare" lang="en">${comparisonHTML(result)}</p>
        <p class="drill-heard"><span>Ouvi:</span> “${escapeHtml(result.heard || heard.transcript)}”</p>
        <p class="drill-score">${score}% de correspondência <small>(meta: ${PASS_SCORE}%${item.focus?.length ? ' e as palavras-foco certas' : ''})</small></p>`;
      if (opts.read) {
        const r = rhythm(normalizeTokens(heard.transcript).length, heard.ms);
        if (r) html += `<p class="drill-rhythm drill-rhythm-${r.level}">⏱️ ${r.wpm} palavras/min · ${r.tip}</p>`;
      }
    }
    const xp = ok ? speechXp({ ok: true, firstTry: tries === 1, slow, advanced }) : penalty();
    emit({ ok, score, xp, trouble, said, ms: heard.ms });

    resultBox.hidden = false;
    resultBox.dataset.ok = ok ? '1' : '0';
    resultBox.innerHTML = `
      ${html}
      <p class="drill-verdict">${ok ? '✅ Muito bem!' : free ? '🔁 Sua resposta não encaixou na pergunta. Tente de novo ou use uma sugestão.' : '🔁 Quase! Ouça o modelo e repita, atenção às palavras em vermelho e âmbar.'}${feedback ? ` <span>${escapeHtml(feedback)}</span>` : ''} <strong class="drill-xp">${xpText(xp)}</strong></p>
      ${ok ? '' : `<div class="drill-retry">
        <button type="button" class="btn btn-primary btn-sm" data-retry>🎙️ Tentar de novo</button>
        <button type="button" class="btn btn-ghost btn-sm" data-skip>Pular</button>
      </div>`}`;
    if (ok) { finish(true, xp, heard.transcript); return; }
    resultBox.querySelector('[data-retry]').addEventListener('click', record);
    resultBox.querySelector('[data-skip]').addEventListener('click', () => skip());
  }

  /** Skipping counts as a miss (-20 if this sentence was not penalized yet). */
  function skip() {
    if (finished) return;
    const xp = penalty();
    emit({ ok: false, xp, trouble: free ? [] : (item.focus || []).flatMap(f => normalizeTokens(f)).slice(0, 3) });
    finish(false, xp);
  }

  // Self-assessment (no microphone, or the student prefers it)
  root.querySelectorAll('[data-self]').forEach(btn => btn.addEventListener('click', () => {
    if (finished) return;
    const kind = btn.dataset.self;
    tries += 1;
    if (kind === 'good') {
      const xp = speechXp({ ok: true, self: true });
      emit({ ok: true, xp, selfRated: true });
      say(`✅ Registrado. ${xpText(xp)}`, 'ok');
      finish(true, xp);
      return;
    }
    if (kind === 'repeat') {
      emit({ ok: false, xp: 0, selfRated: true });
      say('🔁 Ouça de novo no 🐢 0.75x, repita em voz alta e avalie outra vez.', 'info');
      return;
    }
    const box = $('.drill-stuck');
    const words = [...new Set(normalizeTokens(item.en || '').filter(w => w.length >= 2))];
    if (!words.length) {
      emit({ ok: false, xp: 0, selfRated: true });
      say('Anotado. Ouça o modelo e tente de novo.', 'info');
      return;
    }
    box.hidden = false;
    box.innerHTML = `<p>Em qual palavra travou?</p><div class="drill-stuck-words">${words.map(w => `<button type="button" class="chip" data-word="${escapeHtml(w)}">${escapeHtml(w)}</button>`).join('')}</div>`;
    box.querySelectorAll('[data-word]').forEach(b => b.addEventListener('click', () => {
      emit({ ok: false, xp: 0, selfRated: true, trouble: [b.dataset.word] });
      box.hidden = true;
      say(`Anotado: "${b.dataset.word}" entrou nas suas palavras difíceis. Ouça devagar e repita.`, 'info');
    }));
  }));

  mic.addEventListener('click', record);
  $('.drill-stop').addEventListener('click', () => Recognizer.stop());

  Recognizer.isAvailable().then(ok => {
    if (!alive || finished) return;
    if (ok) {
      mic.hidden = false;
    } else {
      self.open = true;
      say(RECOGNITION_MESSAGES.unavailable, 'info');
    }
  });

  return {
    destroy() {
      alive = false;
      if (Recognizer.isListening()) Recognizer.stop();
      TTS.stop();
    },
    skip
  };
}

/**
 * Run a list of sentences one by one, with a summary at the end.
 * opts: { mode, items: [{ en, pt, focus?, ipa?, id?, point? }], hideText?, read?,
 *         onFinish?(summary), backLabel?, onBack? }
 */
export function runSession(host, opts) {
  const items = opts.items || [];
  let index = 0;
  let current = null;
  const summary = { ok: 0, total: items.length, xp: 0 };

  host.innerHTML = `
    <div class="speak-session">
      <div class="speak-session-head">
        <span class="speak-session-count" aria-live="polite"></span>
        <div class="progress speak-session-bar"><div class="progress-bar" style="width:0%"></div></div>
      </div>
      <div class="speak-session-drill"></div>
      <div class="speak-session-next" hidden>
        <button type="button" class="btn btn-primary btn-lg btn-block" data-next>Próxima frase</button>
      </div>
    </div>`;
  const count = host.querySelector('.speak-session-count');
  const bar = host.querySelector('.speak-session-bar .progress-bar');
  const drillBox = host.querySelector('.speak-session-drill');
  const next = host.querySelector('.speak-session-next');
  const nextBtn = next.querySelector('[data-next]');

  function load() {
    current?.destroy();
    next.hidden = true;
    if (index >= items.length) { done(); return; }
    count.textContent = `Frase ${index + 1} de ${items.length}`;
    bar.style.width = `${Math.round((index / items.length) * 100)}%`;
    const it = items[index];
    current = mountDrill(drillBox, {
      item: it,
      mode: it.mode || opts.mode,
      id: it.id,
      point: it.point || opts.point,
      hideText: opts.hideText,
      read: opts.read,
      label: it.label,
      onDone: ({ ok, xp }) => {
        if (ok) summary.ok += 1;
        summary.xp += xp;
        next.hidden = false;
        nextBtn.textContent = index + 1 < items.length ? 'Próxima frase' : 'Ver resultado';
      }
    });
  }

  function done() {
    bar.style.width = '100%';
    count.textContent = 'Treino concluído';
    drillBox.innerHTML = `
      <div class="speak-summary card" role="status">
        <p class="speak-summary-big">${summary.ok}/${summary.total}</p>
        <p>frases ditas com clareza</p>
        <p class="speak-summary-xp">${summary.xp >= 0 ? '+' : ''}${summary.xp} XP</p>
        <div class="speak-summary-actions">
          <button type="button" class="btn btn-secondary" data-again>Treinar de novo</button>
          ${opts.onBack ? `<button type="button" class="btn btn-primary" data-back>${opts.backLabel || 'Voltar'}</button>` : ''}
        </div>
      </div>`;
    drillBox.querySelector('[data-again]').addEventListener('click', () => {
      index = 0; summary.ok = 0; summary.xp = 0; load();
    });
    drillBox.querySelector('[data-back]')?.addEventListener('click', () => opts.onBack());
    opts.onFinish?.(summary);
  }

  nextBtn.addEventListener('click', () => { index += 1; load(); });
  load();
  return { destroy: () => current?.destroy() };
}

/**
 * "🎙️ Treinar fala" inside a lesson: a sheet over the lesson with the
 * dialogue lines, so the student never leaves the lesson.
 */
export function openSpeechSheet({ title, items, mode = 'lesson' }) {
  const modal = createModal({
    title: title || '🎙️ Treinar fala',
    size: 'lg',
    content: '<div class="speech-sheet"></div>'
  });
  modal.element.classList.add('speech-sheet-overlay');
  const session = runSession(modal.element.querySelector('.speech-sheet'), {
    mode,
    items,
    onBack: () => modal.close(),
    backLabel: 'Voltar à lição'
  });
  // Stop the microphone and the voice when the sheet closes (X, Esc, outside tap).
  const watch = new MutationObserver(() => {
    if (!modal.element.isConnected) { watch.disconnect(); session.destroy(); }
  });
  watch.observe(document.body, { childList: true });
  return modal;
}

export default { mountDrill, runSession, openSpeechSheet, playModel, speechPrefs, setSpeechPref };
