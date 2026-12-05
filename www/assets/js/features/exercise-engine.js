/**
 * Lexis Engine - Exercise Engine
 * Renders and validates 5 exercise types: MCQ, Fill, Order, Correct, Listen
 */

import { state } from '../core/state.js';
import { Progression } from './progression.js';
import { TTS } from './tts.js';
import { showToast } from '../ui/components.js';

let currentExercise = null;
let exerciseStartTime = 0;
let isFirstTry = true;

export class ExerciseEngine {
  static renderExercise(exerciseData, container, onComplete) {
    currentExercise = { ...exerciseData, onComplete };
    exerciseStartTime = Date.now();
    isFirstTry = true;

    const { type, prompt, options, answer, explanation } = exerciseData;

    let html = `
      <div class="exercise-block" data-exercise-type="${type}">
        <div class="exercise-progress">
          <span>Exercício</span>
        </div>
        <p class="exercise-prompt">${prompt}</p>
        <div class="exercise-content" id="exercise-content">
          ${this._renderByType(type, exerciseData)}
        </div>
        <div class="exercise-feedback-container" id="exercise-feedback"></div>
        <div class="exercise-navigation" id="exercise-nav" style="display: none;">
          <button class="btn btn-primary btn-block btn-lg" id="next-exercise">Próximo</button>
        </div>
      </div>
    `;

    container.innerHTML = html;
    this._attachListeners(type);
  }

  static _renderByType(type, data) {
    switch (type) {
      case 'mcq':
        return this._renderMCQ(data);
      case 'fill':
        return this._renderFill(data);
      case 'order':
        return this._renderOrder(data);
      case 'correct':
        return this._renderCorrect(data);
      case 'listen':
        return this._renderListen(data);
      default:
        return '<p>Tipo de exercício desconhecido</p>';
    }
  }

  static _renderMCQ(data) {
    const { options } = data;
    return `
      <div class="exercise-options" role="radiogroup" aria-label="Opções de resposta">
        ${options.map((opt, i) => `
          <button class="exercise-option" data-index="${i}" role="radio" aria-checked="false" tabindex="${i === 0 ? '0' : '-1'}">
            <span class="exercise-option-radio" aria-hidden="true"></span>
            <span class="exercise-option-text">${opt}</span>
          </button>
        `).join('')}
      </div>
    `;
  }

  static _renderFill(data) {
    return `
      <input type="text" class="exercise-fill-input" id="fill-input" placeholder="Digite sua resposta..." autocomplete="off" spellcheck="false" aria-label="Preencha a lacuna">
      <button class="btn btn-primary btn-block" id="submit-fill" style="margin-top: var(--space-3);">Verificar</button>
    `;
  }

  static _renderOrder(data) {
    const { options } = data; // words to order
    const shuffled = [...options].sort(() => Math.random() - 0.5);
    return `
      <div class="exercise-order-instruction" style="margin-bottom: var(--space-3); font-size: var(--text-sm); color: var(--color-muted-foreground);">
        Arraste ou use as setas para ordenar as palavras
      </div>
      <div class="exercise-order-area" id="order-area" role="list" aria-label="Palavras para ordenar">
        ${shuffled.map((word, i) => `
          <div class="exercise-order-item" data-word="${word}" draggable="true" role="listitem" tabindex="0">
            <span class="order-drag-handle" aria-hidden="true">⋮⋮</span>
            <span class="order-word">${word}</span>
            <div class="order-controls">
              <button class="icon-btn order-up" aria-label="Mover para cima" data-index="${i}"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 15l-6-6-6 6"/></svg></button>
              <button class="icon-btn order-down" aria-label="Mover para baixo" data-index="${i}"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 9l6 6 6-6"/></svg></button>
            </div>
          </div>
        `).join('')}
      </div>
      <button class="btn btn-primary btn-block" id="submit-order" style="margin-top: var(--space-3);">Verificar</button>
    `;
  }

  static _renderCorrect(data) {
    const { prompt } = data; // sentence with error
    return `
      <div class="exercise-correct-sentence" id="correct-sentence" style="font-size: var(--text-lg); line-height: var(--line-height-relaxed); margin-bottom: var(--space-4);">
        ${prompt.split(' ').map((word, i) => `<span class="correct-word" data-index="${i}">${word}</span>`).join(' ')}
      </div>
      <p style="font-size: var(--text-sm); color: var(--color-muted-foreground); margin-bottom: var(--space-3);">Clique na palavra errada, depois digite a correção</p>
      <input type="text" class="exercise-fill-input" id="correct-input" placeholder="Digite a palavra correta..." style="display: none;" aria-label="Palavra corrigida">
      <button class="btn btn-primary btn-block" id="submit-correct" style="margin-top: var(--space-3); display: none;">Verificar</button>
    `;
  }

  static _renderListen(data) {
    return `
      <div class="exercise-listen" style="text-align: center; padding: var(--space-6) 0;">
        <button class="btn btn-primary btn-lg speaker-btn" id="play-audio" aria-label="Reproduzir áudio">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"/></svg>
          <span>Ouvir</span>
        </button>
        <p class="form-hint" style="margin-top: var(--space-3);">Digite o que você ouviu</p>
        <input type="text" class="exercise-fill-input" id="listen-input" placeholder="Sua transcrição..." style="max-width: 300px; margin: var(--space-3) auto 0;" aria-label="Transcrição do áudio">
        <button class="btn btn-primary btn-block" id="submit-listen" style="margin-top: var(--space-3); max-width: 300px;">Verificar</button>
      </div>
    `;
  }

  static _attachListeners(type) {
    const feedbackContainer = document.getElementById('exercise-feedback');
    const navContainer = document.getElementById('exercise-nav');

    switch (type) {
      case 'mcq':
        this._attachMCQListeners(feedbackContainer, navContainer);
        break;
      case 'fill':
        this._attachFillListeners(feedbackContainer, navContainer);
        break;
      case 'order':
        this._attachOrderListeners(feedbackContainer, navContainer);
        break;
      case 'correct':
        this._attachCorrectListeners(feedbackContainer, navContainer);
        break;
      case 'listen':
        this._attachListenListeners(feedbackContainer, navContainer);
        break;
    }
  }

  static _attachMCQListeners(feedbackContainer, navContainer) {
    const options = document.querySelectorAll('.exercise-option');
    let answered = false;

    options.forEach(opt => {
      opt.addEventListener('click', () => {
        if (answered) return;
        answered = true;

        const selectedIndex = parseInt(opt.dataset.index, 10);
        const correct = selectedIndex === currentExercise.answer;
        this._handleResult(correct, opt, feedbackContainer, navContainer);
      });

      opt.addEventListener('keydown', (e) => {
        if ((e.key === 'Enter' || e.key === ' ') && !answered) {
          e.preventDefault();
          opt.click();
        }
      });
    });
  }

  static _attachFillListeners(feedbackContainer, navContainer) {
    const input = document.getElementById('fill-input');
    const submitBtn = document.getElementById('submit-fill');
    let answered = false;

    const check = () => {
      if (answered) return;
      answered = true;

      const userAnswer = input.value.trim().toLowerCase();
      const correctAnswer = currentExercise.answer.toLowerCase();
      const correct = userAnswer === correctAnswer;

      input.classList.add(correct ? 'correct' : 'incorrect');
      input.disabled = true;
      submitBtn.disabled = true;

      this._handleResult(correct, input, feedbackContainer, navContainer);
    };

    submitBtn.addEventListener('click', check);
    input.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') check();
    });
    input.focus();
  }

  static _attachOrderListeners(feedbackContainer, navContainer) {
    const area = document.getElementById('order-area');
    const submitBtn = document.getElementById('submit-order');
    let draggedItem = null;
    let answered = false;

    // Drag and drop
    area.addEventListener('dragstart', (e) => {
      const item = e.target.closest('.exercise-order-item');
      if (item) {
        draggedItem = item;
        item.classList.add('dragging');
        e.dataTransfer.effectAllowed = 'move';
      }
    });

    area.addEventListener('dragend', (e) => {
      if (draggedItem) {
        draggedItem.classList.remove('dragging');
        draggedItem = null;
      }
    });

    area.addEventListener('dragover', (e) => {
      e.preventDefault();
      const afterElement = this._getDragAfterElement(area, e.clientY);
      const draggable = document.querySelector('.dragging');
      if (afterElement == null) {
        area.appendChild(draggable);
      } else {
        area.insertBefore(draggable, afterElement);
      }
    });

    // Button controls
    area.addEventListener('click', (e) => {
      const upBtn = e.target.closest('.order-up');
      const downBtn = e.target.closest('.order-down');
      if (!upBtn && !downBtn) return;

      const item = upBtn?.closest('.exercise-order-item') || downBtn?.closest('.exercise-order-item');
      if (!item) return;

      const items = Array.from(area.querySelectorAll('.exercise-order-item'));
      const index = items.indexOf(item);

      if (upBtn && index > 0) {
        area.insertBefore(item, items[index - 1]);
      } else if (downBtn && index < items.length - 1) {
        area.insertBefore(item, items[index + 1].nextSibling);
      }
    });

    submitBtn.addEventListener('click', () => {
      if (answered) return;
      answered = true;

      const items = Array.from(area.querySelectorAll('.exercise-order-item'));
      const userOrder = items.map(item => item.dataset.word);
      const correctOrder = currentExercise.answer;
      const correct = JSON.stringify(userOrder) === JSON.stringify(correctOrder);

      items.forEach((item, i) => {
        item.classList.add(userOrder[i] === correctOrder[i] ? 'correct' : 'incorrect');
      });

      submitBtn.disabled = true;
      area.querySelectorAll('[draggable]').forEach(el => el.draggable = false);

      this._handleResult(correct, submitBtn, feedbackContainer, navContainer);
    });
  }

  static _getDragAfterElement(container, y) {
    const draggableElements = [...container.querySelectorAll('.exercise-order-item:not(.dragging)')];
    return draggableElements.reduce((closest, child) => {
      const box = child.getBoundingClientRect();
      const offset = y - box.top - box.height / 2;
      if (offset < 0 && offset > closest.offset) {
        return { offset, element: child };
      }
      return closest;
    }, { offset: Number.NEGATIVE_INFINITY }).element;
  }

  static _attachCorrectListeners(feedbackContainer, navContainer) {
    const words = document.querySelectorAll('.correct-word');
    const input = document.getElementById('correct-input');
    const submitBtn = document.getElementById('submit-correct');
    let selectedIndex = -1;
    let answered = false;

    words.forEach((word, i) => {
      word.style.cursor = 'pointer';
      word.addEventListener('click', () => {
        if (answered) return;
        words.forEach(w => w.classList.remove('selected'));
        word.classList.add('selected');
        selectedIndex = i;
        input.style.display = 'block';
        submitBtn.style.display = 'block';
        input.focus();
      });
    });

    submitBtn.addEventListener('click', () => {
      if (answered || selectedIndex === -1) return;
      answered = true;

      const userAnswer = input.value.trim().toLowerCase();
      const correctAnswer = currentExercise.answer.toLowerCase();
      const correct = userAnswer === correctAnswer;

      words[selectedIndex].classList.add(correct ? 'correct' : 'incorrect');
      input.disabled = true;
      submitBtn.disabled = true;

      this._handleResult(correct, submitBtn, feedbackContainer, navContainer);
    });
  }

  static _attachListenListeners(feedbackContainer, navContainer) {
    const playBtn = document.getElementById('play-audio');
    const input = document.getElementById('listen-input');
    const submitBtn = document.getElementById('submit-listen');
    let answered = false;

    playBtn.addEventListener('click', async () => {
      playBtn.disabled = true;
      playBtn.innerHTML = '<span class="spinner spinner-sm"></span> Tocando...';
      try {
        await TTS.speak(currentExercise.audioText || currentExercise.answer);
      } catch (e) {
        showToast('Áudio indisponível', 'warning');
      }
      playBtn.disabled = false;
      playBtn.innerHTML = '<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"/></svg><span>Ouvir novamente</span>';
    });

    submitBtn.addEventListener('click', () => {
      if (answered) return;
      answered = true;

      const userAnswer = input.value.trim().toLowerCase();
      const correctAnswer = (currentExercise.audioText || currentExercise.answer).toLowerCase();
      // Fuzzy match for dictation - allow small differences
      const correct = this._fuzzyMatch(userAnswer, correctAnswer);

      input.classList.add(correct ? 'correct' : 'incorrect');
      input.disabled = true;
      submitBtn.disabled = true;

      this._handleResult(correct, submitBtn, feedbackContainer, navContainer);
    });
  }

  static _fuzzyMatch(user, correct) {
    if (user === correct) return true;
    // Remove punctuation and extra spaces
    const clean = s => s.replace(/[.,!?;:]/g, '').replace(/\s+/g, ' ').trim();
    return clean(user) === clean(correct);
  }

  static _handleResult(correct, triggerElement, feedbackContainer, navContainer) {
    const timeSpent = Date.now() - exerciseStartTime;
    const isAdvanced = timeSpent < 10000; // Bonus if answered in < 10s

    if (correct) {
      const xp = Progression.awardXP(isFirstTry, isAdvanced);
      Progression.recordExerciseResult(true, currentExercise.category);

      feedbackContainer.innerHTML = `
        <div class="exercise-feedback success" role="alert">
          <svg class="exercise-feedback-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
          <div class="exercise-feedback-content">
            <p class="exercise-feedback-title">Correto! <span style="font-size: var(--text-sm); font-weight: normal;">+${xp} XP</span></p>
            <p class="exercise-feedback-message">${currentExercise.explanation}</p>
          </div>
        </div>
      `;
      triggerElement.classList.add('correct');
    } else {
      Progression.applyErrorPenalty();
      Progression.recordExerciseResult(false, currentExercise.category);
      isFirstTry = false;

      feedbackContainer.innerHTML = `
        <div class="exercise-feedback error" role="alert">
          <svg class="exercise-feedback-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>
          <div class="exercise-feedback-content">
            <p class="exercise-feedback-title">Não foi dessa vez</p>
            <p class="exercise-feedback-message">${currentExercise.explanation}</p>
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