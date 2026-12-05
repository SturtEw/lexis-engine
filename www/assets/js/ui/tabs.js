/**
 * Lexis Engine - Bottom Navigation Tabs
 * Fixed bottom bar with 4 main tabs
 */

import { router } from '../core/router.js';
import { state } from '../core/state.js';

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
  const tabMap = {
    study: 'study',
    exams: 'exams',
    analytics: 'analytics',
    config: 'config'
  };

  const activeTab = tabMap[route] || 'study';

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