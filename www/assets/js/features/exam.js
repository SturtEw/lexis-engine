/**
 * Lexis Engine - Exam Engine
 * Renders and handles level certification exams (up to 10 questions).
 * All question types render through question-kit.js.
 */

import { Curriculum } from './curriculum.js';
import { Progression } from './progression.js';
import { emitLearned } from '../core/events.js';
import { cleanQuestion } from '../services/srs.js';
import { translationFor } from './translation-lookup.js';
import { translationToggleHTML, bindTranslationToggles } from './exercise-engine.js';
import { router } from '../core/router.js';
import { showToast } from '../ui/components.js';
import { state } from '../core/state.js';
import { Storage } from '../core/storage.js';
import { bankQuestions } from './question-bank.js';
import { applyQuestionPrefs, renderQuestion, bindQuestion, isCorrect, isValidQuestion, questionTitle, formatExpected, formatGiven, escapeHtml } from './question-kit.js';

const EXAM_SIZE = 10;
const MAX_FROM_LESSONS = 6;
const DEFAULT_PASS_SCORE = 75; // C2 uses 80 (passScore in curriculum.json)

let examData = null;
let examContainer = null;
let currentQuestionIndex = 0;
let userAnswers = [];
let examStartTime = 0;
let timerInterval = null;
const RESUME_MAX_AGE_MS = 24 * 60 * 60 * 1000;

/**
 * Exam in progress, saved at every answer (state.examResume): closing the app
 * mid-exam keeps the questions, the answers and the time.
 */
function saveExamProgress({ now = false } = {}) {
  if (!examData?.questions?.length) return;
  state.set('examResume', {
    level: examData.level,
    passScore: examData.passScore,
    questions: JSON.parse(JSON.stringify(examData.questions)),
    answers: JSON.parse(JSON.stringify(userAnswers.map(a => (a === undefined ? null : a)))),
    index: currentQuestionIndex,
    elapsed: Math.round((Date.now() - examStartTime) / 1000),
    savedAt: Date.now()
  });
  if (now) Storage.saveNow(state.snapshot());
}

function savedExam(level) {
  const r = state.get('examResume');
  if (!r || r.level !== level || !Array.isArray(r.questions) || !r.questions.length) return null;
  if (!Array.isArray(r.answers) || Date.now() - (r.savedAt || 0) > RESUME_MAX_AGE_MS) return null;
  if (!r.questions.every(isValidQuestion)) return null;
  return r;
}

export async function renderExam(container, params) {
  const { level } = params;
  examContainer = container;

  await Curriculum.load();
  const resume = savedExam(level);
  if (resume) {
    examData = { level, passScore: resume.passScore, questions: resume.questions };
    userAnswers = resume.answers.map(a => (a === null ? undefined : a));
    currentQuestionIndex = Math.min(Math.max(0, resume.index | 0), resume.questions.length - 1);
    examStartTime = Date.now() - (resume.elapsed || 0) * 1000;
  } else {
    examData = buildExam(level);
    currentQuestionIndex = 0;
    userAnswers = [];
    examStartTime = Date.now();
  }

  renderExamView();
  if (resume) showToast(`Prova retomada na questão ${currentQuestionIndex + 1}. Suas respostas foram salvas.`, 'info');
  else saveExamProgress({ now: true });
}

function shuffle(list) {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/**
 * Exam = curriculum exam if the level has one; otherwise up to 6 exercises
 * from this level's lessons plus questions from the level bank. Only
 * questions that pass validateQuestion() get in, so every question has a
 * renderer.
 */
function buildExam(level) {
  const curriculumExam = Curriculum.getExam(level);
  const passScore = curriculumExam?.passScore || DEFAULT_PASS_SCORE;
  const fromCurriculum = (curriculumExam?.questions || []).filter(isValidQuestion);
  if (fromCurriculum.length >= 5) {
    return { level, passScore, questions: fromCurriculum.map(q => ({ ...q })) };
  }

  const lessonQuestions = [];
  Curriculum.getLevel(level)?.modules?.forEach(module => {
    module.lessons?.forEach(lesson => {
      lesson.exercises?.forEach(ex => {
        if (isValidQuestion(ex)) lessonQuestions.push({ ...ex });
      });
    });
  });

  const fromLessons = shuffle(lessonQuestions);
  const questions = [...fromCurriculum.map(q => ({ ...q })), ...fromLessons.splice(0, MAX_FROM_LESSONS)];
  for (const q of shuffle(bankQuestions(level))) {
    if (questions.length >= EXAM_SIZE) break;
    if (isValidQuestion(q)) questions.push(q);
  }
  while (questions.length < EXAM_SIZE && fromLessons.length) questions.push(fromLessons.shift());

  return { level, passScore, questions: shuffle(questions) };
}

function renderExamView() {
  if (!examData.questions.length) {
    examContainer.innerHTML = `
      <div class="empty-state">
        <h2 class="empty-state-title">Prova indisponível</h2>
        <p class="empty-state-message">Não há questões para esta prova ainda.</p>
        <button class="btn btn-primary btn-block" id="exam-empty-back">Voltar ao Estudo</button>
      </div>
    `;
    document.getElementById('exam-empty-back').addEventListener('click', () => router.navigate('study'));
    return;
  }
  const total = examData.questions.length;
  const question = applyQuestionPrefs(examData.questions[currentQuestionIndex]);
  const isLast = currentQuestionIndex === total - 1;
  const progress = ((currentQuestionIndex + 1) / total) * 100;
  const pt = translationFor(examData.questions[currentQuestionIndex]);

  // Whole view is rebuilt for each question, so no listener is attached twice.
  examContainer.innerHTML = `
    <div class="exam-modal" role="dialog" aria-modal="true" aria-labelledby="question-prompt">
      <header class="exam-header">
        <div class="exam-progress">
          <span class="exam-question-counter">Prova ${escapeHtml(examData.level)} · Questão ${currentQuestionIndex + 1} de ${total}</span>
          <div class="exam-progress-bar">
            <div class="exam-progress-fill" style="width: ${progress}%"></div>
          </div>
        </div>
        <div class="exam-timer" id="exam-timer">${formatElapsed()}</div>
      </header>

      <div class="exam-body">
        <article class="exam-question" data-question-type="${question.type}">
          <h2 id="question-prompt" class="exam-question-prompt">${escapeHtml(questionTitle(question))}</h2>
          ${pt ? translationToggleHTML(pt, 'exam-tr') : ''}
          <div class="qk-area" id="exam-options">
            ${renderQuestion(question)}
          </div>
        </article>
      </div>

      <footer class="exam-footer">
        <button class="btn btn-ghost exam-nav-btn" id="prev-question" ${currentQuestionIndex === 0 ? 'disabled' : ''} aria-label="Questão anterior">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M15 18l-6-6 6-6"/></svg>
          Anterior
        </button>
        <button class="btn btn-primary exam-nav-btn" id="next-question" aria-label="${isLast ? 'Finalizar prova' : 'Próxima questão'}">
          ${isLast ? 'Finalizar' : 'Próxima'}
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M9 18l6-6-6-6"/></svg>
        </button>
      </footer>
    </div>
  `;

  startTimer();
  bindTranslationToggles(examContainer);

  bindQuestion(examContainer.querySelector('#exam-options'), question, (answer) => {
    userAnswers[currentQuestionIndex] = answer;
    saveExamProgress();
  }, userAnswers[currentQuestionIndex]);

  examContainer.querySelector('#prev-question').addEventListener('click', () => {
    if (currentQuestionIndex > 0) {
      currentQuestionIndex--;
      saveExamProgress({ now: true });
      renderExamView();
    }
  });

  examContainer.querySelector('#next-question').addEventListener('click', () => {
    if (!isLast) {
      currentQuestionIndex++;
      saveExamProgress({ now: true });
      renderExamView();
    } else {
      finishExam();
    }
  });
}

function formatElapsed() {
  const seconds = Math.floor((Date.now() - examStartTime) / 1000);
  const mins = Math.floor(seconds / 60).toString().padStart(2, '0');
  const secs = (seconds % 60).toString().padStart(2, '0');
  return `${mins}:${secs}`;
}

function startTimer() {
  clearInterval(timerInterval);
  timerInterval = setInterval(() => {
    const timerEl = document.getElementById('exam-timer');
    if (!timerEl) { clearInterval(timerInterval); return; }
    timerEl.textContent = formatElapsed();
  }, 1000);
}

function finishExam() {
  clearInterval(timerInterval);
  state.set('examResume', null);

  let correctCount = 0;
  const results = examData.questions.map((q, i) => {
    const userAnswer = userAnswers[i];
    const isRight = isCorrect(q, userAnswer);
    if (isRight) correctCount++;
    return { question: q, userAnswer, correct: isRight };
  });

  const score = Math.round((correctCount / examData.questions.length) * 100);
  const passed = score >= examData.passScore;

  // Each answer feeds the Diagnóstico tab (errors by category).
  results.forEach(r => Progression.recordExerciseResult(r.correct, r.question.category));
  results.forEach(r => emitLearned({ type: 'answer', correct: r.correct, category: r.question.category, qtype: r.question.type, xp: 0, source: 'exam', topic: r.question.topic || null, question: cleanQuestion(r.question) }));
  emitLearned({ type: 'exam', level: examData.level, score, passed, seconds: Math.round((Date.now() - examStartTime) / 1000) });

  showExamResults(examContainer, results, score, passed, correctCount);
}

function showExamResults(container, results, score, passed, correct) {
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
          <p style="font-size: var(--text-sm); color: var(--color-muted-foreground); margin: 0 0 var(--space-4);">Nota mínima: ${examData.passScore}%</p>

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
              <button class="btn btn-primary btn-lg" id="continue-btn">Continuar para ${Curriculum.getNextLevel(examData.level) || 'os estudos'}</button>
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
  Progression.handleExamResult(score, passed, examData.level).then(result => {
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
  const prompt = question.type === 'correct' ? `Corrija: ${question.prompt}` : question.prompt;

  return `
    <article class="exam-review-item ${correct ? 'correct' : 'incorrect'}">
      <p class="exam-review-question">${index + 1}. ${escapeHtml(prompt)}</p>
      <div class="exam-review-answer">
        <span class="exam-review-user ${correct ? 'correct' : ''}">
          Sua resposta: ${userAnswer ? escapeHtml(formatGiven(question, userAnswer)) : '<em>Não respondida</em>'}
        </span>
        ${!correct ? `<span class="exam-review-correct">Correta: ${escapeHtml(formatExpected(question))}</span>` : ''}
        ${question.explanation ? `<span class="exam-review-explanation">${escapeHtml(question.explanation)}</span>` : ''}
      </div>
    </article>
  `;
}

export default { renderExam };
