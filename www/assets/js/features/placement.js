/**
 * Lexis Engine - Placement Test
 * Adaptive 10-question test to estimate CEFR level
 */

import { state } from '../core/state.js';
import { Curriculum } from './curriculum.js';
import { router } from '../core/router.js';
import { TTS } from './tts.js';
import { showToast } from '../ui/components.js';

const LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];

let placementQuestions = [];
let currentQuestionIndex = 0;
let userAnswers = [];
let visitedLevels = [];
let currentTestLevel = 1; // Start at A2 (index 1)

export async function renderPlacement(container, params) {
  await Curriculum.load();

  // Build question pool from curriculum
  buildQuestionPool();

  currentQuestionIndex = 0;
  userAnswers = [];
  visitedLevels = [currentTestLevel];

  renderPlacementView(container);
}

function buildQuestionPool() {
  // Collect questions from all levels
  placementQuestions = [];

  LEVELS.forEach((level, levelIdx) => {
    const levelData = Curriculum.getLevel(level);
    if (levelData?.modules) {
      levelData.modules.forEach(module => {
        module.lessons?.forEach(lesson => {
          lesson.exercises?.forEach(ex => {
            if (placementQuestions.length < 60) { // Limit pool size
              placementQuestions.push({
                ...ex,
                level,
                levelIndex: levelIdx
              });
            }
          });
        });
      });
    }
  });

  // If not enough questions, add generic ones
  if (placementQuestions.length < 20) {
    addGenericQuestions();
  }

  // Shuffle pool
  placementQuestions.sort(() => Math.random() - 0.5);
}

function addGenericQuestions() {
  const generic = [
    { type: 'mcq', prompt: 'Choose the correct form: "I ____ a developer."', options: ['am', 'is', 'are', 'be'], answer: 0, level: 'A1', levelIndex: 0, category: 'syntax' },
    { type: 'mcq', prompt: 'What is the past of "go"?', options: ['goed', 'went', 'gone', 'going'], answer: 1, level: 'A1', levelIndex: 0, category: 'tense' },
    { type: 'fill', prompt: 'Complete: "She ____ working yesterday."', answer: 'was', level: 'A2', levelIndex: 1, category: 'tense' },
    { type: 'mcq', prompt: 'Which is correct?', options: ['I have been here since 2 hours', 'I have been here for 2 hours', 'I am here since 2 hours', 'I am here for 2 hours'], answer: 1, level: 'B1', levelIndex: 2, category: 'tense' },
    { type: 'mcq', prompt: 'False friend: "Actually" means...', options: ['Atualmente', 'Na verdade', 'Atual', 'Realmente'], answer: 1, level: 'B1', levelIndex: 2, category: 'false-friend' },
    { type: 'fill', prompt: 'Complete: "If I ____ you, I would study more."', answer: 'were', level: 'B2', levelIndex: 3, category: 'syntax' },
    { type: 'mcq', prompt: 'Choose the most formal: "I need this ASAP."', options: ['I require this immediately.', 'I need this now.', 'Gimme this quick.', 'I want this fast.'], answer: 0, level: 'C1', levelIndex: 4, category: 'vocab' }
  ];

  generic.forEach(q => {
    placementQuestions.push({
      ...q,
      explanation: 'Explicação genérica para questão de nivelamento.',
      options: q.options || undefined
    });
  });
}

function renderPlacementView(container) {
  const question = getNextQuestion();
  const progress = ((currentQuestionIndex + 1) / 10) * 100;

  container.innerHTML = `
    <div class="placement-page">
      <header class="placement-header">
        <h1 class="placement-title">Teste de Nivelamento</h1>
        <p class="placement-subtitle">10 questões adaptativas para estimar seu nível CEFR</p>
      </header>

      <div class="placement-progress">
        <div class="progress">
          <div class="progress-bar" style="width: ${progress}%"></div>
        </div>
        <p style="font-size: var(--text-sm); color: var(--color-muted-foreground); text-align: center; margin-top: var(--space-2);">
          Questão ${currentQuestionIndex + 1} de 10
        </p>
      </div>

      <div class="exam-modal" role="dialog" aria-modal="true" aria-labelledby="placement-question">
        <div class="exam-body">
          <article class="exam-question">
            <h2 id="placement-question" class="exam-question-prompt">${question.prompt}</h2>
            <div class="exam-options" id="placement-options" role="radiogroup" aria-label="Opções de resposta">
              ${renderPlacementInput(question)}
            </div>
          </article>
        </div>

        <footer class="exam-footer">
          <button class="btn btn-primary exam-nav-btn" id="placement-next" aria-label="Próxima questão">
            ${currentQuestionIndex === 9 ? 'Ver Resultado' : 'Próxima'}
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M9 18l6-6-6-6"/></svg>
          </button>
        </footer>
      </div>
    </div>
  `;

  attachPlacementListeners(question);
}

function getNextQuestion() {
  if (currentQuestionIndex >= placementQuestions.length) {
    // Generate a question at current test level
    return generateQuestionAtLevel(currentTestLevel);
  }
  return placementQuestions[currentQuestionIndex];
}

function generateQuestionAtLevel(levelIndex) {
  const level = LEVELS[levelIndex];
  // Simple fallback question
  return {
    type: 'mcq',
    prompt: `Nível ${level}: Choose the best option.`,
    options: ['Option A', 'Option B', 'Option C', 'Option D'],
    answer: 0,
    explanation: 'Sample question for level estimation.',
    category: 'general'
  };
}

function renderPlacementInput(question) {
  if (question.type === 'mcq' && question.options) {
    return question.options.map((opt, i) => `
      <button class="exam-option" data-index="${i}" role="radio" aria-checked="false" tabindex="${i === 0 ? '0' : '-1'}">
        <span class="exam-option-radio" aria-hidden="true"></span>
        <span class="exam-option-text">${opt}</span>
      </button>
    `).join('');
  } else if (question.type === 'fill') {
    return `<input type="text" class="exam-fill-input" id="placement-fill-input" placeholder="Digite sua resposta..." autocomplete="off" spellcheck="false" aria-label="Preencha a lacuna">`;
  }
  return '<p>Tipo de questão não suportado</p>';
}

function attachPlacementListeners(question) {
  const optionsContainer = document.getElementById('placement-options');
  const nextBtn = document.getElementById('placement-next');
  let answered = false;

  // MCQ
  optionsContainer.addEventListener('click', (e) => {
    const option = e.target.closest('.exam-option');
    if (!option || answered) return;

    answered = true;
    optionsContainer.querySelectorAll('.exam-option').forEach(o => {
      o.classList.remove('selected');
      o.setAttribute('aria-checked', 'false');
    });
    option.classList.add('selected');
    option.setAttribute('aria-checked', 'true');

    userAnswers[currentQuestionIndex] = {
      type: 'mcq',
      answer: parseInt(option.dataset.index, 10),
      levelIndex: question.levelIndex
    };

    nextBtn.disabled = false;
  });

  // Fill
  const fillInput = document.getElementById('placement-fill-input');
  if (fillInput) {
    fillInput.addEventListener('input', () => {
      if (!answered) {
        answered = true;
        nextBtn.disabled = false;
      }
      userAnswers[currentQuestionIndex] = {
        type: 'fill',
        answer: fillInput.value.trim(),
        levelIndex: question.levelIndex
      };
    });
    fillInput.focus();
  }

  // Keyboard for MCQ
  optionsContainer.addEventListener('keydown', (e) => {
    if ((e.key === 'Enter' || e.key === ' ') && !answered) {
      const option = e.target.closest('.exam-option');
      if (option) option.click();
    }
  });

  nextBtn.addEventListener('click', () => {
    if (currentQuestionIndex < 9) {
      goToNextQuestion();
    } else {
      finishPlacement();
    }
  });
}

function goToNextQuestion() {
  // Adaptive algorithm: adjust level based on answer
  const lastAnswer = userAnswers[currentQuestionIndex];
  if (lastAnswer) {
    const isCorrect = checkAnswer(lastAnswer, placementQuestions[currentQuestionIndex]);

    if (isCorrect && currentTestLevel < 5) {
      currentTestLevel++;
    } else if (!isCorrect && currentTestLevel > 0) {
      currentTestLevel--;
    }
    visitedLevels.push(currentTestLevel);
  }

  currentQuestionIndex++;
  const question = getNextQuestion();
  const progress = ((currentQuestionIndex + 1) / 10) * 100;

  document.querySelector('.progress-bar').style.width = `${progress}%`;
  document.querySelector('.placement-progress p').textContent = `Questão ${currentQuestionIndex + 1} de 10`;
  document.getElementById('placement-question').textContent = question.prompt;
  document.getElementById('placement-options').innerHTML = renderPlacementInput(question);
  document.getElementById('placement-next').innerHTML = currentQuestionIndex === 9 ? 'Ver Resultado<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 18l6-6-6-6"/></svg>' : 'Próxima<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 18l6-6-6-6"/></svg>';
  document.getElementById('placement-next').disabled = true;

  attachPlacementListeners(question);
}

function checkAnswer(userAnswer, question) {
  if (!userAnswer || !question) return false;

  if (question.type === 'mcq') {
    return userAnswer.answer === question.answer;
  } else if (question.type === 'fill') {
    return userAnswer.answer.toLowerCase().trim() === (question.answer || '').toLowerCase().trim();
  }
  return false;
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
    const q = placementQuestions[i];
    return a && q && checkAnswer(a, q) && q.levelIndex > estimatedLevelIndex;
  }).length;

  if (correctAtHighLevel >= 2 && estimatedLevelIndex < 5) {
    estimatedLevelIndex++;
  }

  const estimatedLevel = LEVELS[estimatedLevelIndex];

  // Save result
  state.set('level', estimatedLevel);
  state.set('module', 0);
  state.set('lesson', 0);
  state.set('xp', 0);
  state.set('accuracy', 100);
  state.set('streak', 0);
  state.set('lastSessionDate', new Date().toISOString().split('T')[0]);
  state.set('history', []);
  state.set('errors', []);
  state.set('exerciseHistory', []);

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
          Seu nível estimado com base em 10 questões adaptativas. Começaremos no Módulo 1 deste nível.
        </p>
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