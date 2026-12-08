/**
 * CEW English - Bottom navigation tabs
 * Fixed bottom bar with 6 tabs: Estudar, Praticar, Falar, Provas, Progresso, Perfil.
 */

import { router } from '../core/router.js';
import { state } from '../core/state.js';
import { localDay } from '../core/dates.js';

/** Tab highlighted for each route (screens inside a tab keep it lit). */
const TAB_FOR_ROUTE = {
  study: 'study',
  'practice-hub': 'practice-hub',
  reviews: 'practice-hub',
  story: 'practice-hub',
  practice: 'practice-hub',
  listening: 'practice-hub',
  conversation: 'practice-hub',
  speak: 'speak',
  exams: 'exams',
  analytics: 'analytics',
  achievements: 'analytics',
  config: 'config'
};

export function tabFor(route) {
  return TAB_FOR_ROUTE[route] || 'study';
}

let tabbar = null;
let tabItems = null;

export function initTabs() {
  tabbar = document.getElementById('tabbar');
  tabItems = document.querySelectorAll('.tab-item');

  if (!tabbar || !tabItems.length) return;

  // Attach click handlers
  tabItems.forEach(item => {
    item.addEventListener('click', (e) => {
      e.preventDefault();
      const tab = item.dataset.tab;
      router.navigate(tab);
    });
  });

  // Listen for route changes
  router.subscribe(({ route }) => {
    updateActiveTab(route);
  });

  // Initial update
  const { route } = router.getCurrentRoute();
  updateActiveTab(route);

  // Update badges periodically
  updateBadges();
  setInterval(updateBadges, 30000);
}

function updateActiveTab(route) {
  const activeTab = tabFor(route);

  tabItems.forEach(item => {
    const isActive = item.dataset.tab === activeTab;
    item.setAttribute('aria-selected', isActive);
    item.classList.toggle('active', isActive);
  });
}

function updateBadges() {
  // Exam badge - show if exam available for current level
  const examBadge = document.getElementById('exam-badge');
  if (examBadge) {
    const level = state.get('level');
    const module = state.get('module');
    const lesson = state.get('lesson');

    // Show badge if at end of module (lesson 4 = 5th lesson)
    if (lesson >= 4) {
      examBadge.textContent = '!';
      examBadge.hidden = false;
    } else {
      examBadge.hidden = true;
    }
  }

  // Praticar badge: reviews due today
  const practiceBadge = document.getElementById('practice-badge');
  if (practiceBadge) {
    const today = localDay();
    const due = Object.values(state.get('srs')?.items || {}).filter(i => i.due <= today).length;
    practiceBadge.textContent = due > 99 ? '99+' : String(due);
    practiceBadge.hidden = !due;
  }

  // Insight badge - show if new weakness detected
  const insightBadge = document.getElementById('insight-badge');
  if (insightBadge) {
    const weaknesses = state.get('weaknesses') || [];
    // Could track last viewed vs new
    insightBadge.hidden = true; // Simplified for now
  }
}

// Show/hide tabbar
export function showTabbar() {
  if (tabbar) tabbar.hidden = false;
}

export function hideTabbar() {
  if (tabbar) tabbar.hidden = true;
}

export default { initTabs, showTabbar, hideTabbar };