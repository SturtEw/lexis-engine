/**
 * Lexis Engine - Main Application Entry Point
 * Bootstraps state, routing, theme, and renders the appropriate view
 */

import { state } from './core/state.js';
import { Storage } from './core/storage.js';
import { router } from './core/router.js';
import { theme } from './core/theme.js';
import { renderOnboarding } from './features/onboarding.js';
import { renderStudy } from './features/study.js';
import { renderExams } from './features/exams.js';
import { renderAnalytics } from './features/analytics.js';
import { renderConfig } from './features/config.js';
import { renderLesson } from './features/lesson-engine.js';
import { renderExam } from './features/exam.js';
import { renderPlacement } from './features/placement.js';
import { initTabs, tabFor } from './ui/tabs.js';
import { showToast } from './ui/components.js';
import { initAutoUpdateCheck } from './features/updater.js';
import { CloudSync } from './core/cloud-sync.js';
import { applyA11y } from './core/a11y.js';
import { initLearning } from './services/learning.js';
import { renderAchievements } from './pages/achievements.js';
import { renderReviews } from './pages/reviews.js';
import { renderStory } from './pages/story.js';
import { renderPracticeHub } from './pages/practice-hub.js';
import { renderSpeak } from './pages/speak.js';
import { renderWelcome, welcomeGuard } from './features/welcome.js';
import { initBackNav } from './core/back-nav.js';
import { onLearned } from './core/events.js';

// Login screen before the first questions (onboarding and placement)
router.addGuard(welcomeGuard);

// Global error handler
window.addEventListener('error', (e) => {
  console.error('Global error:', e.error);
  showToast('Ocorreu um erro inesperado', 'error');
});

window.addEventListener('unhandledrejection', (e) => {
  console.error('Unhandled rejection:', e.reason);
  showToast('Erro de conexão', 'error');
});

// Initialize app
async function initApp() {
  try {
    // 1. Initialize theme first (prevents flash)
    theme.init();

    // 2. Load persisted state
    const savedState = Storage.load();
    state.hydrate(savedState);
    applyA11y(state.get('a11y'));

    // 2b. Learning journal: stats, XP levels, streak and achievements
    initLearning();

    // 3. Subscribe to state changes for auto-save
    state.subscribe(async (path, newValue) => {
      // Don't save on every tiny change, debounce is in Storage
      if (!path.startsWith('_')) {
        await Storage.save(state.snapshot());
      }
    });

    // 3b. Every answer (lesson, Treino, Revisões, prova) is written at once,
    // not after the debounce: closing the app right after loses nothing.
    // Runs after the learning journal has applied the event (same tick).
    onLearned(() => setTimeout(() => Storage.saveNow(state.snapshot()), 0));
    const flushSave = () => Storage.flush();
    window.addEventListener('pagehide', flushSave);
    document.addEventListener('pause', flushSave); // Capacitor: app to background
    document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') flushSave(); });

    // 4. Initialize tabs
    initTabs();

    // 4a. Back arrow in the header + Android back button
    initBackNav();

    // 4b. Header theme toggle (light <-> dark)
    const themeToggle = document.getElementById('theme-toggle');
    if (themeToggle) {
      themeToggle.addEventListener('click', () => {
        theme.set(theme.isDark() ? 'light' : 'dark');
        document.querySelectorAll('.tab-trigger[data-theme]').forEach(b => {
          b.setAttribute('aria-selected', String(b.dataset.theme === theme.current));
        });
      });
    }

    // 5. Set up route rendering
    router.subscribe(({ route, params }) => {
      renderRoute(route, params);
    });

    // 6. Initial render
    const { route, params } = router.getCurrentRoute();
    renderRoute(route, params);

    console.log('Lexis Engine initialized');

    // 6b. Progresso na nuvem (Firebase) quando o aluno está conectado
    CloudSync.init();

    // 7. No APK Android: verifica se há versão nova publicada no GitHub
    initAutoUpdateCheck();
  } catch (e) {
    console.error('App initialization failed:', e);
    document.getElementById('app').innerHTML = `
      <div class="empty-state" style="padding: var(--space-12) var(--space-4);">
        <svg class="empty-state-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
          <circle cx="12" cy="12" r="10"/>
          <line x1="12" y1="8" x2="12" y2="12"/>
          <line x1="12" y1="16" x2="12.01" y2="16"/>
        </svg>
        <h2 class="empty-state-title">Erro ao Inicializar</h2>
        <p class="empty-state-message">Não foi possível carregar o aplicativo. Tente recarregar a página.</p>
        <button class="btn btn-primary btn-block" onclick="location.reload()">Recarregar</button>
      </div>
    `;
  }
}

function renderRoute(route, params) {
  const main = document.getElementById('main-content');
  const tabbar = document.getElementById('tabbar');

  // Hide tabbar for onboarding, lesson, exam, placement
  const hideTabs = ['onboarding', 'welcome', 'lesson', 'exam', 'placement'].includes(route);
  tabbar.hidden = hideTabs;

  // Update active tab
  if (!hideTabs) {
    updateActiveTab(route);
  }

  // Render appropriate view
  switch (route) {
    case 'welcome':
      renderWelcome(main, params);
      break;
    case 'onboarding':
      renderOnboarding(main, params);
      break;
    case 'study':
      renderStudy(main, params);
      break;
    case 'exams':
      renderExams(main, params);
      break;
    case 'analytics':
      renderAnalytics(main, params);
      break;
    case 'config':
      renderConfig(main, params);
      break;
    case 'lesson':
      renderLesson(main, params);
      break;
    case 'exam':
      renderExam(main, params);
      break;
    case 'placement':
      renderPlacement(main, params);
      break;
    case 'achievements':
      renderAchievements(main, params);
      break;
    case 'reviews':
      renderReviews(main, params);
      break;
    case 'story':
      renderStory(main, params);
      break;
    case 'practice-hub':
      renderPracticeHub(main, params);
      break;
    case 'speak':
      renderSpeak(main, params);
      break;
    case 'practice':
      // #practice?topic=B1.1 (weak topic) or #practice?category=CAT_... (diagnostics)
      import('./features/practice.js').then(({ renderPractice }) =>
        renderPractice(main, params.topic ? { topic: params.topic } : params.category, () => { location.hash = { study: '#study', hub: '#practice-hub' }[params.from] || '#analytics'; }));
      break;
    default:
      // Redirect to onboarding if not complete, otherwise study
      if (state.get('onboardingComplete')) {
        router.navigate('study', true);
      } else {
        router.navigate('onboarding', true);
      }
  }
}

function updateActiveTab(route) {
  const tabItems = document.querySelectorAll('.tab-item');
  const activeTab = tabFor(route);

  tabItems.forEach(item => {
    const isActive = item.dataset.tab === activeTab;
    item.setAttribute('aria-selected', isActive);
    item.classList.toggle('active', isActive);
  });
}

// Initialize when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initApp);
} else {
  initApp();
}

// Export for debugging
window.LexisEngine = {
  state,
  router,
  theme,
  Storage
};