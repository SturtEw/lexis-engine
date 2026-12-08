/**
 * Lexis Engine - Lesson Engine
 * Renders lesson with 4 sections: Context, Contrast, Chunks, Exercises
 */

import { state } from '../core/state.js';
import { Curriculum } from './curriculum.js';
import { Progression } from './progression.js';
import { ExerciseEngine } from './exercise-engine.js';
import { router } from '../core/router.js';
import { TTS } from './tts.js';
import { showToast } from '../ui/components.js';
import { emitLearned } from '../core/events.js';
import { levelInfo } from '../services/gamification.js';
import { saveLessonProgress, getLessonResume, clearLessonResume } from '../services/lesson-resume.js';

let currentLessonData = null;
let currentExerciseIndex = 0;
let lessonStartXp = 0;
let lessonCompleted = false;

export async function renderLesson(container, params) {
  const { level, module: moduleIdx, lesson: lessonIdx } = params;

  // Load curriculum if needed
  await Curriculum.load();

  // Get lesson data
  currentLessonData = Curriculum.getLesson(level, moduleIdx, lessonIdx);
  currentExerciseIndex = 0;

  if (!currentLessonData) {
    container.innerHTML = `
      <div class="empty-state">
        <svg class="empty-state-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
        <h2 class="empty-state-title">Lição não encontrada</h2>
        <p class="empty-state-message">Esta lição ainda não está disponível.</p>
        <button class="btn btn-primary btn-block" onclick="window.LexisEngine.router.navigate('study')">Voltar ao Estudo</button>
      </div>
    `;
    return;
  }

  // Update state
  state.set('level', level);
  state.set('module', moduleIdx);
  state.set('lesson', lessonIdx);

  lessonStartXp = state.get('gamification')?.xpEarned || 0;
  lessonCompleted = false;
  emitLearned({ type: 'lesson-start', level, module: moduleIdx, lesson: lessonIdx });

  const resume = getLessonResume(state, level, moduleIdx, lessonIdx, currentLessonData.exercises?.length || 0);
  renderLessonView(container, resume);
}

function renderLessonView(container, resume = null) {
  const { title, context, contrast, chunks, exercises } = currentLessonData;
  const level = state.get('level');
  const moduleIdx = state.get('module');
  const lessonIdx = state.get('lesson');

  // Get total lessons in module for progress
  const moduleData = Curriculum.getModule(level, moduleIdx);
  const totalLessons = moduleData?.lessons?.length || 5;

  container.innerHTML = `
    <div class="study-page">
      <div class="study-header">
        <div>
          <span class="study-level-badge">${level} — Módulo ${moduleIdx + 1}</span>
        </div>
        <div class="study-xp">
          <svg class="study-xp-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
          <span>${state.get('xp') || 0} XP</span>
        </div>
      </div>

      <article class="lesson-card" aria-labelledby="lesson-title">
        <header class="lesson-header">
          <div class="lesson-progress">
            <div class="lesson-progress-bar">
              <div class="lesson-progress-fill" style="width: ${((lessonIdx + 1) / totalLessons) * 100}%"></div>
            </div>
            <span class="lesson-progress-text">Lição ${lessonIdx + 1} de ${totalLessons}</span>
          </div>
        </header>

        <div class="lesson-body">
          <h1 id="lesson-title" style="font-family: var(--font-heading); font-size: var(--text-2xl); font-weight: var(--font-weight-bold); color: var(--color-foreground); margin-bottom: var(--space-6);">${title}</h1>

          <!-- Section 1: Context -->
          <section class="lesson-section" aria-labelledby="context-title">
            <h2 class="lesson-section-title" id="context-title">
              <svg class="lesson-section-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
              Contexto Real
            </h2>
            <div class="context-block">
              <p class="context-scenario">${context}</p>
            </div>
          </section>

          <!-- Section 2: Contrast -->
          <section class="lesson-section" aria-labelledby="contrast-title">
            <h2 class="lesson-section-title" id="contrast-title">
              <svg class="lesson-section-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M16 3h5v5"/><path d="M8 3H3v5"/><path d="M16 16h5v5"/><path d="M8 16H3v5"/></svg>
              Contraste PT-BR vs Inglês
            </h2>
            <div class="contrast-block">
              <p class="contrast-explanation">${contrast}</p>
              ${renderContrastExamples()}
            </div>
          </section>

          ${renderFocusTip()}

          <!-- Section 3: Chunks -->
          <section class="lesson-section" aria-labelledby="chunks-title">
            <h2 class="lesson-section-title" id="chunks-title">
              <svg class="lesson-section-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8"/><path d="M12 17v4"/></svg>
              Blocos & Vocabulário (${chunks?.length || 0} itens)
            </h2>
            <div class="chunks-grid" id="chunks-grid">
              ${chunks?.map((chunk, i) => renderChunkCard(chunk, i)).join('') || ''}
            </div>
          </section>

          <!-- Section 4: Exercises -->
          <section class="lesson-section" aria-labelledby="exercises-title">
            <h2 class="lesson-section-title" id="exercises-title">
              <svg class="lesson-section-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h7"/></svg>
              Prática Ativa (${exercises?.length || 0} exercícios)
            </h2>
            <div id="exercise-container">
              ${exercises && exercises.length > 0 ? '' : '<p class="empty-state-message">Nenhum exercício disponível.</p>'}
            </div>
          </section>
        </div>
      </article>
    </div>
  `;

  // Initialize chunks (TTS buttons)
  initChunkButtons();

  // Start first exercise, or ask where to start when the lesson was left halfway
  if (currentLessonData.exercises && currentLessonData.exercises.length > 0) {
    if (resume) showResumePrompt(resume);
    else loadExercise(0);
  } else {
    showLessonComplete();
  }
}

// Same lessons for every study mode; this tip adapts them to the chosen focus.
const FOCUS_TIPS = {
  speaking: { label: 'Conversação', tip: 'Leia os blocos em voz alta com o botão de áudio. Repare nas reduções da fala (gonna, wanna, kind of) e use marcadores como "Well, actually..." e "To be honest..." para ganhar tempo.' },
  reading: { label: 'Leitura Técnica', tip: 'Nos exemplos, procure os conectivos (however, whereas, furthermore, despite) e a ideia central de cada frase antes de traduzir palavra por palavra.' },
  writing: { label: 'Escrita Profissional', tip: 'Reescreva dois exemplos desta lição no seu contexto. Cuide do registro (formal ou neutro), da pontuação e corte palavras repetidas.' },
  listening: { label: 'Compreensão Auditiva', tip: 'Ouça cada bloco antes de ler. Marque a sílaba tônica e preste atenção a pares parecidos (ship/sheep, live/leave). Os ditados desta lição treinam isso.' },
  full: { label: 'Formação Completa', tip: 'Passe pelas quatro habilidades: ouça os blocos, leia os exemplos, repita em voz alta e escreva uma frase sua com cada estrutura.' }
};

function renderFocusTip() {
  const mode = Curriculum.getCurrentMode();
  const focus = FOCUS_TIPS[mode] || FOCUS_TIPS.full;
  return `
          <section class="lesson-section focus-tip" aria-label="Dica para o seu foco">
            <div class="card" style="border-left: 4px solid var(--color-accent);">
              <div class="card-body" style="font-size: var(--text-sm);">
                <strong>Dica para o seu foco (${focus.label}):</strong> ${focus.tip}
              </div>
            </div>
          </section>`;
}

function renderContrastExamples() {
  // Extract examples from contrast text if any
  return '';
}

function renderChunkCard(chunk, index) {
  return `
    <article class="chunk-card" data-chunk-index="${index}">
      <div>
        <p class="chunk-phrase">${chunk.phrase}</p>
        <p class="chunk-meaning">${chunk.meaning}</p>
        <p class="chunk-example">"${chunk.example}"</p>
      </div>
      <div class="chunk-footer">
        <span class="chunk-phonetic">${chunk.phonetic || TTS.fallbackPhonetic(chunk.phrase)}</span>
        <div class="chunk-audio">
          <button class="icon-btn speaker-btn" data-chunk="${chunk.phrase}" data-phonetic="${chunk.phonetic || TTS.fallbackPhonetic(chunk.phrase)}" aria-label="Ouvir pronúncia: ${chunk.phrase}">
            ${SPEAKER_ICON}
          </button>
          <button class="icon-btn speaker-btn speaker-slow" data-slow="1" data-chunk="${chunk.phrase}" data-phonetic="${chunk.phonetic || TTS.fallbackPhonetic(chunk.phrase)}" aria-label="Ouvir devagar: ${chunk.phrase}" title="Ouvir devagar">
            ${TURTLE_ICON}
          </button>
        </div>
      </div>
    </article>
  `;
}

const SPEAKER_ICON = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"/></svg>';
// Tartaruga = ouvir devagar
const TURTLE_ICON = '<span class="turtle-icon" aria-hidden="true">🐢</span>';

function initChunkButtons() {
  document.querySelectorAll('.speaker-btn[data-chunk]').forEach(btn => {
    btn.addEventListener('click', async () => {
      const text = btn.dataset.chunk;
      const icon = btn.innerHTML;
      btn.disabled = true;
      btn.innerHTML = '<span class="spinner spinner-sm"></span>';

      try {
        await TTS.speak(text, { slow: btn.dataset.slow === '1' });
      } catch (e) {
        await TTS.reportFailure(e, btn.dataset.phonetic);
      }

      btn.disabled = false;
      btn.innerHTML = icon;
    });
  });
}

/** The lesson was left halfway: continue from there or start over. */
function showResumePrompt(resume) {
  const container = document.getElementById('exercise-container');
  const total = currentLessonData.exercises.length;
  const done = resume.index;
  container.innerHTML = `
    <div class="card resume-card" role="region" aria-labelledby="resume-title">
      <div class="card-body">
        <h3 class="resume-title" id="resume-title">Você parou no exercício ${done + 1} de ${total}</h3>
        <p class="resume-text">Seu progresso nesta lição foi salvo. ${done === 1 ? 'Você já fez 1 exercício.' : `Você já fez ${done} exercícios.`}</p>
        <div class="progress resume-progress" aria-hidden="true"><div class="progress-bar" style="width: ${Math.round((done / total) * 100)}%"></div></div>
        <div class="resume-actions">
          <button type="button" class="btn btn-primary btn-block" id="resume-continue">Continuar de onde parei</button>
          <button type="button" class="btn btn-secondary btn-block" id="resume-restart">Recomeçar do início</button>
        </div>
      </div>
    </div>
  `;
  container.querySelector('#resume-continue').addEventListener('click', () => {
    loadExercise(done);
    scrollToExercises('smooth');
  });
  container.querySelector('#resume-restart').addEventListener('click', () => {
    clearLessonResume(state, state.get('level'), state.get('module'), state.get('lesson'));
    loadExercise(0);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
  // Show the choice right away instead of the top of the lesson.
  requestAnimationFrame(() => scrollToExercises('auto'));
}

/** Scrolls the window (only it: scrollIntoView also moved the sticky header). */
function scrollToExercises(behavior) {
  const section = document.getElementById('exercises-title');
  if (!section) return;
  const header = document.querySelector('.app-header')?.offsetHeight || 0;
  const top = section.getBoundingClientRect().top + window.scrollY - header - 12;
  window.scrollTo({ top: Math.max(0, top), behavior });
}

/** Where the open lesson stands now (used by the back button message). */
export function currentLessonPosition() {
  if (!currentLessonData || lessonCompleted) return null;
  const total = currentLessonData.exercises?.length || 0;
  return { index: currentExerciseIndex, total };
}

function loadExercise(index) {
  const exercise = currentLessonData.exercises[index];
  const container = document.getElementById('exercise-container');

  if (!exercise) {
    showLessonComplete();
    return;
  }

  currentExerciseIndex = index;

  ExerciseEngine.renderExercise(exercise, container, (correct) => {
    handleExerciseComplete(correct);
  });
}

function handleExerciseComplete(correct) {
  const exercises = currentLessonData.exercises;

  // Autosave: the next exercise is where the student comes back to.
  saveLessonProgress(state, {
    level: state.get('level'),
    module: state.get('module'),
    lesson: state.get('lesson'),
    index: currentExerciseIndex + 1,
    total: exercises.length
  });

  if (currentExerciseIndex + 1 < exercises.length) {
    loadExercise(currentExerciseIndex + 1);
  } else {
    showLessonComplete();
  }
}

function showLessonComplete() {
  const container = document.getElementById('exercise-container');
  if (!lessonCompleted) {
    lessonCompleted = true;
    clearLessonResume(state, state.get('level'), state.get('module'), state.get('lesson'));
    emitLearned({
      type: 'lesson-complete',
      level: state.get('level'),
      module: state.get('module'),
      lesson: state.get('lesson'),
      chunks: currentLessonData.chunks?.length || 0
    });
  }
  const earned = Math.max(0, (state.get('gamification')?.xpEarned || 0) - lessonStartXp);
  const xpNow = levelInfo(state.get('gamification')?.xpEarned || 0);

  container.innerHTML = `
    <div class="lesson-complete celebrate" role="status" aria-live="polite">
      <svg class="lesson-complete-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M9 12l2 2 4-4"/></svg>
      <h2 class="lesson-complete-title">Lição Concluída!</h2>
      <p class="lesson-complete-xp">+<span>${earned}</span> XP nesta lição</p>
      <div class="xp-level-mini" aria-label="Nível ${xpNow.level} de XP, ${xpNow.pct}% para o próximo">
        <span>Nível ${xpNow.level} · ${xpNow.title}</span>
        <div class="progress"><div class="progress-bar" style="width: ${xpNow.pct}%"></div></div>
      </div>
      <div class="lesson-complete-actions">
        <button class="btn btn-primary btn-lg" id="continue-btn">Continuar</button>
      </div>
    </div>
  `;

  document.getElementById('continue-btn').addEventListener('click', () => {
    handleLessonComplete();
  });
}

async function handleLessonComplete() {
  const level = state.get('level');
  const moduleIdx = state.get('module');
  const lessonIdx = state.get('lesson');

  const progression = Progression.checkProgression();

  if (progression.action === 'exam') {
    router.navigate(progression.nextRoute);
  } else if (progression.action === 'upscale') {
    showToast('🚀 Modo Aceleração ativado! Próxima lição será mais desafiadora.', 'success');
    goToNextLesson();
  } else if (progression.action === 'downscale') {
    showToast('🛠️ Modo Reforço ativado. Vamos revisar antes de continuar.', 'warning');
    goToNextLesson(); // For now, just continue
  } else {
    goToNextLesson();
  }
}

function goToNextLesson() {
  const next = Curriculum.getNextLesson(
    state.get('level'),
    state.get('module'),
    state.get('lesson')
  );

  if (next && next.action === 'exam') {
    router.navigate(router.constructor.getExamRoute(next.level));
  } else if (next && next.data) {
    router.navigate(router.constructor.getLessonRoute(next.level, next.module, next.lesson));
  } else {
    router.navigate('study');
  }
}

export default { renderLesson };