/**
 * Lexis Engine - Hash-based Router with Guards
 * Supports parameterized routes and navigation guards
 */

import { state, computed } from './state.js';
import { Storage } from './storage.js';

const ROUTES = {
  STUDY: 'study',
  EXAMS: 'exams',
  ANALYTICS: 'analytics',
  CONFIG: 'config',
  ONBOARDING: 'onboarding',
  LESSON: 'lesson',
  EXAM: 'exam',
  PLACEMENT: 'placement'
};

const PROTECTED_ROUTES = [ROUTES.STUDY, ROUTES.EXAMS, ROUTES.ANALYTICS, ROUTES.CONFIG];

export class Router {
  constructor() {
    this._currentRoute = null;
    this._params = {};
    this._guards = [];
    this._listeners = new Set();

    window.addEventListener('hashchange', () => this._handleHashChange());
    window.addEventListener('load', () => this._handleHashChange());
  }

  /**
   * Register a navigation guard
   * @param {Function} guard - async function(to, from) => boolean | { redirect: string }
   */
  addGuard(guard) {
    this._guards.push(guard);
  }

  /**
   * Subscribe to route changes
   */
  subscribe(callback) {
    this._listeners.add(callback);
    return () => this._listeners.delete(callback);
  }

  /**
   * Navigate to a route
   */
  navigate(to, replace = false) {
    const hash = this._buildHash(to);
    if (replace) {
      history.replaceState(null, '', hash);
    } else {
      history.pushState(null, '', hash);
    }
    this._handleHashChange();
  }

  /**
   * Get current route and params
   */
  getCurrentRoute() {
    return { route: this._currentRoute, params: { ...this._params } };
  }

  /**
   * Build hash from route object or string
   */
  _buildHash(to) {
    if (typeof to === 'string') return `#${to}`;

    const { route, params } = to;
    let hash = `#${route}`;
    if (params) {
      const paramStr = Object.entries(params)
        .map(([k, v]) => `${encodeURIComponent(k)}=${encodeURIComponent(v)}`)
        .join('&');
      if (paramStr) hash += `?${paramStr}`;
    }
    return hash;
  }

  /**
   * Parse current hash
   */
  _parseHash() {
    const hash = window.location.hash.slice(1);
    if (!hash) return { route: ROUTES.ONBOARDING, params: {} };

    const [routePart, queryPart] = hash.split('?');
    const params = {};

    if (queryPart) {
      for (const pair of queryPart.split('&')) {
        const [k, v] = pair.split('=');
        if (k) params[decodeURIComponent(k)] = decodeURIComponent(v || '');
      }
    }

    // Check for parameterized routes
    if (routePart.startsWith('lesson/')) {
      const parts = routePart.split('/');
      return {
        route: ROUTES.LESSON,
        params: {
          level: parts[1],
          module: parseInt(parts[2], 10) || 0,
          lesson: parseInt(parts[3], 10) || 0
        }
      };
    }

    if (routePart.startsWith('exam/')) {
      const parts = routePart.split('/');
      return {
        route: ROUTES.EXAM,
        params: { level: parts[1] }
      };
    }

    if (routePart === 'exams/placement') {
      return { route: ROUTES.PLACEMENT, params: {} };
    }

    return { route: routePart || ROUTES.ONBOARDING, params };
  }

  /**
   * Handle hash change
   */
  async _handleHashChange() {
    const { route, params } = this._parseHash();
    const from = this._currentRoute ? { route: this._currentRoute, params: this._params } : null;

    // Run guards
    for (const guard of this._guards) {
      const result = await guard({ route, params }, from);
      if (result === false) return;
      if (result && typeof result === 'object' && result.redirect) {
        this.navigate(result.redirect, true);
        return;
      }
    }

    this._currentRoute = route;
    this._params = params;

    // Notify listeners
    for (const listener of this._listeners) {
      try {
        listener({ route, params }, from);
      } catch (e) {
        console.error('Router listener error:', e);
      }
    }
  }

  /**
   * Check if route requires onboarding
   */
  static requiresOnboarding(route) {
    return PROTECTED_ROUTES.includes(route);
  }

  /**
   * Get route for current lesson
   */
  static getLessonRoute(level, module, lesson) {
    return { route: ROUTES.LESSON, params: { level, module, lesson } };
  }

  /**
   * Get route for exam
   */
  static getExamRoute(level) {
    return { route: ROUTES.EXAM, params: { level } };
  }

  /**
   * Get route for tab
   */
  static getTabRoute(tab) {
    const tabRoutes = {
      study: ROUTES.STUDY,
      exams: ROUTES.EXAMS,
      analytics: ROUTES.ANALYTICS,
      config: ROUTES.CONFIG
    };
    return tabRoutes[tab] || ROUTES.STUDY;
  }
}

// Default guards
export function createDefaultGuards() {
  return [
    // Onboarding guard
    async (to, from) => {
      const onboardingComplete = state.get('onboardingComplete');
      if (!onboardingComplete && Router.requiresOnboarding(to.route)) {
        return { redirect: ROUTES.ONBOARDING };
      }
      return true;
    },

    // Lesson access guard - must be sequential
    async (to, from) => {
      if (to.route === ROUTES.LESSON) {
        const currentLevel = state.get('level');
        const currentModule = state.get('module');
        const currentLesson = state.get('lesson');

        const { level, module, lesson } = to.params;

        // Allow if it's the current or next lesson
        if (level !== currentLevel) return true; // Level exams handle this
        if (module < currentModule) return true; // Can review previous modules
        if (module === currentModule && lesson <= currentLesson + 1) return true;

        // Redirect to current lesson
        return {
          redirect: Router.getLessonRoute(currentLevel, currentModule, currentLesson)
        };
      }
      return true;
    },

    // Exam access guard
    async (to, from) => {
      if (to.route === ROUTES.EXAM) {
        const { level } = to.params;
        const currentLevel = state.get('level');

        // Can only take exam for current level or completed levels
        const levelOrder = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
        const currentIdx = levelOrder.indexOf(currentLevel);
        const targetIdx = levelOrder.indexOf(level);

        if (targetIdx > currentIdx) {
          // Not unlocked yet - redirect to study
          return { redirect: ROUTES.STUDY };
        }
      }
      return true;
    }
  ];
}

export const router = new Router();

// Add default guards
for (const guard of createDefaultGuards()) {
  router.addGuard(guard);
}

export default router;