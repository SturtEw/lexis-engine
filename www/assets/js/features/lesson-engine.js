/**
 * Lexis Engine - Lesson Engine (lição em passos, estilo trilha)
 *
 * Ordem da tela: cabeçalho (nível, módulo, barra de passos, XP) > Contexto Real
 * > Prática Ativa (uma etapa por vez) > Apoio sob demanda (contraste PT-BR e
 * vocabulário em gavetas).
 *
 * Passo 1 é a imersão no Contexto Real (diálogo com áudio e "Ver tradução").
 * Os passos seguintes seguem a escada: reconhecimento, banco de palavras,
 * lacuna no diálogo, correção de tradução literal e desafio final. Lições no
 * formato antigo (sem `scene`) usam o texto de contexto e os exercícios
 * ordenados pelo tipo na mesma escada.
 *
 * Feedback em barra inferior com CONTINUAR. Questão errada volta para o fim da
 * lição (ciclo de domínio) antes de concluir.
 */

import { state } from '../core/state.js';
import { Curriculum } from './curriculum.js';
import { Progression } from './progression.js';
import { ExerciseEngine, bindTranslationToggles } from './exercise-engine.js';
import { router } from '../core/router.js';
import { TTS } from './tts.js';
import { showToast } from '../ui/components.js';
import { emitLearned } from '../core/events.js';
import { levelInfo } from '../services/gamification.js';
import { saveLessonProgress, getLessonResume, clearLessonResume } from '../services/lesson-resume.js';
import { escapeHtml } from './question-kit.js';
import { openSpeechSheet } from '../components/speech-drill.js';
import { lessonSpeechItems } from '../pages/speak.js';

/** Etapas da escada, na ordem. Lições antigas derivam a etapa do tipo. */
export const STAGE_ORDER = ['recognize', 'build', 'gap', 'listen', 'fix', 'produce'];
export const STAGE_LABELS = {
  context: 'Contexto Real',
  recognize: 'Reconhecimento rápido',
  build: 'Monte a frase',
  gap: 'Complete a lacuna',
  listen: 'Escuta',
  fix: 'Corrija a tradução literal',
  produce: 'Desafio final',
  retry: 'Refazer erro'
};
const TYPE_STAGE = { mcq: 'recognize', order: 'build', fill: 'gap', listen: 'listen', correct: 'fix', write: 'produce' };
/** Vezes que uma questão errada volta no fim antes de seguir mesmo assim. */
const MAX_RETRIES = 2;

export function stageOf(ex) {
  return ex?.stage || TYPE_STAGE[ex?.type] || 'recognize';
}

/** Exercícios na ordem da escada (estável). Lições com cena já vêm ordenadas. */
export function orderedExercises(lesson) {
  const list = lesson?.exercises || [];
  if (lesson?.scene) return [...list];
  return list
    .map((ex, i) => ({ ex, i, s: STAGE_ORDER.indexOf(stageOf(ex)) }))
    .sort((a, b) => (a.s - b.s) || (a.i - b.i))
    .map(x => x.ex);
}

let lesson = null;          // dados da lição aberta
let exercises = [];         // exercícios na ordem da escada
let firstPassIndex = 0;     // próximo exercício da 1ª passada
let retryQueue = [];        // [{ index, tries }]
let lessonStartXp = 0;
let lessonCompleted = false;
let reviewMode = false;     // lição já concluída aberta pela trilha (não mexe na posição)
let openLesson = { level: 'A1', module: 0, lesson: 0 };

export async function renderLesson(container, params) {
  const { level, module: moduleIdx, lesson: lessonIdx } = params;
  await Curriculum.load();

  lesson = Curriculum.getLesson(level, moduleIdx, lessonIdx);
  if (!lesson) {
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

  // Revisar uma lição já feita não pode puxar o aluno de volta na trilha.
  reviewMode = isBehind(level, moduleIdx, lessonIdx);
  openLesson = { level, module: moduleIdx, lesson: lessonIdx };
  if (!reviewMode) {
    state.set('level', level);
    state.set('module', moduleIdx);
    state.set('lesson', lessonIdx);
  }

  exercises = orderedExercises(lesson);
  firstPassIndex = 0;
  retryQueue = [];
  lessonStartXp = state.get('gamification')?.xpEarned || 0;
  lessonCompleted = false;
  document.body.classList.remove('sheet-open');
  emitLearned({ type: 'lesson-start', level, module: moduleIdx, lesson: lessonIdx });

  const resume = reviewMode ? null : getLessonResume(state, level, moduleIdx, lessonIdx, exercises.length);
  renderLessonView(container, resume);
}

function isBehind(level, m, l) {
  if (level !== state.get('level')) return false;
  const cm = state.get('module') || 0;
  const cl = state.get('lesson') || 0;
  return m < cm || (m === cm && l < cl);
}

function totalSteps() { return 1 + exercises.length; }

function renderLessonView(container, resume = null) {
  const { level, module: moduleIdx } = openLesson;
  const moduleData = Curriculum.getModule(level, moduleIdx);
  const moduleLabel = moduleData?.code ? `${moduleData.code} · ${moduleData.title || ''}` : `Módulo ${moduleIdx + 1}`;

  container.innerHTML = `
    <div class="study-page lesson-steps">
      <header class="lesson-topbar">
        <div class="lesson-topbar-row">
          <span class="study-level-badge">${escapeHtml(level)} — Módulo ${moduleIdx + 1}</span>
          <div class="study-xp">
            <svg class="study-xp-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
            <span id="lesson-xp">${state.get('xp') || 0} XP</span>
          </div>
        </div>
        <p class="lesson-module-label">${escapeHtml(moduleLabel)}${reviewMode ? ' · <strong>Revisão</strong>' : ''}</p>
        <div class="step-track" id="step-track" role="progressbar" aria-valuemin="0" aria-valuemax="${totalSteps()}" aria-valuenow="0" aria-label="Progresso da lição">
          ${Array.from({ length: totalSteps() }, (_, i) => `<span class="step-seg" data-step="${i}"></span>`).join('')}
        </div>
        <p class="step-label" id="step-label" aria-live="polite"></p>
      </header>

      <h1 id="lesson-title" class="lesson-steps-title">${escapeHtml(lesson.title || '')}</h1>

      <section class="lesson-section lesson-context" id="lesson-context" aria-labelledby="context-title">
        ${renderContext()}
      </section>

      <section class="lesson-section lesson-practice" aria-labelledby="exercises-title">
        <h2 class="lesson-section-title" id="exercises-title">
          <svg class="lesson-section-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h7"/></svg>
          Prática Ativa
        </h2>
        <div id="exercise-container"></div>
      </section>

      <section class="lesson-section lesson-support" aria-label="Apoio sob demanda">
        <details class="support-drawer" id="drawer-contrast">
          <summary>
            <svg class="lesson-section-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M16 3h5v5"/><path d="M8 3H3v5"/><path d="M16 16h5v5"/><path d="M8 16H3v5"/></svg>
            Contraste PT-BR vs Inglês
          </summary>
          <div class="contrast-block"><p class="contrast-explanation">${lesson.contrast || ''}</p></div>
          ${renderFocusTip()}
        </details>
        <details class="support-drawer" id="drawer-chunks">
          <summary>
            <svg class="lesson-section-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8"/><path d="M12 17v4"/></svg>
            Vocabulário & Chunks (${lesson.chunks?.length || 0})
          </summary>
          <div class="chunks-grid" id="chunks-grid">
            ${(lesson.chunks || []).map((chunk, i) => renderChunkCard(chunk, i)).join('')}
          </div>
        </details>
      </section>
    </div>
  `;

  bindSpeakers(container);
  bindTranslationToggles(container);

  if (!exercises.length) { showLessonComplete(); return; }
  if (resume) showResumePrompt(resume);
  else showContextStep();
}

// ---------- Contexto Real ----------

function renderContext() {
  const sc = lesson.scene;
  if (!sc?.lines?.length) {
    return `
      <h2 class="lesson-section-title" id="context-title">${CHAT_ICON} Contexto Real</h2>
      <div class="context-block"><p class="context-scenario">${lesson.context || ''}</p></div>
      ${lessonSpeechItems(lesson).length ? '<div class="scene-actions"><button type="button" class="btn btn-secondary btn-sm scene-speak" id="scene-speak">🎙️ Treinar fala</button></div>' : ''}`;
  }
  const ids = sc.lines.map((_, i) => `scene-pt-${i}`).join(' ');
  return `
    <h2 class="lesson-section-title" id="context-title">${CHAT_ICON} Contexto Real</h2>
    <div class="context-body">
      <p class="scene-setting">${sc.setting || lesson.context || ''}</p>
      <ol class="scene-lines" lang="en">
        ${sc.lines.map((l, i) => `
          <li class="scene-line${i % 2 ? ' is-right' : ''}">
            <span class="scene-speaker">${escapeHtml(l.speaker)}</span>
            <div class="scene-bubble">
              <p class="scene-en">${escapeHtml(l.en)}</p>
              <p class="scene-pt" id="scene-pt-${i}" lang="pt-BR" hidden>${escapeHtml(l.pt)}</p>
            </div>
            <button type="button" class="icon-btn speaker-btn scene-say" data-chunk="${escapeHtml(l.en)}" aria-label="Ouvir: ${escapeHtml(l.en)}">${SPEAKER_ICON_SM}</button>
          </li>`).join('')}
      </ol>
      <div class="scene-actions">
        <button type="button" class="tr-toggle" aria-expanded="false" aria-controls="${ids}">🌐 Ver tradução</button>
        <button type="button" class="btn btn-secondary btn-sm" id="scene-play">${SPEAKER_ICON_SM} Ouvir diálogo</button>
        <button type="button" class="btn btn-secondary btn-sm scene-speak" id="scene-speak">🎙️ Treinar fala</button>
      </div>
    </div>`;
}

/** Passo 1: ler/ouvir o contexto. Depois ele vira uma gaveta para reler. */
function showContextStep() {
  setStep(0, 'context');
  const ctx = document.getElementById('lesson-context');
  ctx.classList.remove('is-collapsed', 'is-peek');
  ensureContextToggle(ctx);
  syncContextToggle(ctx);
  const box = document.getElementById('exercise-container');
  box.innerHTML = `
    <div class="step-start">
      <p class="step-start-text">${lesson.scene ? 'Leia ou ouça o diálogo acima. Toda a prática a seguir acontece nesta mesma situação.' : 'Leia o contexto acima. Em seguida, pratique em etapas curtas.'}</p>
      <button type="button" class="btn btn-primary btn-lg btn-block" id="start-practice">Começar prática</button>
    </div>`;
  box.querySelector('#start-practice').addEventListener('click', () => {
    collapseContext();
    loadStep();
  });
}

function collapseContext() {
  const ctx = document.getElementById('lesson-context');
  if (!ctx) return;
  ensureContextToggle(ctx);
  if (ctx.classList.contains('is-collapsed')) return;
  ctx.classList.add('is-collapsed');
  ctx.classList.remove('is-peek');
  syncContextToggle(ctx);
}

/** Contexto Real visível por inteiro (passo 1 ou "Reler" aberto)? */
function contextShown(ctx) {
  return !ctx.classList.contains('is-collapsed') || ctx.classList.contains('is-peek');
}

function syncContextToggle(ctx) {
  const btn = ctx.querySelector('.context-reopen');
  if (!btn) return;
  const shown = contextShown(ctx);
  btn.setAttribute('aria-expanded', String(shown));
  btn.textContent = shown ? 'Ocultar' : 'Reler';
}

/** Botão Ocultar/Reler no título do Contexto Real, desde o passo 1. */
function ensureContextToggle(ctx) {
  const head = ctx.querySelector('.lesson-section-title');
  if (!head || head.querySelector('.context-reopen')) return;
  head.insertAdjacentHTML('beforeend', '<button type="button" class="context-reopen" aria-controls="lesson-context"></button>');
  head.querySelector('.context-reopen').addEventListener('click', () => {
    if (contextShown(ctx)) {
      ctx.classList.add('is-collapsed');
      ctx.classList.remove('is-peek');
    } else {
      ctx.classList.add('is-peek');
    }
    syncContextToggle(ctx);
  });
  syncContextToggle(ctx);
}

// ---------- Etapas ----------

function setStep(done, stage) {
  document.querySelectorAll('#step-track .step-seg').forEach((s, i) => {
    s.classList.toggle('done', i < done);
    s.classList.toggle('current', i === done);
  });
  document.getElementById('step-track')?.setAttribute('aria-valuenow', String(done));
  const label = document.getElementById('step-label');
  if (!label) return;
  label.innerHTML = stage === 'retry'
    ? `<strong>${STAGE_LABELS.retry}</strong> · ${retryQueue.length + 1} para dominar`
    : `Passo ${Math.min(done + 1, totalSteps())}/${totalSteps()} · <strong>${STAGE_LABELS[stage] || ''}</strong>`;
}

function loadStep() {
  const box = document.getElementById('exercise-container');
  if (!box) return;
  if (firstPassIndex < exercises.length) {
    const index = firstPassIndex;
    const stage = stageOf(exercises[index]);
    setStep(index + 1, stage);
    ExerciseEngine.renderExercise(exercises[index], box, (correct) => onAnswered(correct, index, 0, true), {
      sheet: true,
      label: exercises[index].type === 'listen' ? STAGE_LABELS.listen : STAGE_LABELS[stage],
      wrongNote: 'Essa questão volta no fim da lição para você dominar.'
    });
    scrollToPractice();
    return;
  }
  if (retryQueue.length) {
    const item = retryQueue.shift();
    setStep(totalSteps(), 'retry');
    ExerciseEngine.renderExercise(exercises[item.index], box, (correct) => onAnswered(correct, item.index, item.tries, false), {
      sheet: true,
      label: STAGE_LABELS.retry,
      firstTry: false,
      extra: { requeue: true },
      wrongNote: item.tries < MAX_RETRIES ? 'Mais uma chance no fim.' : ''
    });
    scrollToPractice();
    return;
  }
  showLessonComplete();
}

function onAnswered(correct, index, tries, firstPass) {
  if (!correct && tries < MAX_RETRIES) retryQueue.push({ index, tries: tries + 1 });
  if (firstPass) {
    firstPassIndex = index + 1;
    // Autosave: o próximo exercício é onde o aluno volta.
    if (!reviewMode) saveLessonProgress(state, { ...openLesson, index: firstPassIndex, total: exercises.length });
  }
  const xp = document.getElementById('lesson-xp');
  if (xp) xp.textContent = `${state.get('xp') || 0} XP`;
  loadStep();
}

/** Mantém barra de passos e exercício à vista (topo da lição sob o cabeçalho do app). */
function scrollToPractice(behavior = 'smooth') {
  const section = document.querySelector('.lesson-topbar');
  if (!section) return;
  const header = document.querySelector('.app-header')?.offsetHeight || 0;
  const top = section.getBoundingClientRect().top + window.scrollY - header - 12;
  window.scrollTo({ top: Math.max(0, top), behavior });
}

// ---------- Retomar ----------

function showResumePrompt(resume) {
  const container = document.getElementById('exercise-container');
  const total = exercises.length;
  const done = resume.index;
  setStep(done + 1, stageOf(exercises[done]));
  collapseContext();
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
    firstPassIndex = done;
    loadStep();
  });
  container.querySelector('#resume-restart').addEventListener('click', () => {
    clearLessonResume(state, openLesson.level, openLesson.module, openLesson.lesson);
    firstPassIndex = 0;
    window.scrollTo({ top: 0, behavior: 'smooth' });
    showContextStep();
  });
  requestAnimationFrame(() => scrollToPractice('auto'));
}

/** Onde a lição aberta está agora (mensagem do botão voltar). */
export function currentLessonPosition() {
  if (!lesson || lessonCompleted || reviewMode) return null;
  return { index: Math.min(firstPassIndex, exercises.length), total: exercises.length };
}

// ---------- Fim ----------

function showLessonComplete() {
  const container = document.getElementById('exercise-container');
  document.body.classList.remove('sheet-open');
  if (!lessonCompleted) {
    lessonCompleted = true;
    if (!reviewMode) clearLessonResume(state, openLesson.level, openLesson.module, openLesson.lesson);
    emitLearned({
      type: 'lesson-complete',
      level: openLesson.level,
      module: openLesson.module,
      lesson: openLesson.lesson,
      chunks: lesson.chunks?.length || 0
    });
  }
  document.querySelectorAll('#step-track .step-seg').forEach(s => { s.classList.add('done'); s.classList.remove('current'); });
  const label = document.getElementById('step-label');
  if (label) label.innerHTML = '<strong>Lição concluída</strong>';
  const earned = Math.max(0, (state.get('gamification')?.xpEarned || 0) - lessonStartXp);
  const xpNow = levelInfo(state.get('gamification')?.xpEarned || 0);

  container.innerHTML = `
    <div class="lesson-complete celebrate" role="status" aria-live="polite">
      <svg class="lesson-complete-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M9 12l2 2 4-4"/></svg>
      <h2 class="lesson-complete-title">${reviewMode ? 'Revisão concluída!' : 'Lição Concluída!'}</h2>
      <p class="lesson-complete-xp">+<span>${earned}</span> XP nesta lição</p>
      <div class="xp-level-mini" aria-label="Nível ${xpNow.level} de XP, ${xpNow.pct}% para o próximo">
        <span>Nível ${xpNow.level} · ${xpNow.title}</span>
        <div class="progress"><div class="progress-bar" style="width: ${xpNow.pct}%"></div></div>
      </div>
      <div class="lesson-complete-actions">
        <button class="btn btn-primary btn-lg" id="continue-btn">${reviewMode ? 'Voltar à trilha' : 'Continuar'}</button>
        ${lessonSpeechItems(lesson).length ? '<button type="button" class="btn btn-secondary scene-speak" id="complete-speak">🎙️ Treinar a fala desta lição</button>' : ''}
      </div>
    </div>
  `;
  scrollToPractice();
  document.getElementById('complete-speak')?.addEventListener('click', openLessonSpeech);
  document.getElementById('continue-btn').addEventListener('click', () => {
    if (reviewMode) router.navigate('study');
    else handleLessonComplete();
  });
}

async function handleLessonComplete() {
  const progression = Progression.checkProgression();
  if (progression.action === 'exam') {
    router.navigate(progression.nextRoute);
  } else if (progression.action === 'upscale') {
    showToast('🚀 Modo Aceleração ativado! Próxima lição será mais desafiadora.', 'success');
    goToNextLesson();
  } else if (progression.action === 'downscale') {
    showToast('🛠️ Modo Reforço ativado. Vamos revisar antes de continuar.', 'warning');
    goToNextLesson();
  } else {
    goToNextLesson();
  }
}

function goToNextLesson() {
  const next = Curriculum.getNextLesson(state.get('level'), state.get('module'), state.get('lesson'));
  if (next && next.action === 'exam') {
    router.navigate(router.constructor.getExamRoute(next.level));
  } else if (next && next.data) {
    router.navigate(router.constructor.getLessonRoute(next.level, next.module, next.lesson));
  } else {
    router.navigate('study');
  }
}

// ---------- Apoio ----------

// Same lessons for every study mode; this tip adapts them to the chosen focus.
const FOCUS_TIPS = {
  speaking: { label: 'Conversação', tip: 'Leia o diálogo e os blocos em voz alta com o botão de áudio. Repare nas reduções da fala (gonna, wanna, kind of) e use marcadores como "Well, actually..." e "To be honest..." para ganhar tempo.' },
  reading: { label: 'Leitura Técnica', tip: 'No diálogo e nos exemplos, procure os conectivos (however, whereas, furthermore, despite) e a ideia central de cada frase antes de traduzir palavra por palavra.' },
  writing: { label: 'Escrita Profissional', tip: 'Reescreva duas falas desta lição no seu contexto. Cuide do registro (formal ou neutro), da pontuação e corte palavras repetidas.' },
  listening: { label: 'Compreensão Auditiva', tip: 'Ouça o diálogo antes de ler. Marque a sílaba tônica e preste atenção a pares parecidos (ship/sheep, live/leave).' },
  full: { label: 'Formação Completa', tip: 'Passe pelas quatro habilidades: ouça o diálogo, leia, repita em voz alta e escreva uma frase sua com cada estrutura.' }
};

function renderFocusTip() {
  const focus = FOCUS_TIPS[Curriculum.getCurrentMode()] || FOCUS_TIPS.full;
  return `<p class="focus-tip-line"><strong>Dica para o seu foco (${focus.label}):</strong> ${focus.tip}</p>`;
}

function renderChunkCard(chunk, index) {
  const phon = chunk.phonetic || TTS.fallbackPhonetic(chunk.phrase);
  return `
    <article class="chunk-card" data-chunk-index="${index}">
      <div>
        <p class="chunk-phrase">${chunk.phrase}</p>
        <p class="chunk-meaning">${chunk.meaning}</p>
        <p class="chunk-example">"${chunk.example}"</p>
      </div>
      <div class="chunk-footer">
        <span class="chunk-phonetic">${phon}</span>
        <div class="chunk-audio">
          <button class="icon-btn speaker-btn" data-chunk="${escapeHtml(chunk.phrase)}" data-phonetic="${escapeHtml(phon)}" aria-label="Ouvir pronúncia: ${escapeHtml(chunk.phrase)}">
            ${SPEAKER_ICON}
          </button>
          <button class="icon-btn speaker-btn speaker-slow" data-slow="1" data-chunk="${escapeHtml(chunk.phrase)}" data-phonetic="${escapeHtml(phon)}" aria-label="Ouvir devagar: ${escapeHtml(chunk.phrase)}" title="Ouvir devagar">
            ${TURTLE_ICON}
          </button>
        </div>
      </div>
    </article>
  `;
}

const CHAT_ICON = '<svg class="lesson-section-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>';
const SPEAKER_ICON = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"/></svg>';
const SPEAKER_ICON_SM = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/></svg>';
// Tartaruga = ouvir devagar
const TURTLE_ICON = '<span class="turtle-icon" aria-hidden="true">🐢</span>';

/** "🎙️ Treinar fala": the lesson's dialogue in the speaking drill, over the lesson. */
function openLessonSpeech() {
  TTS.stop();
  openSpeechSheet({ title: `🎙️ Treinar fala · ${escapeHtml(lesson.title || '')}`, items: lessonSpeechItems(lesson).slice(0, 8), mode: 'lesson' });
}

function bindSpeakers(root) {
  root.querySelectorAll('.speaker-btn[data-chunk]').forEach(btn => {
    btn.addEventListener('click', async () => {
      const icon = btn.innerHTML;
      btn.disabled = true;
      btn.innerHTML = '<span class="spinner spinner-sm"></span>';
      try {
        await TTS.speak(btn.dataset.chunk, { slow: btn.dataset.slow === '1' });
      } catch (e) {
        await TTS.reportFailure(e, btn.dataset.phonetic);
      }
      btn.disabled = false;
      btn.innerHTML = icon;
    });
  });
  root.querySelector('#scene-speak')?.addEventListener('click', openLessonSpeech);
  const play = root.querySelector('#scene-play');
  if (play) {
    play.addEventListener('click', async () => {
      play.disabled = true;
      try {
        for (const l of lesson.scene.lines) await TTS.speak(l.en);
      } catch (e) {
        await TTS.reportFailure(e);
      }
      play.disabled = false;
    });
  }
}

export default { renderLesson };
