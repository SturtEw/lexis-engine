/**
 * Lexis Engine - Exam Engine
 * Renders and handles level certification exams (10 questions)
 */

import { state } from '../core/state.js';
import { Curriculum } from './curriculum.js';
import { Progression } from './progression.js';
import { router } from '../core/router.js';
import { TTS } from './tts.js';
import { showToast } from '../ui/components.js';

let examData = null;
let currentQuestionIndex = 0;
let userAnswers = [];
let examStartTime = 0;

export async function renderExam(container, params) {
  const { level } = params;

  await Curriculum.load();
  examData = Curriculum.getExam(level);

  if (!examData || !examData.questions || examData.questions.length === 0) {
    // Generate default exam if not in curriculum
    examData = generateDefaultExam(level);
  }

  currentQuestionIndex = 0;
  userAnswers = [];
  examStartTime = Date.now();

  // Update state
  state.set('level', level);

  renderExamView(container, level);
}

function generateDefaultExam(level) {
  // Fallback exam with generic questions
  const questions = [];
  for (let i = 0; i < 10; i++) {
    questions.push({
      type: i < 6 ? 'mcq' : 'fill',
      prompt: `Sample ${level} question ${i + 1}`,
      options: i < 6 ? ['Option A', 'Option B', 'Option C', 'Option D'] : undefined,
      answer: i < 6 ? 'Option A' : 'sample answer',
      explanation: 'This is a sample explanation for the exam.',
      category: i < 3 ? 'vocab' : i < 6 ? 'syntax' : i < 8 ? 'false-friend' : 'production'
    });
  }
  return { level, questions };
}

function renderExamView(container, level) {
  const question = examData.questions[currentQuestionIndex];
  const progress = ((currentQuestionIndex + 1) / examData.questions.length) * 100;

  container.innerHTML = `
    <div class="exam-modal" role="dialog" aria-modal="true" aria-labelledby="exam-title">
      <header class="exam-header">
        <div class="exam-progress">
          <span class="exam-question-counter">Questão ${currentQuestionIndex + 1} de ${examData.questions.length}</span>
          <div class="exam-progress-bar">
            <div class="exam-progress-fill" style="width: ${progress}%"></div>
          </div>
        </div>
        <div class="exam-timer" id="exam-timer">00:00</div>
      </header>

      <div class="exam-body">
        <article class="exam-question" aria-labelledby="question-prompt">
          <h2 id="question-prompt" class="exam-question-prompt">${question.prompt}</h2>
          <div class="exam-options" id="exam-options" role="radiogroup" aria-label="Opções de resposta">
            ${renderQuestionInput(question)}
          </div>
        </article>
      </div>

      <footer class="exam-footer">
        <button class="btn btn-ghost exam-nav-btn" id="prev-question" ${currentQuestionIndex === 0 ? 'disabled' : ''} aria-label="Questão anterior">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M15 18l-6-6 6-6"/></svg>
          Anterior
        </button>
        <button class="btn btn-primary exam-nav-btn" id="next-question" aria-label="Próxima questão">
          ${currentQuestionIndex === examData.questions.length - 1 ? 'Finalizar' : 'Próxima'}
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M9 18l6-6-6-6"/></svg>
        </button>
      </footer>
    </div>
  `;

  startTimer();
  attachExamListeners();
}

function renderQuestionInput(question) {
  switch (question.type) {
    case 'mcq':
      return question.options.map((opt, i) => `
        <button class="exam-option" data-index="${i}" role="radio" aria-checked="false" tabindex="${i === 0 ? '0' : '-1'}">
          <span class="exam-option-radio" aria-hidden="true"></span>
          <span class="exam-option-text">${opt}</span>
        </button>
      `).join('');
    case 'fill':
      return `
        <input type="text" class="exam-fill-input" id="exam-fill-input" placeholder="Digite sua resposta..." autocomplete="off" spellcheck="false" aria-label="Preencha a lacuna">
      `;
    case 'write':
      return `
        <textarea class="exam-write-textarea" id="exam-write-textarea" placeholder="Escreva sua resposta aqui..." aria-label="Resposta livre"></textarea>
        <p class="exam-write-hint">Responda em inglês. Use frases completas.</p>
      `;
    case 'correct':
      return `
        <div class="exercise-correct-sentence" id="exam-correct-sentence" style="font-size: var(--text-lg); line-height: var(--line-height-relaxed); margin-bottom: var(--space-4);">
          ${question.prompt.split(' ').map((word, i) => `<span class="correct-word" data-index="${i}">${word}</span>`).join(' ')}
        </div>
        <input type="text" class="exam-fill-input" id="exam-correct-input" placeholder="Digite a palavra correta..." style="display: none;" aria-label="Palavra corrigida">
      `;
    default:
      return '<p>Tipo de questão não suportado</p>';
  }
}

function attachExamListeners() {
  const question = examData.questions[currentQuestionIndex];
  const optionsContainer = document.getElementById('exam-options');

  // MCQ options
  optionsContainer.addEventListener('click', (e) => {
    const option = e.target.closest('.exam-option');
    if (!option) return;

    optionsContainer.querySelectorAll('.exam-option').forEach(o => {
      o.classList.remove('selected');
      o.setAttribute('aria-checked', 'false');
    });
    option.classList.add('selected');
    option.setAttribute('aria-checked', 'true');

    userAnswers[currentQuestionIndex] = {
      type: 'mcq',
      answer: parseInt(option.dataset.index, 10),
      text: option.querySelector('.exam-option-text').textContent
    };
  });

  // Keyboard for MCQ
  optionsContainer.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      const option = e.target.closest('.exam-option');
      if (option) option.click();
    }
  });

  // Fill input
  const fillInput = document.getElementById('exam-fill-input');
  if (fillInput) {
    fillInput.addEventListener('input', () => {
      userAnswers[currentQuestionIndex] = {
        type: 'fill',
        answer: fillInput.value.trim()
      };
    });
    fillInput.focus();
  }

  // Write textarea
  const writeTextarea = document.getElementById('exam-write-textarea');
  if (writeTextarea) {
    writeTextarea.addEventListener('input', () => {
      userAnswers[currentQuestionIndex] = {
        type: 'write',
        answer: writeTextarea.value.trim()
      };
    });
    writeTextarea.focus();
  }

  // Correct word selection
  const correctWords = document.querySelectorAll('#exam-correct-sentence .correct-word');
  const correctInput = document.getElementById('exam-correct-input');
  let selectedCorrectIndex = -1;

  correctWords.forEach((word, i) => {
    word.style.cursor = 'pointer';
    word.addEventListener('click', () => {
      correctWords.forEach(w => w.classList.remove('selected'));
      word.classList.add('selected');
      selectedCorrectIndex = i;
      correctInput.style.display = 'block';
      correctInput.focus();
    });
  });

  if (correctInput) {
    correctInput.addEventListener('input', () => {
      if (selectedCorrectIndex >= 0) {
        userAnswers[currentQuestionIndex] = {
          type: 'correct',
          wordIndex: selectedCorrectIndex,
          answer: correctInput.value.trim()
        };
      }
    });
  }

  // Navigation
  document.getElementById('prev-question').addEventListener('click', () => {
    if (currentQuestionIndex > 0) {
      goToQuestion(currentQuestionIndex - 1);
    }
  });

  document.getElementById('next-question').addEventListener('click', () => {
    if (currentQuestionIndex < examData.questions.length - 1) {
      goToQuestion(currentQuestionIndex + 1);
    } else {
      finishExam();
    }
  });
}

function goToQuestion(index) {
  currentQuestionIndex = index;
  const question = examData.questions[index];
  const progress = ((index + 1) / examData.questions.length) * 100;

  document.querySelector('.exam-question-counter').textContent = `Questão ${index + 1} de ${examData.questions.length}`;
  document.querySelector('.exam-progress-fill').style.width = `${progress}%`;
  document.getElementById('question-prompt').textContent = question.prompt;
  document.getElementById('exam-options').innerHTML = renderQuestionInput(question);
  document.getElementById('prev-question').disabled = index === 0;
  document.getElementById('next-question').innerHTML = index === examData.questions.length - 1 ? 'Finalizar<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 18l6-6-6-6"/></svg>' : 'Próxima<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 18l6-6-6-6"/></svg>';

  // Restore previous answer if exists
  restoreAnswer(index);
  attachExamListeners();
}

function restoreAnswer(index) {
  const answer = userAnswers[index];
  if (!answer) return;

  if (answer.type === 'mcq') {
    const option = document.querySelector(`.exam-option[data-index="${answer.answer}"]`);
    if (option) option.click();
  } else if (answer.type === 'fill') {
    const input = document.getElementById('exam-fill-input');
    if (input) input.value = answer.answer;
  } else if (answer.type === 'write') {
    const textarea = document.getElementById('exam-write-textarea');
    if (textarea) textarea.value = answer.answer;
  } else if (answer.type === 'correct') {
    const words = document.querySelectorAll('#exam-correct-sentence .correct-word');
    if (words[answer.wordIndex]) {
      words[answer.wordIndex].click();
      const input = document.getElementById('exam-correct-input');
      if (input) input.value = answer.answer;
    }
  }
}

let timerInterval = null;

function startTimer() {
  const timerEl = document.getElementById('exam-timer');
  let seconds = 0;

  timerInterval = setInterval(() => {
    seconds++;
    const mins = Math.floor(seconds / 60).toString().padStart(2, '0');
    const secs = (seconds % 60).toString().padStart(2, '0');
    timerEl.textContent = `${mins}:${secs}`;
  }, 1000);
}

function finishExam() {
  clearInterval(timerInterval);

  // Calculate score
  let correct = 0;
  const results = [];

  examData.questions.forEach((q, i) => {
    const userAnswer = userAnswers[i];
    let isCorrect = false;

    if (userAnswer) {
      if (q.type === 'mcq') {
        isCorrect = userAnswer.answer === q.answer;
      } else if (q.type === 'fill' || q.type === 'write') {
        isCorrect = userAnswer.answer.toLowerCase().trim() === q.answer.toLowerCase().trim();
      } else if (q.type === 'correct') {
        isCorrect = userAnswer.answer.toLowerCase().trim() === q.answer.toLowerCase().trim();
      }
    }

    if (isCorrect) correct++;

    results.push({
      question: q,
      userAnswer,
      correct: isCorrect
    });
  });

  const score = Math.round((correct / examData.questions.length) * 100);
  const passed = score >= 75;

  showExamResults(container, results, score, passed);
}

function showExamResults(container, results, score, passed) {
  container.innerHTML = `
    <div class="exam-modal" role="dialog" aria-modal="true" aria-labelledby="results-title">
      <header class="exam-header">
        <h1 id="results-title" style="font-family: var(--font-heading); font-size: var(--text-xl); font-weight: var(--font-weight-bold); color: var(--color-foreground); margin: 0;">Resultado da Prova</h1>
      </header>

      <div class="exam-body">
        <div class="exam-results ${passed ? 'passed' : 'failed'}" style="padding: var(--space-6) var(--space-4); text-align: center;">
          <svg class="exam-results-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true" style="margin: 0 auto var(--space-4);">
            ${passed ? '<circle cx="12" cy="12" r="10"/><path d="M9 12l2 2 4-4"/>' : '<circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/>'}
          </svg>
          <h2 class="exam-results-title">${passed ? 'Aprovado!' : 'Não Aprovado'}</h2>
          <p class="exam-results-score">${score}%</p>

          <div class="exam-results-details">
            <div class="exam-results-stat">
              <span class="exam-results-stat-value">${correct}/${examData.questions.length}</span>
              <span class="exam-results-stat-label">Corretas</span>
            </div>
            <div class="exam-results-stat">
              <span class="exam-results-stat-value">${passed ? '✓' : '✗'}</span>
              <span class="exam-results-stat-label">${passed ? 'Avança de nível' : 'Tente novamente'}</span>
            </div>
          </div>

          <div class="exam-results-actions">
            ${passed ? `
              <button class="btn btn-primary btn-lg" id="continue-btn">Continuar para ${Progression.getNextLevel ? Progression.getNextLevel(examData.level) : 'próximo nível'}</button>
            ` : `
              <button class="btn btn-primary btn-lg" id="retry-btn">Tentar Novamente</button>
              <button class="btn btn-ghost btn-lg" id="review-btn">Revisar Erros</button>
            `}
          </div>
        </div>

        <div class="exam-review" id="exam-review" style="${passed ? 'display: block;' : 'display: none;'}">
          <h3 class="exam-review-title">Revisão das Questões</h3>
          <div id="review-list">
            ${results.map((r, i) => renderReviewItem(r, i)).join('')}
          </div>
        </div>
      </div>
    </div>
  `;

  // Handle progression
  Progression.handleExamResult(score, passed).then(result => {
    if (result.action === 'advance') {
      // Navigation handled by Progression
    }
  });

  // Event listeners
  const reviewBtn = document.getElementById('review-btn');
  if (reviewBtn) {
    reviewBtn.addEventListener('click', () => {
      document.getElementById('exam-review').style.display = 'block';
      reviewBtn.style.display = 'none';
    });
  }

  const retryBtn = document.getElementById('retry-btn');
  if (retryBtn) {
    retryBtn.addEventListener('click', () => {
      renderExam(container, { level: examData.level });
    });
  }

  const continueBtn = document.getElementById('continue-btn');
  if (continueBtn) {
    continueBtn.addEventListener('click', () => {
      router.navigate('study');
    });
  }
}

function renderReviewItem(result, index) {
  const { question, userAnswer, correct } = result;
  const isCorrect = correct;

  return `
    <article class="exam-review-item ${isCorrect ? 'correct' : 'incorrect'}">
      <p class="exam-review-question">${index + 1}. ${question.prompt}</p>
      <div class="exam-review-answer">
        <span class="exam-review-user ${isCorrect ? 'correct' : ''}">
          Sua resposta: ${formatUserAnswer(userAnswer, question)}
        </span>
        ${!isCorrect ? `<span class="exam-review-correct">Correta: ${question.answer}</span>` : ''}
        <span class="exam-review-explanation">${question.explanation}</span>
      </div>
    </article>
  `;
}

function formatUserAnswer(answer, question) {
  if (!answer) return '<em>Não respondida</em>';

  if (answer.type === 'mcq') {
    return question.options?.[answer.answer] || answer.text || 'N/A';
  }
  return answer.answer || answer.text || 'N/A';
}

export default { renderExam };