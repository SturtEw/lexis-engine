/**
 * Lexis Engine - Exams Tab View
 * Lists level exams and placement test
 */

import { state } from '../core/state.js';
import { Curriculum } from './curriculum.js';
import { router } from '../core/router.js';
import { showToast } from '../ui/components.js';

export function renderExams(container, params) {
  // Handle deep links to specific exam
  if (params.level) {
    import('./exam.js').then(m => m.renderExam(container, params));
    return;
  }
  if (params.placement) {
    import('./placement.js').then(m => m.renderPlacement(container, params));
    return;
  }

  const level = state.get('level');
  const levels = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
  const currentLevelIndex = levels.indexOf(level);

  container.innerHTML = `
    <div class="exams-page">
      <header class="exams-header">
        <h1 class="exams-title">Provas de Nível</h1>
        <p class="exams-subtitle">Teste seus conhecimentos e avance para o próximo nível CEFR</p>
      </header>

      <!-- Placement Test -->
      <div class="card" style="margin-bottom: var(--space-4); border-color: var(--color-primary); box-shadow: var(--shadow-clay);">
        <div class="card-body">
          <div style="display: flex; align-items: center; gap: var(--space-4);">
            <div style="width: 56px; height: 56px; border-radius: var(--radius-xl); background: var(--color-primary); color: var(--color-on-primary); display: flex; align-items: center; justify-content: center; flex-shrink: 0;">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h7"/></svg>
            </div>
            <div style="flex: 1;">
              <h3 style="font-family: var(--font-heading); font-size: var(--text-lg); font-weight: var(--font-weight-bold); color: var(--color-foreground); margin: 0 0 var(--space-1);">Teste de Nivelamento Adaptativo</h3>
              <p style="font-size: var(--text-sm); color: var(--color-muted-foreground); margin: 0;">De 15 a 20 questões que se adaptam às suas respostas. Mostra sua pontuação por faixa e pode liberar níveis acima; nunca rebaixa o seu.</p>
            </div>
            <button class="btn btn-primary" id="start-placement">Iniciar</button>
          </div>
        </div>
      </div>

      <!-- Level Exams -->
      <div class="exams-list" id="exams-list">
        ${levels.map((lvl, idx) => renderExamCard(lvl, idx, currentLevelIndex)).join('')}
      </div>
    </div>
  `;

  // Event listeners
  document.getElementById('start-placement').addEventListener('click', () => {
    router.navigate('placement');
  });

  // The button carries data-level (the .exam-action div around it does not).
  document.querySelectorAll('.exam-card:not(.locked) .exam-action button[data-level]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const level = e.currentTarget.dataset.level;
      router.navigate(router.constructor.getExamRoute(level));
    });
  });
}

function renderExamCard(level, index, currentLevelIndex) {
  const isCurrent = index === currentLevelIndex;
  const isCompleted = index < currentLevelIndex;
  const isLocked = index > currentLevelIndex;

  const levelNames = {
    A1: 'Iniciante', A2: 'Básico', B1: 'Intermediário',
    B2: 'Intermediário Superior', C1: 'Avançado', C2: 'Proficiente'
  };

  const history = state.get('history') || [];
  const levelHistory = history.find(h => h.level === level);

  let statusBadge = '';
  if (isCompleted && levelHistory) {
    statusBadge = levelHistory.passed
      ? `<span class="badge badge-success">${levelHistory.score}% ✓</span>`
      : `<span class="badge badge-error">${levelHistory.score}%</span>`;
  } else if (isCurrent) {
    statusBadge = `<span class="badge badge-primary">Atual</span>`;
  } else if (isLocked) {
    statusBadge = `<span class="badge" style="background: var(--color-muted); color: var(--color-muted-foreground);">Bloqueado</span>`;
  }

  return `
    <article class="exam-card ${isCompleted ? 'completed' : ''} ${isLocked ? 'locked' : ''} ${isCurrent ? 'current' : ''}" data-level="${level}">
      <div class="exam-icon" aria-hidden="true">
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">${isCompleted ? '<path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/>' : '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><line x1="10" y1="9" x2="8" y2="9"/>'}</svg>
      </div>
      <div class="exam-info">
        <h3 class="exam-level">${level} — ${levelNames[level]}</h3>
        <p class="exam-description">Prova de certificação do nível ${level}. 10 questões, mínimo 75% para aprovação.</p>
        <div class="exam-meta">
          <span>10 questões</span>
          <span>~15 min</span>
          ${statusBadge}
        </div>
      </div>
      <div class="exam-action">
        ${!isLocked ? `
          <button class="btn btn-primary ${isCurrent ? '' : 'btn-ghost'}" data-level="${level}">
            ${isCurrent ? 'Fazer Prova' : isCompleted ? 'Refazer' : 'Ver Detalhes'}
          </button>
        ` : ''}
      </div>
    </article>
  `;
}

export default { renderExams };