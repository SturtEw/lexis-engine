/**
 * CEW English - Focused practice ("Treinar" in the Diagnóstico tab).
 * Picks exercises of one error category from the student's area, at the
 * current level first and then the levels below, and runs them with the
 * lesson exercise engine.
 */
import { state } from '../core/state.js';
import { Curriculum } from './curriculum.js';
import { ExerciseEngine } from './exercise-engine.js';
import { isValidQuestion, escapeHtml } from './question-kit.js';
import { canonicalCategory, categoryLabel, categoryInfo } from './diagnostics.js';

const SESSION_SIZE = 8;

function shuffle(list) {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/** Exercises of a category, current level first, then lower levels. Exported for tests. */
export function practiceExercises(category, size = SESSION_SIZE) {
  const code = canonicalCategory(category);
  const levels = Curriculum.getAllLevels();
  const current = Math.max(0, levels.indexOf(state.get('level') || 'A1'));
  const picked = [];
  for (let i = current; i >= 0 && picked.length < size; i--) {
    const found = [];
    Curriculum.getLevel(levels[i])?.modules?.forEach(m => m.lessons?.forEach(l => l.exercises?.forEach(ex => {
      if (canonicalCategory(ex.category) === code && isValidQuestion(ex) && ex.type !== 'write') found.push(ex);
    })));
    picked.push(...shuffle(found).slice(0, size - picked.length));
  }
  return picked;
}

export async function renderPractice(container, category, onExit) {
  await Curriculum.load();
  const exercises = practiceExercises(category);
  const info = categoryInfo(category);
  let index = 0;
  let correct = 0;

  const shell = (inner) => {
    container.innerHTML = `
      <div class="study-page practice-page">
        <div class="card" style="margin-bottom: var(--space-4);">
          <div class="card-body">
            <h1 style="font-family: var(--font-heading); font-size: var(--text-xl); font-weight: var(--font-weight-bold); margin: 0 0 var(--space-1);">Treino: ${escapeHtml(categoryLabel(category))}</h1>
            ${info ? `<p style="font-size: var(--text-sm); color: var(--color-muted-foreground); margin: 0;">${escapeHtml(info.action)}</p>` : ''}
          </div>
        </div>
        <div id="practice-area">${inner}</div>
        <button class="btn btn-ghost btn-block" id="practice-exit" style="margin-top: var(--space-4);">Voltar ao Diagnóstico</button>
      </div>`;
    container.querySelector('#practice-exit').addEventListener('click', () => onExit?.());
  };

  if (!exercises.length) {
    shell('<p class="empty-state-message">Ainda não há exercícios desta categoria no seu nível.</p>');
    return;
  }

  const next = () => {
    if (index >= exercises.length) {
      shell(`
        <div class="lesson-complete" role="status" aria-live="polite">
          <h2 class="lesson-complete-title">Treino concluído</h2>
          <p class="lesson-complete-xp">Acertos: <span>${correct}/${exercises.length}</span></p>
        </div>`);
      return;
    }
    shell(`<p class="practice-counter" style="font-size: var(--text-sm); color: var(--color-muted-foreground);">Exercício ${index + 1} de ${exercises.length}</p><div id="practice-exercise"></div>`);
    ExerciseEngine.renderExercise(exercises[index], container.querySelector('#practice-exercise'), (ok) => {
      if (ok) correct++;
      index++;
      next();
    }, { source: 'practice' });
  };
  next();
}

export default { renderPractice };
