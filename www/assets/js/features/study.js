/**
 * Lexis Engine - Study Tab View
 * Shows current lesson, progress, and quick actions
 */

import { state, computed } from '../core/state.js';
import { Curriculum } from './curriculum.js';
import { Progression } from './progression.js';
import { router } from '../core/router.js';
import { renderLesson } from './lesson-engine.js';
import { showToast } from '../ui/components.js';
import { learningSnapshot } from '../services/learning.js';
import { studyReviewsHTML } from '../components/review-cards.js';
import { daySeconds } from '../services/stats.js';
import { getLessonResume } from '../services/lesson-resume.js';

export async function renderStudy(container, params) {
  const level = state.get('level');
  const moduleIdx = state.get('module');
  const lessonIdx = state.get('lesson');
  const user = state.get('user');

  // Check if we should show lesson directly (deep link)
  if (params.lesson !== undefined) {
    renderLesson(container, params);
    return;
  }

  await Curriculum.load();

  const levelData = Curriculum.getLevel(level);

  // Combinação área/habilidade/nível sem lições: não mostrar "Nível Concluído".
  if (!levelData) {
    renderNoContent(container, level, user);
    return;
  }
  const track = Curriculum.resolveTrack(level);
  const moduleData = Curriculum.getModule(level, moduleIdx);
  const currentLesson = Curriculum.getLesson(level, moduleIdx, lessonIdx);
  const resume = currentLesson ? getLessonResume(state, level, moduleIdx, lessonIdx, currentLesson.exercises?.length || 0) : null;

  const snap = learningSnapshot();
  const todayMin = Math.round(daySeconds(snap.stats) / 60);
  const todayPct = Math.min(100, Math.round((todayMin / snap.profile.dailyMinutes) * 100));
  const totalModules = levelData?.modules?.length || 5;
  const totalLessons = moduleData?.lessons?.length || 5;
  const moduleProgress = ((moduleIdx) / totalModules) * 100;
  const lessonProgress = ((lessonIdx + 1) / totalLessons) * 100;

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

      <!-- XP level and today's goal -->
      <a href="#analytics" class="card study-goal-strip" aria-label="Nível ${snap.xp.level} de XP; hoje ${todayMin} de ${snap.profile.dailyMinutes} minutos; streak de ${snap.streak} dias. Abrir Progresso.">
        <div class="study-goal-item">
          <span class="study-goal-badge" aria-hidden="true">${snap.xp.level}</span>
          <div class="study-goal-text">
            <strong>${snap.xp.title}</strong>
            <div class="progress"><div class="progress-bar" style="width: ${snap.xp.pct}%"></div></div>
          </div>
        </div>
        <div class="study-goal-item">
          <span class="study-goal-ring" style="--pct: ${todayPct}" aria-hidden="true">${todayPct >= 100 ? '✓' : todayMin}</span>
          <div class="study-goal-text"><strong>Hoje</strong><small>${todayMin}/${snap.profile.dailyMinutes} min</small></div>
        </div>
        <div class="study-goal-item">
          <span class="study-goal-fire" aria-hidden="true">🔥</span>
          <div class="study-goal-text"><strong>${snap.streak}</strong><small>${snap.streak === 1 ? 'dia' : 'dias'}</small></div>
        </div>
      </a>

      ${studyReviewsHTML(snap.reviews, snap.weak)}

      <!-- Progress Overview -->
      <div class="card" style="margin-bottom: var(--space-4);">
        <div class="card-body">
          <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: var(--space-3);">
            <h3 style="font-family: var(--font-heading); font-size: var(--text-lg); font-weight: var(--font-weight-bold); color: var(--color-foreground); margin: 0;">Progresso do Nível</h3>
            <span style="font-family: var(--font-heading); font-weight: var(--font-weight-bold); color: var(--color-primary);">${Math.round(moduleProgress)}%</span>
          </div>
          <div class="progress">
            <div class="progress-bar" style="width: ${moduleProgress}%"></div>
          </div>
          <p style="font-size: var(--text-sm); color: var(--color-muted-foreground); margin-top: var(--space-2); margin-bottom: 0;">
            Módulo ${moduleIdx + 1} de ${totalModules} • Lição ${lessonIdx + 1} de ${totalLessons}
          </p>
        </div>
      </div>

      ${track && !track.exact ? `
        <div class="card" style="margin-bottom: var(--space-4);">
          <div class="card-body" style="font-size: var(--text-sm); color: var(--color-muted-foreground);">
            ${user?.interactionMode === 'full'
              ? 'A Formação Completa desta área ainda está em produção.'
              : `Ainda não temos lições de ${formatMode(user?.interactionMode)} nesta área.`}
            Enquanto isso, você está estudando ${formatMode(track.mode)}.
          </div>
        </div>
      ` : ''}

      <!-- Current Lesson Card -->
      ${currentLesson ? `
        <article class="card lesson-card" style="cursor: pointer;" id="current-lesson-card">
          <div class="card-body">
            <div style="display: flex; align-items: flex-start; justify-content: space-between; gap: var(--space-4);">
              <div style="flex: 1; min-width: 0;">
                <div style="display: flex; align-items: center; gap: var(--space-2); margin-bottom: var(--space-2);">
                  <span style="background: var(--color-primary); color: var(--color-on-primary); padding: var(--space-1) var(--space-2); border-radius: var(--radius-full); font-size: var(--text-xs); font-weight: var(--font-weight-bold);">Lição ${lessonIdx + 1}</span>
                  <span style="font-size: var(--text-sm); color: var(--color-muted-foreground);">${moduleData?.title || 'Módulo ' + (moduleIdx + 1)}</span>
                </div>
                <h3 style="font-family: var(--font-heading); font-size: var(--text-xl); font-weight: var(--font-weight-bold); color: var(--color-foreground); margin: 0 0 var(--space-2);">${currentLesson.title}</h3>
                <p style="font-size: var(--text-base); color: var(--color-muted-foreground); margin: 0; line-height: var(--line-height-relaxed);">${previewText(currentLesson)}</p>
                ${resume ? `<p class="resume-hint" id="resume-hint">Em andamento: você parou no exercício ${resume.index + 1} de ${resume.total}.</p>` : ''}
              </div>
              <div style="flex-shrink: 0;">
                <button class="btn btn-primary btn-lg" id="continue-lesson" style="min-width: 140px;">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><polygon points="5 3 19 12 5 21 5 3"/></svg>
                  ${resume ? 'Retomar' : 'Continuar'}
                </button>
              </div>
            </div>
          </div>
        </article>
      ` : `
        <div class="card" style="text-align: center; padding: var(--space-8);">
          <svg class="empty-state-icon" style="margin: 0 auto var(--space-4);" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>
          <h3 class="empty-state-title">Nível Concluído!</h3>
          <p class="empty-state-message">Você completou todas as lições deste nível. Hora da prova!</p>
          <button class="btn btn-primary btn-block" id="take-exam" style="max-width: 280px; margin: 0 auto;">Fazer Prova de Nível</button>
        </div>
      `}

      ${renderPathMap(level, levelData, moduleIdx, lessonIdx, !!currentLesson)}

      <!-- Quick Stats -->
      <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: var(--space-3); margin-top: var(--space-4);">
        <div class="card" style="padding: var(--space-4); text-align: center;">
          <div style="font-family: var(--font-heading); font-size: var(--text-2xl); font-weight: var(--font-weight-bold); color: var(--color-accent);">${snap.streak}</div>
          <div style="font-size: var(--text-xs); color: var(--color-muted-foreground); text-transform: uppercase;">Dias de Streak</div>
        </div>
        <div class="card" style="padding: var(--space-4); text-align: center;">
          <div style="font-family: var(--font-heading); font-size: var(--text-2xl); font-weight: var(--font-weight-bold); color: var(--color-primary);">${state.get('accuracy') || 100}%</div>
          <div style="font-size: var(--text-xs); color: var(--color-muted-foreground); text-transform: uppercase;">Precisão</div>
        </div>
        <div class="card" style="padding: var(--space-4); text-align: center;">
          <div style="font-family: var(--font-heading); font-size: var(--text-2xl); font-weight: var(--font-weight-bold); color: var(--color-foreground);">${state.get('xp') || 0}</div>
          <div style="font-size: var(--text-xs); color: var(--color-muted-foreground); text-transform: uppercase;">XP Total</div>
        </div>
      </div>

      <!-- Engine Status -->
      ${renderEngineStatus()}

      <!-- Focus Info -->
      <div class="card" style="margin-top: var(--space-4);">
        <div class="card-body">
          <h3 style="font-family: var(--font-heading); font-size: var(--text-base); font-weight: var(--font-weight-bold); color: var(--color-foreground); margin: 0 0 var(--space-3);">Seu Foco Atual</h3>
          <div style="display: flex; flex-wrap: wrap; gap: var(--space-2);">
            <span class="chip chip-primary">${domainLabel(user)}</span>
            <span class="chip chip-accent">${formatMode(user?.interactionMode)}</span>
            <span class="chip">${computed.engineStatus === 'upscale' ? '🚀 Aceleração' : computed.engineStatus === 'downscale' ? '🛠️ Reforço' : 'Normal'}</span>
          </div>
        </div>
      </div>
    </div>
  `;

  // Event listeners
  const continueBtn = document.getElementById('continue-lesson');
  if (continueBtn) {
    continueBtn.addEventListener('click', () => {
      router.navigate(router.constructor.getLessonRoute(level, moduleIdx, lessonIdx));
    });
  }

  container.querySelectorAll('.path-node-btn[data-route]').forEach(btn => {
    btn.addEventListener('click', () => {
      const r = btn.dataset.route;
      if (r === 'exam') return router.navigate(router.constructor.getExamRoute(level));
      const [mi, li] = r.split('/').map(Number);
      router.navigate(router.constructor.getLessonRoute(level, mi, li));
    });
  });

  const examBtn = document.getElementById('take-exam');
  if (examBtn) {
    examBtn.addEventListener('click', () => {
      router.navigate(router.constructor.getExamRoute(level));
    });
  }

  // Listen for telemetry updates (once: renderStudy runs on every visit)
  if (!telemetryListening) {
    telemetryListening = true;
    window.addEventListener('telemetry:update', () => updateEngineStatus());
  }
}

let telemetryListening = false;

/**
 * Trilha do nível: módulos e lições como nós ligados numa linha vertical
 * (Concluído ✓ com Revisar, Atual ▶ com Continuar, Bloqueado 🔒) e a prova no fim.
 */
function renderPathMap(level, levelData, cm, cl, hasCurrent) {
  const modules = levelData?.modules || [];
  if (!modules.length) return '';
  const status = (mi, li) => (!hasCurrent || mi < cm || (mi === cm && li < cl)) ? 'done' : (mi === cm && li === cl ? 'current' : 'locked');
  const ICON = { done: '✓', current: '▶', locked: '🔒' };
  const LABEL = { done: 'Concluída', current: 'Atual', locked: 'Bloqueada' };
  const route = (mi, li) => `${mi}/${li}`;
  const modulesHTML = modules.map((m, mi) => {
    const lessons = m.lessons || [];
    const doneCount = lessons.filter((_, li) => status(mi, li) === 'done').length;
    const mState = doneCount === lessons.length ? 'done' : (mi === cm && hasCurrent ? 'current' : 'locked');
    const nodes = lessons.map((l, li) => {
      const st = status(mi, li);
      const action = st === 'done'
        ? `<button type="button" class="btn btn-secondary btn-sm path-node-btn" data-route="${route(mi, li)}">Revisar</button>`
        : st === 'current'
          ? `<button type="button" class="btn btn-primary btn-sm path-node-btn" data-route="${route(mi, li)}">Continuar</button>`
          : '';
      return `
        <li class="path-node is-${st}">
          <span class="path-dot" aria-hidden="true">${ICON[st]}</span>
          <div class="path-node-text">
            <span class="path-node-title">${escapeText(l.title)}</span>
            <span class="path-node-state">${LABEL[st]}</span>
          </div>
          ${action}
        </li>`;
    }).join('');
    return `
      <li class="path-module is-${mState}">
        <details ${mi === cm ? 'open' : ''}>
          <summary>
            <span class="path-dot path-dot-lg" aria-hidden="true">${mState === 'done' ? '✓' : mState === 'current' ? '▶' : '🔒'}</span>
            <span class="path-module-title">${escapeText(m.code || `Módulo ${mi + 1}`)} · ${escapeText(m.title || '')}</span>
            <span class="path-module-count">${doneCount}/${lessons.length}</span>
          </summary>
          <ol class="path-lessons">${nodes}</ol>
        </details>
      </li>`;
  }).join('');
  const examOpen = !hasCurrent;
  return `
    <section class="card path-map" aria-labelledby="path-title">
      <div class="card-body">
        <h3 class="path-title" id="path-title">Trilha do ${escapeText(level)}</h3>
        <ol class="path-modules">
          ${modulesHTML}
          <li class="path-module path-exam is-${examOpen ? 'current' : 'locked'}">
            <div class="path-exam-row">
              <span class="path-dot path-dot-lg" aria-hidden="true">${examOpen ? '🏁' : '🔒'}</span>
              <span class="path-module-title">Prova de nível ${escapeText(level)}</span>
              ${examOpen ? `<button type="button" class="btn btn-primary btn-sm path-node-btn" data-route="exam">Fazer prova</button>` : ''}
            </div>
          </li>
        </ol>
      </div>
    </section>`;
}

function previewText(l) {
  const raw = String(l?.scene?.setting || l?.context || '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
  return escapeText(raw.length > 120 ? raw.slice(0, 117) + '...' : raw);
}

function escapeText(v) {
  return String(v ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
}

/** Area name for display: curriculum name for known areas, typed text for "custom". */
function domainLabel(user) {
  if (!user) return 'Tecnologia';
  const fromCurriculum = Curriculum.getCurriculum()?.domains?.[user.domainId]?.name;
  if (user.domainId !== 'custom' && fromCurriculum) return fromCurriculum;
  return user.domain || fromCurriculum || 'Tecnologia';
}

function renderEngineStatus() {
  const status = computed.engineStatus;
  if (status === 'normal') return '';

  const configs = {
    upscale: { icon: '🚀', label: 'Modo Aceleração Ativo', desc: 'Sua precisão está ≥90%. Dificuldade aumentada automaticamente.', class: 'telemetry-status upscale' },
    downscale: { icon: '🛠️', label: 'Modo Reforço Ativo', desc: 'Precisão abaixo de 65%. Revisão focada nos seus gargalos.', class: 'telemetry-status downscale' }
  };

  const cfg = configs[status];
  return `
    <div class="card" style="border-color: ${status === 'upscale' ? 'var(--color-success-border)' : 'var(--color-warning-border)'}; background: ${status === 'upscale' ? 'var(--color-success-bg)' : 'var(--color-warning-bg)'};">
      <div class="card-body">
        <div style="display: flex; align-items: flex-start; gap: var(--space-3);">
          <span style="font-size: var(--text-2xl);">${cfg.icon}</span>
          <div style="flex: 1;">
            <h4 style="font-family: var(--font-heading); font-size: var(--text-base); font-weight: var(--font-weight-bold); margin: 0 0 var(--space-1);">${cfg.label}</h4>
            <p style="font-size: var(--text-sm); margin: 0;">${cfg.desc}</p>
          </div>
        </div>
      </div>
    </div>
  `;
}

function updateEngineStatus() {
  const statusEl = document.querySelector('.telemetry-status');
  if (statusEl) {
    statusEl.outerHTML = renderEngineStatus();
  }
}

function renderNoContent(container, level, user) {
  const tracks = Curriculum.getAvailableTracks(level);
  container.innerHTML = `
    <div class="empty-state">
      <svg class="empty-state-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
      <h2 class="empty-state-title">Conteúdo em produção</h2>
      <p class="empty-state-message">Ainda não temos lições de ${user ? domainLabel(user) : 'sua área'} no nível ${level}.${tracks.length ? ' Você pode começar por uma destas trilhas:' : ''}</p>
      ${tracks.map(t => `
        <button class="btn btn-secondary btn-block track-option" data-domain="${t.domainId}" data-mode="${t.mode}" style="margin-top: var(--space-2);">
          ${t.domainName} • ${formatMode(t.mode)}
        </button>
      `).join('')}
    </div>
  `;
  container.querySelectorAll('.track-option').forEach(btn => {
    btn.addEventListener('click', () => {
      state.set('user.domainId', btn.dataset.domain);
      state.set('user.interactionMode', btn.dataset.mode);
      state.set('module', 0);
      state.set('lesson', 0);
      renderStudy(container, {});
    });
  });
}

function formatMode(mode) {
  const modes = {
    speaking: 'Conversação',
    reading: 'Leitura',
    writing: 'Escrita',
    listening: 'Listening',
    full: 'Formação Completa'
  };
  return modes[mode] || mode;
}

export default { renderStudy };