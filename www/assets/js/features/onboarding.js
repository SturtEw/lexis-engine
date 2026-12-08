/**
 * Lexis Engine - Onboarding Flow
 * 4-step wizard: Goal → Domain → Interaction Mode → Start Mode (+ daily goal).
 * The goal pre-selects area and skill; the student can still change them.
 */

import { state } from '../core/state.js';
import { Storage } from '../core/storage.js';
import { router } from '../core/router.js';
import { showToast } from '../ui/components.js';
import { GOALS, DAILY_GOALS, goalById } from '../services/profile.js';
import { defaultStats } from '../services/stats.js';
import { defaultGamification } from '../services/gamification.js';
import { defaultSrs } from '../services/srs.js';
import { defaultMistakes } from '../services/mistakes.js';
import { CloudSync } from '../core/cloud-sync.js';

// Domain options
const DOMAINS = [
  { id: 'tech', label: 'Tecnologia & Desenvolvimento', icon: 'code', desc: 'Terminologia técnica, documentação, code reviews' },
  { id: 'business', label: 'Negócios & Corporativo', icon: 'briefcase', desc: 'Reuniões, e-mails, apresentações, negociações' },
  { id: 'travel', label: 'Turismo & Hospitalidade', icon: 'map-pin', desc: 'Check-in, direções, reservas, emergências' },
  { id: 'academic', label: 'Acadêmico & Pesquisa', icon: 'graduation-cap', desc: 'Papers, conferências, intercâmbio, citações' },
  { id: 'pop', label: 'Cultura Pop & Cotidiano', icon: 'gamepad-2', desc: 'Séries, games, redes sociais, conversas casuais' },
  { id: 'custom', label: 'Personalizada', icon: 'edit-3', desc: 'Defina sua própria área de foco' }
];

// Interaction mode options
const INTERACTION_MODES = [
  { id: 'speaking', label: 'Conversação & Fala', icon: 'message-circle', desc: 'Reuniões, viagens, fluência verbal' },
  { id: 'reading', label: 'Leitura Técnica', icon: 'file-text', desc: 'Artigos, manuais, e-mails, documentação' },
  { id: 'writing', label: 'Escrita Profissional', icon: 'pen-tool', desc: 'Relatórios, redações, mensagens formais' },
  { id: 'listening', label: 'Compreensão Auditiva', icon: 'headphones', desc: 'Podcasts, filmes, calls internacionais' },
  { id: 'full', label: 'Formação Completa', icon: 'layers', desc: 'Equilíbrio entre todas as habilidades' }
];

// SVG Icons
const ICONS = {
  code: '<path d="M16 18l6-6-6-6"/><path d="M8 6l-6 6 6 6"/>',
  briefcase: '<path d="M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/><rect x="2" y="6" width="20" height="14" rx="2"/>',
  'map-pin': '<path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>',
  'graduation-cap': '<path d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.92 1.48a1 1 0 0 0-1.823 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.99a1 1 0 0 0 1.02 0z"/><path d="M22 10v6"/><path d="M6 12.5V16a6 6 0 0 0 12 0v-3.5"/>',
  'gamepad-2': '<line x1="6" y1="9" x2="6.01" y2="9"/><line x1="10" y1="9" x2="10.01" y2="9"/><rect x="2" y="3" width="20" height="18" rx="2"/><path d="M12 18v-4"/><path d="M8 14h.01"/><path d="M12 14h.01"/><path d="M16 14h.01"/>',
  edit: '<path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>',
  'message-circle': '<path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>',
  'file-text': '<path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><line x1="10" y1="9" x2="8" y2="9"/>',
  'pen-tool': '<path d="M12 19l7-7 3 3-7 7-3-3z"/><path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"/><path d="M2 2l7.586 7.586"/><circle cx="11" cy="11" r="2"/>',
  headphones: '<path d="M3 18v-6a9 9 0 0 1 18 0v6"/><path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"/>',
  layers: '<polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/>'
};

let onboardingData = {
  goal: null,
  dailyMinutes: 10,
  domain: null,
  interactionMode: null,
  startMode: null,
  customDomain: ''
};

let currentStep = 1;
const TOTAL_STEPS = 4;

function getIconSVG(name) {
  const path = ICONS[name] || ICONS.code;
  return `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">${path}</svg>`;
}

export function renderOnboarding(container, params) {
  // Restore step from state if exists
  const savedStep = state.get('onboardingStep');
  if (savedStep && savedStep > 0 && savedStep <= TOTAL_STEPS) {
    currentStep = savedStep;
  }

  // Restore data from state if exists
  const savedData = state.get('user');
  if (savedData) {
    onboardingData = { ...onboardingData, ...savedData };
  }

  container.innerHTML = `
    <div class="onboarding-page">
      <div class="onboarding-progress" role="progressbar" aria-valuenow="${currentStep}" aria-valuemin="1" aria-valuemax="${TOTAL_STEPS}" aria-label="Progresso do onboarding: etapa ${currentStep} de ${TOTAL_STEPS}">
        <div class="onboarding-step-indicator">
          ${Array.from({ length: TOTAL_STEPS }, (_, i) => i + 1).map(n => `
            ${n > 1 ? `<div class="onboarding-step-line ${currentStep >= n ? 'completed' : ''}" aria-hidden="true"></div>` : ''}
            <div class="onboarding-step-circle ${currentStep >= n ? 'active' : ''} ${currentStep > n ? 'completed' : ''}" aria-hidden="true">${n}</div>`).join('')}
        </div>
      </div>

      <div class="onboarding-content" id="onboarding-content">
        ${renderStep(currentStep)}
      </div>

      <div class="onboarding-actions" id="onboarding-actions">
        ${renderActions(currentStep)}
      </div>

      ${CloudSync.hasAccount() ? '' : '<p class="onboarding-login">Já tem conta? <button type="button" class="btn-link" id="onboarding-login">Entrar e recuperar meu progresso</button></p>'}
    </div>
  `;

  attachEventListeners();
  container.querySelector('#onboarding-login')?.addEventListener('click', () => {
    import('./account.js').then(m => m.openLoginModal());
  });
}

function renderStep(step) {
  switch (step) {
    case 1:
      return `
        <h1 class="onboarding-title">Qual é o seu objetivo?</h1>
        <p class="onboarding-subtitle">Vamos adaptar exemplos, vocabulário e situações práticas a ele</p>
        <div class="options-grid" id="goals-grid" role="radiogroup" aria-label="Objetivos">
          ${GOALS.map(g => `
            <button class="option-card ${onboardingData.goal === g.id ? 'selected' : ''}" data-goal="${g.id}" role="radio" aria-checked="${onboardingData.goal === g.id}" tabindex="${onboardingData.goal === g.id ? '0' : '-1'}">
              <div class="option-icon option-emoji" aria-hidden="true">${g.icon}</div>
              <span class="option-label">${g.label}</span>
              <span class="option-desc">${g.desc}</span>
            </button>
          `).join('')}
        </div>
      `;
    case 2:
      return `
        <h1 class="onboarding-title">Qual sua área de atuação?</h1>
        <p class="onboarding-subtitle">Escolha o contexto principal para personalizar seu aprendizado</p>
        <div class="options-grid" id="domains-grid" role="radiogroup" aria-label="Áreas de atuação">
          ${DOMAINS.map(d => `
            <button class="option-card ${onboardingData.domain === d.id ? 'selected' : ''}" data-domain="${d.id}" role="radio" aria-checked="${onboardingData.domain === d.id}" tabindex="${onboardingData.domain === d.id ? '0' : '-1'}">
              <div class="option-icon">${getIconSVG(d.icon)}</div>
              <span class="option-label">${d.label}</span>
              <span class="option-desc">${d.desc}</span>
            </button>
          `).join('')}
        </div>
        <div class="onboarding-custom-input" id="custom-domain-input" style="display: ${onboardingData.domain === 'custom' ? 'block' : 'none'}">
          <label class="form-label" for="custom-domain">Especifique sua área</label>
          <input type="text" id="custom-domain" class="form-input" placeholder="Ex: Medicina, Direito, Marketing..." value="${onboardingData.customDomain}" aria-label="Área personalizada">
        </div>
      `;
    case 3:
      return `
        <h1 class="onboarding-title">Como prefere praticar?</h1>
        <p class="onboarding-subtitle">Escolha o tipo de interação prioritária para seu objetivo</p>
        <div class="options-grid" id="modes-grid" role="radiogroup" aria-label="Modos de interação">
          ${INTERACTION_MODES.map(m => `
            <button class="option-card ${onboardingData.interactionMode === m.id ? 'selected' : ''}" data-mode="${m.id}" role="radio" aria-checked="${onboardingData.interactionMode === m.id}" tabindex="${onboardingData.interactionMode === m.id ? '0' : '-1'}">
              <div class="option-icon">${getIconSVG(m.icon)}</div>
              <span class="option-label">${m.label}</span>
              <span class="option-desc">${m.desc}</span>
            </button>
          `).join('')}
        </div>
      `;
    case 4:
      return `
        <h1 class="onboarding-title">Pronto para começar?</h1>
        <p class="onboarding-subtitle">Quanto tempo por dia você quer estudar?</p>
        <div class="daily-goal-grid" id="daily-goal-grid" role="radiogroup" aria-label="Meta diária">
          ${DAILY_GOALS.map(d => `
            <button class="daily-goal-chip ${onboardingData.dailyMinutes === d.minutes ? 'selected' : ''}" data-minutes="${d.minutes}" role="radio" aria-checked="${onboardingData.dailyMinutes === d.minutes}">
              <strong>${d.label}</strong><span>${d.desc}</span>
            </button>`).join('')}
        </div>
        <p class="onboarding-subtitle">Escolha como quer iniciar sua jornada</p>
        <div class="onboarding-start-buttons">
          <button class="start-btn primary btn-block" data-start="zero" id="start-zero">
            <svg class="start-btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>
            <span>Começar do Zero (A1)</span>
          </button>
          <button class="start-btn secondary btn-block" data-start="test" id="start-test">
            <svg class="start-btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><line x1="10" y1="9" x2="8" y2="9"/></svg>
            <span>Teste de Nivelamento (10 questões)</span>
          </button>
        </div>
      `;
    default:
      return '';
  }
}

function renderActions(step) {
  if (step === 1) {
    return `
      <button class="btn btn-primary btn-block btn-lg" id="next-step" disabled>Próximo</button>
    `;
  }
  if (step === 2 || step === 3) {
    return `
      <button class="btn btn-ghost" id="prev-step">Voltar</button>
      <button class="btn btn-primary btn-block btn-lg" id="next-step" disabled>Próximo</button>
    `;
  }
  if (step === 4) {
    return `
      <button class="btn btn-ghost" id="prev-step">Voltar</button>
    `;
  }
  return '';
}

function attachEventListeners() {
  // Goal selection: pre-selects area and skill
  const goalsGrid = document.getElementById('goals-grid');
  if (goalsGrid) {
    goalsGrid.addEventListener('click', (e) => {
      const card = e.target.closest('.option-card');
      if (!card) return;
      const goal = goalById(card.dataset.goal);
      if (!goal) return;
      onboardingData.goal = goal.id;
      onboardingData.domain = goal.domain;
      onboardingData.interactionMode = goal.mode;
      onboardingData.customDomain = '';
      updateSelection('goals-grid', goal.id);
      updateNextButton();
    });
  }

  // Daily goal
  document.querySelectorAll('#daily-goal-grid [data-minutes]').forEach(btn => {
    btn.addEventListener('click', () => {
      onboardingData.dailyMinutes = Number(btn.dataset.minutes) || 10;
      document.querySelectorAll('#daily-goal-grid [data-minutes]').forEach(b => {
        const on = b === btn;
        b.classList.toggle('selected', on);
        b.setAttribute('aria-checked', String(on));
      });
    });
  });

  // Domain selection
  const domainsGrid = document.getElementById('domains-grid');
  if (domainsGrid) {
    domainsGrid.addEventListener('click', (e) => {
      const card = e.target.closest('.option-card');
      if (!card) return;

      const domainId = card.dataset.domain;
      onboardingData.domain = domainId;
      updateSelection('domains-grid', domainId);

      const customInput = document.getElementById('custom-domain-input');
      if (domainId === 'custom') {
        customInput.style.display = 'block';
        customInput.querySelector('input').focus();
      } else {
        customInput.style.display = 'none';
        onboardingData.customDomain = '';
      }

      updateNextButton();
    });

    // Custom domain input
    const customInput = document.getElementById('custom-domain');
    if (customInput) {
      customInput.addEventListener('input', (e) => {
        onboardingData.customDomain = e.target.value.trim();
      });
    }
  }

  // Mode selection
  const modesGrid = document.getElementById('modes-grid');
  if (modesGrid) {
    modesGrid.addEventListener('click', (e) => {
      const card = e.target.closest('.option-card');
      if (!card) return;

      const modeId = card.dataset.mode;
      onboardingData.interactionMode = modeId;
      updateSelection('modes-grid', modeId);
      updateNextButton();
    });
  }

  // Start mode selection
  const startButtons = document.querySelectorAll('[data-start]');
  startButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      onboardingData.startMode = btn.dataset.start;
      completeOnboarding();
    });
  });

  // Navigation buttons
  const nextBtn = document.getElementById('next-step');
  if (nextBtn) {
    nextBtn.addEventListener('click', () => goToStep(currentStep + 1));
  }

  const prevBtn = document.getElementById('prev-step');
  if (prevBtn) {
    prevBtn.addEventListener('click', () => goToStep(currentStep - 1));
  }

  // Keyboard navigation for option cards
  document.querySelectorAll('.option-card').forEach(card => {
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        card.click();
      }
    });
  });
}

function updateSelection(gridId, selectedId) {
  const grid = document.getElementById(gridId);
  if (!grid) return;

  grid.querySelectorAll('.option-card').forEach(card => {
    const isSelected = card.dataset.domain === selectedId || card.dataset.mode === selectedId || card.dataset.goal === selectedId;
    card.classList.toggle('selected', isSelected);
    card.setAttribute('aria-checked', isSelected);
    card.setAttribute('tabindex', isSelected ? '0' : '-1');
  });
}

function updateNextButton() {
  const nextBtn = document.getElementById('next-step');
  if (!nextBtn) return;

  let canProceed = false;
  if (currentStep === 1) {
    canProceed = !!onboardingData.goal;
  } else if (currentStep === 2) {
    canProceed = !!onboardingData.domain && (onboardingData.domain !== 'custom' || onboardingData.customDomain.trim().length > 0);
  } else if (currentStep === 3) {
    canProceed = !!onboardingData.interactionMode;
  }

  nextBtn.disabled = !canProceed;
}

function goToStep(step) {
  if (step < 1 || step > TOTAL_STEPS) return;

  currentStep = step;
  state.set('onboardingStep', currentStep);

  const content = document.getElementById('onboarding-content');
  const actions = document.getElementById('onboarding-actions');
  const progress = document.querySelector('.onboarding-progress');

  if (content) content.innerHTML = renderStep(currentStep);
  if (actions) actions.innerHTML = renderActions(currentStep);
  if (progress) {
    progress.setAttribute('aria-valuenow', currentStep);
    progress.querySelectorAll('.onboarding-step-circle').forEach((circle, i) => {
      const stepNum = i + 1;
      circle.classList.toggle('active', stepNum === currentStep);
      circle.classList.toggle('completed', stepNum < currentStep);
    });
    progress.querySelectorAll('.onboarding-step-line').forEach((line, i) => {
      line.classList.toggle('completed', i + 1 < currentStep);
    });
  }

  attachEventListeners();
  updateNextButton();

  // Scroll to top
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

async function completeOnboarding() {
  // Prepare user profile
  const userProfile = {
    domain: onboardingData.domain === 'custom' ? onboardingData.customDomain : onboardingData.domain,
    domainId: onboardingData.domain,
    interactionMode: onboardingData.interactionMode,
    startMode: onboardingData.startMode,
    startedAt: new Date().toISOString()
  };

  // Save to state and storage
  state.set('user', userProfile);
  state.set('onboardingComplete', true);
  state.set('onboardingStep', 0);
  state.set('level', 'A1');
  state.set('module', 0);
  state.set('lesson', 0);
  state.set('xp', 0);
  state.set('accuracy', 100);
  state.set('streak', 0);
  state.set('lastSessionDate', null);
  state.set('history', []);
  state.set('errors', []);
  state.set('exerciseHistory', []);
  state.set('profile', { goal: onboardingData.goal, dailyMinutes: onboardingData.dailyMinutes || 10 });
  state.set('stats', defaultStats());
  state.set('gamification', defaultGamification());
  state.set('srs', { ...defaultSrs(), seeded: true });
  state.set('mistakes', defaultMistakes());

  await Storage.save(state.snapshot());

  // Navigate based on start mode
  if (onboardingData.startMode === 'test') {
    router.navigate('placement');
  } else {
    router.navigate('study');
  }

  showToast('Bem-vindo ao CEW English! 🚀', 'success');
}

export function resetOnboarding() {
  onboardingData = {
    goal: null,
    dailyMinutes: 10,
    domain: null,
    interactionMode: null,
    startMode: null,
    customDomain: ''
  };
  currentStep = 1;
  state.set('onboardingComplete', false);
  state.set('onboardingStep', 1);
  state.set('user', null);
}