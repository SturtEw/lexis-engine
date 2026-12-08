/**
 * CEW English - Placement test screen.
 * 15 to 20 adaptive questions (services/placement.js picks the band of each
 * question and decides when to stop). Questions come from question-bank.js
 * and render through question-kit.js. A first test places the student; a
 * retake (Provas or Perfil) keeps XP and history and never moves anyone down.
 */

import { state } from '../core/state.js';
import { emitLearned } from '../core/events.js';
import { router } from '../core/router.js';
import { bankQuestions } from './question-bank.js';
import { applyQuestionPrefs, renderQuestion, bindQuestion, isCorrect, isValidQuestion, questionTitle, escapeHtml } from './question-kit.js';
import { canonicalCategory, categoryLabel, categoryInfo } from './diagnostics.js';
import { LEVELS, MIN_ITEMS, MAX_ITEMS, nextLevelIndex, shouldStop, placementResult, placementDecision } from '../services/placement.js';
import { goalById } from '../services/profile.js';

let pool = {};          // level -> unused questions
let asked = [];         // questions shown, in order
let userAnswers = [];   // answers, same index as asked (null = "Não sei")
let results = [];       // { levelIndex, correct } per answered question
let currentQuestionIndex = 0;
let bottleneck = null;
let lastResult = null;
let lastDecision = null;

export async function renderPlacement(container, params) {
  // Calibrated items (spec) first at each level, then the rest shuffled.
  pool = {};
  LEVELS.forEach((level, levelIndex) => {
    const all = bankQuestions(level).map(q => ({ ...q, levelIndex }));
    pool[level] = [...all.filter(q => q.calibrated), ...shuffle(all.filter(q => !q.calibrated))];
  });

  asked = [];
  userAnswers = [];
  results = [];
  currentQuestionIndex = 0;

  renderPlacementView(container);
}

function shuffle(list) {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/** Next unused question at the given level, or the nearest level that still has one. */
function takeQuestionNear(levelIndex) {
  for (let d = 0; d < LEVELS.length; d++) {
    for (const idx of [levelIndex - d, levelIndex + d]) {
      const level = LEVELS[idx];
      while (level && pool[level]?.length) {
        const q = pool[level].shift();
        if (isValidQuestion(q)) return q;
      }
    }
  }
  return null;
}

function renderPlacementView(container) {
  if (!asked[currentQuestionIndex]) {
    const q = takeQuestionNear(nextLevelIndex(results));
    if (!q) { finishPlacement(); return; }
    asked[currentQuestionIndex] = q;
  }
  const question = applyQuestionPrefs(asked[currentQuestionIndex]);
  const n = currentQuestionIndex + 1;
  const progress = Math.min(100, (currentQuestionIndex / MIN_ITEMS) * 100);

  // Whole view is rebuilt for each question, so no listener is attached twice.
  container.innerHTML = `
    <div class="placement-page">
      <header class="placement-header">
        <h1 class="placement-title">Teste de Nivelamento</h1>
        <p class="placement-subtitle">De ${MIN_ITEMS} a ${MAX_ITEMS} questões que se ajustam às suas respostas</p>
      </header>

      <div class="placement-progress">
        <div class="progress">
          <div class="progress-bar" style="width: ${progress}%"></div>
        </div>
        <p class="placement-count">Questão ${n}${n <= MIN_ITEMS ? ` de ${MIN_ITEMS}` : ' (quase lá)'}</p>
      </div>

      <div class="exam-modal" role="dialog" aria-modal="true" aria-labelledby="placement-question">
        <div class="exam-body">
          <article class="exam-question" data-question-type="${question.type}">
            <h2 id="placement-question" class="exam-question-prompt">${escapeHtml(questionTitle(question))}</h2>
            <div class="qk-area" id="placement-options">
              ${renderQuestion(question)}
            </div>
          </article>
        </div>

        <footer class="exam-footer placement-footer">
          <button class="btn btn-ghost exam-nav-btn" id="placement-skip">Não sei</button>
          <button class="btn btn-primary exam-nav-btn" id="placement-next" disabled aria-label="Próxima questão">
            Próxima
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M9 18l6-6-6-6"/></svg>
          </button>
        </footer>
      </div>
    </div>
  `;

  const nextBtn = container.querySelector('#placement-next');
  const skipBtn = container.querySelector('#placement-skip');
  bindQuestion(container.querySelector('#placement-options'), question, (answer) => {
    userAnswers[currentQuestionIndex] = answer;
    nextBtn.disabled = !answer;
  });

  let done = false;
  const advance = (correct) => {
    if (done) return;
    done = true;
    nextBtn.disabled = true;
    skipBtn.disabled = true;
    results.push({ levelIndex: asked[currentQuestionIndex].levelIndex, correct });
    if (shouldStop(results)) {
      finishPlacement();
    } else {
      currentQuestionIndex++;
      renderPlacementView(container);
    }
  };
  nextBtn.addEventListener('click', () => {
    if (nextBtn.disabled) return;
    advance(isCorrect(question, userAnswers[currentQuestionIndex]));
  });
  skipBtn.addEventListener('click', () => {
    userAnswers[currentQuestionIndex] = null;
    advance(false);
  });
}

/** Nothing studied yet: the test places the student. Otherwise it only suggests. */
function isFresh() {
  const stats = state.get('stats') || {};
  const credit = Object.values(stats.levelCredit || {});
  return !(stats.answers > 0) && !Object.keys(stats.lessonsDone || {}).length && !credit.includes('exam');
}

function finishPlacement() {
  const result = placementResult(results);
  const decision = placementDecision(result, { currentLevel: state.get('level') || 'A1', fresh: isFresh() });
  lastResult = result;
  lastDecision = decision;

  // Initial bottleneck: category with most wrong answers in the test.
  const now = Date.now();
  const placementHistory = asked.slice(0, results.length).map((q, i) => ({
    correct: results[i].correct,
    category: canonicalCategory(q.category),
    timestamp: now,
    level: LEVELS[q.levelIndex] || result.level,
    module: 0,
    lesson: 0,
    source: 'placement'
  }));
  const wrongByCategory = {};
  placementHistory.filter(h => !h.correct).forEach(h => { wrongByCategory[h.category] = (wrongByCategory[h.category] || 0) + 1; });
  bottleneck = Object.entries(wrongByCategory).sort((a, b) => b[1] - a[1])[0]?.[0] || null;

  // History is kept (a retake never erases XP, streak or answers).
  state.set('exerciseHistory', [...(state.get('exerciseHistory') || []), ...placementHistory].slice(-100));
  state.set('profile', {
    ...(state.get('profile') || {}),
    placement: { level: result.level, score: result.score, bands: result.bands.map(b => b.score), date: new Date(now).toISOString().slice(0, 10) }
  });
  if (decision.action === 'place') applyLevel(result.level);
  // Levels below the result count as mastered on the CEFR map.
  emitLearned({ type: 'placement', level: result.level });

  import('../core/storage.js').then(m => m.Storage.save(state.snapshot()));

  showPlacementResult(result.level);
}

function applyLevel(level) {
  state.set('level', level);
  state.set('module', 0);
  state.set('lesson', 0);
}

const LEVEL_NAMES = {
  A1: 'Iniciante', A2: 'Básico', B1: 'Intermediário',
  B2: 'Intermediário Superior', C1: 'Avançado', C2: 'Proficiente'
};

function showPlacementResult(level) {
  const container = document.getElementById('main-content');
  const result = lastResult;
  const decision = lastDecision;
  const goal = goalById(state.get('profile')?.goal);
  const startLevel = decision.action === 'keep' ? decision.level : level;

  const decisionHTML = decision.action === 'offer'
    ? `<p class="placement-decision">Você está estudando o <strong>${decision.current}</strong>. Quer ir para o <strong>${level}</strong>? Seu XP, streak e conquistas continuam.</p>
       <div class="placement-actions">
         <button class="btn btn-primary btn-lg" id="accept-level">Ir para o ${level}</button>
         <button class="btn btn-outline btn-lg" id="start-learning">Continuar no ${decision.current}</button>
       </div>`
    : `<p class="placement-decision">${decision.action === 'keep'
        ? `Você continua no <strong>${decision.level}</strong>, onde já está estudando. O teste nunca rebaixa o seu nível.`
        : `Começaremos no Módulo 1 do <strong>${level}</strong>. Os níveis abaixo ficam marcados como dominados.`}</p>
       <div class="placement-actions">
         <button class="btn btn-primary btn-lg" id="start-learning">Começar a Estudar</button>
       </div>`;

  container.innerHTML = `
    <div class="placement-page">
      <header class="placement-header">
        <h1 class="placement-title">Resultado do Nivelamento</h1>
      </header>

      <div class="card placement-result">
        <div class="placement-emoji" aria-hidden="true">${getLevelEmoji(level)}</div>
        <h2 class="placement-level">${level}</h2>
        <p class="placement-level-name">${LEVEL_NAMES[level]}</p>
        <p class="placement-score">Pontuação geral: <strong>${result.score}</strong>/100 · ${result.answered} questões · confiança ${result.confidence}</p>

        <ul class="cefr-map placement-bands" aria-label="Pontuação por faixa">
          ${result.bands.map(b => `
            <li class="cefr-row">
              <span class="cefr-level">${b.level}</span>
              <div class="progress" role="progressbar" aria-valuenow="${b.score}" aria-valuemin="0" aria-valuemax="100" aria-label="Pontuação ${b.level}">
                <div class="progress-bar ${b.score >= 70 ? 'done' : ''}" style="width: ${b.score}%"></div>
              </div>
              <span class="cefr-pct">${b.score}</span>
              ${b.asked ? `<span class="cefr-note">acertou ${b.correct} de ${b.asked}</span>` : ''}
            </li>`).join('')}
        </ul>
        <p class="dash-hint">Cada barra é a chance estimada de você acertar questões daquela faixa.</p>

        ${goal ? `<p class="placement-track">Trilha sugerida: <strong>${escapeHtml(goal.label)}</strong>, a partir do ${startLevel}.</p>` : ''}
        ${bottleneck ? `
          <p class="placement-bottleneck">
            Gargalo inicial: <strong>${escapeHtml(categoryLabel(bottleneck))}</strong>. ${escapeHtml(categoryInfo(bottleneck)?.action || '')}
          </p>` : ''}
        ${decisionHTML}
        <button class="btn btn-ghost" id="retake-test">Refazer Teste</button>
      </div>
    </div>
  `;

  document.getElementById('accept-level')?.addEventListener('click', () => {
    applyLevel(level);
    import('../core/storage.js').then(m => m.Storage.save(state.snapshot()));
    router.navigate('study');
  });

  document.getElementById('start-learning').addEventListener('click', () => {
    router.navigate('study');
  });

  document.getElementById('retake-test').addEventListener('click', () => {
    if (location.hash === '#placement') renderPlacement(container, {});
    else router.navigate('placement');
  });
}

function getLevelEmoji(level) {
  const emojis = { A1: '🌱', A2: '🌿', B1: '🌳', B2: '🌲', C1: '🏔️', C2: '🏆' };
  return emojis[level] || '📚';
}

export default { renderPlacement };