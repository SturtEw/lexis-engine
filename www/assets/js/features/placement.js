/**
 * Lexis Engine - Placement Test
 * Adaptive 10-question test to estimate CEFR level.
 * Questions come from question-bank.js and render through question-kit.js
 * (mcq, fill, order, correct, listen).
 */

import { state } from '../core/state.js';
import { emitLearned } from '../core/events.js';
import { router } from '../core/router.js';
import { bankQuestions } from './question-bank.js';
import { applyQuestionPrefs, renderQuestion, bindQuestion, isCorrect, isValidQuestion, questionTitle, escapeHtml } from './question-kit.js';
import { canonicalCategory, categoryLabel, categoryInfo } from './diagnostics.js';

const LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
const TOTAL_QUESTIONS = 10;
const START_LEVEL = 1; // A2

let pool = {};          // level -> unused questions
let asked = [];         // questions shown, in order
let userAnswers = [];   // answers, same index as asked
let visitedLevels = [];
let currentTestLevel = START_LEVEL;
let currentQuestionIndex = 0;
let bottleneck = null;

export async function renderPlacement(container, params) {
  // The test uses the calibrated bank (A1-C2). Lesson exercises are all A1
  // and of types the old renderer did not handle; they stay in the lessons.
  // Calibrated items (spec) first at each level, then the rest shuffled.
  pool = {};
  LEVELS.forEach((level, levelIndex) => {
    const all = bankQuestions(level).map(q => ({ ...q, levelIndex }));
    pool[level] = [...all.filter(q => q.calibrated), ...shuffle(all.filter(q => !q.calibrated))];
  });

  asked = [];
  userAnswers = [];
  currentQuestionIndex = 0;
  currentTestLevel = START_LEVEL;
  visitedLevels = [currentTestLevel];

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

/** Next unused question at the current level, or the nearest level that still has one. */
function takeQuestionNear(levelIndex) {
  for (let d = 0; d < LEVELS.length; d++) {
    for (const idx of [levelIndex - d, levelIndex + d]) {
      const level = LEVELS[idx];
      if (level && pool[level]?.length) {
        const q = pool[level].shift();
        if (isValidQuestion(q)) return q;
      }
    }
  }
  return null;
}

function renderPlacementView(container) {
  if (!asked[currentQuestionIndex]) {
    const q = takeQuestionNear(currentTestLevel);
    if (!q) { finishPlacement(); return; }
    asked[currentQuestionIndex] = q;
  }
  const question = applyQuestionPrefs(asked[currentQuestionIndex]);
  const isLast = currentQuestionIndex === TOTAL_QUESTIONS - 1;
  const progress = ((currentQuestionIndex + 1) / TOTAL_QUESTIONS) * 100;

  // Whole view is rebuilt for each question, so no listener is attached twice.
  container.innerHTML = `
    <div class="placement-page">
      <header class="placement-header">
        <h1 class="placement-title">Teste de Nivelamento</h1>
        <p class="placement-subtitle">${TOTAL_QUESTIONS} questões adaptativas para estimar seu nível CEFR</p>
      </header>

      <div class="placement-progress">
        <div class="progress">
          <div class="progress-bar" style="width: ${progress}%"></div>
        </div>
        <p style="font-size: var(--text-sm); color: var(--color-muted-foreground); text-align: center; margin-top: var(--space-2);">
          Questão ${currentQuestionIndex + 1} de ${TOTAL_QUESTIONS}
        </p>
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

        <footer class="exam-footer">
          <button class="btn btn-primary exam-nav-btn" id="placement-next" disabled aria-label="${isLast ? 'Ver resultado' : 'Próxima questão'}">
            ${isLast ? 'Ver Resultado' : 'Próxima'}
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M9 18l6-6-6-6"/></svg>
          </button>
        </footer>
      </div>
    </div>
  `;

  const nextBtn = container.querySelector('#placement-next');
  bindQuestion(container.querySelector('#placement-options'), question, (answer) => {
    userAnswers[currentQuestionIndex] = answer;
    nextBtn.disabled = !answer;
  });

  nextBtn.addEventListener('click', () => {
    if (nextBtn.disabled) return;
    nextBtn.disabled = true;
    const correct = isCorrect(question, userAnswers[currentQuestionIndex]);
    if (correct && currentTestLevel < LEVELS.length - 1) currentTestLevel++;
    else if (!correct && currentTestLevel > 0) currentTestLevel--;

    if (isLast) {
      finishPlacement();
    } else {
      visitedLevels.push(currentTestLevel);
      currentQuestionIndex++;
      renderPlacementView(container);
    }
  }, { once: true });
}

function checkAnswer(userAnswer, question) {
  return isCorrect(question, userAnswer);
}

function finishPlacement() {
  // Estimate level from visited levels (mode)
  const levelCounts = {};
  visitedLevels.forEach(l => levelCounts[l] = (levelCounts[l] || 0) + 1);

  let estimatedLevelIndex = 0;
  let maxCount = 0;
  for (const [level, count] of Object.entries(levelCounts)) {
    if (count > maxCount) {
      maxCount = count;
      estimatedLevelIndex = parseInt(level, 10);
    }
  }

  // Also consider correct answers at higher levels
  const correctAtHighLevel = userAnswers.filter((a, i) => {
    const q = asked[i];
    return a && q && checkAnswer(a, q) && q.levelIndex > estimatedLevelIndex;
  }).length;

  if (correctAtHighLevel >= 2 && estimatedLevelIndex < 5) {
    estimatedLevelIndex++;
  }

  const estimatedLevel = LEVELS[estimatedLevelIndex];

  // Initial bottleneck: category with most wrong answers in the test.
  const placementHistory = asked.map((q, i) => ({
    correct: isCorrect(q, userAnswers[i]),
    category: canonicalCategory(q.category),
    timestamp: Date.now(),
    level: LEVELS[q.levelIndex] || estimatedLevel,
    module: 0,
    lesson: 0,
    source: 'placement'
  }));
  const wrongByCategory = {};
  placementHistory.filter(h => !h.correct).forEach(h => { wrongByCategory[h.category] = (wrongByCategory[h.category] || 0) + 1; });
  bottleneck = Object.entries(wrongByCategory).sort((a, b) => b[1] - a[1])[0]?.[0] || null;

  // Save result
  state.set('level', estimatedLevel);
  state.set('module', 0);
  state.set('lesson', 0);
  state.set('xp', 0);
  state.set('accuracy', 100);
  state.set('streak', 0);
  state.set('lastSessionDate', null);
  state.set('history', []);
  state.set('errors', []);
  state.set('exerciseHistory', placementHistory);

  emitLearned({ type: 'placement', level: estimatedLevel });

  import('../core/storage.js').then(m => m.Storage.save(state.snapshot()));

  showPlacementResult(estimatedLevel);
}

function showPlacementResult(level) {
  const container = document.getElementById('main-content');

  const levelNames = {
    A1: 'Iniciante', A2: 'Básico', B1: 'Intermediário',
    B2: 'Intermediário Superior', C1: 'Avançado', C2: 'Proficiente'
  };

  container.innerHTML = `
    <div class="placement-page">
      <header class="placement-header">
        <h1 class="placement-title">Resultado do Nivelamento</h1>
      </header>

      <div class="card" style="text-align: center; padding: var(--space-8);">
        <div style="font-size: 72px; margin-bottom: var(--space-4);">${getLevelEmoji(level)}</div>
        <h2 style="font-family: var(--font-heading); font-size: var(--text-3xl); font-weight: var(--font-weight-bold); color: var(--color-primary); margin: 0 0 var(--space-2);">${level}</h2>
        <p style="font-size: var(--text-lg); color: var(--color-muted-foreground); margin: 0 0 var(--space-6);">${levelNames[level]}</p>
        <p style="font-size: var(--text-base); color: var(--color-foreground); margin: 0 0 var(--space-6); max-width: 300px; margin-left: auto; margin-right: auto;">
          Seu nível estimado com base em ${asked.length} questões adaptativas. Começaremos no Módulo 1 deste nível.
        </p>
        ${bottleneck ? `
          <p style="font-size: var(--text-sm); color: var(--color-muted-foreground); margin: 0 auto var(--space-6); max-width: 320px;">
            Gargalo inicial: <strong>${escapeHtml(categoryLabel(bottleneck))}</strong>. ${escapeHtml(categoryInfo(bottleneck)?.action || '')}
          </p>` : ''}
        <div style="display: flex; gap: var(--space-3); justify-content: center; flex-wrap: wrap;">
          <button class="btn btn-primary btn-lg" id="start-learning">Começar a Estudar</button>
          <button class="btn btn-ghost btn-lg" id="retake-test">Refazer Teste</button>
        </div>
      </div>
    </div>
  `;

  document.getElementById('start-learning').addEventListener('click', () => {
    router.navigate('study');
  });

  document.getElementById('retake-test').addEventListener('click', () => {
    router.navigate('placement');
  });
}

function getLevelEmoji(level) {
  const emojis = { A1: '🌱', A2: '🌿', B1: '🌳', B2: '🌲', C1: '🏔️', C2: '🏆' };
  return emojis[level] || '📚';
}

export default { renderPlacement };