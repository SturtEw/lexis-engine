/**
 * CEW English - Question Kit
 * One place that knows every question type. Used by the placement test and
 * the level exams (answer collected, graded at the end) and by the checker
 * script (scripts/check-questions.mjs), so data and renderers cannot drift.
 *
 * Formats (same as exercise-engine.js):
 *   mcq     options: string[], answer: index into options
 *   fill    answer: string, accept?: string[] (other accepted answers)
 *   order   options: string[] (words), answer: string[] (same words, right order)
 *   correct prompt: sentence with a mistake, answer: the fix (one or more words),
 *           errorIndex?: position of the wrong word in prompt.split(' '),
 *           span?: how many words from errorIndex the fix replaces (default 1),
 *           accept?: string[] (other accepted fixes)
 *   listen  answer (or audioText): sentence the app speaks and the user types
 *   write   short production checked by keywords. keywords: string[][] (groups;
 *           each group needs one of its alternatives in the text), minWords?,
 *           answer: a model answer (shown after grading)
 *
 * Escuta e acessibilidade: "Não consigo ouvir" (ou Perfil > Pular questões de
 * escuta) troca a questão listen por uma "order" com a mesma frase, mesma
 * categoria e explicação: listenToWritten(q).
 *
 * This module must stay importable from Node (no DOM access at import time).
 */

import { state } from '../core/state.js';

export const SUPPORTED_TYPES = ['mcq', 'fill', 'order', 'correct', 'listen', 'write'];

const TYPE_TITLES = {
  correct: 'Toque na parte errada e digite a correção:',
  listen: 'Ouça e digite o que você ouviu'
};

export function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/** Lowercase, straight quotes, single spaces, no punctuation at the ends. */
export function normalize(text) {
  return String(text ?? '')
    .toLowerCase()
    .replace(/[‘’ʼ]/g, "'")
    .replace(/[“”]/g, '"')
    .replace(/\s+/g, ' ')
    .trim()
    .replace(/^["'.,!?;:()]+|["'.,!?;:()]+$/g, '')
    .trim();
}

function normalizeSentence(text) {
  return normalize(text).replace(/[.,!?;:"]/g, '').replace(/\s+/g, ' ').trim();
}

const CONTRACTIONS = [
  [/\bcan't\b/g, 'can not'], [/\bcannot\b/g, 'can not'], [/\bwon't\b/g, 'will not'],
  [/\bshan't\b/g, 'shall not'], [/n't\b/g, ' not'], [/\bi'm\b/g, 'i am'], [/'re\b/g, ' are'],
  [/'ll\b/g, ' will'], [/'ve\b/g, ' have'], [/'d\b/g, ' would'],
  [/\b(it|that|what|there|he|she|who|where|here|how|this)'s\b/g, '$1 is'],
  [/\blet's\b/g, 'let us'], [/\bgonna\b/g, 'going to'], [/\bwanna\b/g, 'want to']
];

/** For comparing typed answers: no case, no punctuation, contractions expanded. */
function canon(text) {
  let t = normalizeSentence(text);
  for (const [re, to] of CONTRACTIONS) t = t.replace(re, to);
  return t.replace(/\s+/g, ' ').trim();
}

/** Words of a "correct" sentence, as the renderers split them. */
export function sentenceWords(prompt) {
  return String(prompt ?? '').split(' ').filter(w => w.length > 0);
}

/**
 * Returns a list of problems (empty when the question can be rendered and graded).
 */
export function validateQuestion(q) {
  const problems = [];
  if (!q || typeof q !== 'object') return ['questão vazia'];
  if (!SUPPORTED_TYPES.includes(q.type)) {
    return [`tipo "${q.type}" não suportado (use ${SUPPORTED_TYPES.join(', ')})`];
  }
  if (typeof q.prompt !== 'string' || !q.prompt.trim()) problems.push('prompt vazio');

  switch (q.type) {
    case 'mcq':
      if (!Array.isArray(q.options) || q.options.length < 2) problems.push('mcq precisa de options[] com 2+ itens');
      else if (!Number.isInteger(q.answer) || q.answer < 0 || q.answer >= q.options.length) {
        problems.push(`mcq: answer deve ser um índice de 0 a ${q.options.length - 1} (veio ${JSON.stringify(q.answer)})`);
      }
      break;
    case 'fill':
      if (typeof q.answer !== 'string' || !q.answer.trim()) problems.push('fill: answer deve ser texto');
      if (q.accept !== undefined && !Array.isArray(q.accept)) problems.push('fill: accept deve ser lista');
      break;
    case 'order': {
      if (!Array.isArray(q.answer) || q.answer.length < 2) { problems.push('order: answer deve ser lista de palavras'); break; }
      if (!Array.isArray(q.options) || q.options.length < 2) { problems.push('order: options deve ser lista de palavras'); break; }
      const a = [...q.answer].sort().join('\u0000');
      const o = [...q.options].sort().join('\u0000');
      if (a !== o) problems.push('order: options e answer não têm as mesmas palavras');
      break;
    }
    case 'correct': {
      if (typeof q.answer !== 'string' || !q.answer.trim()) { problems.push('correct: answer deve ser a correção'); break; }
      if (q.answer.trim().split(/\s+/).length > 6) problems.push('correct: answer longo demais (máx. 6 palavras)');
      if (q.accept !== undefined && !Array.isArray(q.accept)) problems.push('correct: accept deve ser lista');
      const words = sentenceWords(q.prompt);
      const span = q.span ?? 1;
      if (!Number.isInteger(span) || span < 1) problems.push('correct: span deve ser inteiro >= 1');
      if (q.errorIndex !== undefined) {
        if (!Number.isInteger(q.errorIndex) || q.errorIndex < 0 || q.errorIndex + span > words.length) {
          problems.push(`correct: errorIndex ${q.errorIndex} (span ${span}) fora da frase (${words.length} palavras)`);
        } else if (normalize(words.slice(q.errorIndex, q.errorIndex + span).join(' ')) === normalize(q.answer)) {
          problems.push('correct: o trecho em errorIndex já é a resposta');
        }
      } else if (q.span !== undefined) {
        problems.push('correct: span precisa de errorIndex');
      }
      break;
    }
    case 'listen':
      if (typeof (q.audioText || q.answer) !== 'string' || !(q.audioText || q.answer).trim()) {
        problems.push('listen: precisa de answer ou audioText');
      }
      break;
    case 'write':
      if (typeof q.answer !== 'string' || !q.answer.trim()) problems.push('write: answer (resposta modelo) deve ser texto');
      if (!Array.isArray(q.keywords) || !q.keywords.length ||
          !q.keywords.every(g => Array.isArray(g) && g.length && g.every(k => typeof k === 'string' && k.trim()))) {
        problems.push('write: keywords deve ser lista de grupos (listas de palavras)');
      }
      if (q.minWords !== undefined && (!Number.isInteger(q.minWords) || q.minWords < 1)) problems.push('write: minWords deve ser inteiro >= 1');
      break;
  }
  return problems;
}

export function isValidQuestion(q) {
  return validateQuestion(q).length === 0;
}

export const WRITTEN_PROMPT = 'Monte a frase';

/**
 * Troca, no próprio objeto, uma questão de escuta por uma escrita equivalente:
 * montar a mesma frase com as palavras embaralhadas. Mantém categoria e
 * explicação, então nota e diagnóstico continuam valendo.
 */
export function listenToWritten(q) {
  if (!q || q.type !== 'listen') return q;
  const sentence = String(q.audioText || q.answer || '').trim().replace(/[.!?]+$/, '');
  const words = sentence.split(/\s+/).filter(Boolean);
  if (words.length < 2) return q; // nunca acontece no currículo (checado em e2e-audio)
  delete q.audioText;
  delete q._display;
  Object.assign(q, {
    type: 'order',
    prompt: WRITTEN_PROMPT,
    options: [...words],
    answer: [...words],
    _fromListen: true
  });
  return q;
}

/** Aluno pediu no Perfil para nunca receber questões de escuta. */
export function skipsListening() {
  return state.get('skipListening') === true;
}

/** Aplica as preferências do aluno à questão (antes de desenhar a tela). */
export function applyQuestionPrefs(q) { return applyPrefs(q); }

function applyPrefs(q) {
  if (q?.type === 'listen' && skipsListening() && isValidQuestion(q)) listenToWritten(q);
  return q;
}

/** Heading shown above the input. */
export function questionTitle(q) {
  applyPrefs(q);
  if (q.type === 'correct') return TYPE_TITLES.correct;
  if (q.type === 'listen' && (!q.prompt || /digite o que/i.test(q.prompt))) return TYPE_TITLES.listen;
  return q.prompt;
}

/** Words of a text, lowercase, for the write checker. */
function textWords(text) {
  return normalize(text).replace(/[^a-z0-9'\s-]/g, ' ').split(/\s+/).filter(Boolean);
}

/**
 * Write grading: every keyword group needs one alternative in the text and the
 * text needs minWords words. An alternative matches as whole words; one that
 * starts with "-" matches a word ending (e.g. "-ing").
 */
export function writeReport(q, text) {
  const words = textWords(text);
  const joined = ` ${words.join(' ')} `;
  const has = (alt) => {
    const a = normalize(alt);
    if (a.startsWith('-')) return words.some(w => w.length > a.length && w.endsWith(a.slice(1)));
    return joined.includes(` ${textWords(a).join(' ')} `);
  };
  const missing = (q.keywords || []).filter(group => !group.some(has));
  const minWords = q.minWords || 1;
  return { ok: missing.length === 0 && words.length >= minWords, missing, words: words.length, minWords };
}

function shuffledIndices(n) {
  const idx = Array.from({ length: n }, (_, i) => i);
  for (let i = n - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [idx[i], idx[j]] = [idx[j], idx[i]];
  }
  return idx;
}

/**
 * HTML for the answer area. Display order of mcq options and order words is
 * shuffled once per question object and kept, so going back shows the same layout.
 */
export function renderQuestion(q) {
  applyPrefs(q);
  if (!isValidQuestion(q)) {
    return `<p class="qk-invalid">Esta questão está com dados inválidos e foi pulada.</p>`;
  }
  switch (q.type) {
    case 'mcq': {
      q._display = q._display || shuffledIndices(q.options.length);
      return `<div class="exam-options qk-mcq" role="radiogroup" aria-label="Opções de resposta">${q._display.map((i, pos) => `
        <button type="button" class="exam-option" data-index="${i}" role="radio" aria-checked="false" tabindex="${pos === 0 ? '0' : '-1'}">
          <span class="exam-option-radio" aria-hidden="true"></span>
          <span class="exam-option-text">${escapeHtml(q.options[i])}</span>
        </button>`).join('')}
      </div>`;
    }
    case 'fill':
      return `<input type="text" class="exam-fill-input qk-text" placeholder="Digite sua resposta..." autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Preencha a lacuna">`;
    case 'order':
      q._display = q._display || shuffledIndices(q.options.length);
      // Embaralhado igual à resposta não é exercício: gira uma posição
      if (q._display.length > 1 && q._display.every((v, i) => q.options[v] === q.answer[i])) {
        q._display.push(q._display.shift());
      }
      return `
        ${q._fromListen ? '<p class="qk-from-listen">Questão escrita no lugar da escuta.</p>' : ''}
        <p class="qk-hint">Toque nas palavras na ordem certa. Toque de novo para devolver.</p>
        <div class="qk-order-answer" aria-label="Sua frase" aria-live="polite"></div>
        <div class="qk-order-bank" aria-label="Palavras disponíveis"></div>`;
    case 'correct':
      return `
        <div class="qk-sentence" role="group" aria-label="Frase com um erro">${sentenceWords(q.prompt).map((w, i) =>
          `<button type="button" class="qk-word" data-index="${i}" aria-pressed="false">${escapeHtml(w)}</button>`).join(' ')}
        </div>
        <input type="text" class="exam-fill-input qk-text" placeholder="Digite a correção..." autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Correção" hidden>`;
    case 'listen':
      return `
        <div class="qk-listen">
          <button type="button" class="btn btn-primary btn-lg qk-play" aria-label="Reproduzir áudio">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"/></svg>
            <span>Ouvir</span>
          </button>
          <button type="button" class="btn btn-outline btn-lg qk-play-slow" aria-label="Ouvir devagar">
            <span aria-hidden="true">🐢</span>
            <span>Devagar</span>
          </button>
        </div>
        <button type="button" class="btn btn-ghost btn-sm qk-skip-listen">Não consigo ouvir: trocar por questão escrita</button>
        <input type="text" class="exam-fill-input qk-text" placeholder="Sua transcrição..." autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Transcrição do áudio">`;
    case 'write':
      return `
        <p class="qk-hint">Escreva em inglês${q.minWords ? ` (mínimo de ${q.minWords} palavras)` : ''}.</p>
        <textarea class="exam-fill-input qk-text qk-write" rows="4" placeholder="Sua resposta..." autocomplete="off" autocapitalize="sentences" spellcheck="true" aria-label="Sua resposta escrita"></textarea>`;
    default:
      return '';
  }
}

/**
 * Wires the answer area. onChange(answer) gets the current answer, or null
 * while it is incomplete. `saved` restores an earlier answer (exam back button).
 */
export function bindQuestion(root, q, onChange, saved = null) {
  if (!isValidQuestion(q)) { onChange({ invalid: true }); return; }

  switch (q.type) {
    case 'mcq': {
      const buttons = [...root.querySelectorAll('.exam-option')];
      const select = (btn) => {
        buttons.forEach(b => { b.classList.remove('selected'); b.setAttribute('aria-checked', 'false'); });
        btn.classList.add('selected');
        btn.setAttribute('aria-checked', 'true');
        onChange({ index: parseInt(btn.dataset.index, 10) });
      };
      buttons.forEach(b => b.addEventListener('click', () => select(b)));
      if (saved && Number.isInteger(saved.index)) {
        const b = buttons.find(x => parseInt(x.dataset.index, 10) === saved.index);
        if (b) select(b);
      }
      break;
    }
    case 'fill':
    case 'listen':
    case 'write': {
      const input = root.querySelector('.qk-text');
      if (saved?.text) input.value = saved.text;
      const emit = () => onChange(input.value.trim() ? { text: input.value } : null);
      input.addEventListener('input', emit);
      if (saved?.text) emit();
      if (q.type === 'listen') {
        const play = root.querySelector('.qk-play');
        const slow = root.querySelector('.qk-play-slow');
        const speak = async (btn, opts) => {
          play.disabled = slow.disabled = true;
          const { TTS } = await import('./tts.js');
          try {
            await TTS.speak(q.audioText || q.answer, opts);
          } catch (e) {
            await TTS.reportFailure(e);
          }
          play.disabled = slow.disabled = false;
          if (btn === play) play.querySelector('span').textContent = 'Ouvir novamente';
        };
        play.addEventListener('click', () => speak(play, {}));
        slow.addEventListener('click', () => speak(slow, { slow: true }));
        root.querySelector('.qk-skip-listen').addEventListener('click', async () => {
          listenToWritten(q);
          root.innerHTML = renderQuestion(q);
          const title = root.parentElement?.querySelector('.exam-question-prompt, .exercise-prompt');
          if (title) title.textContent = questionTitle(q);
          const holder = root.closest('[data-question-type],[data-exercise-type]');
          if (holder?.dataset.questionType) holder.dataset.questionType = q.type;
          if (holder?.dataset.exerciseType) holder.dataset.exerciseType = q.type;
          onChange(null);
          bindQuestion(root, q, onChange);
          if (!skipsListening()) {
            const { showToast } = await import('../ui/components.js');
            showToast('Para pular sempre as questões de escuta, ative em Perfil > Áudio e acessibilidade.', 'info', 6000);
          }
        });
      } else {
        input.focus({ preventScroll: true });
      }
      break;
    }
    case 'order': {
      const answerEl = root.querySelector('.qk-order-answer');
      const bankEl = root.querySelector('.qk-order-bank');
      let picked = Array.isArray(saved?.picked) ? [...saved.picked] : [];
      const chip = (i) => `<button type="button" class="qk-chip" data-i="${i}">${escapeHtml(q.options[i])}</button>`;
      const draw = () => {
        answerEl.innerHTML = picked.length ? picked.map(chip).join('') : '<span class="qk-placeholder">Sua frase aparece aqui</span>';
        bankEl.innerHTML = q._display.filter(i => !picked.includes(i)).map(chip).join('');
        onChange(picked.length === q.options.length ? { picked: [...picked], words: picked.map(i => q.options[i]) } : null);
      };
      answerEl.addEventListener('click', (e) => {
        const c = e.target.closest('.qk-chip');
        if (!c) return;
        picked = picked.filter(i => i !== parseInt(c.dataset.i, 10));
        draw();
      });
      bankEl.addEventListener('click', (e) => {
        const c = e.target.closest('.qk-chip');
        if (!c) return;
        picked.push(parseInt(c.dataset.i, 10));
        draw();
      });
      draw();
      break;
    }
    case 'correct': {
      const words = [...root.querySelectorAll('.qk-word')];
      const input = root.querySelector('.qk-text');
      let wordIndex = -1;
      const emit = () => onChange(wordIndex >= 0 && input.value.trim() ? { wordIndex, text: input.value } : null);
      const pick = (i, focus = true) => {
        wordIndex = i;
        words.forEach((w, j) => { w.classList.toggle('selected', j === i); w.setAttribute('aria-pressed', String(j === i)); });
        input.hidden = false;
        if (focus) input.focus({ preventScroll: true });
        emit();
      };
      words.forEach((w, i) => w.addEventListener('click', () => pick(i)));
      input.addEventListener('input', emit);
      if (saved && Number.isInteger(saved.wordIndex)) {
        input.value = saved.text || '';
        pick(saved.wordIndex, false);
      }
      break;
    }
  }
}

export function isCorrect(q, ans) {
  if (!ans || ans.invalid || !isValidQuestion(q)) return false;
  switch (q.type) {
    case 'mcq':
      return ans.index === q.answer;
    case 'fill': {
      const accepted = [q.answer, ...(q.accept || [])].map(canon);
      return accepted.includes(canon(ans.text));
    }
    case 'order':
      return Array.isArray(ans.words) && ans.words.map(normalize).join(' ') === q.answer.map(normalize).join(' ');
    case 'correct': {
      const accepted = [q.answer, ...(q.accept || [])].map(canon);
      const wordOk = accepted.includes(canon(ans.text));
      const span = q.span ?? 1;
      const placeOk = q.errorIndex === undefined ||
        (Number.isInteger(ans.wordIndex) && ans.wordIndex >= q.errorIndex && ans.wordIndex < q.errorIndex + span);
      return wordOk && placeOk;
    }
    case 'listen':
      return canon(ans.text) === canon(q.audioText || q.answer);
    case 'write':
      return writeReport(q, ans.text).ok;
    default:
      return false;
  }
}

/** Text of the expected answer, for the review screen. */
export function formatExpected(q) {
  switch (q.type) {
    case 'mcq': return q.options?.[q.answer] ?? '';
    case 'order': return (q.answer || []).join(' ');
    case 'correct': {
      const words = sentenceWords(q.prompt);
      return q.errorIndex !== undefined ? `${words.slice(q.errorIndex, q.errorIndex + (q.span ?? 1)).join(' ')} → ${q.answer}` : q.answer;
    }
    case 'listen': return q.audioText || q.answer;
    case 'write': return `Exemplo: ${q.answer}`;
    default: return q.answer ?? '';
  }
}

/** Text of the user's answer, for the review screen. */
export function formatGiven(q, ans) {
  if (!ans) return '';
  switch (q.type) {
    case 'mcq': return q.options?.[ans.index] ?? '';
    case 'order': return (ans.words || []).join(' ');
    case 'correct': return `${sentenceWords(q.prompt)[ans.wordIndex] ?? ''} → ${ans.text ?? ''}`;
    default: return ans.text ?? '';
  }
}
