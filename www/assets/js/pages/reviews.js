/**
 * CEW English - Revisões Pendentes (spaced repetition).
 * Summary (due today, priority, retention, mastery) and a session of up to
 * 20 items, most urgent first: expressions as flashcards and exercises
 * answered wrong before. Items missed in the session come back once at the
 * end (without changing their interval again).
 * #reviews             due items
 * #reviews?recurring=1 exercises answered wrong two or more times
 */

import { state } from '../core/state.js';
import { localDay } from '../core/dates.js';
import { emitLearned } from '../core/events.js';
import { Curriculum } from '../features/curriculum.js';
import { ExerciseEngine } from '../features/exercise-engine.js';
import { TTS } from '../features/tts.js';
import { escapeHtml, isValidQuestion } from '../features/question-kit.js';
import { reviewSnapshot, seedReviews } from '../services/learning.js';
import { sessionQueue, recurringItems, priorityOf, INTERVALS, MASTERY, SESSION_SIZE } from '../services/srs.js';
import { topicLabel } from '../services/topics.js';

const nf = new Intl.NumberFormat('pt-BR');
const PRIORITY = { alta: 'Alta', media: 'Média', normal: 'Normal' };
const CARD_XP = 10;

function header(title, subtitle) {
  return `
    <header class="analytics-header">
      <button class="btn btn-ghost btn-sm" id="rev-back">← Praticar</button>
      <h1 class="analytics-title">${title}</h1>
      ${subtitle ? `<p class="analytics-subtitle">${subtitle}</p>` : ''}
    </header>`;
}

function summaryHTML(sum, recurring, queue) {
  const total = Math.max(1, sum.total);
  return `
    <div class="dash-grid rev-grid">
      <div class="dash-tile primary"><span class="dash-tile-value">${nf.format(sum.due)}</span><span class="dash-tile-label">Para hoje</span></div>
      <div class="dash-tile"><span class="dash-tile-value">${sum.retention === null ? '–' : `${sum.retention}%`}</span><span class="dash-tile-label">Retenção (30 dias)</span></div>
      <div class="dash-tile"><span class="dash-tile-value">${nf.format(sum.tomorrow)}</span><span class="dash-tile-label">Amanhã</span></div>
    </div>
    ${sum.due ? `
    <div class="chip-row rev-priority" aria-label="Prioridade das revisões de hoje">
      ${Object.entries(PRIORITY).map(([k, label]) => `<span class="chip rev-chip-${k}">${label}: ${sum.byPriority[k]}</span>`).join('')}
    </div>` : ''}
    <button class="btn btn-primary btn-block btn-lg" id="rev-start" ${queue.length ? '' : 'disabled'}>
      ${queue.length ? `Revisar agora (${queue.length})` : 'Nada para revisar hoje'}
    </button>
    ${recurring ? `<a class="btn btn-ghost btn-block" href="#reviews?recurring=1" id="rev-recurring">Erros recorrentes (${recurring})</a>` : ''}
    <div class="card" style="margin-top: var(--space-4);">
      <div class="card-body">
        <h2 class="section-title">Memória</h2>
        <p class="dash-hint">Cada acerto leva o item para o próximo intervalo: ${INTERVALS.join(', ')} dias. Um erro traz de volta para amanhã.</p>
        <ul class="cefr-map rev-boxes">
          ${MASTERY.map((label, i) => `
            <li class="cefr-row">
              <span class="cefr-level rev-box-label">${label}</span>
              <div class="progress" aria-hidden="true"><div class="progress-bar ${i >= 4 ? 'done' : ''}" style="width: ${Math.round((sum.byBox[i] / total) * 100)}%"></div></div>
              <span class="cefr-pct">${nf.format(sum.byBox[i])}</span>
            </li>`).join('')}
        </ul>
        <p class="dash-hint">${nf.format(sum.total)} itens no total · ${nf.format(sum.week)} voltam nos próximos 7 dias.</p>
      </div>
    </div>`;
}

export async function renderReviews(container, params = {}) {
  await Curriculum.load().catch(() => {});
  try { seedReviews(); } catch { /* reviews still open without seeding */ }
  const recurringMode = params.recurring === '1';
  const today = localDay();
  const snap = reviewSnapshot(today);
  const valid = (i) => i.kind === 'chunk' || isValidQuestion(i.q);
  const queue = recurringMode
    ? recurringItems(snap.srs).filter(valid).sort((a, b) => b.ko - a.ko).slice(0, SESSION_SIZE)
    : sessionQueue(snap.srs, today, { filter: valid });

  const goBack = () => { location.hash = '#practice-hub'; };

  if (recurringMode) {
    container.innerHTML = `
      <div class="analytics-page reviews-page">
        ${header('Erros recorrentes', 'Exercícios que você errou duas vezes ou mais')}
        <div id="rev-area"></div>
      </div>`;
    container.querySelector('#rev-back').addEventListener('click', goBack);
    if (!queue.length) {
      container.querySelector('#rev-area').innerHTML = '<p class="empty-state-message">Nenhum erro recorrente. Continue assim!</p>';
      return;
    }
    runSession(container.querySelector('#rev-area'), queue, today, () => { location.hash = '#reviews'; });
    return;
  }

  container.innerHTML = `
    <div class="analytics-page reviews-page">
      ${header('Revisões Pendentes', 'Revise na hora certa para não esquecer')}
      <div id="rev-area">${summaryHTML(snap.reviews, snap.reviews.recurring, queue)}</div>
    </div>`;
  container.querySelector('#rev-back').addEventListener('click', goBack);
  container.querySelector('#rev-start')?.addEventListener('click', () => {
    runSession(container.querySelector('#rev-area'), queue, today, () => renderReviews(container, {}));
  });
}

/** One session: items in order, then the missed ones once more. */
function runSession(area, items, today, onDone) {
  const steps = items.map(item => ({ item, requeue: false }));
  let index = 0;
  let right = 0;
  let firstPass = items.length;
  const missed = [];

  const next = () => {
    if (index === firstPass && missed.length) {
      steps.push(...missed.splice(0).map(item => ({ item, requeue: true })));
      firstPass = steps.length; // the second pass does not repeat again
    }
    if (index >= steps.length) return finish();
    const { item, requeue } = steps[index];
    const done = (ok) => {
      if (!requeue) {
        if (ok) right++;
        else missed.push(item);
      }
      index++;
      next();
    };
    const prio = priorityOf(item, today);
    area.innerHTML = `
      <p class="practice-counter rev-counter">
        ${requeue ? 'Mais uma vez' : `Item ${index + 1} de ${items.length}`}
        · <span class="rev-chip-${prio}">${PRIORITY[prio]}</span>
        ${item.topic ? `· ${escapeHtml(topicLabel(item.topic))}` : ''}
      </p>
      <div id="rev-item"></div>`;
    const box = area.querySelector('#rev-item');
    if (item.kind === 'chunk') flashcard(box, item, requeue, done);
    else ExerciseEngine.renderExercise(item.q, box, done, { source: 'review', extra: { reviewId: item.id, requeue } });
  };

  const finish = () => {
    const pct = items.length ? Math.round((right / items.length) * 100) : 0;
    area.innerHTML = `
      <div class="lesson-complete celebrate" role="status" aria-live="polite">
        <h2 class="lesson-complete-title">Revisão concluída</h2>
        <p class="lesson-complete-xp">Lembrou de <span>${right}/${items.length}</span> (${pct}%)</p>
        <p class="dash-hint">Os que você errou voltam amanhã. Os que acertou só voltam no próximo intervalo.</p>
      </div>
      <button class="btn btn-primary btn-block" id="rev-again">Ver revisões</button>`;
    area.querySelector('#rev-again').addEventListener('click', onDone);
  };

  next();
}

function flashcard(box, item, requeue, done) {
  const started = Date.now();
  box.innerHTML = `
    <div class="card rev-card">
      <div class="card-body">
        <p class="rev-card-label">Você lembra o que significa?</p>
        <div class="rev-card-front">
          <strong lang="en">${escapeHtml(item.front)}</strong>
          <button class="icon-btn speaker-btn" id="rev-speak" aria-label="Ouvir pronúncia: ${escapeHtml(item.front)}">
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/></svg>
          </button>
        </div>
        <div class="rev-card-back" id="rev-back-side" hidden>
          <p class="rev-card-meaning">${escapeHtml(item.back)}</p>
          ${item.phonetic ? `<p class="rev-card-phonetic">${escapeHtml(item.phonetic)}</p>` : ''}
          ${item.example ? `<p class="rev-card-example" lang="en">${escapeHtml(item.example)}</p>` : ''}
        </div>
      </div>
    </div>
    <button class="btn btn-primary btn-block btn-lg" id="rev-show">Mostrar resposta</button>
    <div class="rev-answer" id="rev-answer" hidden>
      <button class="btn btn-outline btn-lg" id="rev-no">Não lembrei</button>
      <button class="btn btn-primary btn-lg" id="rev-yes">Lembrei</button>
    </div>`;
  box.querySelector('#rev-speak').addEventListener('click', () => Promise.resolve(TTS.speak(item.front)).catch(() => {}));
  box.querySelector('#rev-show').addEventListener('click', (e) => {
    e.currentTarget.hidden = true;
    box.querySelector('#rev-back-side').hidden = false;
    box.querySelector('#rev-answer').hidden = false;
    box.querySelector('#rev-yes').focus();
  });
  const answer = (ok) => {
    if (!requeue) {
      const xp = ok ? CARD_XP : 0;
      if (xp) state.set('xp', (state.get('xp') || 0) + xp);
      emitLearned({ type: 'review', id: item.id, correct: ok, ms: Date.now() - started, xp });
    }
    done(ok);
  };
  box.querySelector('#rev-no').addEventListener('click', () => answer(false), { once: true });
  box.querySelector('#rev-yes').addEventListener('click', () => answer(true), { once: true });
}

export default { renderReviews };
