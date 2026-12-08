/**
 * Lexis Engine - Exercise Engine
 * Lesson exercises with instant feedback. The 5 types (MCQ, Fill, Order,
 * Correct, Listen) render and grade through question-kit.js.
 */

import { state } from '../core/state.js';
import { Progression } from './progression.js';
import { emitLearned } from '../core/events.js';
import { cleanQuestion } from '../services/srs.js';
import { applyQuestionPrefs, renderQuestion, bindQuestion, isCorrect, isValidQuestion, validateQuestion, questionTitle, formatExpected, escapeHtml } from './question-kit.js';

let currentExercise = null;
let exerciseStartTime = 0;
let isFirstTry = true;

export class ExerciseEngine {
  /**
   * options.source: 'lesson' (default), 'practice' or 'review', for the
   * learning journal. options.extra: fields added to its answer event
   * (reviewId, requeue).
   */
  static renderExercise(exerciseData, container, onComplete, options = {}) {
    currentExercise = { ...exerciseData, onComplete, _source: options.source || 'lesson', _extra: options.extra || {}, _question: cleanQuestion(exerciseData) };
    exerciseStartTime = Date.now();
    isFirstTry = true;

    const q = applyQuestionPrefs(currentExercise);
    currentExercise._qtype = q.type; // "listen" becomes "order" when listening is skipped
    const valid = isValidQuestion(q);
    const autoCheck = q.type === 'mcq';

    container.innerHTML = `
      <div class="exercise-block" data-exercise-type="${escapeHtml(q.type)}">
        <div class="exercise-progress">
          <span>Exercício</span>
        </div>
        <p class="exercise-prompt">${escapeHtml(valid ? questionTitle(q) : (q.prompt || ''))}</p>
        <div class="exercise-content qk-area" id="exercise-content">
          ${renderQuestion(q)}
        </div>
        ${valid && !autoCheck ? '<button class="btn btn-primary btn-block" id="submit-exercise" style="margin-top: var(--space-3);" disabled>Verificar</button>' : ''}
        <div class="exercise-feedback-container" id="exercise-feedback"></div>
        <div class="exercise-navigation" id="exercise-nav" style="display: none;">
          <button class="btn btn-primary btn-block btn-lg" id="next-exercise">Próximo</button>
        </div>
      </div>
    `;

    const content = container.querySelector('#exercise-content');
    const feedbackContainer = container.querySelector('#exercise-feedback');
    const navContainer = container.querySelector('#exercise-nav');

    if (!valid) {
      // Bad data must never block the lesson: let the student skip it.
      console.warn('Exercício inválido:', validateQuestion(q), q);
      navContainer.style.display = 'block';
      container.querySelector('#next-exercise').addEventListener('click', () => onComplete?.(true), { once: true });
      return;
    }

    const submitBtn = container.querySelector('#submit-exercise');
    let answer = null;
    let answered = false;

    const check = () => {
      if (answered || !answer) return;
      answered = true;
      const correct = isCorrect(q, answer);
      content.classList.add('qk-locked');
      content.querySelectorAll('button, input').forEach(el => { if (!el.matches('.qk-play, .qk-play-slow')) el.disabled = true; });
      content.querySelector('.qk-skip-listen')?.remove();
      const chosen = content.querySelector('.exam-option.selected, .qk-word.selected');
      if (chosen) chosen.classList.add(correct ? 'correct' : 'incorrect');
      content.querySelectorAll('.qk-text').forEach(el => el.classList.add(correct ? 'correct' : 'incorrect'));
      if (submitBtn) submitBtn.disabled = true;
      this._handleResult(correct, submitBtn || chosen || content, feedbackContainer, navContainer);
    };

    bindQuestion(content, q, (value) => {
      answer = value;
      if (submitBtn) submitBtn.disabled = !value;
      if (autoCheck && value) check();
    });

    submitBtn?.addEventListener('click', check);
    content.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && e.target.classList.contains('qk-text') && e.target.tagName !== 'TEXTAREA') check();
    });
  }

  static _handleResult(correct, triggerElement, feedbackContainer, navContainer) {
    const timeSpent = Date.now() - exerciseStartTime;
    const isAdvanced = timeSpent < 10000; // Bonus if answered in < 10s

    if (correct) {
      const xp = Progression.awardXP(isFirstTry, isAdvanced);
      Progression.recordExerciseResult(true, currentExercise.category);
      emitLearned({ type: 'answer', correct: true, category: currentExercise.category, qtype: currentExercise._qtype, ms: timeSpent, xp, source: currentExercise._source, topic: currentExercise.topic || null, question: currentExercise._question, ...currentExercise._extra });

      feedbackContainer.innerHTML = `
        <div class="exercise-feedback success" role="alert">
          <svg class="exercise-feedback-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
          <div class="exercise-feedback-content">
            <p class="exercise-feedback-title">Correto! <span style="font-size: var(--text-sm); font-weight: normal;">+${xp} XP</span></p>
            <p class="exercise-feedback-message">${escapeHtml(currentExercise.explanation || '')}</p>
          </div>
        </div>
      `;
      triggerElement.classList.add('correct');
    } else {
      Progression.applyErrorPenalty();
      Progression.recordExerciseResult(false, currentExercise.category);
      emitLearned({ type: 'answer', correct: false, category: currentExercise.category, qtype: currentExercise._qtype, ms: timeSpent, xp: 0, source: currentExercise._source, topic: currentExercise.topic || null, question: currentExercise._question, ...currentExercise._extra });
      isFirstTry = false;

      feedbackContainer.innerHTML = `
        <div class="exercise-feedback error" role="alert">
          <svg class="exercise-feedback-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>
          <div class="exercise-feedback-content">
            <p class="exercise-feedback-title">Não foi dessa vez</p>
            <p class="exercise-feedback-message"><strong>Resposta:</strong> ${escapeHtml(formatExpected(currentExercise))}</p>
            <p class="exercise-feedback-message">${escapeHtml(currentExercise.explanation || '')}</p>
          </div>
        </div>
      `;
      triggerElement.classList.add('incorrect');
    }

    navContainer.style.display = 'block';

    const nextBtn = document.getElementById('next-exercise');
    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        if (currentExercise.onComplete) {
          currentExercise.onComplete(correct);
        }
      }, { once: true });
    }
  }
}

export default ExerciseEngine;